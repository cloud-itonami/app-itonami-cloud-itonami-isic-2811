import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRobotBlock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockSequence: {
      displayName: 'BlockSequence';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cycleTimeMin: {
      displayName: 'CycleTimeMin';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDispatchComplete: {
      displayName: 'IsDispatchComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotCellId: {
      displayName: 'RobotCellId';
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
   * Assigns an automated robot cell to a machining or assembly block for a turbine unit.
   */
  export interface Params {
    readonly blockSequence?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleTimeMin: ActionParam.PrimitiveType<'integer'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDispatchComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotCellId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns an automated robot cell to a machining or assembly block for a turbine unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRobotBlock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRobotBlock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns an automated robot cell to a machining or assembly block for a turbine unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [blockSequence]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cycleTimeMin
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDispatchComplete]
 * @param {ActionParam.PrimitiveType<"string">} robotCellId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRobotBlock extends ActionDefinition<dispatchRobotBlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRobotBlock';
    description: 'Assigns an automated robot cell to a machining or assembly block for a turbine unit.';
    displayName: 'Dispatch Robot Block';
    modifiedEntities: {
      RobotBlockDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRobotBlock.ParamsDefinition;
    rid: 'ri.action.dispatch-robot-block';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-robot-block';

    signatures: dispatchRobotBlock.Signatures;
  };
  apiName: 'dispatchRobotBlock';
  type: 'action';
  unsanitizedApiName: 'dispatch-robot-block';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRobotBlock: dispatchRobotBlock = {
  apiName: 'dispatchRobotBlock',
  type: 'action',
  unsanitizedApiName: 'dispatch-robot-block',
  osdkMetadata: $osdkMetadata,
};
