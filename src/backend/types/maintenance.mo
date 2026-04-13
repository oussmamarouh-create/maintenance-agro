import Common "common";

module {
  public type MaintenanceFrequency = { #oneTime; #weekly; #monthly; #quarterly; #yearly };
  public type MaintenanceStatus = { #pending; #completed };

  public type MaintenanceTask = {
    id : Common.EntityId;
    equipmentId : Common.EntityId;
    taskDescription : Text;
    dueDate : Common.Timestamp;
    lastCompletedDate : ?Common.Timestamp;
    frequency : MaintenanceFrequency;
    status : MaintenanceStatus;
    createdAt : Common.Timestamp;
  };

  public type CreateMaintenanceTaskRequest = {
    equipmentId : Common.EntityId;
    taskDescription : Text;
    dueDate : Common.Timestamp;
    lastCompletedDate : ?Common.Timestamp;
    frequency : MaintenanceFrequency;
    status : MaintenanceStatus;
  };

  public type UpdateMaintenanceTaskRequest = {
    id : Common.EntityId;
    equipmentId : Common.EntityId;
    taskDescription : Text;
    dueDate : Common.Timestamp;
    lastCompletedDate : ?Common.Timestamp;
    frequency : MaintenanceFrequency;
    status : MaintenanceStatus;
  };
};
