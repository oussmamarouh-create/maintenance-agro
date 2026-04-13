import List "mo:core/List";
import EquipmentTypes "../types/equipment";
import BookingTypes "../types/bookings";
import MaintenanceTypes "../types/maintenance";
import DashboardTypes "../types/dashboard";
import DashboardLib "../lib/dashboard";

mixin (
  equipment : List.List<EquipmentTypes.Equipment>,
  bookings : List.List<BookingTypes.Booking>,
  maintenanceTasks : List.List<MaintenanceTypes.MaintenanceTask>,
) {
  public query func getDashboardStats() : async DashboardTypes.DashboardStats {
    DashboardLib.getStats(equipment, bookings, maintenanceTasks);
  };

  public query func getRecentActivity() : async [DashboardTypes.RecentActivity] {
    DashboardLib.getRecentActivity(equipment, bookings);
  };
};
