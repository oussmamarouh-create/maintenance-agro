import Common "common";

module {
  public type DashboardStats = {
    totalEquipment : Nat;
    activeBookings : Nat;
    pendingMaintenance : Nat;
  };

  public type ActivityKind = { #equipment; #booking };

  public type RecentActivity = {
    id : Common.EntityId;
    kind : ActivityKind;
    description : Text;
    timestamp : Common.Timestamp;
  };
};
