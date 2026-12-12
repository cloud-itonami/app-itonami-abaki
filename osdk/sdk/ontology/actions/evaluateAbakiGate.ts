import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateAbakiGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorGlyph: {
      displayName: 'ActorGlyph';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adrId: {
      displayName: 'AdrId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    appIdentifier: {
      displayName: 'AppIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    credentialCardsAdr: {
      displayName: 'CredentialCardsAdr';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dryRunVerified: {
      displayName: 'DryRunVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateName: {
      displayName: 'GateName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    greenCrossAdr: {
      displayName: 'GreenCrossAdr';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mapNotTarget: {
      displayName: 'MapNotTarget';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    memberSignedOutwardPublication: {
      displayName: 'MemberSignedOutwardPublication';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    noServerKey: {
      displayName: 'NoServerKey';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicEvidenceOnly: {
      displayName: 'PublicEvidenceOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    routeAroundNotPunishment: {
      displayName: 'RouteAroundNotPunishment';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Evaluate and record an AbakiGatePolicy enforcing all 5 manifest gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.
   */
  export interface Params {
    readonly actorGlyph: ActionParam.PrimitiveType<'string'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly adrId: ActionParam.PrimitiveType<'string'>;

    readonly appIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly credentialCardsAdr: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateName: ActionParam.PrimitiveType<'string'>;

    readonly greenCrossAdr: ActionParam.PrimitiveType<'string'>;

    readonly mapNotTarget: ActionParam.PrimitiveType<'boolean'>;

    readonly memberSignedOutwardPublication: ActionParam.PrimitiveType<'boolean'>;

    readonly noServerKey: ActionParam.PrimitiveType<'boolean'>;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly publicEvidenceOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly routeAroundNotPunishment: ActionParam.PrimitiveType<'boolean'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate and record an AbakiGatePolicy enforcing all 5 manifest gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateAbakiGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateAbakiGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate and record an AbakiGatePolicy enforcing all 5 manifest gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.
 * @param {ActionParam.PrimitiveType<"string">} actorGlyph
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} adrId
 * @param {ActionParam.PrimitiveType<"string">} appIdentifier
 * @param {ActionParam.PrimitiveType<"string">} credentialCardsAdr
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateName
 * @param {ActionParam.PrimitiveType<"string">} greenCrossAdr
 * @param {ActionParam.PrimitiveType<"boolean">} mapNotTarget
 * @param {ActionParam.PrimitiveType<"boolean">} memberSignedOutwardPublication
 * @param {ActionParam.PrimitiveType<"boolean">} noServerKey
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"boolean">} publicEvidenceOnly
 * @param {ActionParam.PrimitiveType<"boolean">} routeAroundNotPunishment
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface evaluateAbakiGate extends ActionDefinition<evaluateAbakiGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateAbakiGate';
    description: 'Evaluate and record an AbakiGatePolicy enforcing all 5 manifest gates, Green-Cross ADR-2608130100, and Credential Cards ADR-0093.';
    displayName: 'EvaluateAbakiGate';
    modifiedEntities: {
      AbakiGatePolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateAbakiGate.ParamsDefinition;
    rid: 'ri.action.evaluate-abaki-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-abaki-gate';

    signatures: evaluateAbakiGate.Signatures;
  };
  apiName: 'evaluateAbakiGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-abaki-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateAbakiGate: evaluateAbakiGate = {
  apiName: 'evaluateAbakiGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-abaki-gate',
  osdkMetadata: $osdkMetadata,
};
