<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-abaki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-abaki-v1`
- **Display Name**: Abaki Market Watch Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `abakiMarketWatchToRepositoryAnchor` -> `gov.RepositoryAnchor`, `abakiMarketWatchToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AbakiGatePolicy` (PK: `entityId`) — Governance gate that controls whether an observation run may proceed to execution, enforcing egress permissions and validation digest admission.
- `ChokepointFinding` (PK: `entityId`) — A documented finding of monopoly, oligopoly or market concentration at a specific chokepoint within a relevant market.
- `CoverageRegion` (PK: `entityId`) — A geographic or regulatory region (e.g., JP, EEA, US) for which market watch coverage is maintained.
- `EvidenceReceipt` (PK: `entityId`) — A verifiable receipt binding a primary source document to a chokepoint finding, ensuring traceability and auditability.
- `ObservationRun` (PK: `entityId`) — A single execution of the market watch pipeline for a given region and industry, producing chokepoint findings and evidence receipts.
- `RouteAroundOption` (PK: `entityId`) — A documented alternative pathway or remedy for a chokepoint, registered by the abaki profile during analysis.
