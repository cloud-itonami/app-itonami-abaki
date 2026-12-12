import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRouteAroundOption {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractId: {
      displayName: 'ContractId';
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
    findingId: {
      displayName: 'FindingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    optionId: {
      displayName: 'OptionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    optionName: {
      displayName: 'OptionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    punishmentProhibited: {
      displayName: 'PunishmentProhibited';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    repositoryUrl: {
      displayName: 'RepositoryUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionSha: {
      displayName: 'RevisionSha';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    role: {
      displayName: 'Role';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    structuralRouteAroundOnly: {
      displayName: 'StructuralRouteAroundOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Register a structural route-around option linked to a ChokepointFinding while enforcing route-around-not-punishment.
   */
  export interface Params {
    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingId: ActionParam.PrimitiveType<'string'>;

    readonly optionId: ActionParam.PrimitiveType<'string'>;

    readonly optionName: ActionParam.PrimitiveType<'string'>;

    readonly punishmentProhibited: ActionParam.PrimitiveType<'boolean'>;

    readonly repositoryUrl: ActionParam.PrimitiveType<'string'>;

    readonly revisionSha: ActionParam.PrimitiveType<'string'>;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly structuralRouteAroundOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a structural route-around option linked to a ChokepointFinding while enforcing route-around-not-punishment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRouteAroundOption.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRouteAroundOption.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a structural route-around option linked to a ChokepointFinding while enforcing route-around-not-punishment.
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingId
 * @param {ActionParam.PrimitiveType<"string">} optionId
 * @param {ActionParam.PrimitiveType<"string">} optionName
 * @param {ActionParam.PrimitiveType<"boolean">} punishmentProhibited
 * @param {ActionParam.PrimitiveType<"string">} repositoryUrl
 * @param {ActionParam.PrimitiveType<"string">} revisionSha
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"boolean">} structuralRouteAroundOnly
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface registerRouteAroundOption extends ActionDefinition<registerRouteAroundOption.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRouteAroundOption';
    description: 'Register a structural route-around option linked to a ChokepointFinding while enforcing route-around-not-punishment.';
    displayName: 'RegisterRouteAroundOption';
    modifiedEntities: {
      RouteAroundOption: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRouteAroundOption.ParamsDefinition;
    rid: 'ri.action.register-route-around-option';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-route-around-option';

    signatures: registerRouteAroundOption.Signatures;
  };
  apiName: 'registerRouteAroundOption';
  type: 'action';
  unsanitizedApiName: 'register-route-around-option';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRouteAroundOption: registerRouteAroundOption = {
  apiName: 'registerRouteAroundOption',
  type: 'action',
  unsanitizedApiName: 'register-route-around-option',
  osdkMetadata: $osdkMetadata,
};
