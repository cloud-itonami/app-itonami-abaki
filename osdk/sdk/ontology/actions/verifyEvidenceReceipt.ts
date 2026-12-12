import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyEvidenceReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allFilesVerified: {
      displayName: 'AllFilesVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    asOfDate: {
      displayName: 'AsOfDate';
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
    receiptFileSha256: {
      displayName: 'ReceiptFileSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiptId: {
      displayName: 'ReceiptId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiptSchema: {
      displayName: 'ReceiptSchema';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiptState: {
      displayName: 'ReceiptState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remotePublicationVerified: {
      displayName: 'RemotePublicationVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    runId: {
      displayName: 'RunId';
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
    trackedFileCount: {
      displayName: 'TrackedFileCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Verify reports/receipt.json SHA-256 integrity for all generated local report artifacts and link to an ObservationRun.
   */
  export interface Params {
    readonly allFilesVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly asOfDate: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly receiptFileSha256: ActionParam.PrimitiveType<'string'>;

    readonly receiptId: ActionParam.PrimitiveType<'string'>;

    readonly receiptSchema: ActionParam.PrimitiveType<'string'>;

    readonly receiptState: ActionParam.PrimitiveType<'string'>;

    readonly remotePublicationVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly trackedFileCount: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify reports/receipt.json SHA-256 integrity for all generated local report artifacts and link to an ObservationRun.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyEvidenceReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyEvidenceReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify reports/receipt.json SHA-256 integrity for all generated local report artifacts and link to an ObservationRun.
 * @param {ActionParam.PrimitiveType<"boolean">} allFilesVerified
 * @param {ActionParam.PrimitiveType<"string">} asOfDate
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} receiptFileSha256
 * @param {ActionParam.PrimitiveType<"string">} receiptId
 * @param {ActionParam.PrimitiveType<"string">} receiptSchema
 * @param {ActionParam.PrimitiveType<"string">} receiptState
 * @param {ActionParam.PrimitiveType<"boolean">} remotePublicationVerified
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"integer">} trackedFileCount
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface verifyEvidenceReceipt extends ActionDefinition<verifyEvidenceReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyEvidenceReceipt';
    description: 'Verify reports/receipt.json SHA-256 integrity for all generated local report artifacts and link to an ObservationRun.';
    displayName: 'VerifyEvidenceReceipt';
    modifiedEntities: {
      EvidenceReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyEvidenceReceipt.ParamsDefinition;
    rid: 'ri.action.verify-evidence-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-evidence-receipt';

    signatures: verifyEvidenceReceipt.Signatures;
  };
  apiName: 'verifyEvidenceReceipt';
  type: 'action';
  unsanitizedApiName: 'verify-evidence-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyEvidenceReceipt: verifyEvidenceReceipt = {
  apiName: 'verifyEvidenceReceipt',
  type: 'action',
  unsanitizedApiName: 'verify-evidence-receipt',
  osdkMetadata: $osdkMetadata,
};
