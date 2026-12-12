import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";
import {
  EXECUTION_MODES,
  EXECUTION_PLANES,
  OPERATION_STATUSES,
  RECEIPT_STATES,
  ROUTE_AROUND_ROLES,
} from "./constants.mts";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const requiredStr = () => ({ customParameterType: "string" as const, required: true });
const requiredInt = () => ({ customParameterType: "integer" as const, required: true });
const requiredBool = () => ({ customParameterType: "boolean" as const, required: true });
const requiredTs = () => ({ customParameterType: "timestamp" as const, required: true });
const requiredChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description:
    "Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});

export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description:
    "Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).",
});

export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description:
    "Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).",
});

export const sptStatus = defineSharedPropertyType({
  apiName: "status",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance status.",
});

export const abakiGovernedArtifact = defineInterface({
  apiName: "AbakiGovernedArtifact",
  displayName: "Abaki Governed Artifact",
  description:
    "Common interface for network-awai/app-itonami-abaki objects governed under Green-Cross (ADR-2608130100), Credential Cards (ADR-0093), and Abaki's 5 manifest gates.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    status: sptStatus,
  },
});

const interfaceMapping = [
  {
    implements: abakiGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "status", mapsTo: "status" },
    ],
  },
];

export const coverageRegion = defineObject({
  apiName: "CoverageRegion",
  displayName: "Coverage Region",
  pluralDisplayName: "Coverage Regions",
  description:
    "Canonical ISO/research region scope from evidence/coverage-catalog.json (IANA tzdb iso3166.tab + UN ISIC Rev.4).",
  primaryKeyPropertyApiName: "regionCode",
  titlePropertyApiName: "regionName",
  implementsInterfaces: interfaceMapping,
  properties: {
    regionCode: str(),
    regionName: str(),
    catalogSchema: str(),
    regionsProvenanceSha256: str(),
    industryCount: int(),
    caseCount: int(),
    unresearchedNeverMeansCompetitive: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const abakiGatePolicy = defineObject({
  apiName: "AbakiGatePolicy",
  displayName: "Abaki Gate Policy",
  pluralDisplayName: "Abaki Gate Policies",
  description:
    "Manifest gate policy enforcing Abaki's 5 canonical gates, Green-Cross ADR-2608130100 fail-closed egress, and Credential Cards ADR-0093 boundary.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "gateName",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    actorId: str(),
    actorGlyph: str(),
    adrId: str(),
    gateName: str(),
    routeAroundNotPunishment: bool(),
    mapNotTarget: bool(),
    publicEvidenceOnly: bool(),
    memberSignedOutwardPublication: bool(),
    noServerKey: bool(),
    greenCrossAdr: str(),
    credentialCardsAdr: str(),
    appIdentifier: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const marketCase = defineObject({
  apiName: "MarketCase",
  displayName: "Market Case",
  pluralDisplayName: "Market Cases",
  description:
    "Evidence-linked monopoly or oligopoly market case from evidence/cases/*.json scoped by region, industry, and period.",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "marketName",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    regionCode: str(),
    policyId: str(),
    industryCode: str(),
    marketName: str(),
    geographicScope: str(),
    period: str(),
    classification: str(),
    authority: str(),
    decisionDate: str(),
    caseLegalId: str(),
    finality: str(),
    reviewedOn: str(),
    reviewAfterDays: int(),
    sharesComplete: bool(),
    entityCount: int(),
    sourceCount: int(),
    claimCount: int(),
    inputSha256: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const chokepointFinding = defineObject({
  apiName: "ChokepointFinding",
  displayName: "Chokepoint Finding",
  pluralDisplayName: "Chokepoint Findings",
  description:
    "Verified chokepoint finding materialized in reports/findings.json and linked to its parent MarketCase with SHA-256 input parity.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "marketName",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    caseId: str(),
    regionCode: str(),
    industryCode: str(),
    marketName: str(),
    classification: str(),
    freshness: str(),
    reviewDue: str(),
    inputSha256: str(),
    findingsSchema: str(),
    asOfDate: str(),
    sharesAvailable: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const routeAroundOption = defineObject({
  apiName: "RouteAroundOption",
  displayName: "Route-Around Option",
  pluralDisplayName: "Route-Around Options",
  description:
    "Separately gated structural route-around option derived from manifest.edn repository contracts (suki, wadachi, ameno); never punitive.",
  primaryKeyPropertyApiName: "optionId",
  titlePropertyApiName: "optionName",
  implementsInterfaces: interfaceMapping,
  properties: {
    optionId: str(),
    findingId: str(),
    contractId: str(),
    optionName: str(),
    role: str(),
    repositoryUrl: str(),
    revisionSha: str(),
    structuralRouteAroundOnly: bool(),
    punishmentProhibited: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const observationRun = defineObject({
  apiName: "ObservationRun",
  displayName: "Observation Run",
  pluralDisplayName: "Observation Runs",
  description:
    "Deterministic Abaki observation and verification run across local Node 24, Awai VM Linux, or GitHub CI.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "executionPlane",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    caseId: str(),
    executionPlane: str(),
    asOfDate: str(),
    sdkTreeSha256: str(),
    sdkSha256: str(),
    findingsFileSha256: str(),
    caseCount: int(),
    regionCount: int(),
    shellScriptCount: int(),
    mjsFileCount: int(),
    hygieneClean: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const evidenceReceipt = defineObject({
  apiName: "EvidenceReceipt",
  displayName: "Evidence Receipt",
  pluralDisplayName: "Evidence Receipts",
  description:
    "SHA-256 artifact integrity receipt verified against reports/receipt.json and on-disk report artifacts.",
  primaryKeyPropertyApiName: "receiptId",
  titlePropertyApiName: "receiptState",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptId: str(),
    runId: str(),
    receiptSchema: str(),
    asOfDate: str(),
    receiptState: str(),
    remotePublicationVerified: bool(),
    trackedFileCount: int(),
    receiptFileSha256: str(),
    allFilesVerified: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const regionMarketCasesLink = defineLink({
  apiName: "region-market-cases",
  one: {
    object: coverageRegion,
    metadata: {
      apiName: "marketCases",
      displayName: "Market Case",
      pluralDisplayName: "Market Cases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: marketCase,
    metadata: {
      apiName: "coverageRegion",
      displayName: "Coverage Region",
      pluralDisplayName: "Coverage Regions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regionCode",
});

export const caseChokepointFindingsLink = defineLink({
  apiName: "case-chokepoint-findings",
  one: {
    object: marketCase,
    metadata: {
      apiName: "chokepointFindings",
      displayName: "Chokepoint Finding",
      pluralDisplayName: "Chokepoint Findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: chokepointFinding,
    metadata: {
      apiName: "marketCase",
      displayName: "Market Case",
      pluralDisplayName: "Market Cases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const findingRouteAroundOptionsLink = defineLink({
  apiName: "finding-route-around-options",
  one: {
    object: chokepointFinding,
    metadata: {
      apiName: "routeAroundOptions",
      displayName: "Route-Around Option",
      pluralDisplayName: "Route-Around Options",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: routeAroundOption,
    metadata: {
      apiName: "chokepointFinding",
      displayName: "Chokepoint Finding",
      pluralDisplayName: "Chokepoint Findings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "findingId",
});

export const policyMarketCasesLink = defineLink({
  apiName: "policy-market-cases",
  one: {
    object: abakiGatePolicy,
    metadata: {
      apiName: "governedMarketCases",
      displayName: "Market Case",
      pluralDisplayName: "Market Cases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: marketCase,
    metadata: {
      apiName: "gatePolicy",
      displayName: "Abaki Gate Policy",
      pluralDisplayName: "Abaki Gate Policies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const runEvidenceReceiptsLink = defineLink({
  apiName: "run-evidence-receipts",
  one: {
    object: observationRun,
    metadata: {
      apiName: "evidenceReceipts",
      displayName: "Evidence Receipt",
      pluralDisplayName: "Evidence Receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: evidenceReceipt,
    metadata: {
      apiName: "observationRun",
      displayName: "Observation Run",
      pluralDisplayName: "Observation Runs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const caseObservationRunsLink = defineLink({
  apiName: "case-observation-runs",
  one: {
    object: marketCase,
    metadata: {
      apiName: "observationRuns",
      displayName: "Observation Run",
      pluralDisplayName: "Observation Runs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: observationRun,
    metadata: {
      apiName: "marketCase",
      displayName: "Market Case",
      pluralDisplayName: "Market Cases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const evaluateAbakiGate = defineCreateObjectAction({
  objectType: abakiGatePolicy,
  apiName: "evaluate-abaki-gate",
  displayName: "EvaluateAbakiGate",
  description:
    "Evaluate and record an AbakiGatePolicy enforcing all 5 manifest gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    policyId: requiredStr(),
    actorId: requiredStr(),
    actorGlyph: requiredStr(),
    adrId: requiredStr(),
    gateName: requiredStr(),
    routeAroundNotPunishment: requiredBool(),
    mapNotTarget: requiredBool(),
    publicEvidenceOnly: requiredBool(),
    memberSignedOutwardPublication: requiredBool(),
    noServerKey: requiredBool(),
    greenCrossAdr: requiredStr(),
    credentialCardsAdr: requiredStr(),
    appIdentifier: requiredStr(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const recordObservationRun = defineCreateObjectAction({
  objectType: observationRun,
  apiName: "record-observation-run",
  displayName: "RecordObservationRun",
  description:
    "Record a deterministic Abaki observation and verification run linked to a MarketCase.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    runId: requiredStr(),
    caseId: requiredStr(),
    executionPlane: requiredChoice(EXECUTION_PLANES),
    asOfDate: requiredStr(),
    sdkTreeSha256: requiredStr(),
    sdkSha256: requiredStr(),
    findingsFileSha256: requiredStr(),
    caseCount: requiredInt(),
    regionCount: requiredInt(),
    shellScriptCount: requiredInt(),
    mjsFileCount: requiredInt(),
    hygieneClean: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const registerRouteAroundOption = defineCreateObjectAction({
  objectType: routeAroundOption,
  apiName: "register-route-around-option",
  displayName: "RegisterRouteAroundOption",
  description:
    "Register a structural route-around option linked to a ChokepointFinding while enforcing route-around-not-punishment.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    optionId: requiredStr(),
    findingId: requiredStr(),
    contractId: requiredStr(),
    optionName: requiredStr(),
    role: requiredChoice(ROUTE_AROUND_ROLES),
    repositoryUrl: requiredStr(),
    revisionSha: requiredStr(),
    structuralRouteAroundOnly: requiredBool(),
    punishmentProhibited: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const verifyEvidenceReceipt = defineCreateObjectAction({
  objectType: evidenceReceipt,
  apiName: "verify-evidence-receipt",
  displayName: "VerifyEvidenceReceipt",
  description:
    "Verify reports/receipt.json SHA-256 integrity for all generated local report artifacts and link to an ObservationRun.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    receiptId: requiredStr(),
    runId: requiredStr(),
    receiptSchema: requiredStr(),
    asOfDate: requiredStr(),
    receiptState: requiredChoice(RECEIPT_STATES),
    remotePublicationVerified: requiredBool(),
    trackedFileCount: requiredInt(),
    receiptFileSha256: requiredStr(),
    allFilesVerified: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});
