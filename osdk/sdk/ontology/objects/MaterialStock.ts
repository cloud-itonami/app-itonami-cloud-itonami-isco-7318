import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CraftStep } from './CraftStep.js';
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

export namespace MaterialStock {
  export type PropertyKeys =
    | 'craftStepId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastRestockedAt'
    | 'materialCategory'
    | 'materialName'
    | 'onHandQuantity'
    | 'reorderThreshold'
    | 'stockKey'
    | 'unitOfMeasure'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly consumingSteps: $SingleLinkAccessor<CraftStep>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CraftStepId'
     */
    readonly craftStepId: $PropType['string'] | undefined;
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
     *   display name: 'LastRestockedAt'
     */
    readonly lastRestockedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialCategory'
     */
    readonly materialCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialName'
     */
    readonly materialName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OnHandQuantity'
     */
    readonly onHandQuantity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReorderThreshold'
     */
    readonly reorderThreshold: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StockKey'
     */
    readonly stockKey: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UnitOfMeasure'
     */
    readonly unitOfMeasure: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MaterialStock, MaterialStock.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialStock.Props = keyof MaterialStock.Props,
  > = $Osdk.Instance<MaterialStock, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialStock.Props = keyof MaterialStock.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaterialStock extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaterialStock';
  primaryKeyApiName: 'stockKey';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaterialStock.ObjectSet;
    props: MaterialStock.Props;
    linksType: MaterialStock.Links;
    strictProps: MaterialStock.StrictProps;
    requiredProps: 'stockKey';
    apiName: 'MaterialStock';
    description: 'A registered stock key representing raw or semi-finished material available in the handicraft workshop.';
    displayName: 'Material Stock';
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
      consumingSteps: $ObjectMetadata.Link<CraftStep, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stockKey';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CraftStepId'
       */
      craftStepId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastRestockedAt'
       */
      lastRestockedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialCategory'
       */
      materialCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialName'
       */
      materialName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OnHandQuantity'
       */
      onHandQuantity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReorderThreshold'
       */
      reorderThreshold: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StockKey'
       */
      stockKey: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitOfMeasure'
       */
      unitOfMeasure: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MaterialStock';
    status: 'ACTIVE';
    titleProperty: 'stockKey';
    type: 'object';
    visibility: undefined;
  };
}

export const MaterialStock = {
  type: 'object',
  apiName: 'MaterialStock',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stockKey',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaterialStock',
  },
} satisfies MaterialStock & { internalDoNotUseMetadata: { rid: string } } as MaterialStock;
