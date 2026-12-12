export const ONTOLOGY_RID = "ri.ontology.itonami.ontology.app-itonami-abaki";
export const ONTOLOGY_API_NAME = "app-itonami-abaki";
export const ONTOLOGY_DISPLAY_NAME = "Itonami Abaki Ontology";

export const GREEN_CROSS_ADR = "ADR-2608130100";
export const CREDENTIAL_CARDS_ADR = "ADR-0093";
export const ABAKI_ACTOR_ADR = "2606073100";

export const RESERVED_YATAVERSE_PORT = 8788;

export const ABAKI_MANIFEST_GATES = [
  "route-around-not-punishment",
  "map-not-target",
  "public-evidence-only",
  "member-signed-outward-publication",
  "no-server-key",
] as const;

export type AbakiManifestGate = (typeof ABAKI_MANIFEST_GATES)[number];

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const OPERATION_STATUSES = [
  "verified",
  "evaluated",
  "recorded",
  "blocked",
] as const;
export type OperationStatus = (typeof OPERATION_STATUSES)[number];

export const EXECUTION_PLANES = ["local-node24", "awai-vm-linux", "github-ci"] as const;
export type ExecutionPlane = (typeof EXECUTION_PLANES)[number];

export const CASE_CLASSIFICATIONS = [
  "authority-described-oligopoly",
  "authority-confirmed-dominance",
  "court-confirmed-monopoly",
] as const;
export type CaseClassification = (typeof CASE_CLASSIFICATIONS)[number];

export const ROUTE_AROUND_ROLES = [
  "biology-route-around",
  "logistics-route-around",
  "compute-route-around",
  "structural-route-around",
] as const;
export type RouteAroundRole = (typeof ROUTE_AROUND_ROLES)[number];

export const RECEIPT_STATES = [
  "generated-local-artifacts",
  "verified-local-artifacts",
] as const;
export type ReceiptState = (typeof RECEIPT_STATES)[number];

export const GREEN_CROSS_POLICY = {
  adr: GREEN_CROSS_ADR,
  credentialCardsAdr: CREDENTIAL_CARDS_ADR,
  failClosed: true,
  defaultEgressPermitted: false,
  zeroUnreviewedFallback: true,
  reservedPort: RESERVED_YATAVERSE_PORT,
} as const;
