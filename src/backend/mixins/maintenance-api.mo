import List "mo:core/List";
import MaintenanceTypes "../types/maintenance";
import Common "../types/common";
import MaintenanceLib "../lib/maintenance";
import NotificationTypes "../types/notifications";
import NotificationLib "../lib/notifications";

mixin (
  maintenanceTasks : List.List<MaintenanceTypes.MaintenanceTask>,
  nextMaintenanceId : [var Nat],
  notifications : List.List<NotificationTypes.Notification>,
  nextNotificationId : [var Nat],
) {
  public query func listMaintenanceTasks() : async [MaintenanceTypes.MaintenanceTask] {
    MaintenanceLib.listMaintenanceTasks(maintenanceTasks);
  };

  public query func getMaintenanceTask(id : Common.EntityId) : async ?MaintenanceTypes.MaintenanceTask {
    MaintenanceLib.getMaintenanceTask(maintenanceTasks, id);
  };

  public shared func createMaintenanceTask(req : MaintenanceTypes.CreateMaintenanceTaskRequest) : async MaintenanceTypes.MaintenanceTask {
    let id = nextMaintenanceId[0];
    nextMaintenanceId[0] += 1;
    let task = MaintenanceLib.createMaintenanceTask(maintenanceTasks, id, req);
    // Auto-generate maintenance reminder notification
    let notifId = nextNotificationId[0];
    nextNotificationId[0] += 1;
    ignore NotificationLib.createNotification(
      notifications,
      notifId,
      {
        notifType = #maintenanceReminder;
        title = "Rappel maintenance";
        message = "Nouvelle tâche de maintenance créée : " # req.taskDescription;
      },
    );
    task;
  };

  public shared func updateMaintenanceTask(req : MaintenanceTypes.UpdateMaintenanceTaskRequest) : async ?MaintenanceTypes.MaintenanceTask {
    MaintenanceLib.updateMaintenanceTask(maintenanceTasks, req);
  };

  public shared func deleteMaintenanceTask(id : Common.EntityId) : async Bool {
    MaintenanceLib.deleteMaintenanceTask(maintenanceTasks, id);
  };
};
