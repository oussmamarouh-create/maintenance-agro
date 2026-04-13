import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/notifications";
import Common "../types/common";

module {
  public func listNotifications(notifications : List.List<Types.Notification>) : [Types.Notification] {
    notifications.toArray();
  };

  public func listWorkerNotifications(
    workerNotifications : Map.Map<Principal, List.List<Types.Notification>>,
    caller : Principal,
  ) : [Types.Notification] {
    switch (workerNotifications.get(caller)) {
      case (?list) list.toArray();
      case null [];
    };
  };

  public func createNotification(
    notifications : List.List<Types.Notification>,
    id : Common.EntityId,
    req : Types.CreateNotificationRequest,
  ) : Types.Notification {
    let item : Types.Notification = {
      id;
      recipientId = null;
      notifType = req.notifType;
      title = req.title;
      message = req.message;
      timestamp = Time.now();
      isRead = false;
    };
    notifications.add(item);
    item;
  };

  public func createWorkerNotification(
    workerNotifications : Map.Map<Principal, List.List<Types.Notification>>,
    workerId : Principal,
    id : Common.EntityId,
    req : Types.CreateNotificationRequest,
  ) : Types.Notification {
    let item : Types.Notification = {
      id;
      recipientId = null;
      notifType = req.notifType;
      title = req.title;
      message = req.message;
      timestamp = Time.now();
      isRead = false;
    };
    switch (workerNotifications.get(workerId)) {
      case (?list) list.add(item);
      case null {
        let list = List.empty<Types.Notification>();
        list.add(item);
        workerNotifications.add(workerId, list);
      };
    };
    item;
  };

  public func markRead(notifications : List.List<Types.Notification>, id : Common.EntityId, isRead : Bool) : Bool {
    var found = false;
    notifications.mapInPlace(func(n) {
      if (n.id == id) {
        found := true;
        { n with isRead };
      } else { n };
    });
    found;
  };

  public func markWorkerNotificationRead(
    workerNotifications : Map.Map<Principal, List.List<Types.Notification>>,
    caller : Principal,
    id : Common.EntityId,
    isRead : Bool,
  ) : Bool {
    switch (workerNotifications.get(caller)) {
      case (?list) {
        var found = false;
        list.mapInPlace(func(n) {
          if (n.id == id) {
            found := true;
            { n with isRead };
          } else { n };
        });
        found;
      };
      case null false;
    };
  };

  public func clearAll(notifications : List.List<Types.Notification>) : () {
    notifications.clear();
  };

  public func clearWorkerNotifications(
    workerNotifications : Map.Map<Principal, List.List<Types.Notification>>,
    caller : Principal,
  ) : () {
    switch (workerNotifications.get(caller)) {
      case (?list) list.clear();
      case null {};
    };
  };

  public func seedNotifications(
    notifications : List.List<Types.Notification>,
    startId : Common.EntityId,
    _equipStartId : Common.EntityId,
  ) : Nat {
    let now = Time.now();
    let items : [Types.Notification] = [
      {
        id = startId;
        recipientId = null;
        notifType = #maintenanceReminder;
        title = "Rappel maintenance";
        message = "Révision annuelle du pulvérisateur prévue dans 3 jours";
        timestamp = now;
        isRead = false;
      },
      {
        id = startId + 1;
        recipientId = null;
        notifType = #bookingApproaching;
        title = "Réservation imminente";
        message = "Réservation du tracteur John Deere commence dans 2 jours";
        timestamp = now;
        isRead = false;
      },
      {
        id = startId + 2;
        recipientId = null;
        notifType = #maintenanceReminder;
        title = "Rappel maintenance";
        message = "Vidange moteur du tracteur prévue dans 14 jours";
        timestamp = now;
        isRead = true;
      },
      {
        id = startId + 3;
        recipientId = null;
        notifType = #bookingApproaching;
        title = "Confirmation requise";
        message = "Réservation de la moissonneuse en attente de confirmation";
        timestamp = now;
        isRead = false;
      },
    ];
    for (item in items.values()) { notifications.add(item) };
    items.size();
  };
};
