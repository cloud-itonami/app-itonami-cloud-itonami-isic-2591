import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateEquipmentStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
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
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentType: {
      displayName: 'EquipmentType';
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
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    location: {
      displayName: 'Location';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    uptimeHours: {
      displayName: 'UptimeHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Change the operational status of a forming equipment record.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastMaintenanceAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly location: ActionParam.PrimitiveType<'string'>;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uptimeHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Change the operational status of a forming equipment record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateEquipmentStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateEquipmentStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Change the operational status of a forming equipment record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenanceAt
 * @param {ActionParam.PrimitiveType<"string">} location
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [uptimeHours]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateEquipmentStatus extends ActionDefinition<updateEquipmentStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateEquipmentStatus';
    description: 'Change the operational status of a forming equipment record.';
    displayName: 'Update Equipment Status';
    modifiedEntities: {
      FormingEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: updateEquipmentStatus.ParamsDefinition;
    rid: 'ri.action.update-equipment-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-equipment-status';

    signatures: updateEquipmentStatus.Signatures;
  };
  apiName: 'updateEquipmentStatus';
  type: 'action';
  unsanitizedApiName: 'update-equipment-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateEquipmentStatus: updateEquipmentStatus = {
  apiName: 'updateEquipmentStatus',
  type: 'action',
  unsanitizedApiName: 'update-equipment-status',
  osdkMetadata: $osdkMetadata,
};
