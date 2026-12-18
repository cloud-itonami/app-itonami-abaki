import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAbakiGatePolicy = defineObject({
  apiName: "AbakiGatePolicy",
  displayName: "Abaki Gate Policy",
  pluralDisplayName: "Abaki Gate Policys",
  description: "Governance gate that controls whether an observation run may proceed to execution, enforcing egress permissions and validation digest admission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    statusLabel: str(),
    domainRef: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChokepointFinding = defineObject({
  apiName: "ChokepointFinding",
  displayName: "Chokepoint Finding",
  pluralDisplayName: "Chokepoint Findings",
  description: "A documented finding of monopoly, oligopoly or market concentration at a specific chokepoint within a relevant market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingTitle: str(),
    concentrationRatio: dbl(),
    marketDefinition: str(),
    isConfirmed: bool(),
    discoveredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageRegion = defineObject({
  apiName: "CoverageRegion",
  displayName: "Coverage Region",
  pluralDisplayName: "Coverage Regions",
  description: "A geographic or regulatory region (e.g., JP, EEA, US) for which market watch coverage is maintained.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    displayName: str(),
    isActive: bool(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceReceipt = defineObject({
  apiName: "EvidenceReceipt",
  displayName: "Evidence Receipt",
  pluralDisplayName: "Evidence Receipts",
  description: "A verifiable receipt binding a primary source document to a chokepoint finding, ensuring traceability and auditability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    contentHash: str(),
    receiptState: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationRun = defineObject({
  apiName: "ObservationRun",
  displayName: "Observation Run",
  pluralDisplayName: "Observation Runs",
  description: "A single execution of the market watch pipeline for a given region and industry, producing chokepoint findings and evidence receipts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runLabel: str(),
    asOfDate: ts(),
    status: str(),
    findingsCount: int(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteAroundOption = defineObject({
  apiName: "RouteAroundOption",
  displayName: "Route Around Option",
  pluralDisplayName: "Route Around Options",
  description: "A documented alternative pathway or remedy for a chokepoint, registered by the abaki profile during analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    optionDescription: str(),
    role: str(),
    feasibilityScore: dbl(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesFinding = defineLink({
  apiName: "producesFinding",
  one: {
    object: objObservationRun,
    metadata: {
      apiName: "producingRuns",
      displayName: "producingRuns",
      pluralDisplayName: "producingRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChokepointFinding,
    metadata: {
      apiName: "producedFindings",
      displayName: "producedFindings",
      pluralDisplayName: "producedFindings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupportsFinding = defineLink({
  apiName: "supportsFinding",
  one: {
    object: objEvidenceReceipt,
    metadata: {
      apiName: "supportingReceipts",
      displayName: "supportingReceipts",
      pluralDisplayName: "supportingReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChokepointFinding,
    metadata: {
      apiName: "supportedFinding",
      displayName: "supportedFinding",
      pluralDisplayName: "supportedFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoversRegion = defineLink({
  apiName: "coversRegion",
  one: {
    object: objObservationRun,
    metadata: {
      apiName: "coveringRuns",
      displayName: "coveringRuns",
      pluralDisplayName: "coveringRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoverageRegion,
    metadata: {
      apiName: "coveredRegion",
      displayName: "coveredRegion",
      pluralDisplayName: "coveredRegion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGatesExecution = defineLink({
  apiName: "gatesExecution",
  one: {
    object: objAbakiGatePolicy,
    metadata: {
      apiName: "gatingPolicies",
      displayName: "gatingPolicies",
      pluralDisplayName: "gatingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRun,
    metadata: {
      apiName: "gatedRun",
      displayName: "gatedRun",
      pluralDisplayName: "gatedRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMitigatesFinding = defineLink({
  apiName: "mitigatesFinding",
  one: {
    object: objRouteAroundOption,
    metadata: {
      apiName: "mitigatingOptions",
      displayName: "mitigatingOptions",
      pluralDisplayName: "mitigatingOptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChokepointFinding,
    metadata: {
      apiName: "mitigatedFinding",
      displayName: "mitigatedFinding",
      pluralDisplayName: "mitigatedFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "abakiMarketWatchToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "abakiMarketWatchGovernedRecords",
      displayName: "abakiMarketWatchGovernedRecords",
      pluralDisplayName: "abakiMarketWatchGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAbakiGatePolicy,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "abakiMarketWatchToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "abakiMarketWatchDomainItems",
      displayName: "abakiMarketWatchDomainItems",
      pluralDisplayName: "abakiMarketWatchDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAbakiGatePolicy,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEvaluateAbakiGate = defineCreateObjectAction({
  objectType: objAbakiGatePolicy,
  apiName: "evaluate-abaki-gate",
  displayName: "Evaluate Abaki Gate",
  description: "Evaluates whether an observation run satisfies the gate policy conditions including egress permissions and validation digest admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    statusLabel: reqStr(),
    domainRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordObservationRun = defineCreateObjectAction({
  objectType: objObservationRun,
  apiName: "record-observation-run",
  displayName: "Record Observation Run",
  description: "Creates or updates an observation run record with region, industry and as-of date parameters, tracking pipeline execution status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runLabel: reqStr(),
    asOfDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRouteAroundOption = defineCreateObjectAction({
  objectType: objRouteAroundOption,
  apiName: "register-route-around-option",
  displayName: "Register Route Around Option",
  description: "Registers a new alternative pathway or remedy for a chokepoint finding, assigning a role and feasibility score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    optionDescription: reqStr(),
    role: reqStr(),
    feasibilityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyEvidenceReceipt = defineCreateObjectAction({
  objectType: objEvidenceReceipt,
  apiName: "verify-evidence-receipt",
  displayName: "Verify Evidence Receipt",
  description: "Marks an evidence receipt as verified after independent confirmation of the primary source document integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    retrievedAt: reqTs(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCoverageRegion = defineCreateObjectAction({
  objectType: objCoverageRegion,
  apiName: "activate-coverage-region",
  displayName: "Activate Coverage Region",
  description: "Activates or deactivates monitoring for a coverage region, triggering or halting market watch pipelines for that region.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    displayName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
