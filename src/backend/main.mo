import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import EquipmentTypes "types/equipment";
import BookingTypes "types/bookings";
import MaintenanceTypes "types/maintenance";
import NotificationTypes "types/notifications";
import UserTypes "types/users";
import SocialTypes "types/social";
import MachineTypes "types/machines";
import EquipmentApi "mixins/equipment-api";
import BookingsApi "mixins/bookings-api";
import MaintenanceApi "mixins/maintenance-api";
import NotificationsApi "mixins/notifications-api";
import DashboardApi "mixins/dashboard-api";
import UsersApi "mixins/users-api";
import AdminApi "mixins/admin-api";
import SocialApi "mixins/social-api";
import MessagesApi "mixins/messages-api";
import MachinesApi "mixins/machines-api";
import EquipmentLib "lib/equipment";
import BookingLib "lib/bookings";
import MaintenanceLib "lib/maintenance";
import NotificationLib "lib/notifications";



actor {
  let equipment = List.empty<EquipmentTypes.Equipment>();
  let nextEquipmentId = [var 1 : Nat];

  let bookings = List.empty<BookingTypes.Booking>();
  let nextBookingId = [var 1 : Nat];

  let maintenanceTasks = List.empty<MaintenanceTypes.MaintenanceTask>();
  let nextMaintenanceId = [var 1 : Nat];

  let notifications = List.empty<NotificationTypes.Notification>();
  let nextNotificationId = [var 1 : Nat];

  let workers = List.empty<UserTypes.Worker>();
  let admins = List.empty<Principal>();

  // Per-worker personalized notifications (keyed by Principal)
  let workerNotifications = Map.empty<Principal, List.List<NotificationTypes.Notification>>();

  // Social state
  let posts = List.empty<SocialTypes.Post>();
  let nextPostId = [var 1 : Nat];
  let likes = List.empty<SocialTypes.Like>();
  let comments = List.empty<SocialTypes.Comment>();
  let nextCommentId = [var 1 : Nat];
  let follows = List.empty<SocialTypes.Follow>();
  let messages = List.empty<SocialTypes.Message>();
  let nextMessageId = [var 1 : Nat];

  // Seed sample data on first run
  do {
    let eqCount = EquipmentLib.seedEquipment(equipment, nextEquipmentId[0]);
    nextEquipmentId[0] += eqCount;

    let bkCount = BookingLib.seedBookings(bookings, nextBookingId[0], 1);
    nextBookingId[0] += bkCount;

    let mtCount = MaintenanceLib.seedMaintenanceTasks(maintenanceTasks, nextMaintenanceId[0], 1);
    nextMaintenanceId[0] += mtCount;

    let ntCount = NotificationLib.seedNotifications(notifications, nextNotificationId[0], 1);
    nextNotificationId[0] += ntCount;
  };

  include EquipmentApi(equipment, nextEquipmentId);
  include BookingsApi(bookings, nextBookingId, notifications, nextNotificationId, workers);
  include MaintenanceApi(maintenanceTasks, nextMaintenanceId, notifications, nextNotificationId);
  include NotificationsApi(notifications, nextNotificationId, workerNotifications);
  include DashboardApi(equipment, bookings, maintenanceTasks);
  include UsersApi(workers);
  include AdminApi(admins, workers, equipment, bookings, notifications, nextNotificationId, workerNotifications);
  include SocialApi(posts, nextPostId, likes, comments, nextCommentId, follows, workers, notifications, nextNotificationId);
  include MessagesApi(messages, nextMessageId, workers, notifications, nextNotificationId);

  // Machines state
  let machines = List.empty<MachineTypes.Machine>();
  let machineDocuments = List.empty<MachineTypes.MachineDocument>();
  let nextMachineId = [var 1 : Nat];
  let nextDocumentId = [var 1 : Nat];

  include MachinesApi(admins, workers, machines, machineDocuments, nextMachineId, nextDocumentId);
};
