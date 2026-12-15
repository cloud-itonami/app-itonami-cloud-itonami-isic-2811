import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEngineUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fabricationStage: {
      displayName: 'FabricationStage';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isRobotDispatched: {
      displayName: 'IsRobotDispatched';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    massKg: {
      displayName: 'MassKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    unitDesignation: {
      displayName: 'UnitDesignation';
      multiplicity: false;
      nullable: false;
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
   * Registers a new engine or turbine unit into the manufacturing pipeline and assigns a unit designation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fabricationStage: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isRobotDispatched?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly massKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly unitDesignation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new engine or turbine unit into the manufacturing pipeline and assigns a unit designation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEngineUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEngineUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new engine or turbine unit into the manufacturing pipeline and assigns a unit designation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fabricationStage
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isRobotDispatched]
 * @param {ActionParam.PrimitiveType<"double">} [massKg]
 * @param {ActionParam.PrimitiveType<"string">} unitDesignation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEngineUnit extends ActionDefinition<registerEngineUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEngineUnit';
    description: 'Registers a new engine or turbine unit into the manufacturing pipeline and assigns a unit designation.';
    displayName: 'Register Engine Unit';
    modifiedEntities: {
      EngineUnitIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEngineUnit.ParamsDefinition;
    rid: 'ri.action.register-engine-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-engine-unit';

    signatures: registerEngineUnit.Signatures;
  };
  apiName: 'registerEngineUnit';
  type: 'action';
  unsanitizedApiName: 'register-engine-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEngineUnit: registerEngineUnit = {
  apiName: 'registerEngineUnit',
  type: 'action',
  unsanitizedApiName: 'register-engine-unit',
  osdkMetadata: $osdkMetadata,
};
