import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ChokepointFinding } from './ChokepointFinding.js';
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

export namespace RouteAroundOption {
  export type PropertyKeys =
    | 'contractId'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'findingId'
    | 'optionId'
    | 'optionName'
    | 'punishmentProhibited'
    | 'repositoryUrl'
    | 'revisionSha'
    | 'role'
    | 'status'
    | 'structuralRouteAroundOnly'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly chokepointFinding: $SingleLinkAccessor<ChokepointFinding>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContractId'
     */
    readonly contractId: $PropType['string'] | undefined;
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
    readonly findingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OptionId'
     */
    readonly optionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OptionName'
     */
    readonly optionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PunishmentProhibited'
     */
    readonly punishmentProhibited: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryUrl'
     */
    readonly repositoryUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevisionSha'
     */
    readonly revisionSha: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Role'
     */
    readonly role: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StructuralRouteAroundOnly'
     */
    readonly structuralRouteAroundOnly: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RouteAroundOption, RouteAroundOption.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteAroundOption.Props = keyof RouteAroundOption.Props,
  > = $Osdk.Instance<RouteAroundOption, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RouteAroundOption.Props = keyof RouteAroundOption.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RouteAroundOption extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RouteAroundOption';
  primaryKeyApiName: 'optionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RouteAroundOption.ObjectSet;
    props: RouteAroundOption.Props;
    linksType: RouteAroundOption.Links;
    strictProps: RouteAroundOption.StrictProps;
    requiredProps: 'optionId';
    apiName: 'RouteAroundOption';
    description: 'Separately gated structural route-around option derived from manifest.edn repository contracts (suki, wadachi, ameno); never punitive.';
    displayName: 'Route-Around Option';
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
      chokepointFinding: $ObjectMetadata.Link<ChokepointFinding, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'optionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContractId'
       */
      contractId: $PropertyDef<'string', 'nullable', 'single'>;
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
      findingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OptionId'
       */
      optionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OptionName'
       */
      optionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PunishmentProhibited'
       */
      punishmentProhibited: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryUrl'
       */
      repositoryUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionSha'
       */
      revisionSha: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Role'
       */
      role: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StructuralRouteAroundOnly'
       */
      structuralRouteAroundOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.RouteAroundOption';
    status: 'ACTIVE';
    titleProperty: 'optionName';
    type: 'object';
    visibility: undefined;
  };
}

export const RouteAroundOption = {
  type: 'object',
  apiName: 'RouteAroundOption',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'optionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RouteAroundOption',
  },
} satisfies RouteAroundOption & { internalDoNotUseMetadata: { rid: string } } as RouteAroundOption;
