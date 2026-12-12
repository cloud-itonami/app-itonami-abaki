import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CoverageRegion } from './CoverageRegion.js';
import type { ChokepointFinding } from './ChokepointFinding.js';
import type { AbakiGatePolicy } from './AbakiGatePolicy.js';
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

export namespace MarketCase {
  export type PropertyKeys =
    | 'authority'
    | 'caseId'
    | 'caseLegalId'
    | 'claimCount'
    | 'classification'
    | 'decisionDate'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'entityCount'
    | 'executionMode'
    | 'finality'
    | 'geographicScope'
    | 'industryCode'
    | 'inputSha256'
    | 'marketName'
    | 'period'
    | 'policyId'
    | 'regionCode'
    | 'reviewAfterDays'
    | 'reviewedOn'
    | 'sharesComplete'
    | 'sourceCount'
    | 'status'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly chokepointFindings: ChokepointFinding.ObjectSet;
    readonly coverageRegion: $SingleLinkAccessor<CoverageRegion>;
    readonly gatePolicy: $SingleLinkAccessor<AbakiGatePolicy>;
    readonly observationRuns: ObservationRun.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Authority'
     */
    readonly authority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CaseLegalId'
     */
    readonly caseLegalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimCount'
     */
    readonly claimCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Classification'
     */
    readonly classification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionDate'
     */
    readonly decisionDate: $PropType['string'] | undefined;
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
     *   display name: 'EntityCount'
     */
    readonly entityCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Finality'
     */
    readonly finality: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeographicScope'
     */
    readonly geographicScope: $PropType['string'] | undefined;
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
     *   display name: 'Period'
     */
    readonly period: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewAfterDays'
     */
    readonly reviewAfterDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewedOn'
     */
    readonly reviewedOn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SharesComplete'
     */
    readonly sharesComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCount'
     */
    readonly sourceCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MarketCase, MarketCase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketCase.Props = keyof MarketCase.Props,
  > = $Osdk.Instance<MarketCase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketCase.Props = keyof MarketCase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketCase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketCase';
  primaryKeyApiName: 'caseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketCase.ObjectSet;
    props: MarketCase.Props;
    linksType: MarketCase.Links;
    strictProps: MarketCase.StrictProps;
    requiredProps: 'caseId';
    apiName: 'MarketCase';
    description: 'Evidence-linked monopoly or oligopoly market case from evidence/cases/*.json scoped by region, industry, and period.';
    displayName: 'Market Case';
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
      chokepointFindings: $ObjectMetadata.Link<ChokepointFinding, true>;
      coverageRegion: $ObjectMetadata.Link<CoverageRegion, false>;
      gatePolicy: $ObjectMetadata.Link<AbakiGatePolicy, false>;
      observationRuns: $ObjectMetadata.Link<ObservationRun, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'caseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Authority'
       */
      authority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseLegalId'
       */
      caseLegalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimCount'
       */
      claimCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Classification'
       */
      classification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionDate'
       */
      decisionDate: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityCount'
       */
      entityCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Finality'
       */
      finality: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeographicScope'
       */
      geographicScope: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Period'
       */
      period: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewAfterDays'
       */
      reviewAfterDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewedOn'
       */
      reviewedOn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SharesComplete'
       */
      sharesComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCount'
       */
      sourceCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MarketCase';
    status: 'ACTIVE';
    titleProperty: 'marketName';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketCase = {
  type: 'object',
  apiName: 'MarketCase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'caseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketCase',
  },
} satisfies MarketCase & { internalDoNotUseMetadata: { rid: string } } as MarketCase;
