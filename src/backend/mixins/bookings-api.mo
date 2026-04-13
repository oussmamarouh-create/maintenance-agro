import List "mo:core/List";
import BookingTypes "../types/bookings";
import Common "../types/common";
import BookingLib "../lib/bookings";
import NotificationTypes "../types/notifications";
import NotificationLib "../lib/notifications";
import UserTypes "../types/users";
import UserLib "../lib/users";

mixin (
  bookings : List.List<BookingTypes.Booking>,
  nextBookingId : [var Nat],
  notifications : List.List<NotificationTypes.Notification>,
  nextNotificationId : [var Nat],
  workers : List.List<UserTypes.Worker>,
) {
  public query func listBookings() : async [BookingTypes.Booking] {
    BookingLib.listBookings(bookings);
  };

  public query func getBooking(id : Common.EntityId) : async ?BookingTypes.Booking {
    BookingLib.getBooking(bookings, id);
  };

  public shared ({ caller }) func createBooking(req : BookingTypes.CreateBookingRequest) : async BookingTypes.Booking {
    let id = nextBookingId[0];
    nextBookingId[0] += 1;
    let workerName = UserLib.getWorkerName(workers, caller);
    let booking = BookingLib.createBooking(bookings, id, caller, workerName, req);
    // Auto-generate booking approaching notification
    let notifId = nextNotificationId[0];
    nextNotificationId[0] += 1;
    ignore NotificationLib.createNotification(
      notifications,
      notifId,
      {
        notifType = #bookingApproaching;
        title = "Réservation";
        message = "Nouvelle réservation créée pour l'équipement #" # debug_show(req.equipmentId);
      },
    );
    booking;
  };

  public shared func updateBooking(req : BookingTypes.UpdateBookingRequest) : async ?BookingTypes.Booking {
    BookingLib.updateBooking(bookings, req);
  };

  public shared func deleteBooking(id : Common.EntityId) : async Bool {
    BookingLib.deleteBooking(bookings, id);
  };
};
