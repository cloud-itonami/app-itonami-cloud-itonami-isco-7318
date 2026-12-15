import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeDeliveryOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customerName: {
      displayName: 'CustomerName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dueDate: {
      displayName: 'DueDate';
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
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiredSpecItems: {
      displayName: 'RequiredSpecItems';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalQuantity: {
      displayName: 'TotalQuantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Marks a delivery order as delivered, verifying that the delivered-items set is a superset of the required-spec-items set (partial delivery is not delivery).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerName?: ActionParam.PrimitiveType<'string'> | null;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly requiredSpecItems: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalQuantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a delivery order as delivered, verifying that the delivered-items set is a superset of the required-spec-items set (partial delivery is not delivery).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeDeliveryOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeDeliveryOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a delivery order as delivered, verifying that the delivered-items set is a superset of the required-spec-items set (partial delivery is not delivery).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [customerName]
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} orderDate
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} requiredSpecItems
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"integer">} [totalQuantity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeDeliveryOrder extends ActionDefinition<completeDeliveryOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeDeliveryOrder';
    description: 'Marks a delivery order as delivered, verifying that the delivered-items set is a superset of the required-spec-items set (partial delivery is not delivery).';
    displayName: 'Complete Delivery Order';
    modifiedEntities: {
      DeliveryOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: completeDeliveryOrder.ParamsDefinition;
    rid: 'ri.action.complete-delivery-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-delivery-order';

    signatures: completeDeliveryOrder.Signatures;
  };
  apiName: 'completeDeliveryOrder';
  type: 'action';
  unsanitizedApiName: 'complete-delivery-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeDeliveryOrder: completeDeliveryOrder = {
  apiName: 'completeDeliveryOrder',
  type: 'action',
  unsanitizedApiName: 'complete-delivery-order',
  osdkMetadata: $osdkMetadata,
};
