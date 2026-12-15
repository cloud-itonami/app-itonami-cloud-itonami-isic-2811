export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2811" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-281-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiturbinemanufacture" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2811" as const;
export const ONTOLOGY_DISPLAY_NAME = "Turbine Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2811 engine-unit fabrication covering unit intake, type-rule verification, NDT screening, robot block-dispatch, and type-evidence issuance for community turbine plants." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-turbine-manufacture-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngineUnitIntake": "entityId",
  "TypeRuleVerification": "entityId",
  "NdtScreening": "entityId",
  "RobotBlockDispatch": "entityId",
  "TypeEvidence": "entityId",
  "FabricationPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-engine-unit": {
    "objectType": "EngineUnitIntake",
    "primaryKey": "entityId"
  },
  "verify-type-rules": {
    "objectType": "TypeRuleVerification",
    "primaryKey": "entityId"
  },
  "perform-ndt-screening": {
    "objectType": "NdtScreening",
    "primaryKey": "entityId"
  },
  "dispatch-robot-block": {
    "objectType": "RobotBlockDispatch",
    "primaryKey": "entityId"
  },
  "issue-type-evidence": {
    "objectType": "TypeEvidence",
    "primaryKey": "entityId"
  },
  "advance-fabrication-phase": {
    "objectType": "FabricationPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
