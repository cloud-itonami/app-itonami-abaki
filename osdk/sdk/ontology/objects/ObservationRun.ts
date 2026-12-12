import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EvidenceReceipt } from './EvidenceReceipt.js';
import type { MarketCase } from './MarketCase.js';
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

export namespace ObservationRun {
  export type PropertyKeys =
    | 'asOfDate'
    | 'caseCount'
    | 'caseId'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'executionPlane'
    | 'findingsFileSha256'
    | 'hygieneClean'
    | 'mjsFileCount'
    | 'regionCount'
    | 'runId'
    | 'sdkSha256'
    | 'sdkTreeSha256'
    | 'shellScriptCount'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly evidenceReceipts: EvidenceReceipt.ObjectSet;
    readonly marketCase: $SingleLinkAccessor<MarketCase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AsOfDate'
     */
    readonly asOfDate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseCount'
     */
    readonly caseCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionPlane'
     */
    readonly executionPlane: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingsFileSha256'
     */
    readonly findingsFileSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HygieneClean'
     */
    readonly hygieneClean: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MjsFileCount'
     */
    readonly mjsFileCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCount'
     */
    readonly regionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SdkSha256'
     */
    readonly sdkSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SdkTreeSha256'
     */
    readonly sdkTreeSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShellScriptCount'
     */
    readonly shellScriptCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ObservationRun, ObservationRun.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ObservationRun.Props = keyof ObservationRun.Props,
  > = $Osdk.Instance<ObservationRun, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ObservationRun.Props = keyof ObservationRun.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ObservationRun extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ObservationRun';
  primaryKeyApiName: 'runId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ObservationRun.ObjectSet;
    props: ObservationRun.Props;
    linksType: ObservationRun.Links;
    strictProps: ObservationRun.StrictProps;
    requiredProps: 'runId';
    apiName: 'ObservationRun';
    description: 'Deterministic Abaki observation and verification run across local Node 24, Awai VM Linux, or GitHub CI.';
    displayName: 'Observation Run';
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
      evidenceReceipts: $ObjectMetadata.Link<EvidenceReceipt, true>;
      marketCase: $ObjectMetadata.Link<MarketCase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'runId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AsOfDate'
       */
      asOfDate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseCount'
       */
      caseCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionPlane'
       */
      executionPlane: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingsFileSha256'
       */
      findingsFileSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HygieneClean'
       */
      hygieneClean: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MjsFileCount'
       */
      mjsFileCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCount'
       */
      regionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SdkSha256'
       */
      sdkSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SdkTreeSha256'
       */
      sdkTreeSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShellScriptCount'
       */
      shellScriptCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ObservationRun';
    status: 'ACTIVE';
    titleProperty: 'executionPlane';
    type: 'object';
    visibility: undefined;
  };
}

export const ObservationRun = {
  type: 'object',
  apiName: 'ObservationRun',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'runId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ObservationRun',
  },
} satisfies ObservationRun & { internalDoNotUseMetadata: { rid: string } } as ObservationRun;
