export const REPO_FULL_NAME = "cloud-itonami/app-itonami-abaki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-abaki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.abakimarketwatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAbaki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Abaki Market Watch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for identifying monopoly, oligopoly and market concentration across regions, relevant markets and periods using evidence-backed observation runs and chokepoint findings." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "abakiMarketWatchToRepositoryAnchor",
    "fromObject": "AbakiGatePolicy",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "abakiMarketWatchToCanonicalParent",
    "fromObject": "AbakiGatePolicy",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/abaki-market-watch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AbakiGatePolicy": "entityId",
  "ChokepointFinding": "entityId",
  "CoverageRegion": "entityId",
  "EvidenceReceipt": "entityId",
  "ObservationRun": "entityId",
  "RouteAroundOption": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-abaki-gate": {
    "objectType": "AbakiGatePolicy",
    "primaryKey": "entityId"
  },
  "record-observation-run": {
    "objectType": "ObservationRun",
    "primaryKey": "entityId"
  },
  "register-route-around-option": {
    "objectType": "RouteAroundOption",
    "primaryKey": "entityId"
  },
  "verify-evidence-receipt": {
    "objectType": "EvidenceReceipt",
    "primaryKey": "entityId"
  },
  "activate-coverage-region": {
    "objectType": "CoverageRegion",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
