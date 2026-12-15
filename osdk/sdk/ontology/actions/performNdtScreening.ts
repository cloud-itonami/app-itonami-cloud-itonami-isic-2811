import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performNdtScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isScreeningPassed: {
      displayName: 'IsScreeningPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxDefectDepthMm: {
      displayName: 'MaxDefectDepthMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    screeningMethod: {
      displayName: 'ScreeningMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Initiates non-destructive testing screening for a fabricated unit and captures defect data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isScreeningPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxDefectDepthMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly screeningMethod: ActionParam.PrimitiveType<'string'>;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates non-destructive testing screening for a fabricated unit and captures defect data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performNdtScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performNdtScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates non-destructive testing screening for a fabricated unit and captures defect data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} defectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isScreeningPassed]
 * @param {ActionParam.PrimitiveType<"double">} [maxDefectDepthMm]
 * @param {ActionParam.PrimitiveType<"string">} screeningMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performNdtScreening extends ActionDefinition<performNdtScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performNdtScreening';
    description: 'Initiates non-destructive testing screening for a fabricated unit and captures defect data.';
    displayName: 'Perform NDT Screening';
    modifiedEntities: {
      NdtScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: performNdtScreening.ParamsDefinition;
    rid: 'ri.action.perform-ndt-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-ndt-screening';

    signatures: performNdtScreening.Signatures;
  };
  apiName: 'performNdtScreening';
  type: 'action';
  unsanitizedApiName: 'perform-ndt-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performNdtScreening: performNdtScreening = {
  apiName: 'performNdtScreening',
  type: 'action',
  unsanitizedApiName: 'perform-ndt-screening',
  osdkMetadata: $osdkMetadata,
};
