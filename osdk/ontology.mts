import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7318 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCraftStep = defineObject({
  apiName: "CraftStep",
  displayName: "Craft Step",
  pluralDisplayName: "Craft Steps",
  description: "A single step in the handicraft production pipeline (e.g., cutting, stitching, finishing) that consumes registered material stock.",
  primaryKeyPropertyApiName: "craftStepId",
  titlePropertyApiName: "craftStepId",
  implementsInterfaces: interfaceMapping,
  properties: {
    craftStepId: str(),
    stepName: str(),
    sequenceOrder: int(),
    estimatedDurationMinutes: int(),
    requiresPhysicalAi: bool(),
    lastModifiedAt: ts(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialStock = defineObject({
  apiName: "MaterialStock",
  displayName: "Material Stock",
  pluralDisplayName: "Material Stocks",
  description: "A registered stock key representing raw or semi-finished material available in the handicraft workshop.",
  primaryKeyPropertyApiName: "stockKey",
  titlePropertyApiName: "stockKey",
  implementsInterfaces: interfaceMapping,
  properties: {
    stockKey: str(),
    materialName: str(),
    materialCategory: str(),
    onHandQuantity: dbl(),
    unitOfMeasure: str(),
    reorderThreshold: dbl(),
    lastRestockedAt: ts(),
    craftStepId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryOrder = defineObject({
  apiName: "DeliveryOrder",
  displayName: "Delivery Order",
  pluralDisplayName: "Delivery Orders",
  description: "A customer order specifying required-spec-items that must be fully satisfied before delivery is accepted.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    orderDate: ts(),
    dueDate: ts(),
    requiredSpecItems: str(),
    totalQuantity: int(),
    status: str(),
    customerName: str(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the TextileLeatherHandicraftGovernor StateGraph node, gating whether physical-AI execution is permitted.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    graphState: str(),
    approvalRequired: bool(),
    decisionTimestamp: ts(),
    invariantViolations: str(),
    approverId: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalAiTask = defineObject({
  apiName: "PhysicalAiTask",
  displayName: "Physical AI Task",
  pluralDisplayName: "Physical AI Tasks",
  description: "A hardware execution task dispatched to the material-handling robot, gated by governor approval.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    robotId: str(),
    taskType: str(),
    dispatchedAt: ts(),
    completedAt: ts(),
    executionStatus: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing governance events, approvals, and invariant checks for traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCraftStepConsumesMaterial = defineLink({
  apiName: "craftStepConsumesMaterial",
  one: {
    object: objCraftStep,
    metadata: {
      apiName: "consumedMaterials",
      displayName: "consumedMaterials",
      pluralDisplayName: "consumedMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialStock,
    metadata: {
      apiName: "consumingSteps",
      displayName: "consumingSteps",
      pluralDisplayName: "consumingSteps",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "craftStepId",
});

export const linkDeliveryOrderRequiresCraftSteps = defineLink({
  apiName: "deliveryOrderRequiresCraftSteps",
  one: {
    object: objDeliveryOrder,
    metadata: {
      apiName: "requiredCraftSteps",
      displayName: "requiredCraftSteps",
      pluralDisplayName: "requiredCraftSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraftStep,
    metadata: {
      apiName: "supportingOrders",
      displayName: "supportingOrders",
      pluralDisplayName: "supportingOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkGovernorDecisionGatesTask = defineLink({
  apiName: "governorDecisionGatesTask",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "gatedTasks",
      displayName: "gatedTasks",
      pluralDisplayName: "gatedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalAiTask,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkAuditLedgerRecordsDecision = defineLink({
  apiName: "auditLedgerRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedDecisions",
      displayName: "recordedDecisions",
      pluralDisplayName: "recordedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkPhysicalAiTaskExecutedForOrder = defineLink({
  apiName: "physicalAiTaskExecutedForOrder",
  one: {
    object: objPhysicalAiTask,
    metadata: {
      apiName: "executedOrders",
      displayName: "executedOrders",
      pluralDisplayName: "executedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryOrder,
    metadata: {
      apiName: "executingTasks",
      displayName: "executingTasks",
      pluralDisplayName: "executingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records human approval for a governor decision, transitioning the StateGraph from hold to commit state and enabling physical-AI task dispatch.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    graphState: reqStr(),
    approvalRequired: reqBool(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchPhysicalAiTask = defineCreateObjectAction({
  objectType: objPhysicalAiTask,
  apiName: "dispatch-physical-ai-task",
  displayName: "Dispatch Physical AI Task",
  description: "Queues a physical-AI task for robot execution, only permitted when the associated governor decision has been approved and material stock ceiling is satisfied.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    robotId: reqStr(),
    taskType: reqStr(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestockMaterial = defineCreateObjectAction({
  objectType: objMaterialStock,
  apiName: "restock-material",
  displayName: "Restock Material",
  description: "Updates the on-hand quantity for a material stock entry, recording the restock timestamp and triggering reorder logic if below threshold.",
  status: "active",
  parameterConfiguration: {
    stockKey: reqStr(),
    materialName: reqStr(),
    materialCategory: reqStr(),
    onHandQuantity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteDeliveryOrder = defineCreateObjectAction({
  objectType: objDeliveryOrder,
  apiName: "complete-delivery-order",
  displayName: "Complete Delivery Order",
  description: "Marks a delivery order as delivered, verifying that the delivered-items set is a superset of the required-spec-items set (partial delivery is not delivery).",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    orderDate: reqTs(),
    dueDate: reqTs(),
    requiredSpecItems: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit ledger entry capturing a governance event with payload hash for integrity verification.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
