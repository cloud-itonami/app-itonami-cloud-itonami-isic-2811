import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueTypeEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certifyingAuthority: {
      displayName: 'CertifyingAuthority';
      multiplicity: false;
      nullable: false;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceSerial: {
      displayName: 'EvidenceSerial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceVersion: {
      displayName: 'EvidenceVersion';
      multiplicity: false;
      nullable: true;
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuanceTimestamp: {
      displayName: 'IssuanceTimestamp';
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
   * Finalizes and issues a type-evidence document after all fabrication, verification, and screening gates are passed.
   */
  export interface Params {
    readonly certifyingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceSerial: ActionParam.PrimitiveType<'string'>;

    readonly evidenceVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and issues a type-evidence document after all fabrication, verification, and screening gates are passed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueTypeEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueTypeEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and issues a type-evidence document after all fabrication, verification, and screening gates are passed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certifyingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceSerial
 * @param {ActionParam.PrimitiveType<"string">} [evidenceVersion]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueTypeEvidence extends ActionDefinition<issueTypeEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueTypeEvidence';
    description: 'Finalizes and issues a type-evidence document after all fabrication, verification, and screening gates are passed.';
    displayName: 'Issue Type Evidence';
    modifiedEntities: {
      TypeEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: issueTypeEvidence.ParamsDefinition;
    rid: 'ri.action.issue-type-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-type-evidence';

    signatures: issueTypeEvidence.Signatures;
  };
  apiName: 'issueTypeEvidence';
  type: 'action';
  unsanitizedApiName: 'issue-type-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueTypeEvidence: issueTypeEvidence = {
  apiName: 'issueTypeEvidence',
  type: 'action',
  unsanitizedApiName: 'issue-type-evidence',
  osdkMetadata: $osdkMetadata,
};
