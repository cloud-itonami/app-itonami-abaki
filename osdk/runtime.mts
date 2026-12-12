import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createClient, type Client } from "@osdk/client";
import {
  ABAKI_ACTOR_ADR,
  ABAKI_MANIFEST_GATES,
  CREDENTIAL_CARDS_ADR,
  EXECUTION_PLANES,
  GREEN_CROSS_ADR,
  GREEN_CROSS_POLICY,
  OPERATION_STATUSES,
  RECEIPT_STATES,
  RESERVED_YATAVERSE_PORT,
  ROUTE_AROUND_ROLES,
  type AbakiManifestGate,
  type ExecutionMode,
} from "./constants.mts";
import {
  $Actions,
  $Interfaces,
  $Objects,
  $ontologyRid,
  evaluateAbakiGate,
  recordObservationRun,
  registerRouteAroundOption,
  verifyEvidenceReceipt,
} from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const defaultRepoRoot = resolve(osdkDir, "..");

export const DEFAULT_METADATA_PATH = join(osdkDir, "ontology-metadata.json");
export const DEFAULT_SDK_MANIFEST_PATH = join(osdkDir, "sdk-manifest.json");
export const ONTOLOGY_RID = $ontologyRid;

const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const GIT_SHA_RE = /^[0-9a-f]{40}$/;
const ISO_TS_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const FORBIDDEN_HOST_RE = /(^|\.)gftd(\.|$)/i;
const RESERVED_PORT_8788_RE = /(?:127\.0\.0\.1|localhost|host\.lima\.internal|\[::1\]):8788\b/i;

const FORBIDDEN_CREDENTIAL_KEYS = new Set([
  "privatekey",
  "private_key",
  "passphrase",
  "rawpassphrase",
  "raw_passphrase",
  "secret",
  "secrettoken",
  "secret_token",
  "apikey",
  "api_key",
  "password",
  "token",
  "accesstoken",
  "access_token",
  "clientsecret",
  "client_secret",
  "authorization",
  "bearer",
  "cookie",
]);

const SECRET_LEAK_PATTERNS: ReadonlyArray<{ name: string; re: RegExp }> = [
  { name: "openai-or-stripe-secret-key", re: /\bsk-[A-Za-z0-9_-]{16,}\b/ },
  { name: "github-pat", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/ },
  { name: "github-fine-grained-pat", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: "linear-api-key", re: /\blin_api_[A-Za-z0-9_]{16,}\b/ },
  { name: "aws-access-key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "postgres-uri", re: /postgres(?:ql)?:\/\/[^/\s]+:[^@\s]+@/i },
  {
    name: "private-key-pem",
    re: new RegExp(`-----${"BEGIN"} (?:RSA |EC |ED25519 |OPENSSH )?PRIVATE KEY-----`),
  },
  {
    name: "credential-assignment-marker",
    re: /\b(?:private[_-]?key|passphrase|secret[_-]?token|api[_-]?key|api[_-]?secret|signing[_-]?key|bearer[_-]?secret|password)\s*[:=]\s*\S+/i,
  },
  { name: "macos-keychain-cli", re: /\bsecurity\s+find-generic-password\b/i },
];

export type ActionApiName =
  | "evaluate-abaki-gate"
  | "record-observation-run"
  | "register-route-around-option"
  | "verify-evidence-receipt";

type ActionBinding = {
  objectType:
    | "AbakiGatePolicy"
    | "ObservationRun"
    | "RouteAroundOption"
    | "EvidenceReceipt";
  primaryKey: string;
};

export const ACTION_BINDINGS: Record<ActionApiName, ActionBinding> = {
  "evaluate-abaki-gate": {
    objectType: "AbakiGatePolicy",
    primaryKey: "policyId",
  },
  "record-observation-run": {
    objectType: "ObservationRun",
    primaryKey: "runId",
  },
  "register-route-around-option": {
    objectType: "RouteAroundOption",
    primaryKey: "optionId",
  },
  "verify-evidence-receipt": {
    objectType: "EvidenceReceipt",
    primaryKey: "receiptId",
  },
};

export type StoredObject = Record<string, unknown> & {
  __apiName: string;
  __primaryKey: string;
  __title: string;
};

export type StoreSnapshot = {
  objects: Record<string, Record<string, StoredObject>>;
};

export type FoundryValidationResult = {
  result: "VALID" | "INVALID";
  submissionCriteria: Array<{
    result: "VALID" | "INVALID";
    configuredFailureMessage?: string;
  }>;
  parameters: Record<string, unknown>;
};

export interface ManifestContract {
  readonly id: string;
  readonly repository: string;
  readonly revision: string;
  readonly role: string;
}

export interface ParsedManifest {
  readonly actorId: string;
  readonly actorGlyph: string;
  readonly category: string;
  readonly status: string;
  readonly adr: string;
  readonly gates: readonly string[];
  readonly allCanonicalGatesPresent: boolean;
  readonly methods: ReadonlyArray<{ id: string; file: string }>;
  readonly repositoryContracts: readonly ManifestContract[];
}

export interface LoadedCase {
  readonly id: string;
  readonly file: string;
  readonly region: string;
  readonly industry: string;
  readonly market: string;
  readonly geographicScope: string;
  readonly period: string;
  readonly classification: string;
  readonly authority: string;
  readonly decisionDate: string;
  readonly caseLegalId: string;
  readonly finality: string;
  readonly reviewedOn: string;
  readonly reviewAfterDays: number;
  readonly sharesComplete: boolean;
  readonly entityCount: number;
  readonly sourceCount: number;
  readonly claimCount: number;
  readonly inputSha256: string;
}

export interface LoadedFinding {
  readonly id: string;
  readonly region: string;
  readonly industry: string;
  readonly market: string;
  readonly classification: string;
  readonly freshness: string;
  readonly reviewDue: string;
  readonly inputSha256: string;
  readonly sharesAvailable: boolean;
  readonly inputSha256MatchesCase: boolean;
}

export interface LoadedRepoArtifacts {
  readonly ok: boolean;
  readonly repoRoot: string;
  readonly manifest: ParsedManifest;
  readonly coverageCatalog: {
    readonly schema: string;
    readonly regionCount: number;
    readonly industryCount: number;
    readonly regionsProvenanceSha256: string;
    readonly regions: Readonly<Record<string, string>>;
    readonly industries: Readonly<Record<string, string>>;
  };
  readonly cases: readonly LoadedCase[];
  readonly findings: {
    readonly schema: string;
    readonly asOf: string;
    readonly fileSha256: string;
    readonly items: readonly LoadedFinding[];
    readonly allInputDigestsMatch: boolean;
  };
  readonly receipt: {
    readonly schema: string;
    readonly asOf: string;
    readonly state: string;
    readonly remotePublicationVerified: boolean;
    readonly fileSha256: string;
    readonly trackedFiles: ReadonlyArray<{
      readonly file: string;
      readonly expectedSha256: string;
      readonly actualSha256: string;
      readonly matches: boolean;
    }>;
    readonly allFilesVerified: boolean;
  };
  readonly app: {
    readonly packageName: string;
    readonly version: string;
    readonly id: string;
    readonly title: string;
    readonly storageKey: string;
    readonly storeId: string;
  };
  readonly sdkManifest: {
    readonly ontologyRid: string;
    readonly sdkTreeSha256: string;
    readonly sdkSha256: string;
    readonly ontologyJsonSha256: string;
    readonly fileCount: number;
  };
  readonly errors: readonly string[];
}

function sha256Hex(input: Buffer | string): string {
  return createHash("sha256").update(input).digest("hex");
}

function pythonJsonDumpsSorted(value: unknown): string {
  if (value === null) return "null";
  if (typeof value === "boolean" || typeof value === "number" || typeof value === "string") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => pythonJsonDumpsSorted(item)).join(", ")}]`;
  }
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    const pairs = keys.map((k) => `${JSON.stringify(k)}: ${pythonJsonDumpsSorted(record[k])}`);
    return `{${pairs.join(", ")}}`;
  }
  throw new Error(`Unsupported JSON value type: ${typeof value}`);
}

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => canonicalize(item));
  }
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    const keys = Object.keys(value as Record<string, unknown>).sort((a, b) =>
      a < b ? -1 : a > b ? 1 : 0,
    );
    for (const key of keys) {
      const v = (value as Record<string, unknown>)[key];
      if (v !== undefined) {
        out[key] = canonicalize(v);
      }
    }
    return out;
  }
  return value;
}

export function computeActionDigest(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
): string {
  const normalized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(parameters)) {
    if (key === "validationDigest" || key === "executionMode" || key === "dryRunVerified") {
      continue;
    }
    normalized[key] = value;
  }
  const canonicalPayload = JSON.stringify(
    canonicalize({
      ontologyRid: ONTOLOGY_RID,
      actionApiName,
      parameters: normalized,
    }),
  );
  return sha256Hex(canonicalPayload);
}

export function assertSafeEndpoint(endpointUrl: string): void {
  let parsed: URL;
  try {
    parsed = new URL(endpointUrl);
  } catch {
    throw new Error(`GREEN_CROSS_INVALID_ENDPOINT: cannot parse URL "${endpointUrl}"`);
  }

  const host = parsed.hostname.toLowerCase();
  const effectivePort =
    parsed.port !== ""
      ? Number(parsed.port)
      : parsed.protocol === "https:"
        ? 443
        : 80;

  if (effectivePort === RESERVED_YATAVERSE_PORT) {
    throw new Error(
      `RESERVED_PORT_8788_VIOLATION: endpoint "${endpointUrl}" targets reserved Yataverse OSDK port 8788`,
    );
  }

  if (FORBIDDEN_HOST_RE.test(host)) {
    throw new Error(
      `GREEN_CROSS_FORBIDDEN_HOST (${GREEN_CROSS_ADR}): host "${host}" is excluded by standing policy`,
    );
  }

  const isLoopback = host === "127.0.0.1" || host === "localhost" || host === "::1" || host === "[::1]";
  if (!isLoopback) {
    throw new Error(
      `GREEN_CROSS_EGRESS_DENIED (${GREEN_CROSS_ADR}): external endpoint "${endpointUrl}" is blocked (egress off by default)`,
    );
  }
}

export function scanForCredentialLeaks(value: unknown, path = "$"): string[] {
  const violations: string[] = [];

  if (typeof value === "string") {
    for (const pattern of SECRET_LEAK_PATTERNS) {
      if (pattern.re.test(value)) {
        violations.push(
          `CREDENTIAL_CARD_VIOLATION (${CREDENTIAL_CARDS_ADR}): matched ${pattern.name} at ${path}`,
        );
      }
    }
    if (RESERVED_PORT_8788_RE.test(value)) {
      violations.push(
        `RESERVED_PORT_8788_VIOLATION: payload references reserved Yataverse port 8788 at ${path}`,
      );
    }
    if (FORBIDDEN_HOST_RE.test(value)) {
      violations.push(
        `GREEN_CROSS_FORBIDDEN_HOST (${GREEN_CROSS_ADR}): payload references excluded host at ${path}`,
      );
    }
    return violations;
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      violations.push(...scanForCredentialLeaks(value[i], `${path}[${i}]`));
    }
    return violations;
  }

  if (value !== null && typeof value === "object") {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      const normalizedKey = key.toLowerCase().replace(/[^a-z0-9_]/g, "");
      if (FORBIDDEN_CREDENTIAL_KEYS.has(normalizedKey)) {
        violations.push(
          `CREDENTIAL_CARD_VIOLATION (${CREDENTIAL_CARDS_ADR}): forbidden raw credential field "${key}" at ${path}.${key}`,
        );
      }
      violations.push(...scanForCredentialLeaks(nested, `${path}.${key}`));
    }
  }

  return violations;
}

export function parseManifestEdn(ednText: string): ParsedManifest {
  const actorId = /:actor\/id\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const actorGlyph = /:actor\/glyph\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";
  const category = /:actor\/category\s+:([a-z0-9-]+)/.exec(ednText)?.[1] ?? "";
  const status = /:actor\/status\s+:([a-z0-9-]+)/.exec(ednText)?.[1] ?? "";
  const adr = /:actor\/adr\s+"([^"]+)"/.exec(ednText)?.[1] ?? "";

  const gatesBlock = /:actor\/gates\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const gates: string[] = [];
  for (const m of gatesBlock.matchAll(/\{:id\s+:([a-z0-9-]+)\}/g)) {
    gates.push(m[1]);
  }

  const methodsBlock = /:actor\/methods\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const methods: Array<{ id: string; file: string }> = [];
  for (const m of methodsBlock.matchAll(/\{:id\s+:([a-z0-9-]+)\s+:file\s+"([^"]+)"\}/g)) {
    methods.push({ id: m[1], file: m[2] });
  }

  const contractsBlock = /:actor\/repository-contracts\s+\[([\s\S]*?)\]/.exec(ednText)?.[1] ?? "";
  const repositoryContracts: ManifestContract[] = [];
  for (const m of contractsBlock.matchAll(
    /\{:id\s+:([a-z0-9-]+)\s+:repository\s+"([^"]+)"[\s\S]*?:revision\s+"([0-9a-f]{40})"\s+:role\s+:([a-z0-9-]+)\}/g,
  )) {
    repositoryContracts.push({
      id: m[1],
      repository: m[2],
      revision: m[3],
      role: m[4],
    });
  }

  const gateSet = new Set(gates);
  const allCanonicalGatesPresent = ABAKI_MANIFEST_GATES.every((gate) => gateSet.has(gate));

  return {
    actorId,
    actorGlyph,
    category,
    status,
    adr,
    gates,
    allCanonicalGatesPresent,
    methods,
    repositoryContracts,
  };
}

export function loadRepoArtifacts(repoRoot: string = defaultRepoRoot): LoadedRepoArtifacts {
  const errors: string[] = [];

  const manifestRaw = readFileSync(join(repoRoot, "manifest.edn"), "utf8");
  const manifest = parseManifestEdn(manifestRaw);
  if (manifest.actorId !== "abaki") {
    errors.push(`manifest.edn :actor/id expected "abaki", got "${manifest.actorId}"`);
  }
  if (!manifest.allCanonicalGatesPresent) {
    errors.push(
      `manifest.edn missing one or more canonical gates: expected [${ABAKI_MANIFEST_GATES.join(", ")}], got [${manifest.gates.join(", ")}]`,
    );
  }

  const catalogRaw = JSON.parse(
    readFileSync(join(repoRoot, "evidence/coverage-catalog.json"), "utf8"),
  ) as {
    schema: string;
    regions: Record<string, string>;
    industries: Record<string, string>;
    provenance: { regions_sha256: string };
  };

  const casesDir = join(repoRoot, "evidence/cases");
  const caseFiles = readdirSync(casesDir)
    .filter((name) => name.endsWith(".json"))
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

  const cases: LoadedCase[] = [];
  const caseShaById = new Map<string, string>();
  for (const file of caseFiles) {
    const rawBytes = readFileSync(join(casesDir, file));
    const parsed = JSON.parse(rawBytes.toString("utf8")) as {
      id: string;
      region: string;
      industry: string;
      market: string;
      geographic_scope: string;
      period: string;
      classification: string;
      entities: unknown[];
      sources: unknown[];
      claims: unknown[];
      classification_basis: { authority: string; decision_date: string };
      legal_status: { case_id: string; finality: string };
      reviewed_on: string;
      review_after_days: number;
      shares_complete: boolean;
    };
    const inputSha256 = sha256Hex(pythonJsonDumpsSorted(parsed));

    if (!(parsed.region in catalogRaw.regions)) {
      errors.push(`Case "${parsed.id}" references unknown region "${parsed.region}"`);
    }
    if (!(parsed.industry in catalogRaw.industries)) {
      errors.push(`Case "${parsed.id}" references unknown industry "${parsed.industry}"`);
    }

    caseShaById.set(parsed.id, inputSha256);
    cases.push({
      id: parsed.id,
      file: `evidence/cases/${file}`,
      region: parsed.region,
      industry: parsed.industry,
      market: parsed.market,
      geographicScope: parsed.geographic_scope,
      period: parsed.period,
      classification: parsed.classification,
      authority: parsed.classification_basis.authority,
      decisionDate: parsed.classification_basis.decision_date,
      caseLegalId: parsed.legal_status.case_id,
      finality: parsed.legal_status.finality,
      reviewedOn: parsed.reviewed_on,
      reviewAfterDays: parsed.review_after_days,
      sharesComplete: Boolean(parsed.shares_complete),
      entityCount: parsed.entities.length,
      sourceCount: parsed.sources.length,
      claimCount: parsed.claims.length,
      inputSha256,
    });
  }

  const findingsBytes = readFileSync(join(repoRoot, "reports/findings.json"));
  const findingsFileSha256 = sha256Hex(findingsBytes);
  const findingsRaw = JSON.parse(findingsBytes.toString("utf8")) as {
    schema: string;
    as_of: string;
    findings: Array<{
      id: string;
      region: string;
      industry: string;
      market: string;
      classification: string;
      freshness: string;
      review_due: string;
      input_sha256: string;
      shares: unknown[];
    }>;
  };

  const findingsItems: LoadedFinding[] = findingsRaw.findings.map((item) => {
    const expectedCaseSha = caseShaById.get(item.id);
    const matches = expectedCaseSha === item.input_sha256;
    if (!matches) {
      errors.push(
        `Finding "${item.id}" input_sha256 (${item.input_sha256}) does not match evidence/cases/${item.id}.json (${expectedCaseSha ?? "missing"})`,
      );
    }
    return {
      id: item.id,
      region: item.region,
      industry: item.industry,
      market: item.market,
      classification: item.classification,
      freshness: item.freshness,
      reviewDue: item.review_due,
      inputSha256: item.input_sha256,
      sharesAvailable: Array.isArray(item.shares) && item.shares.length > 0,
      inputSha256MatchesCase: matches,
    };
  });

  const receiptBytes = readFileSync(join(repoRoot, "reports/receipt.json"));
  const receiptFileSha256 = sha256Hex(receiptBytes);
  const receiptRaw = JSON.parse(receiptBytes.toString("utf8")) as {
    schema: string;
    as_of: string;
    state: string;
    remote_publication_verified: boolean;
    files: Record<string, string>;
  };

  const trackedFiles = Object.entries(receiptRaw.files)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([file, expectedSha256]) => {
      const targetPath = join(repoRoot, "reports", file);
      const actualSha256 = existsSync(targetPath) ? sha256Hex(readFileSync(targetPath)) : "";
      const matches = SHA256_HEX_RE.test(expectedSha256) && actualSha256 === expectedSha256;
      if (!matches) {
        errors.push(
          `Receipt mismatch for reports/${file}: expected=${expectedSha256}, actual=${actualSha256 || "missing"}`,
        );
      }
      return {
        file,
        expectedSha256,
        actualSha256,
        matches,
      };
    });

  const appPkgRaw = JSON.parse(readFileSync(join(repoRoot, "app/package.json"), "utf8")) as {
    name: string;
    version: string;
    itonami: {
      id: string;
      title: string;
      storageKey: string;
      storeId: string;
    };
  };

  if (appPkgRaw.itonami.id !== "network.itonami.abaki") {
    errors.push(`app/package.json itonami.id expected "network.itonami.abaki", got "${appPkgRaw.itonami.id}"`);
  }

  const sdkManifestPath = join(repoRoot, "osdk/sdk-manifest.json");
  const sdkManifestRaw = JSON.parse(readFileSync(sdkManifestPath, "utf8")) as {
    ontologyRid: string;
    sdkTreeSha256: string;
    sdkSha256: string;
    ontologyJsonSha256: string;
    fileCount: number;
  };

  return {
    ok: errors.length === 0,
    repoRoot,
    manifest,
    coverageCatalog: {
      schema: catalogRaw.schema,
      regionCount: Object.keys(catalogRaw.regions).length,
      industryCount: Object.keys(catalogRaw.industries).length,
      regionsProvenanceSha256: catalogRaw.provenance.regions_sha256,
      regions: catalogRaw.regions,
      industries: catalogRaw.industries,
    },
    cases,
    findings: {
      schema: findingsRaw.schema,
      asOf: findingsRaw.as_of,
      fileSha256: findingsFileSha256,
      items: findingsItems,
      allInputDigestsMatch: findingsItems.every((f) => f.inputSha256MatchesCase),
    },
    receipt: {
      schema: receiptRaw.schema,
      asOf: receiptRaw.as_of,
      state: receiptRaw.state,
      remotePublicationVerified: Boolean(receiptRaw.remote_publication_verified),
      fileSha256: receiptFileSha256,
      trackedFiles,
      allFilesVerified: trackedFiles.length > 0 && trackedFiles.every((f) => f.matches),
    },
    app: {
      packageName: appPkgRaw.name,
      version: appPkgRaw.version,
      id: appPkgRaw.itonami.id,
      title: appPkgRaw.itonami.title,
      storageKey: appPkgRaw.itonami.storageKey,
      storeId: appPkgRaw.itonami.storeId,
    },
    sdkManifest: {
      ontologyRid: sdkManifestRaw.ontologyRid,
      sdkTreeSha256: sdkManifestRaw.sdkTreeSha256,
      sdkSha256: sdkManifestRaw.sdkSha256,
      ontologyJsonSha256: sdkManifestRaw.ontologyJsonSha256,
      fileCount: sdkManifestRaw.fileCount,
    },
    errors,
  };
}

function validateDomainParameters(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
  mode: ExecutionMode,
  objects: Record<string, Record<string, StoredObject>>,
  repoArtifacts: LoadedRepoArtifacts | undefined,
): string[] {
  const failures: string[] = [];

  const str = (key: string) => String(parameters[key] ?? "");
  const num = (key: string) => Number(parameters[key]);

  failures.push(...scanForCredentialLeaks(parameters));

  if (parameters.egressPermitted !== false) {
    failures.push(
      `GREEN_CROSS_EGRESS_DENIED (${GREEN_CROSS_ADR}): egressPermitted must be false (got ${String(parameters.egressPermitted)})`,
    );
  }

  const executionModeParam = str("executionMode");
  if (executionModeParam !== mode) {
    failures.push(
      `EXECUTION_MODE_MISMATCH: parameter executionMode="${executionModeParam}" does not match request mode "${mode}"`,
    );
  }

  if (mode === "VALIDATE_AND_EXECUTE" && parameters.dryRunVerified !== true) {
    failures.push(
      "DRY_RUN_NOT_VERIFIED: dryRunVerified must be true for VALIDATE_AND_EXECUTE",
    );
  }

  if (!OPERATION_STATUSES.includes(str("status") as (typeof OPERATION_STATUSES)[number])) {
    failures.push(`INVALID_STATUS: "${str("status")}"`);
  }

  if (!ISO_TS_RE.test(str("verifiedAt"))) {
    failures.push("verifiedAt must be a UTC ISO timestamp ending in Z");
  }

  if (actionApiName === "evaluate-abaki-gate") {
    if (!str("policyId").trim()) {
      failures.push("policyId must be non-empty");
    }
    if (str("actorId") !== "abaki") {
      failures.push(`INVALID_ACTOR_ID: expected "abaki", got "${str("actorId")}"`);
    }
    if (str("adrId") !== ABAKI_ACTOR_ADR) {
      failures.push(`INVALID_ACTOR_ADR: expected "${ABAKI_ACTOR_ADR}", got "${str("adrId")}"`);
    }
    if (str("greenCrossAdr") !== GREEN_CROSS_ADR) {
      failures.push(
        `GREEN_CROSS_POLICY_MISMATCH: expected "${GREEN_CROSS_ADR}", got "${str("greenCrossAdr")}"`,
      );
    }
    if (str("credentialCardsAdr") !== CREDENTIAL_CARDS_ADR) {
      failures.push(
        `CREDENTIAL_CARDS_POLICY_MISMATCH: expected "${CREDENTIAL_CARDS_ADR}", got "${str("credentialCardsAdr")}"`,
      );
    }
    if (str("appIdentifier") !== "network.itonami.abaki") {
      failures.push(
        `APP_IDENTIFIER_MISMATCH: expected "network.itonami.abaki", got "${str("appIdentifier")}"`,
      );
    }

    const gateChecks: ReadonlyArray<[string, AbakiManifestGate]> = [
      ["routeAroundNotPunishment", "route-around-not-punishment"],
      ["mapNotTarget", "map-not-target"],
      ["publicEvidenceOnly", "public-evidence-only"],
      ["memberSignedOutwardPublication", "member-signed-outward-publication"],
      ["noServerKey", "no-server-key"],
    ];
    for (const [prop, gateId] of gateChecks) {
      if (parameters[prop] !== true) {
        failures.push(`ABAKI_GATE_VIOLATION: manifest gate "${gateId}" (${prop}) must be true`);
      }
    }
  } else if (actionApiName === "record-observation-run") {
    if (!str("runId").trim()) {
      failures.push("runId must be non-empty");
    }
    if (!objects.MarketCase?.[str("caseId")]) {
      failures.push(`LINK_INTEGRITY_ERROR: MarketCase "${str("caseId")}" not found`);
    }
    if (!EXECUTION_PLANES.includes(str("executionPlane") as (typeof EXECUTION_PLANES)[number])) {
      failures.push(`INVALID_EXECUTION_PLANE: "${str("executionPlane")}"`);
    }
    if (!ISO_DATE_RE.test(str("asOfDate"))) {
      failures.push("asOfDate must be YYYY-MM-DD");
    }
    if (!SHA256_HEX_RE.test(str("sdkTreeSha256"))) {
      failures.push("sdkTreeSha256 must be 64 lowercase hex chars");
    }
    if (!SHA256_HEX_RE.test(str("sdkSha256"))) {
      failures.push("sdkSha256 must be 64 lowercase hex chars");
    }
    if (!SHA256_HEX_RE.test(str("findingsFileSha256"))) {
      failures.push("findingsFileSha256 must be 64 lowercase hex chars");
    }
    if (!Number.isInteger(num("caseCount")) || num("caseCount") < 1) {
      failures.push("caseCount must be an integer >= 1");
    }
    if (!Number.isInteger(num("regionCount")) || num("regionCount") < 1) {
      failures.push("regionCount must be an integer >= 1");
    }
    if (num("shellScriptCount") !== 0) {
      failures.push(
        `ZERO_SH_VIOLATION: shellScriptCount must be 0 (got ${String(parameters.shellScriptCount)})`,
      );
    }
    if (num("mjsFileCount") !== 0) {
      failures.push(
        `ZERO_MJS_VIOLATION: mjsFileCount must be 0 (got ${String(parameters.mjsFileCount)})`,
      );
    }
    if (parameters.hygieneClean !== true) {
      failures.push("HYGIENE_NOT_CLEAN: hygieneClean must be true");
    }
  } else if (actionApiName === "register-route-around-option") {
    if (!str("optionId").trim()) {
      failures.push("optionId must be non-empty");
    }
    if (!objects.ChokepointFinding?.[str("findingId")]) {
      failures.push(
        `LINK_INTEGRITY_ERROR: ChokepointFinding "${str("findingId")}" not found`,
      );
    }
    if (!ROUTE_AROUND_ROLES.includes(str("role") as (typeof ROUTE_AROUND_ROLES)[number])) {
      failures.push(`INVALID_ROUTE_AROUND_ROLE: "${str("role")}"`);
    }
    if (!GIT_SHA_RE.test(str("revisionSha"))) {
      failures.push("revisionSha must be a 40-char lowercase git commit SHA");
    }
    if (parameters.structuralRouteAroundOnly !== true) {
      failures.push(
        "ABAKI_GATE_VIOLATION: structuralRouteAroundOnly must be true (route-around-not-punishment)",
      );
    }
    if (parameters.punishmentProhibited !== true) {
      failures.push(
        "ABAKI_GATE_VIOLATION: punishmentProhibited must be true (route-around-not-punishment)",
      );
    }
  } else if (actionApiName === "verify-evidence-receipt") {
    if (!str("receiptId").trim()) {
      failures.push("receiptId must be non-empty");
    }
    if (!objects.ObservationRun?.[str("runId")]) {
      failures.push(`LINK_INTEGRITY_ERROR: ObservationRun "${str("runId")}" not found`);
    }
    if (str("receiptSchema") !== "abaki.artifact-receipt.v1") {
      failures.push(`INVALID_RECEIPT_SCHEMA: "${str("receiptSchema")}"`);
    }
    if (!ISO_DATE_RE.test(str("asOfDate"))) {
      failures.push("asOfDate must be YYYY-MM-DD");
    }
    if (!RECEIPT_STATES.includes(str("receiptState") as (typeof RECEIPT_STATES)[number])) {
      failures.push(`INVALID_RECEIPT_STATE: "${str("receiptState")}"`);
    }
    if (!Number.isInteger(num("trackedFileCount")) || num("trackedFileCount") < 1) {
      failures.push("trackedFileCount must be an integer >= 1");
    }
    if (!SHA256_HEX_RE.test(str("receiptFileSha256"))) {
      failures.push("receiptFileSha256 must be 64 lowercase hex chars");
    }
    if (parameters.allFilesVerified !== true) {
      failures.push("RECEIPT_INTEGRITY_FAILED: allFilesVerified must be true");
    }
    if (
      repoArtifacts &&
      str("receiptFileSha256") !== repoArtifacts.receipt.fileSha256
    ) {
      failures.push(
        `RECEIPT_SHA256_DRIFT: expected "${repoArtifacts.receipt.fileSha256}", got "${str("receiptFileSha256")}"`,
      );
    }
  }

  return failures;
}

type OntologyMetadataShape = {
  ontology: {
    rid: string;
    apiName: string;
    displayName: string;
    description: string;
  };
  objectTypes: Record<string, { objectType: { apiName: string; titleProperty: string } }>;
  actionTypes: Record<string, { apiName: string }>;
};

export interface AbakiOsdkRuntime {
  readonly client: Client;
  readonly ontologyRid: string;
  readonly endpointUrl: string;
  readonly repoArtifacts: LoadedRepoArtifacts | undefined;
  readonly requests: ReadonlyArray<{ method: string; path: string; body?: unknown }>;
  getSnapshot(): StoreSnapshot;
  hasValidationTicket(digest: string): boolean;
}

function hydrateBaselineObjects(
  objects: Record<string, Record<string, StoredObject>>,
  artifacts: LoadedRepoArtifacts,
): void {
  const verifiedAt = `${artifacts.receipt.asOf}T00:00:00Z`;
  const baselinePolicyId = "abaki-manifest-gate-v1";

  objects.AbakiGatePolicy[baselinePolicyId] = {
    __apiName: "AbakiGatePolicy",
    __primaryKey: baselinePolicyId,
    __title: "abaki-canonical-5-gates",
    policyId: baselinePolicyId,
    actorId: artifacts.manifest.actorId,
    actorGlyph: artifacts.manifest.actorGlyph,
    adrId: artifacts.manifest.adr,
    gateName: "abaki-canonical-5-gates",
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
    dryRunVerified: true,
    executionMode: "VALIDATE_AND_EXECUTE",
    validationDigest: sha256Hex(`baseline:${baselinePolicyId}`),
    status: "verified",
    verifiedAt,
  };

  const casesPerRegion = new Map<string, number>();
  for (const marketCaseItem of artifacts.cases) {
    casesPerRegion.set(
      marketCaseItem.region,
      (casesPerRegion.get(marketCaseItem.region) ?? 0) + 1,
    );
  }

  for (const [regionCode, regionName] of Object.entries(artifacts.coverageCatalog.regions)) {
    objects.CoverageRegion[regionCode] = {
      __apiName: "CoverageRegion",
      __primaryKey: regionCode,
      __title: regionName,
      regionCode,
      regionName,
      catalogSchema: artifacts.coverageCatalog.schema,
      regionsProvenanceSha256: artifacts.coverageCatalog.regionsProvenanceSha256,
      industryCount: artifacts.coverageCatalog.industryCount,
      caseCount: casesPerRegion.get(regionCode) ?? 0,
      unresearchedNeverMeansCompetitive: true,
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`region:${regionCode}`),
      status: "verified",
      verifiedAt,
    };
  }

  for (const c of artifacts.cases) {
    objects.MarketCase[c.id] = {
      __apiName: "MarketCase",
      __primaryKey: c.id,
      __title: c.market,
      caseId: c.id,
      regionCode: c.region,
      policyId: baselinePolicyId,
      industryCode: c.industry,
      marketName: c.market,
      geographicScope: c.geographicScope,
      period: c.period,
      classification: c.classification,
      authority: c.authority,
      decisionDate: c.decisionDate,
      caseLegalId: c.caseLegalId,
      finality: c.finality,
      reviewedOn: c.reviewedOn,
      reviewAfterDays: c.reviewAfterDays,
      sharesComplete: c.sharesComplete,
      entityCount: c.entityCount,
      sourceCount: c.sourceCount,
      claimCount: c.claimCount,
      inputSha256: c.inputSha256,
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`case:${c.id}:${c.inputSha256}`),
      status: "verified",
      verifiedAt,
    };
  }

  for (const f of artifacts.findings.items) {
    objects.ChokepointFinding[f.id] = {
      __apiName: "ChokepointFinding",
      __primaryKey: f.id,
      __title: f.market,
      findingId: f.id,
      caseId: f.id,
      regionCode: f.region,
      industryCode: f.industry,
      marketName: f.market,
      classification: f.classification,
      freshness: f.freshness,
      reviewDue: f.reviewDue,
      inputSha256: f.inputSha256,
      findingsSchema: artifacts.findings.schema,
      asOfDate: artifacts.findings.asOf,
      sharesAvailable: f.sharesAvailable,
      egressPermitted: false,
      dryRunVerified: true,
      executionMode: "VALIDATE_AND_EXECUTE",
      validationDigest: sha256Hex(`finding:${f.id}:${f.inputSha256}`),
      status: "verified",
      verifiedAt,
    };
  }
}

export function createAbakiOsdkRuntime(options?: {
  endpointUrl?: string;
  storagePath?: string;
  metadataPath?: string;
  token?: string;
  repoRoot?: string | false;
  hydrateRepo?: boolean;
}): AbakiOsdkRuntime {
  const endpointUrl = options?.endpointUrl ?? "http://127.0.0.1:18944";
  assertSafeEndpoint(endpointUrl);

  const metadataPath = options?.metadataPath ?? DEFAULT_METADATA_PATH;
  const metadata = JSON.parse(readFileSync(metadataPath, "utf8")) as OntologyMetadataShape;
  const repoArtifacts =
    options?.repoRoot === false
      ? undefined
      : loadRepoArtifacts(options?.repoRoot ?? defaultRepoRoot);

  const objects: Record<string, Record<string, StoredObject>> = {
    CoverageRegion: {},
    AbakiGatePolicy: {},
    MarketCase: {},
    ChokepointFinding: {},
    RouteAroundOption: {},
    ObservationRun: {},
    EvidenceReceipt: {},
  };

  if (repoArtifacts && options?.hydrateRepo !== false) {
    hydrateBaselineObjects(objects, repoArtifacts);
  }

  if (options?.storagePath && existsSync(options.storagePath)) {
    const saved = JSON.parse(readFileSync(options.storagePath, "utf8")) as StoreSnapshot;
    for (const [typeName, entries] of Object.entries(saved.objects ?? {})) {
      objects[typeName] = { ...(objects[typeName] ?? {}), ...entries };
    }
  }

  const persist = () => {
    if (!options?.storagePath) return;
    mkdirSync(dirname(options.storagePath), { recursive: true });
    const tmpPath = `${options.storagePath}.${process.pid}.tmp`;
    writeFileSync(tmpPath, `${JSON.stringify({ objects }, null, 2)}\n`, "utf8");
    renameSync(tmpPath, options.storagePath);
  };

  const validationTickets = new Map<string, { actionApiName: string; validatedAt: string }>();
  const requests: Array<{ method: string; path: string; body?: unknown }> = [];

  const actionMetaByApiName = new Map<string, OntologyMetadataShape["actionTypes"][string]>();
  for (const [key, value] of Object.entries(metadata.actionTypes)) {
    actionMetaByApiName.set(key, value);
    actionMetaByApiName.set(value.apiName, value);
  }

  const jsonResponse = (payload: unknown, status = 200) =>
    new Response(JSON.stringify(payload), {
      status,
      headers: { "content-type": "application/json" },
    });

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl = input instanceof Request ? input.url : String(input);
    assertSafeEndpoint(reqUrl);
    const parsed = new URL(reqUrl);
    const pathname = parsed.pathname;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const parsedBody = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : undefined;
    requests.push({ method, path: pathname + parsed.search, body: parsedBody });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return jsonResponse({ data: [metadata.ontology] });
    }

    const objMetaMatch = pathname.match(
      /^\/api\/v2\/ontologies\/[^/]+\/objectTypes\/([^/]+)\/fullMetadata$/,
    );
    if (method === "GET" && objMetaMatch) {
      const typeName = decodeURIComponent(objMetaMatch[1]);
      const objMeta = metadata.objectTypes[typeName];
      if (!objMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectTypeNotFound" }, 404);
      }
      return jsonResponse(objMeta);
    }

    const actMetaMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actionTypes\/([^/]+)$/);
    if (method === "GET" && actMetaMatch) {
      const apiName = decodeURIComponent(actMetaMatch[1]);
      const actMeta = actionMetaByApiName.get(apiName);
      if (!actMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }
      return jsonResponse(actMeta);
    }

    const getObjMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/objects\/([^/]+)\/([^/]+)$/);
    if (method === "GET" && getObjMatch) {
      const typeName = decodeURIComponent(getObjMatch[1]);
      const pk = decodeURIComponent(getObjMatch[2]);
      const record = objects[typeName]?.[pk];
      if (!record) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectNotFound" }, 404);
      }
      return jsonResponse(record);
    }

    if (method === "POST" && pathname.endsWith("/objectSets/loadObjects")) {
      const objectSet = parsedBody?.objectSet as Record<string, unknown> | undefined;
      const pageSize = typeof parsedBody?.pageSize === "number" ? parsedBody.pageSize : 300;
      let rows: StoredObject[] = [];

      if (objectSet?.type === "base" && typeof objectSet.objectType === "string") {
        rows = Object.values(objects[objectSet.objectType] ?? {});
      } else if (objectSet?.type === "filter") {
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const where = objectSet.where as
          | { type?: string; field?: string; value?: unknown }
          | undefined;
        if (inner?.type === "base" && typeof inner.objectType === "string") {
          rows = Object.values(objects[inner.objectType] ?? {});
          if (where?.type === "eq" && typeof where.field === "string") {
            rows = rows.filter((row) => row[where.field!] === where.value);
          }
        }
      } else if (objectSet?.type === "searchAround" && typeof objectSet.link === "string") {
        const link = objectSet.link;
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const filterIds = new Set<string>();
        if (inner?.type === "filter") {
          const where = inner.where as { type?: string; value?: unknown } | undefined;
          if (where?.type === "eq" && typeof where.value === "string") {
            filterIds.add(where.value);
          }
        }
        if (link === "marketCases") {
          rows = Object.values(objects.MarketCase ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.regionCode ?? "")),
          );
        } else if (link === "governedMarketCases") {
          rows = Object.values(objects.MarketCase ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.policyId ?? "")),
          );
        } else if (link === "chokepointFindings") {
          rows = Object.values(objects.ChokepointFinding ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.caseId ?? "")),
          );
        } else if (link === "routeAroundOptions") {
          rows = Object.values(objects.RouteAroundOption ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.findingId ?? "")),
          );
        } else if (link === "observationRuns") {
          rows = Object.values(objects.ObservationRun ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.caseId ?? "")),
          );
        } else if (link === "evidenceReceipts") {
          rows = Object.values(objects.EvidenceReceipt ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.runId ?? "")),
          );
        }
      }

      const slice = rows.slice(0, pageSize);
      return jsonResponse({
        data: slice,
        totalCount: String(rows.length),
      });
    }

    const applyMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actions\/([^/]+)\/apply$/);
    if (method === "POST" && applyMatch) {
      const rawActionName = decodeURIComponent(applyMatch[1]);
      const resolvedApiName =
        rawActionName in ACTION_BINDINGS
          ? (rawActionName as ActionApiName)
          : (Object.keys(ACTION_BINDINGS) as ActionApiName[]).find(
              (kebab) =>
                kebab.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase()) === rawActionName,
            );
      const binding: ActionBinding | undefined = resolvedApiName
        ? ACTION_BINDINGS[resolvedApiName]
        : undefined;
      if (!binding || !resolvedApiName) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }

      const parameters = (parsedBody?.parameters ?? {}) as Record<string, unknown>;
      const reqOptions = (parsedBody?.options ?? {}) as { mode?: string; returnEdits?: string };
      const mode: ExecutionMode =
        reqOptions.mode === "VALIDATE_ONLY" ? "VALIDATE_ONLY" : "VALIDATE_AND_EXECUTE";

      const failures = validateDomainParameters(
        resolvedApiName,
        parameters,
        mode,
        objects,
        repoArtifacts,
      );
      const computedDigest = computeActionDigest(resolvedApiName, parameters);
      const providedDigest = String(parameters.validationDigest ?? "");
      if (providedDigest !== computedDigest) {
        failures.push(
          `VALIDATION_DIGEST_MISMATCH: expected "${computedDigest}", got "${providedDigest}"`,
        );
      }

      if (mode === "VALIDATE_AND_EXECUTE") {
        const ticket = validationTickets.get(computedDigest);
        if (!ticket || ticket.actionApiName !== resolvedApiName) {
          failures.push(
            "MISSING_VALIDATE_ONLY_TICKET: run VALIDATE_ONLY before VALIDATE_AND_EXECUTE",
          );
        }
      }

      const validation: FoundryValidationResult = {
        result: failures.length === 0 ? "VALID" : "INVALID",
        submissionCriteria:
          failures.length === 0
            ? [{ result: "VALID" }]
            : failures.map((msg) => ({ result: "INVALID", configuredFailureMessage: msg })),
        parameters: {},
      };

      if (mode === "VALIDATE_ONLY") {
        if (validation.result === "VALID") {
          validationTickets.set(computedDigest, {
            actionApiName: resolvedApiName,
            validatedAt: new Date().toISOString(),
          });
        }
        return jsonResponse({ validation });
      }

      if (validation.result === "INVALID") {
        return jsonResponse({ validation });
      }

      const objMeta = metadata.objectTypes[binding.objectType]?.objectType;
      const pk = String(parameters[binding.primaryKey] ?? "");
      const titleProp = objMeta?.titleProperty ?? binding.primaryKey;
      const stored: StoredObject = {
        ...parameters,
        __apiName: binding.objectType,
        __primaryKey: pk,
        __title: String(parameters[titleProp] ?? pk),
      };
      objects[binding.objectType][pk] = stored;
      persist();

      return jsonResponse({
        validation,
        edits: {
          type: "edits",
          edits: [{ type: "addObject", primaryKey: pk, objectType: binding.objectType }],
          addedObjectCount: 1,
          modifiedObjectsCount: 0,
          deletedObjectsCount: 0,
          addedLinksCount: 0,
          deletedLinksCount: 0,
        },
      });
    }

    return jsonResponse(
      { errorCode: "NOT_FOUND", errorName: "EndpointNotImplemented", path: pathname },
      404,
    );
  };

  const token = options?.token ?? "abaki-local-in-process-osdk-session";
  const client = createClient(endpointUrl, ONTOLOGY_RID, async () => token, undefined, fetchImpl);

  return {
    client,
    ontologyRid: ONTOLOGY_RID,
    endpointUrl,
    repoArtifacts,
    requests,
    getSnapshot: () => ({ objects: structuredClone(objects) }),
    hasValidationTicket: (digest: string) => validationTickets.has(digest),
  };
}

export {
  $Actions,
  $Interfaces,
  $Objects,
  GREEN_CROSS_POLICY,
  evaluateAbakiGate,
  recordObservationRun,
  registerRouteAroundOption,
  verifyEvidenceReceipt,
};
