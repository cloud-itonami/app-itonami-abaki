import assert from "node:assert/strict";
import test from "node:test";
import {
  ABAKI_ACTOR_ADR,
  ABAKI_MANIFEST_GATES,
  CREDENTIAL_CARDS_ADR,
  GREEN_CROSS_ADR,
  RESERVED_YATAVERSE_PORT,
} from "./constants.mts";
import {
  $Objects,
  assertSafeEndpoint,
  computeActionDigest,
  createAbakiOsdkRuntime,
  evaluateAbakiGate,
  loadRepoArtifacts,
  recordObservationRun,
  registerRouteAroundOption,
  scanForCredentialLeaks,
  verifyEvidenceReceipt,
} from "./runtime.mts";

const VERIFIED_AT = "2026-12-12T00:00:00Z";

function makeValidGateParams(policyId = "policy-test-1") {
  const base = {
    policyId,
    actorId: "abaki",
    actorGlyph: "暴",
    adrId: ABAKI_ACTOR_ADR,
    gateName: "abaki-5-gates-test",
    routeAroundNotPunishment: true,
    mapNotTarget: true,
    publicEvidenceOnly: true,
    memberSignedOutwardPublication: true,
    noServerKey: true,
    greenCrossAdr: GREEN_CROSS_ADR,
    credentialCardsAdr: CREDENTIAL_CARDS_ADR,
    appIdentifier: "network.itonami.abaki",
    egressPermitted: false,
    status: "evaluated" as const,
    verifiedAt: VERIFIED_AT,
  };
  return {
    base,
    validationDigest: computeActionDigest("evaluate-abaki-gate", base),
  };
}

test("loads real Abaki manifest, evidence catalog, cases, findings, receipt, and app metadata", () => {
  const artifacts = loadRepoArtifacts();
  assert.equal(artifacts.ok, true, artifacts.errors.join("; "));
  assert.equal(artifacts.manifest.actorId, "abaki");
  assert.equal(artifacts.manifest.adr, ABAKI_ACTOR_ADR);
  assert.equal(artifacts.manifest.allCanonicalGatesPresent, true);
  assert.deepEqual(artifacts.manifest.gates, [...ABAKI_MANIFEST_GATES]);

  assert.equal(artifacts.coverageCatalog.schema, "abaki.research-scope.v1");
  assert.equal(artifacts.coverageCatalog.regionCount, 251);
  assert.equal(artifacts.coverageCatalog.industryCount, 21);

  assert.equal(artifacts.cases.length, 3);
  assert.deepEqual(
    artifacts.cases.map((c) => c.id),
    [
      "au-supermarket-retailing",
      "eea-google-publisher-ad-servers",
      "us-google-general-search",
    ],
  );

  assert.equal(artifacts.findings.schema, "abaki.findings.v1");
  assert.equal(artifacts.findings.items.length, 3);
  assert.equal(artifacts.findings.allInputDigestsMatch, true);

  assert.equal(artifacts.receipt.schema, "abaki.artifact-receipt.v1");
  assert.equal(artifacts.receipt.trackedFiles.length, 6);
  assert.equal(artifacts.receipt.allFilesVerified, true);

  assert.equal(artifacts.app.id, "network.itonami.abaki");
  assert.equal(artifacts.app.packageName, "@itonami/abaki-app");
});

test("enforces VALIDATE_ONLY before VALIDATE_AND_EXECUTE and rejects direct execution without ticket", async () => {
  const runtime = createAbakiOsdkRuntime();
  const { base, validationDigest } = makeValidGateParams("policy-ticket-test");

  // Attempt VALIDATE_AND_EXECUTE without prior VALIDATE_ONLY must fail closed (no edits applied)
  let rejected = false;
  try {
    const unvalidatedExec = await runtime.client(evaluateAbakiGate).applyAction(
      {
        ...base,
        dryRunVerified: true,
        executionMode: "VALIDATE_AND_EXECUTE",
        validationDigest,
      },
      { $returnEdits: true },
    );
    if (unvalidatedExec.type !== "edits") {
      rejected = true;
    }
  } catch (err) {
    rejected = true;
    assert.match(JSON.stringify(err), /MISSING_VALIDATE_ONLY_TICKET|INVALID|validation/i);
  }
  assert.equal(rejected, true, "Expected VALIDATE_AND_EXECUTE without ticket to be rejected");
  assert.equal(runtime.getSnapshot().objects.AbakiGatePolicy["policy-ticket-test"], undefined);

  // Now run VALIDATE_ONLY -> must succeed without mutating store
  const dryRun = await runtime.client(evaluateAbakiGate).applyAction(
    {
      ...base,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest,
    },
    { $validateOnly: true },
  );
  assert.equal(dryRun.result, "VALID");
  assert.equal(runtime.hasValidationTicket(validationDigest), true);
  assert.equal(runtime.getSnapshot().objects.AbakiGatePolicy["policy-ticket-test"], undefined);

  // Now run VALIDATE_AND_EXECUTE -> must succeed and persist object
  const exec = await runtime.client(evaluateAbakiGate).applyAction(
    {
      ...base,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest,
    },
    { $returnEdits: true },
  );
  assert.equal(exec.type, "edits");
  const fetched = await runtime.client($Objects.AbakiGatePolicy).fetchOne("policy-ticket-test");
  assert.equal(fetched.policyId, "policy-ticket-test");
  assert.equal(fetched.egressPermitted, false);
});

test("enforces Green-Cross Security (ADR-2608130100): egress off by default and external hosts denied", async () => {
  assert.throws(
    () => assertSafeEndpoint("https://api.example.com"),
    /GREEN_CROSS_EGRESS_DENIED/,
  );
  assert.throws(
    () => assertSafeEndpoint("https://ops.gftd.co.jp"),
    /GREEN_CROSS_FORBIDDEN_HOST/,
  );

  const runtime = createAbakiOsdkRuntime();
  const badBase = {
    ...makeValidGateParams("policy-egress-bad").base,
    egressPermitted: true,
  };
  const digest = computeActionDigest("evaluate-abaki-gate", badBase);

  const result = await runtime.client(evaluateAbakiGate).applyAction(
    {
      ...badBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: digest,
    },
    { $validateOnly: true },
  );
  assert.equal(result.result, "INVALID");
  assert.match(JSON.stringify(result), /GREEN_CROSS_EGRESS_DENIED/);
});

test("enforces Credential Cards (ADR-0093): rejects raw tokens, API keys, PEM keys, and secret fields", async () => {
  const secretSamples = [
    { label: "openai-sk", value: `sk-${"AbCdEfGh1234567890"}` },
    { label: "github-pat", value: `ghp_${"1234567890abcdefghijklmno"}` },
    { label: "linear-key", value: `lin_api_${"1234567890abcdef1234"}` },
    {
      label: "pem-key",
      value: `-----${"BEGIN"} PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----`,
    },
  ];

  for (const sample of secretSamples) {
    const violations = scanForCredentialLeaks({ note: sample.value });
    assert.ok(
      violations.some((v) => v.includes("CREDENTIAL_CARD_VIOLATION")),
      `Expected credential violation for ${sample.label}`,
    );
  }

  const rawFieldViolations = scanForCredentialLeaks({ password: "not-allowed-in-payload" });
  assert.ok(rawFieldViolations.some((v) => v.includes("CREDENTIAL_CARD_VIOLATION")));

  const runtime = createAbakiOsdkRuntime();
  const leakedBase = {
    ...makeValidGateParams("policy-secret-leak").base,
    gateName: `leaked-${"lin_api_"}1234567890abcdef1234`,
  };
  const digest = computeActionDigest("evaluate-abaki-gate", leakedBase);
  const res = await runtime.client(evaluateAbakiGate).applyAction(
    {
      ...leakedBase,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest: digest,
    },
    { $validateOnly: true },
  );
  assert.equal(res.result, "INVALID");
  assert.match(JSON.stringify(res), /CREDENTIAL_CARD_VIOLATION/);
});

test("enforces all 5 Abaki manifest gates fail-closed", async () => {
  const runtime = createAbakiOsdkRuntime();
  const gateProps = [
    "routeAroundNotPunishment",
    "mapNotTarget",
    "publicEvidenceOnly",
    "memberSignedOutwardPublication",
    "noServerKey",
  ] as const;

  for (const prop of gateProps) {
    const base = {
      ...makeValidGateParams(`policy-missing-${prop}`).base,
      [prop]: false,
    };
    const digest = computeActionDigest("evaluate-abaki-gate", base);
    const res = await runtime.client(evaluateAbakiGate).applyAction(
      {
        ...base,
        dryRunVerified: false,
        executionMode: "VALIDATE_ONLY",
        validationDigest: digest,
      },
      { $validateOnly: true },
    );
    assert.equal(res.result, "INVALID", `Expected gate failure when ${prop}=false`);
    assert.match(JSON.stringify(res), /ABAKI_GATE_VIOLATION/);
  }
});

test("enforces port 8788 isolation for runtime endpoints and payloads", () => {
  assert.equal(RESERVED_YATAVERSE_PORT, 8788);
  assert.throws(
    () => createAbakiOsdkRuntime({ endpointUrl: "http://127.0.0.1:8788" }),
    /RESERVED_PORT_8788_VIOLATION/,
  );
  assert.throws(
    () => assertSafeEndpoint("http://localhost:8788/api/v2/ontologies"),
    /RESERVED_PORT_8788_VIOLATION/,
  );

  const payloadViolations = scanForCredentialLeaks({
    endpoint: "http://127.0.0.1:8788/api/v2/ontologies",
  });
  assert.ok(payloadViolations.some((v) => v.includes("RESERVED_PORT_8788_VIOLATION")));
});

test("executes linked RecordObservationRun, RegisterRouteAroundOption, and VerifyEvidenceReceipt actions", async () => {
  const runtime = createAbakiOsdkRuntime();
  const artifacts = runtime.repoArtifacts!;
  const primaryCase = artifacts.cases[0];
  const primaryFinding = artifacts.findings.items[0];
  const routeContract = artifacts.manifest.repositoryContracts.find((c) => c.id === "suki")!;

  const runBase = {
    runId: "obs-test-run-1",
    caseId: primaryCase.id,
    executionPlane: "awai-vm-linux" as const,
    asOfDate: artifacts.receipt.asOf,
    sdkTreeSha256: artifacts.sdkManifest.sdkTreeSha256,
    sdkSha256: artifacts.sdkManifest.sdkSha256,
    findingsFileSha256: artifacts.findings.fileSha256,
    caseCount: artifacts.cases.length,
    regionCount: artifacts.coverageCatalog.regionCount,
    shellScriptCount: 0,
    mjsFileCount: 0,
    hygieneClean: true,
    egressPermitted: false,
    status: "recorded" as const,
    verifiedAt: VERIFIED_AT,
  };
  const runDigest = computeActionDigest("record-observation-run", runBase);
  const runDry = await runtime.client(recordObservationRun).applyAction(
    { ...runBase, dryRunVerified: false, executionMode: "VALIDATE_ONLY", validationDigest: runDigest },
    { $validateOnly: true },
  );
  assert.equal(runDry.result, "VALID");
  const runExec = await runtime.client(recordObservationRun).applyAction(
    { ...runBase, dryRunVerified: true, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: runDigest },
    { $returnEdits: true },
  );
  assert.equal(runExec.type, "edits");

  const routeBase = {
    optionId: "route-suki-test-1",
    findingId: primaryFinding.id,
    contractId: routeContract.id,
    optionName: "Biology route-around (suki)",
    role: "biology-route-around" as const,
    repositoryUrl: routeContract.repository,
    revisionSha: routeContract.revision,
    structuralRouteAroundOnly: true,
    punishmentProhibited: true,
    egressPermitted: false,
    status: "verified" as const,
    verifiedAt: VERIFIED_AT,
  };
  const routeDigest = computeActionDigest("register-route-around-option", routeBase);
  const routeDry = await runtime.client(registerRouteAroundOption).applyAction(
    { ...routeBase, dryRunVerified: false, executionMode: "VALIDATE_ONLY", validationDigest: routeDigest },
    { $validateOnly: true },
  );
  assert.equal(routeDry.result, "VALID");
  const routeExec = await runtime.client(registerRouteAroundOption).applyAction(
    { ...routeBase, dryRunVerified: true, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: routeDigest },
    { $returnEdits: true },
  );
  assert.equal(routeExec.type, "edits");

  const receiptBase = {
    receiptId: "receipt-test-1",
    runId: "obs-test-run-1",
    receiptSchema: artifacts.receipt.schema,
    asOfDate: artifacts.receipt.asOf,
    receiptState: artifacts.receipt.state,
    remotePublicationVerified: artifacts.receipt.remotePublicationVerified,
    trackedFileCount: artifacts.receipt.trackedFiles.length,
    receiptFileSha256: artifacts.receipt.fileSha256,
    allFilesVerified: artifacts.receipt.allFilesVerified,
    egressPermitted: false,
    status: "verified" as const,
    verifiedAt: VERIFIED_AT,
  };
  const receiptDigest = computeActionDigest("verify-evidence-receipt", receiptBase);
  const receiptDry = await runtime.client(verifyEvidenceReceipt).applyAction(
    { ...receiptBase, dryRunVerified: false, executionMode: "VALIDATE_ONLY", validationDigest: receiptDigest },
    { $validateOnly: true },
  );
  assert.equal(receiptDry.result, "VALID");
  const receiptExec = await runtime.client(verifyEvidenceReceipt).applyAction(
    { ...receiptBase, dryRunVerified: true, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: receiptDigest },
    { $returnEdits: true },
  );
  assert.equal(receiptExec.type, "edits");

  const casesPage = await runtime.client($Objects.MarketCase).fetchPage({ $pageSize: 10 });
  assert.equal(casesPage.data.length, 3);
  const receiptObj = await runtime.client($Objects.EvidenceReceipt).fetchOne("receipt-test-1");
  assert.equal(receiptObj.runId, "obs-test-run-1");
  assert.equal(receiptObj.allFilesVerified, true);
});
