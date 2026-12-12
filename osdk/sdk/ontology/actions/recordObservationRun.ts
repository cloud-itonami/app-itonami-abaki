import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordObservationRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    asOfDate: {
      displayName: 'AsOfDate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseCount: {
      displayName: 'CaseCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    caseId: {
      displayName: 'CaseId';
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
    executionPlane: {
      displayName: 'ExecutionPlane';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingsFileSha256: {
      displayName: 'FindingsFileSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hygieneClean: {
      displayName: 'HygieneClean';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    mjsFileCount: {
      displayName: 'MjsFileCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    regionCount: {
      displayName: 'RegionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sdkSha256: {
      displayName: 'SdkSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sdkTreeSha256: {
      displayName: 'SdkTreeSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shellScriptCount: {
      displayName: 'ShellScriptCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Record a deterministic Abaki observation and verification run linked to a MarketCase.
   */
  export interface Params {
    readonly asOfDate: ActionParam.PrimitiveType<'string'>;

    readonly caseCount: ActionParam.PrimitiveType<'integer'>;

    readonly caseId: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionPlane: ActionParam.PrimitiveType<'string'>;

    readonly findingsFileSha256: ActionParam.PrimitiveType<'string'>;

    readonly hygieneClean: ActionParam.PrimitiveType<'boolean'>;

    readonly mjsFileCount: ActionParam.PrimitiveType<'integer'>;

    readonly regionCount: ActionParam.PrimitiveType<'integer'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly sdkSha256: ActionParam.PrimitiveType<'string'>;

    readonly sdkTreeSha256: ActionParam.PrimitiveType<'string'>;

    readonly shellScriptCount: ActionParam.PrimitiveType<'integer'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a deterministic Abaki observation and verification run linked to a MarketCase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordObservationRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordObservationRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a deterministic Abaki observation and verification run linked to a MarketCase.
 * @param {ActionParam.PrimitiveType<"string">} asOfDate
 * @param {ActionParam.PrimitiveType<"integer">} caseCount
 * @param {ActionParam.PrimitiveType<"string">} caseId
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} executionPlane
 * @param {ActionParam.PrimitiveType<"string">} findingsFileSha256
 * @param {ActionParam.PrimitiveType<"boolean">} hygieneClean
 * @param {ActionParam.PrimitiveType<"integer">} mjsFileCount
 * @param {ActionParam.PrimitiveType<"integer">} regionCount
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} sdkSha256
 * @param {ActionParam.PrimitiveType<"string">} sdkTreeSha256
 * @param {ActionParam.PrimitiveType<"integer">} shellScriptCount
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface recordObservationRun extends ActionDefinition<recordObservationRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordObservationRun';
    description: 'Record a deterministic Abaki observation and verification run linked to a MarketCase.';
    displayName: 'RecordObservationRun';
    modifiedEntities: {
      ObservationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: recordObservationRun.ParamsDefinition;
    rid: 'ri.action.record-observation-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-observation-run';

    signatures: recordObservationRun.Signatures;
  };
  apiName: 'recordObservationRun';
  type: 'action';
  unsanitizedApiName: 'record-observation-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordObservationRun: recordObservationRun = {
  apiName: 'recordObservationRun',
  type: 'action',
  unsanitizedApiName: 'record-observation-run',
  osdkMetadata: $osdkMetadata,
};
