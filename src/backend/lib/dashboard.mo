import List "mo:core/List";
import Int "mo:core/Int";
import EquipmentTypes "../types/equipment";
import BookingTypes "../types/bookings";
import MaintenanceTypes "../types/maintenance";
import DashboardTypes "../types/dashboard";

module {
  public func getStats(
    equipment : List.List<EquipmentTypes.Equipment>,
    bookings : List.List<BookingTypes.Booking>,
    tasks : List.List<MaintenanceTypes.MaintenanceTask>,
  ) : DashboardTypes.DashboardStats {
    let totalEquipment = equipment.size();
    let activeBookings = bookings.foldLeft(0, func(acc : Nat, b : BookingTypes.Booking) : Nat {
      switch (b.status) {
        case (#confirmed or #pending) { acc + 1 };
        case (_) { acc };
      };
    });
    let pendingMaintenance = tasks.foldLeft(0, func(acc : Nat, t : MaintenanceTypes.MaintenanceTask) : Nat {
      switch (t.status) {
        case (#pending) { acc + 1 };
        case (_) { acc };
      };
    });
    { totalEquipment; activeBookings; pendingMaintenance };
  };

  public func getRecentActivity(
    equipment : List.List<EquipmentTypes.Equipment>,
    bookings : List.List<BookingTypes.Booking>,
  ) : [DashboardTypes.RecentActivity] {
    let equipActivities = equipment.map<EquipmentTypes.Equipment, DashboardTypes.RecentActivity>(func(e) {
      {
        id = e.id;
        kind = #equipment;
        description = "Équipement ajouté : " # e.name;
        timestamp = e.createdAt;
      };
    });
    let bookingActivities = bookings.map<BookingTypes.Booking, DashboardTypes.RecentActivity>(func(b) {
      {
        id = b.id;
        kind = #booking;
        description = "Réservation créée pour l'équipement #" # debug_show(b.equipmentId);
        timestamp = b.createdAt;
      };
    });
    let combined = equipActivities.toArray().concat(bookingActivities.toArray());
    let sorted = combined.sort(func(a, b) {
      Int.compare(b.timestamp, a.timestamp) // descending
    });
    let takeCount = if (sorted.size() < 5) { sorted.size() } else { 5 };
    sorted.sliceToArray(0, takeCount);
  };
};
