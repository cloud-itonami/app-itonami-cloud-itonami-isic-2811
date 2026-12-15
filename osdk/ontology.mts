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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2811 under ADR-2608130100 and ADR-0093.",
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

export const objEngineUnitIntake = defineObject({
  apiName: "EngineUnitIntake",
  displayName: "Engine Unit Intake",
  pluralDisplayName: "Engine Unit Intakes",
  description: "A registered engine or turbine unit entering the manufacturing pipeline for fabrication, machining, and class certification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitDesignation: str(),
    fabricationStage: str(),
    intakeTimestamp: ts(),
    massKg: dbl(),
    isRobotDispatched: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTypeRuleVerification = defineObject({
  apiName: "TypeRuleVerification",
  displayName: "Type-Rule Verification",
  pluralDisplayName: "Type-Rule Verifications",
  description: "Per-jurisdiction type-rules check confirming that a unit design conforms to class-society and regulatory requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    ruleSetVersion: str(),
    verificationTimestamp: ts(),
    complianceScore: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNdtScreening = defineObject({
  apiName: "NdtScreening",
  displayName: "NDT Screening",
  pluralDisplayName: "NDT Screenings",
  description: "Non-destructive testing record capturing defect screening results for a fabricated engine unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningMethod: str(),
    defectCount: int(),
    screeningTimestamp: ts(),
    maxDefectDepthMm: dbl(),
    isScreeningPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotBlockDispatch = defineObject({
  apiName: "RobotBlockDispatch",
  displayName: "Robot Block Dispatch",
  pluralDisplayName: "Robot Block Dispatchs",
  description: "Robotics dispatch record assigning automated machining or assembly blocks to a turbine unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotCellId: str(),
    dispatchTimestamp: ts(),
    cycleTimeMin: int(),
    blockSequence: int(),
    isDispatchComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTypeEvidence = defineObject({
  apiName: "TypeEvidence",
  displayName: "Type Evidence",
  pluralDisplayName: "Type Evidences",
  description: "Final type-evidence document issued after successful fabrication, verification, and screening of an engine unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceSerial: str(),
    issuanceTimestamp: ts(),
    certifyingAuthority: str(),
    evidenceVersion: str(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabricationPhase = defineObject({
  apiName: "FabricationPhase",
  displayName: "Fabrication Phase",
  pluralDisplayName: "Fabrication Phases",
  description: "A named phase in the turbine manufacturing pipeline tracked by the Turbine Governor superstep loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitHasTypeRuleVerification = defineLink({
  apiName: "unitHasTypeRuleVerification",
  one: {
    object: objEngineUnitIntake,
    metadata: {
      apiName: "verifications",
      displayName: "verifications",
      pluralDisplayName: "verifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTypeRuleVerification,
    metadata: {
      apiName: "unit",
      displayName: "unit",
      pluralDisplayName: "unit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasNdtScreening = defineLink({
  apiName: "unitHasNdtScreening",
  one: {
    object: objEngineUnitIntake,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNdtScreening,
    metadata: {
      apiName: "unit",
      displayName: "unit",
      pluralDisplayName: "unit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasRobotBlockDispatch = defineLink({
  apiName: "unitHasRobotBlockDispatch",
  one: {
    object: objEngineUnitIntake,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotBlockDispatch,
    metadata: {
      apiName: "unit",
      displayName: "unit",
      pluralDisplayName: "unit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasTypeEvidence = defineLink({
  apiName: "unitHasTypeEvidence",
  one: {
    object: objEngineUnitIntake,
    metadata: {
      apiName: "evidences",
      displayName: "evidences",
      pluralDisplayName: "evidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTypeEvidence,
    metadata: {
      apiName: "unit",
      displayName: "unit",
      pluralDisplayName: "unit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseContainsUnit = defineLink({
  apiName: "phaseContainsUnit",
  one: {
    object: objFabricationPhase,
    metadata: {
      apiName: "units",
      displayName: "units",
      pluralDisplayName: "units",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineUnitIntake,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEngineUnit = defineCreateObjectAction({
  objectType: objEngineUnitIntake,
  apiName: "register-engine-unit",
  displayName: "Register Engine Unit",
  description: "Registers a new engine or turbine unit into the manufacturing pipeline and assigns a unit designation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitDesignation: reqStr(),
    fabricationStage: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyTypeRules = defineCreateObjectAction({
  objectType: objTypeRuleVerification,
  apiName: "verify-type-rules",
  displayName: "Verify Type Rules",
  description: "Runs per-jurisdiction type-rule verification against a registered engine unit and records compliance results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    ruleSetVersion: reqStr(),
    verificationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformNdtScreening = defineCreateObjectAction({
  objectType: objNdtScreening,
  apiName: "perform-ndt-screening",
  displayName: "Perform NDT Screening",
  description: "Initiates non-destructive testing screening for a fabricated unit and captures defect data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningMethod: reqStr(),
    defectCount: reqInt(),
    screeningTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotBlock = defineCreateObjectAction({
  objectType: objRobotBlockDispatch,
  apiName: "dispatch-robot-block",
  displayName: "Dispatch Robot Block",
  description: "Assigns an automated robot cell to a machining or assembly block for a turbine unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotCellId: reqStr(),
    dispatchTimestamp: reqTs(),
    cycleTimeMin: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueTypeEvidence = defineCreateObjectAction({
  objectType: objTypeEvidence,
  apiName: "issue-type-evidence",
  displayName: "Issue Type Evidence",
  description: "Finalizes and issues a type-evidence document after all fabrication, verification, and screening gates are passed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceSerial: reqStr(),
    issuanceTimestamp: reqTs(),
    certifyingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceFabricationPhase = defineCreateObjectAction({
  objectType: objFabricationPhase,
  apiName: "advance-fabrication-phase",
  displayName: "Advance Fabrication Phase",
  description: "Transitions the turbine manufacturing pipeline to the next fabrication phase via the Turbine Governor superstep.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
