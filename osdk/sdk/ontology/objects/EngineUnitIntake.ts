import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TypeRuleVerification } from './TypeRuleVerification.js';
import type { NdtScreening } from './NdtScreening.js';
import type { RobotBlockDispatch } from './RobotBlockDispatch.js';
import type { TypeEvidence } from './TypeEvidence.js';
import type { FabricationPhase } from './FabricationPhase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EngineUnitIntake {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fabricationStage'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'isRobotDispatched'
    | 'massKg'
    | 'unitDesignation'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dispatches: RobotBlockDispatch.ObjectSet;
    readonly evidences: TypeEvidence.ObjectSet;
    readonly phase: $SingleLinkAccessor<FabricationPhase>;
    readonly screenings: NdtScreening.ObjectSet;
    readonly verifications: TypeRuleVerification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FabricationStage'
     */
    readonly fabricationStage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRobotDispatched'
     */
    readonly isRobotDispatched: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MassKg'
     */
    readonly massKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitDesignation'
     */
    readonly unitDesignation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EngineUnitIntake, EngineUnitIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngineUnitIntake.Props = keyof EngineUnitIntake.Props,
  > = $Osdk.Instance<EngineUnitIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngineUnitIntake.Props = keyof EngineUnitIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EngineUnitIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EngineUnitIntake';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EngineUnitIntake.ObjectSet;
    props: EngineUnitIntake.Props;
    linksType: EngineUnitIntake.Links;
    strictProps: EngineUnitIntake.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EngineUnitIntake';
    description: 'A registered engine or turbine unit entering the manufacturing pipeline for fabrication, machining, and class certification.';
    displayName: 'Engine Unit Intake';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      dispatches: $ObjectMetadata.Link<RobotBlockDispatch, true>;
      evidences: $ObjectMetadata.Link<TypeEvidence, true>;
      phase: $ObjectMetadata.Link<FabricationPhase, false>;
      screenings: $ObjectMetadata.Link<NdtScreening, true>;
      verifications: $ObjectMetadata.Link<TypeRuleVerification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FabricationStage'
       */
      fabricationStage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRobotDispatched'
       */
      isRobotDispatched: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MassKg'
       */
      massKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitDesignation'
       */
      unitDesignation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EngineUnitIntake';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EngineUnitIntake = {
  type: 'object',
  apiName: 'EngineUnitIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EngineUnitIntake',
  },
} satisfies EngineUnitIntake & { internalDoNotUseMetadata: { rid: string } } as EngineUnitIntake;
