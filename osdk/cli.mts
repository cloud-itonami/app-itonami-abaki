import {
  ABAKI_ACTOR_ADR,
  CREDENTIAL_CARDS_ADR,
  GREEN_CROSS_ADR,
  GREEN_CROSS_POLICY,
  type RouteAroundRole,
} from "./constants.mts";
import {
  $Objects,
  computeActionDigest,
  createAbakiOsdkRuntime,
  evaluateAbakiGate,
  loadRepoArtifacts,
  recordObservationRun,
  registerRouteAroundOption,
  verifyEvidenceReceipt,
} from "./runtime.mts";

function parseArgs(argv: readonly string[]): {
  command: string;
  flags: Record<string, string | boolean>;
} {
  const [command = "validate", ...rest] = argv;
  const flags: Record<string, string | boolean> = {};
  for (let i = 0; i < rest.length; i += 1) {
    const token = rest[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = rest[i + 1];
      if (next && !next.startsWith("--")) {
        flags[key] = next;
        i += 1;
      } else {
        flags[key] = true;
      }
    }
  }
  return { command, flags };
}

async function runEvaluateGate(options: {
  policyId: string;
  gateName: string;
  dryRun: boolean;
}) {
  const runtime = createAbakiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;
  if (!artifacts) {
    throw new Error("Repo artifacts unavailable");
  }
  const verifiedAt = new Date().toISOString();
  const baseParams = {
    policyId: options.policyId,
    actorId: artifacts.manifest.actorId,
    actorGlyph: artifacts.manifest.actorGlyph,
    adrId: artifacts.manifest.adr || ABAKI_ACTOR_ADR,
    gateName: options.gateName,
    routeAroundNotPunishment: artifacts.manifest.gates.includes("route-around-not-punishment"),
    mapNotTarget: artifacts.manifest.gates.includes("map-not-target"),
    publicEvidenceOnly: artifacts.manifest.gates.includes("public-evidence-only"),
    memberSignedOutwardPublication: artifacts.manifest.gates.includes(
      "member-signed-outward-publication",
    ),
    noServerKey: artifacts.manifest.gates.includes("no-server-key"),
    greenCrossAdr: GREEN_CROSS_ADR,
    credentialCardsAdr: CREDENTIAL_CARDS_ADR,
    appIdentifier: artifacts.app.id,
    egressPermitted: false,
    status: "evaluated" as const,
    verifiedAt,
  };

  const validationDigest = computeActionDigest("evaluate-abaki-gate", baseParams);

  const dryRunResult = await runtime.client(evaluateAbakiGate).applyAction(
    {
      ...baseParams,
      dryRunVerified: false,
      executionMode: "VALIDATE_ONLY",
      validationDigest,
    },
    { $validateOnly: true },
  );

  if (dryRunResult.result !== "VALID") {
    return {
      ok: false,
      mode: "VALIDATE_ONLY",
      validationDigest,
      validation: dryRunResult,
    };
  }

  if (options.dryRun) {
    return {
      ok: true,
      mode: "VALIDATE_ONLY",
      policyId: options.policyId,
      validationDigest,
      validation: dryRunResult,
    };
  }

  const execResult = await runtime.client(evaluateAbakiGate).applyAction(
    {
      ...baseParams,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest,
    },
    { $returnEdits: true },
  );

  return {
    ok: execResult.type === "edits",
    mode: "VALIDATE_AND_EXECUTE",
    policyId: options.policyId,
    validationDigest,
    validation: dryRunResult,
    edits: execResult,
  };
}

async function runValidate() {
  const runtime = createAbakiOsdkRuntime();
  const artifacts = runtime.repoArtifacts;
  if (!artifacts) {
    throw new Error("Repo artifacts unavailable");
  }
  if (!artifacts.ok) {
    throw new Error(`Repo artifact validation failed: ${artifacts.errors.join("; ")}`);
  }

  const verifiedAt = new Date().toISOString();

  // 1. EvaluateAbakiGate (VALIDATE_ONLY -> VALIDATE_AND_EXECUTE)
  const gateBase = {
    policyId: "abaki-cli-gate-check",
    actorId: artifacts.manifest.actorId,
    actorGlyph: artifacts.manifest.actorGlyph,
    adrId: artifacts.manifest.adr,
    gateName: "cli-validate-5-gates",
    routeAroundNotPunishment: true,
    mapNotTarget: true,
    publicEvidenceOnly: true,
    memberSignedOutwardPublication: true,
    noServerKey: true,
    greenCrossAdr: GREEN_CROSS_ADR,
    credentialCardsAdr: CREDENTIAL_CARDS_ADR,
    appIdentifier: artifacts.app.id,
    egressPermitted: false,
    status: "verified" as const,
    verifiedAt,
  };
  const gateDigest = computeActionDigest("evaluate-abaki-gate", gateBase);
  const gateDry = await runtime.client(evaluateAbakiGate).applyAction(
    { ...gateBase, dryRunVerified: false, executionMode: "VALIDATE_ONLY", validationDigest: gateDigest },
    { $validateOnly: true },
  );
  if (gateDry.result !== "VALID") {
    throw new Error(`EvaluateAbakiGate VALIDATE_ONLY failed: ${JSON.stringify(gateDry)}`);
  }
  const gateExec = await runtime.client(evaluateAbakiGate).applyAction(
    { ...gateBase, dryRunVerified: true, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: gateDigest },
    { $returnEdits: true },
  );
  if (gateExec.type !== "edits") {
    throw new Error(`EvaluateAbakiGate VALIDATE_AND_EXECUTE failed: ${JSON.stringify(gateExec)}`);
  }

  // 2. RecordObservationRun
  const primaryCase = artifacts.cases[0];
  const runId = `obs-validate-${artifacts.receipt.asOf}`;
  const runBase = {
    runId,
    caseId: primaryCase.id,
    executionPlane: "local-node24" as const,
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
    verifiedAt,
  };
  const runDigest = computeActionDigest("record-observation-run", runBase);
  const runDry = await runtime.client(recordObservationRun).applyAction(
    { ...runBase, dryRunVerified: false, executionMode: "VALIDATE_ONLY", validationDigest: runDigest },
    { $validateOnly: true },
  );
  if (runDry.result !== "VALID") {
    throw new Error(`RecordObservationRun VALIDATE_ONLY failed: ${JSON.stringify(runDry)}`);
  }
  const runExec = await runtime.client(recordObservationRun).applyAction(
    { ...runBase, dryRunVerified: true, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: runDigest },
    { $returnEdits: true },
  );
  if (runExec.type !== "edits") {
    throw new Error(`RecordObservationRun VALIDATE_AND_EXECUTE failed: ${JSON.stringify(runExec)}`);
  }

  // 3. RegisterRouteAroundOption
  const routeContract = artifacts.manifest.repositoryContracts.find((c) =>
    c.role.endsWith("route-around"),
  );
  if (!routeContract) {
    throw new Error("manifest.edn has no route-around repository contract");
  }
  const primaryFinding = artifacts.findings.items[0];
  const routeBase = {
    optionId: `route-${routeContract.id}-${primaryFinding.id}`,
    findingId: primaryFinding.id,
    contractId: routeContract.id,
    optionName: `Structural route-around via ${routeContract.id}`,
    role: routeContract.role as RouteAroundRole,
    repositoryUrl: routeContract.repository,
    revisionSha: routeContract.revision,
    structuralRouteAroundOnly: true,
    punishmentProhibited: true,
    egressPermitted: false,
    status: "verified" as const,
    verifiedAt,
  };
  const routeDigest = computeActionDigest("register-route-around-option", routeBase);
  const routeDry = await runtime.client(registerRouteAroundOption).applyAction(
    { ...routeBase, dryRunVerified: false, executionMode: "VALIDATE_ONLY", validationDigest: routeDigest },
    { $validateOnly: true },
  );
  if (routeDry.result !== "VALID") {
    throw new Error(`RegisterRouteAroundOption VALIDATE_ONLY failed: ${JSON.stringify(routeDry)}`);
  }
  const routeExec = await runtime.client(registerRouteAroundOption).applyAction(
    { ...routeBase, dryRunVerified: true, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: routeDigest },
    { $returnEdits: true },
  );
  if (routeExec.type !== "edits") {
    throw new Error(`RegisterRouteAroundOption VALIDATE_AND_EXECUTE failed: ${JSON.stringify(routeExec)}`);
  }

  // 4. VerifyEvidenceReceipt
  const receiptBase = {
    receiptId: `receipt-${artifacts.receipt.asOf}`,
    runId,
    receiptSchema: artifacts.receipt.schema,
    asOfDate: artifacts.receipt.asOf,
    receiptState: artifacts.receipt.state,
    remotePublicationVerified: artifacts.receipt.remotePublicationVerified,
    trackedFileCount: artifacts.receipt.trackedFiles.length,
    receiptFileSha256: artifacts.receipt.fileSha256,
    allFilesVerified: artifacts.receipt.allFilesVerified,
    egressPermitted: false,
    status: "verified" as const,
    verifiedAt,
  };
  const receiptDigest = computeActionDigest("verify-evidence-receipt", receiptBase);
  const receiptDry = await runtime.client(verifyEvidenceReceipt).applyAction(
    { ...receiptBase, dryRunVerified: false, executionMode: "VALIDATE_ONLY", validationDigest: receiptDigest },
    { $validateOnly: true },
  );
  if (receiptDry.result !== "VALID") {
    throw new Error(`VerifyEvidenceReceipt VALIDATE_ONLY failed: ${JSON.stringify(receiptDry)}`);
  }
  const receiptExec = await runtime.client(verifyEvidenceReceipt).applyAction(
    { ...receiptBase, dryRunVerified: true, executionMode: "VALIDATE_AND_EXECUTE", validationDigest: receiptDigest },
    { $returnEdits: true },
  );
  if (receiptExec.type !== "edits") {
    throw new Error(`VerifyEvidenceReceipt VALIDATE_AND_EXECUTE failed: ${JSON.stringify(receiptExec)}`);
  }

  // Query back objects through @osdk/client
  const [casesPage, regionsPage, findingsPage, optionsPage, policiesPage, runsPage, receiptsPage] =
    await Promise.all([
      runtime.client($Objects.MarketCase).fetchPage({ $pageSize: 50 }),
      runtime.client($Objects.CoverageRegion).fetchPage({ $pageSize: 300 }),
      runtime.client($Objects.ChokepointFinding).fetchPage({ $pageSize: 50 }),
      runtime.client($Objects.RouteAroundOption).fetchPage({ $pageSize: 50 }),
      runtime.client($Objects.AbakiGatePolicy).fetchPage({ $pageSize: 50 }),
      runtime.client($Objects.ObservationRun).fetchPage({ $pageSize: 50 }),
      runtime.client($Objects.EvidenceReceipt).fetchPage({ $pageSize: 50 }),
    ]);

  return {
    ok: true,
    ontologyRid: runtime.ontologyRid,
    greenCrossPolicy: GREEN_CROSS_POLICY,
    manifestGates: artifacts.manifest.gates,
    appIdentifier: artifacts.app.id,
    sdkManifest: artifacts.sdkManifest,
    counts: {
      marketCases: casesPage.data.length,
      coverageRegions: regionsPage.data.length,
      chokepointFindings: findingsPage.data.length,
      routeAroundOptions: optionsPage.data.length,
      abakiGatePolicies: policiesPage.data.length,
      observationRuns: runsPage.data.length,
      evidenceReceipts: receiptsPage.data.length,
    },
    actionsVerified: [
      "evaluate-abaki-gate",
      "record-observation-run",
      "register-route-around-option",
      "verify-evidence-receipt",
    ],
  };
}

const { command, flags } = parseArgs(process.argv.slice(2));

if (command === "validate") {
  const result = await runValidate();
  console.log(JSON.stringify(result, null, 2));
} else if (command === "summary") {
  const artifacts = loadRepoArtifacts();
  console.log(
    JSON.stringify(
      {
        ok: artifacts.ok,
        manifest: artifacts.manifest,
        coverageCatalog: {
          schema: artifacts.coverageCatalog.schema,
          regionCount: artifacts.coverageCatalog.regionCount,
          industryCount: artifacts.coverageCatalog.industryCount,
          regionsProvenanceSha256: artifacts.coverageCatalog.regionsProvenanceSha256,
        },
        cases: artifacts.cases,
        findings: artifacts.findings,
        receipt: artifacts.receipt,
        app: artifacts.app,
        sdkManifest: artifacts.sdkManifest,
        greenCrossPolicy: GREEN_CROSS_POLICY,
        errors: artifacts.errors,
      },
      null,
      2,
    ),
  );
  if (!artifacts.ok) {
    process.exit(1);
  }
} else if (command === "evaluate-gate") {
  const policyId =
    typeof flags["policy-id"] === "string" ? flags["policy-id"] : "abaki-gate-eval-cli";
  const gateName =
    typeof flags["gate-name"] === "string" ? flags["gate-name"] : "abaki-manifest-5-gates";
  const dryRun = flags["dry-run"] === true;
  const result = await runEvaluateGate({ policyId, gateName, dryRun });
  console.log(JSON.stringify(result, null, 2));
  if (!result.ok) {
    process.exit(1);
  }
} else {
  console.error(
    `Unknown command "${command}". Supported commands: validate, summary, evaluate-gate`,
  );
  process.exit(2);
}
