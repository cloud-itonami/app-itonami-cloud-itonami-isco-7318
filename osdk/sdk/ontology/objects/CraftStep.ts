import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaterialStock } from './MaterialStock.js';
import type { DeliveryOrder } from './DeliveryOrder.js';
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

export namespace CraftStep {
  export type PropertyKeys =
    | 'craftStepId'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedDurationMinutes'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastModifiedAt'
    | 'orderId'
    | 'requiresPhysicalAi'
    | 'sequenceOrder'
    | 'stepName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly consumedMaterials: MaterialStock.ObjectSet;
    readonly supportingOrders: $SingleLinkAccessor<DeliveryOrder>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CraftStepId'
     */
    readonly craftStepId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationMinutes'
     */
    readonly estimatedDurationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresPhysicalAi'
     */
    readonly requiresPhysicalAi: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SequenceOrder'
     */
    readonly sequenceOrder: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StepName'
     */
    readonly stepName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CraftStep, CraftStep.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CraftStep.Props = keyof CraftStep.Props,
  > = $Osdk.Instance<CraftStep, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CraftStep.Props = keyof CraftStep.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CraftStep extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CraftStep';
  primaryKeyApiName: 'craftStepId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CraftStep.ObjectSet;
    props: CraftStep.Props;
    linksType: CraftStep.Links;
    strictProps: CraftStep.StrictProps;
    requiredProps: 'craftStepId';
    apiName: 'CraftStep';
    description: 'A single step in the handicraft production pipeline (e.g., cutting, stitching, finishing) that consumes registered material stock.';
    displayName: 'Craft Step';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      consumedMaterials: $ObjectMetadata.Link<MaterialStock, true>;
      supportingOrders: $ObjectMetadata.Link<DeliveryOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'craftStepId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CraftStepId'
       */
      craftStepId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationMinutes'
       */
      estimatedDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresPhysicalAi'
       */
      requiresPhysicalAi: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SequenceOrder'
       */
      sequenceOrder: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StepName'
       */
      stepName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CraftStep';
    status: 'ACTIVE';
    titleProperty: 'craftStepId';
    type: 'object';
    visibility: undefined;
  };
}

export const CraftStep = {
  type: 'object',
  apiName: 'CraftStep',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'craftStepId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CraftStep',
  },
} satisfies CraftStep & { internalDoNotUseMetadata: { rid: string } } as CraftStep;
