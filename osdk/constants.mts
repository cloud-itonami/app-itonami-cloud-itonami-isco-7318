export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7318" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-731-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.textileleatherhandicraftgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7318" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-7318 Handicraft Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governance ontology for ISCO-08 occupation 7318 (Handicraft Workers in Textile, Leather and Related Materials), modeling craft steps, material stock, delivery orders, and the governor pipeline that ga" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/textile-leather-handicraft-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CraftStep": "craftStepId",
  "MaterialStock": "stockKey",
  "DeliveryOrder": "orderId",
  "GovernorDecision": "decisionId",
  "PhysicalAiTask": "taskId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "dispatch-physical-ai-task": {
    "objectType": "PhysicalAiTask",
    "primaryKey": "taskId"
  },
  "restock-material": {
    "objectType": "MaterialStock",
    "primaryKey": "stockKey"
  },
  "complete-delivery-order": {
    "objectType": "DeliveryOrder",
    "primaryKey": "orderId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
