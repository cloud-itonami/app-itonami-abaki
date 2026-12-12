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

export namespace AbakiGatePolicy {
  export type PropertyKeys =
    | 'actorGlyph'
    | 'actorId'
    | 'adrId'
    | 'appIdentifier'
    | 'credentialCardsAdr'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateName'
    | 'greenCrossAdr'
    | 'mapNotTarget'
    | 'memberSignedOutwardPublication'
    | 'noServerKey'
    | 'policyId'
    | 'publicEvidenceOnly'
    | 'routeAroundNotPunishment'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly governedMarketCases: MarketCase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorGlyph'
     */
    readonly actorGlyph: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AdrId'
     */
    readonly adrId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AppIdentifier'
     */
    readonly appIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialCardsAdr'
     */
    readonly credentialCardsAdr: $PropType['string'] | undefined;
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
     *   display name: 'GateName'
     */
    readonly gateName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GreenCrossAdr'
     */
    readonly greenCrossAdr: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MapNotTarget'
     */
    readonly mapNotTarget: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberSignedOutwardPublication'
     */
    readonly memberSignedOutwardPublication: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoServerKey'
     */
    readonly noServerKey: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PublicEvidenceOnly'
     */
    readonly publicEvidenceOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteAroundNotPunishment'
     */
    readonly routeAroundNotPunishment: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AbakiGatePolicy, AbakiGatePolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AbakiGatePolicy.Props = keyof AbakiGatePolicy.Props,
  > = $Osdk.Instance<AbakiGatePolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AbakiGatePolicy.Props = keyof AbakiGatePolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AbakiGatePolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AbakiGatePolicy';
  primaryKeyApiName: 'policyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AbakiGatePolicy.ObjectSet;
    props: AbakiGatePolicy.Props;
    linksType: AbakiGatePolicy.Links;
    strictProps: AbakiGatePolicy.StrictProps;
    requiredProps: 'policyId';
    apiName: 'AbakiGatePolicy';
    description: "Manifest gate policy enforcing Abaki's 5 canonical gates, Green-Cross ADR-2608130100 fail-closed egress, and Credential Cards ADR-0093 boundary.";
    displayName: 'Abaki Gate Policy';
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
      governedMarketCases: $ObjectMetadata.Link<MarketCase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'policyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorGlyph'
       */
      actorGlyph: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdrId'
       */
      adrId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AppIdentifier'
       */
      appIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialCardsAdr'
       */
      credentialCardsAdr: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GateName'
       */
      gateName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GreenCrossAdr'
       */
      greenCrossAdr: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MapNotTarget'
       */
      mapNotTarget: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberSignedOutwardPublication'
       */
      memberSignedOutwardPublication: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoServerKey'
       */
      noServerKey: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicEvidenceOnly'
       */
      publicEvidenceOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteAroundNotPunishment'
       */
      routeAroundNotPunishment: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.AbakiGatePolicy';
    status: 'ACTIVE';
    titleProperty: 'gateName';
    type: 'object';
    visibility: undefined;
  };
}

export const AbakiGatePolicy = {
  type: 'object',
  apiName: 'AbakiGatePolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'policyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AbakiGatePolicy',
  },
} satisfies AbakiGatePolicy & { internalDoNotUseMetadata: { rid: string } } as AbakiGatePolicy;
