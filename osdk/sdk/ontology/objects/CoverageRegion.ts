import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace CoverageRegion {
  export type PropertyKeys =
    | 'caseCount'
    | 'catalogSchema'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'industryCount'
    | 'regionCode'
    | 'regionName'
    | 'regionsProvenanceSha256'
    | 'status'
    | 'unresearchedNeverMeansCompetitive'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly marketCases: MarketCase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CaseCount'
     */
    readonly caseCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CatalogSchema'
     */
    readonly catalogSchema: $PropType['string'] | undefined;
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
     *   display name: 'IndustryCount'
     */
    readonly industryCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegionName'
     */
    readonly regionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionsProvenanceSha256'
     */
    readonly regionsProvenanceSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnresearchedNeverMeansCompetitive'
     */
    readonly unresearchedNeverMeansCompetitive: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CoverageRegion, CoverageRegion.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoverageRegion.Props = keyof CoverageRegion.Props,
  > = $Osdk.Instance<CoverageRegion, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoverageRegion.Props = keyof CoverageRegion.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoverageRegion extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoverageRegion';
  primaryKeyApiName: 'regionCode';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoverageRegion.ObjectSet;
    props: CoverageRegion.Props;
    linksType: CoverageRegion.Links;
    strictProps: CoverageRegion.StrictProps;
    requiredProps: 'regionCode';
    apiName: 'CoverageRegion';
    description: 'Canonical ISO/research region scope from evidence/coverage-catalog.json (IANA tzdb iso3166.tab + UN ISIC Rev.4).';
    displayName: 'Coverage Region';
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
      marketCases: $ObjectMetadata.Link<MarketCase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'regionCode';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CaseCount'
       */
      caseCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogSchema'
       */
      catalogSchema: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IndustryCount'
       */
      industryCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionName'
       */
      regionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionsProvenanceSha256'
       */
      regionsProvenanceSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnresearchedNeverMeansCompetitive'
       */
      unresearchedNeverMeansCompetitive: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.CoverageRegion';
    status: 'ACTIVE';
    titleProperty: 'regionName';
    type: 'object';
    visibility: undefined;
  };
}

export const CoverageRegion = {
  type: 'object',
  apiName: 'CoverageRegion',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'regionCode',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoverageRegion',
  },
} satisfies CoverageRegion & { internalDoNotUseMetadata: { rid: string } } as CoverageRegion;
