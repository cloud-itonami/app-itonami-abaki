import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ObservationRun } from './ObservationRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EvidenceReceipt {
  export type PropertyKeys =
    | 'allFilesVerified'
    | 'asOfDate'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'receiptFileSha256'
    | 'receiptId'
    | 'receiptSchema'
    | 'receiptState'
    | 'remotePublicationVerified'
    | 'runId'
    | 'status'
    | 'trackedFileCount'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly observationRun: $SingleLinkAccessor<ObservationRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllFilesVerified'
     */
    readonly allFilesVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AsOfDate'
     */
    readonly asOfDate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptFileSha256'
     */
    readonly receiptFileSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptId'
     */
    readonly receiptId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReceiptSchema'
     */
    readonly receiptSchema: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptState'
     */
    readonly receiptState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RemotePublicationVerified'
     */
    readonly remotePublicationVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrackedFileCount'
     */
    readonly trackedFileCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EvidenceReceipt, EvidenceReceipt.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvidenceReceipt.Props = keyof EvidenceReceipt.Props,
  > = $Osdk.Instance<EvidenceReceipt, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvidenceReceipt.Props = keyof EvidenceReceipt.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EvidenceReceipt extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EvidenceReceipt';
  primaryKeyApiName: 'receiptId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EvidenceReceipt.ObjectSet;
    props: EvidenceReceipt.Props;
    linksType: EvidenceReceipt.Links;
    strictProps: EvidenceReceipt.StrictProps;
    requiredProps: 'receiptId';
    apiName: 'EvidenceReceipt';
    description: 'SHA-256 artifact integrity receipt verified against reports/receipt.json and on-disk report artifacts.';
    displayName: 'Evidence Receipt';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      AbakiGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      AbakiGovernedArtifact: {};
    };
    links: {
      observationRun: $ObjectMetadata.Link<ObservationRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'receiptId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllFilesVerified'
       */
      allFilesVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AsOfDate'
       */
      asOfDate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptFileSha256'
       */
      receiptFileSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptId'
       */
      receiptId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptSchema'
       */
      receiptSchema: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptState'
       */
      receiptState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RemotePublicationVerified'
       */
      remotePublicationVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrackedFileCount'
       */
      trackedFileCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.EvidenceReceipt';
    status: 'ACTIVE';
    titleProperty: 'receiptState';
    type: 'object';
    visibility: undefined;
  };
}

export const EvidenceReceipt = {
  type: 'object',
  apiName: 'EvidenceReceipt',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'receiptId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EvidenceReceipt',
  },
} satisfies EvidenceReceipt & { internalDoNotUseMetadata: { rid: string } } as EvidenceReceipt;
