import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import EquipmentTypes "../types/equipment";
import BookingTypes "../types/bookings";
import NotificationTypes "../types/notifications";
import UserTypes "../types/users";
import EquipmentLib "../lib/equipment";
import BookingLib "../lib/bookings";
import NotificationLib "../lib/notifications";
import UserLib "../lib/users";
import Common "../types/common";

mixin (
  admins : List.List<Principal>,
  workers : List.List<UserTypes.Worker>,
  equipment : List.List<EquipmentTypes.Equipment>,
  bookings : List.List<BookingTypes.Booking>,
  notifications : List.List<NotificationTypes.Notification>,
  nextNotificationId : [var Nat],
  workerNotifications : Map.Map<Principal, List.List<NotificationTypes.Notification>>,
) {
  func requireAdmin(caller : Principal) {
    if (not admins.any(func(a) { a == caller })) {
      Runtime.trap("Accès refusé : rôle administrateur requis");
    };
  };

  func addNotifForWorker(workerId : Principal, message : Text) {
    let notifId = nextNotificationId[0];
    nextNotificationId[0] += 1;
    ignore NotificationLib.createWorkerNotification(workerNotifications, workerId, notifId, { notifType = #systemAlert; title = "Notification système"; message });
  };

  func addNotif(message : Text) {
    let notifId = nextNotificationId[0];
    nextNotificationId[0] += 1;
    ignore NotificationLib.createNotification(notifications, notifId, { notifType = #systemAlert; title = "Notification système"; message });
  };

  func forceEquipmentStatus(equipmentId : Common.EntityId, status : EquipmentTypes.EquipmentStatus) : ?EquipmentTypes.Equipment {
    switch (EquipmentLib.getEquipment(equipment, equipmentId)) {
      case null { null };
      case (?e) {
        let req : EquipmentTypes.UpdateEquipmentRequest = {
          id = equipmentId;
          name = e.name;
          category = e.category;
          status;
          description = e.description;
          imageUrl = e.imageUrl;
        };
        EquipmentLib.updateEquipment(equipment, req);
      };
    };
  };

  // ── Admin management ────────────────────────────────────────────────────

  public shared ({ caller }) func addAdmin(principal : Principal) : async () {
    requireAdmin(caller);
    if (not admins.any(func(a) { a == principal })) {
      admins.add(principal);
    };
  };

  public query ({ caller }) func isAdmin() : async Bool {
    admins.any(func(a) { a == caller });
  };

  // ── Worker approval workflow ─────────────────────────────────────────────

  public shared ({ caller }) func listPendingWorkers() : async [UserTypes.Worker] {
    requireAdmin(caller);
    UserLib.listPendingWorkers(workers);
  };

  public shared ({ caller }) func listAllWorkers() : async [UserTypes.Worker] {
    requireAdmin(caller);
    UserLib.listAllWorkers(workers);
  };

  public shared ({ caller }) func approveWorker(workerId : Principal) : async ?UserTypes.Worker {
    requireAdmin(caller);
    let result = UserLib.approveWorker(workers, workerId);
    let workerName = UserLib.getWorkerName(workers, workerId);
    addNotifForWorker(workerId, "Bonjour " # workerName # ", votre compte a été approuvé. Bienvenue!");
    result;
  };

  public shared ({ caller }) func rejectWorker(workerId : Principal) : async ?UserTypes.Worker {
    requireAdmin(caller);
    let result = UserLib.rejectWorker(workers, workerId);
    let workerName = UserLib.getWorkerName(workers, workerId);
    addNotifForWorker(workerId, "Bonjour " # workerName # ", votre demande d'inscription a été refusée.");
    result;
  };

  // ── Worker profile management (admin) ───────────────────────────────────

  public shared ({ caller }) func adminUpdateWorkerProfile(workerId : Principal, req : UserTypes.UpdateWorkerProfileRequest) : async UserTypes.UpdateWorkerProfileResult {
    requireAdmin(caller);
    UserLib.updateWorkerProfile(workers, workerId, req);
  };

  // ── Equipment checkout control ───────────────────────────────────────────

  public shared ({ caller }) func adminForceCheckout(equipmentId : Common.EntityId, workerId : Principal) : async ?EquipmentTypes.Equipment {
    requireAdmin(caller);
    let result = forceEquipmentStatus(equipmentId, #checkedOut);
    addNotif("Sortie forcée de l'équipement #" # debug_show(equipmentId) # " pour " # workerId.toText());
    result;
  };

  public shared ({ caller }) func adminForceReturn(equipmentId : Common.EntityId) : async ?EquipmentTypes.Equipment {
    requireAdmin(caller);
    let result = forceEquipmentStatus(equipmentId, #available);
    addNotif("Retour forcé de l'équipement #" # debug_show(equipmentId));
    result;
  };

  // ── Booking management ───────────────────────────────────────────────────

  public shared ({ caller }) func listAllRequests() : async [BookingTypes.Booking] {
    requireAdmin(caller);
    BookingLib.listBookings(bookings);
  };

  public shared ({ caller }) func adminUpdateBookingStatus(id : Common.EntityId, workerId : Principal, status : BookingTypes.BookingStatus) : async ?BookingTypes.Booking {
    requireAdmin(caller);
    let result = BookingLib.updateBookingStatus(bookings, id, status);
    let workerName = UserLib.getWorkerName(workers, workerId);
    addNotifForWorker(workerId, "Bonjour " # workerName # ", votre réservation a été mise à jour.");
    result;
  };
};
