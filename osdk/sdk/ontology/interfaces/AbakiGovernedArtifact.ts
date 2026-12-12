import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

import type {
  InterfaceDefinition as $InterfaceDefinition,
  InterfaceMetadata as $InterfaceMetadata,
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export type OsdkObjectLinks$AbakiGovernedArtifact = {};

export namespace AbakiGovernedArtifact {
  export type PropertyKeys = 'egressPermitted' | 'executionMode' | 'status' | 'validationDigest';

  export interface Props {
    /**
     *   display name: 'Egress Permitted',
     *
     *   description: Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   display name: 'Execution Mode',
     *
     *   description: Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   display name: 'Governance Status',
     *
     *   description: Fail-closed OSDK governance status.
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   display name: 'Validation Digest',
     *
     *   description: Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AbakiGovernedArtifact, AbakiGovernedArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AbakiGovernedArtifact.Props = keyof AbakiGovernedArtifact.Props,
  > = $Osdk.Instance<AbakiGovernedArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AbakiGovernedArtifact.Props = keyof AbakiGovernedArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AbakiGovernedArtifact extends $InterfaceDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'interface';
  apiName: 'AbakiGovernedArtifact';
  __DefinitionMetadata?: {
    objectSet: AbakiGovernedArtifact.ObjectSet;
    props: AbakiGovernedArtifact.Props;
    linksType: OsdkObjectLinks$AbakiGovernedArtifact;
    strictProps: AbakiGovernedArtifact.StrictProps;
    apiName: 'AbakiGovernedArtifact';
    description: "Common interface for network-awai/app-itonami-abaki objects governed under Green-Cross (ADR-2608130100), Credential Cards (ADR-0093), and Abaki's 5 manifest gates.";
    displayName: 'Abaki Governed Artifact';
    implementedBy: [];
    implements: [];
    links: {};
    properties: {
      /**
       *   display name: 'Egress Permitted',
       *
       *   description: Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   display name: 'Execution Mode',
       *
       *   description: Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Governance Status',
       *
       *   description: Fail-closed OSDK governance status.
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Validation Digest',
       *
       *   description: Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.interface.AbakiGovernedArtifact';
    type: 'interface';
  };
}

export const AbakiGovernedArtifact = {
  type: 'interface',
  apiName: 'AbakiGovernedArtifact',
  osdkMetadata: $osdkMetadata,
  internalDoNotUseMetadata: {
    rid: 'ri.interface.AbakiGovernedArtifact',
  },
} satisfies AbakiGovernedArtifact & { internalDoNotUseMetadata: { rid: string } } as AbakiGovernedArtifact;
