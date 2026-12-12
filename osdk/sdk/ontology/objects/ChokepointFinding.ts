import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketCase } from './MarketCase.js';
import type { RouteAroundOption } from './RouteAroundOption.js';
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

export namespace ChokepointFinding {
  export type PropertyKeys =
    | 'asOfDate'
    | 'caseId'
    | 'classification'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'findingId'
    | 'findingsSchema'
    | 'freshness'
    | 'industryCode'
    | 'inputSha256'
    | 'marketName'
    | 'regionCode'
    | 'reviewDue'
    | 'sharesAvailable'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly marketCase: $SingleLinkAccessor<MarketCase>;
    readonly routeAroundOptions: RouteAroundOption.ObjectSet;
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
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Classification'
     */
    readonly classification: $PropType['string'] | undefined;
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
     *   display name: 'FindingId'
     */
    readonly findingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FindingsSchema'
     */
    readonly findingsSchema: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Freshness'
     */
    readonly freshness: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndustryCode'
     */
    readonly industryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InputSha256'
     */
    readonly inputSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarketName'
     */
    readonly marketName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewDue'
     */
    readonly reviewDue: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SharesAvailable'
     */
    readonly sharesAvailable: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ChokepointFinding, ChokepointFinding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChokepointFinding.Props = keyof ChokepointFinding.Props,
  > = $Osdk.Instance<ChokepointFinding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChokepointFinding.Props = keyof ChokepointFinding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChokepointFinding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChokepointFinding';
  primaryKeyApiName: 'findingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChokepointFinding.ObjectSet;
    props: ChokepointFinding.Props;
    linksType: ChokepointFinding.Links;
    strictProps: ChokepointFinding.StrictProps;
    requiredProps: 'findingId';
    apiName: 'ChokepointFinding';
    description: 'Verified chokepoint finding materialized in reports/findings.json and linked to its parent MarketCase with SHA-256 input parity.';
    displayName: 'Chokepoint Finding';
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
      marketCase: $ObjectMetadata.Link<MarketCase, false>;
      routeAroundOptions: $ObjectMetadata.Link<RouteAroundOption, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'findingId';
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
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Classification'
       */
      classification: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FindingId'
       */
      findingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingsSchema'
       */
      findingsSchema: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Freshness'
       */
      freshness: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndustryCode'
       */
      industryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InputSha256'
       */
      inputSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarketName'
       */
      marketName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewDue'
       */
      reviewDue: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SharesAvailable'
       */
      sharesAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.ChokepointFinding';
    status: 'ACTIVE';
    titleProperty: 'marketName';
    type: 'object';
    visibility: undefined;
  };
}

export const ChokepointFinding = {
  type: 'object',
  apiName: 'ChokepointFinding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'findingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChokepointFinding',
  },
} satisfies ChokepointFinding & { internalDoNotUseMetadata: { rid: string } } as ChokepointFinding;
