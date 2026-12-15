import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace restockMaterial {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    craftStepId: {
      displayName: 'CraftStepId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRestockedAt: {
      displayName: 'LastRestockedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    materialCategory: {
      displayName: 'MaterialCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    onHandQuantity: {
      displayName: 'OnHandQuantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reorderThreshold: {
      displayName: 'ReorderThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    stockKey: {
      displayName: 'StockKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the on-hand quantity for a material stock entry, recording the restock timestamp and triggering reorder logic if below threshold.
   */
  export interface Params {
    readonly craftStepId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRestockedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly materialCategory: ActionParam.PrimitiveType<'string'>;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly onHandQuantity: ActionParam.PrimitiveType<'double'>;

    readonly reorderThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly stockKey: ActionParam.PrimitiveType<'string'>;

    readonly unitOfMeasure?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the on-hand quantity for a material stock entry, recording the restock timestamp and triggering reorder logic if below threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restockMaterial.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restockMaterial.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the on-hand quantity for a material stock entry, recording the restock timestamp and triggering reorder logic if below threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [craftStepId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestockedAt]
 * @param {ActionParam.PrimitiveType<"string">} materialCategory
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"double">} onHandQuantity
 * @param {ActionParam.PrimitiveType<"double">} [reorderThreshold]
 * @param {ActionParam.PrimitiveType<"string">} stockKey
 * @param {ActionParam.PrimitiveType<"string">} [unitOfMeasure]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface restockMaterial extends ActionDefinition<restockMaterial.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restockMaterial';
    description: 'Updates the on-hand quantity for a material stock entry, recording the restock timestamp and triggering reorder logic if below threshold.';
    displayName: 'Restock Material';
    modifiedEntities: {
      MaterialStock: {
        created: true;
        modified: false;
      };
    };
    parameters: restockMaterial.ParamsDefinition;
    rid: 'ri.action.restock-material';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restock-material';

    signatures: restockMaterial.Signatures;
  };
  apiName: 'restockMaterial';
  type: 'action';
  unsanitizedApiName: 'restock-material';
  osdkMetadata: typeof $osdkMetadata;
}

export const restockMaterial: restockMaterial = {
  apiName: 'restockMaterial',
  type: 'action',
  unsanitizedApiName: 'restock-material',
  osdkMetadata: $osdkMetadata,
};
