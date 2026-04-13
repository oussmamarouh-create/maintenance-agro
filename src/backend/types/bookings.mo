import Common "common";

module {
  public type BookingStatus = { #confirmed; #pending; #completed; #cancelled };

  public type Booking = {
    id : Common.EntityId;
    equipmentId : Common.EntityId;
    workerId : ?Principal;
    workerName : Text;
    startDate : Common.Timestamp;
    endDate : Common.Timestamp;
    status : BookingStatus;
    notes : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateBookingRequest = {
    equipmentId : Common.EntityId;
    startDate : Common.Timestamp;
    endDate : Common.Timestamp;
    status : BookingStatus;
    notes : Text;
  };

  public type UpdateBookingRequest = {
    id : Common.EntityId;
    equipmentId : Common.EntityId;
    startDate : Common.Timestamp;
    endDate : Common.Timestamp;
    status : BookingStatus;
    notes : Text;
  };
};
