import List "mo:core/List";
import Map "mo:core/Map";
import NotificationTypes "../types/notifications";
import Common "../types/common";
import NotificationLib "../lib/notifications";

mixin (
  notifications : List.List<NotificationTypes.Notification>,
  nextNotificationId : [var Nat],
  workerNotifications : Map.Map<Principal, List.List<NotificationTypes.Notification>>,
) {
  public query ({ caller }) func listNotifications() : async [NotificationTypes.Notification] {
    NotificationLib.listWorkerNotifications(workerNotifications, caller);
  };

  public shared func createNotification(req : NotificationTypes.CreateNotificationRequest) : async NotificationTypes.Notification {
    let id = nextNotificationId[0];
    nextNotificationId[0] += 1;
    NotificationLib.createNotification(notifications, id, req);
  };

  public shared ({ caller }) func markNotificationRead(id : Common.EntityId, isRead : Bool) : async Bool {
    NotificationLib.markWorkerNotificationRead(workerNotifications, caller, id, isRead);
  };

  public shared ({ caller }) func clearAllNotifications() : async () {
    NotificationLib.clearWorkerNotifications(workerNotifications, caller);
  };
};
