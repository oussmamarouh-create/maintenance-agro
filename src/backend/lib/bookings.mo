import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/bookings";
import Common "../types/common";

module {
  public func listBookings(bookings : List.List<Types.Booking>) : [Types.Booking] {
    bookings.toArray();
  };

  public func getBooking(bookings : List.List<Types.Booking>, id : Common.EntityId) : ?Types.Booking {
    bookings.find(func(b) { b.id == id });
  };

  public func createBooking(
    bookings : List.List<Types.Booking>,
    id : Common.EntityId,
    caller : Principal,
    workerName : Text,
    req : Types.CreateBookingRequest,
  ) : Types.Booking {
    let item : Types.Booking = {
      id;
      equipmentId = req.equipmentId;
      workerId = ?caller;
      workerName;
      startDate = req.startDate;
      endDate = req.endDate;
      status = req.status;
      notes = req.notes;
      createdAt = Time.now();
    };
    bookings.add(item);
    item;
  };

  public func updateBooking(
    bookings : List.List<Types.Booking>,
    req : Types.UpdateBookingRequest,
  ) : ?Types.Booking {
    var updated : ?Types.Booking = null;
    bookings.mapInPlace(func(b) {
      if (b.id == req.id) {
        let u : Types.Booking = {
          b with
          equipmentId = req.equipmentId;
          startDate = req.startDate;
          endDate = req.endDate;
          status = req.status;
          notes = req.notes;
        };
        updated := ?u;
        u;
      } else { b };
    });
    updated;
  };

  public func updateBookingStatus(
    bookings : List.List<Types.Booking>,
    id : Common.EntityId,
    status : Types.BookingStatus,
  ) : ?Types.Booking {
    var updated : ?Types.Booking = null;
    bookings.mapInPlace(func(b) {
      if (b.id == id) {
        let u : Types.Booking = { b with status };
        updated := ?u;
        u;
      } else { b };
    });
    updated;
  };

  public func deleteBooking(bookings : List.List<Types.Booking>, id : Common.EntityId) : Bool {
    let sizeBefore = bookings.size();
    let filtered = bookings.filter(func(b) { b.id != id });
    bookings.clear();
    bookings.append(filtered);
    bookings.size() < sizeBefore;
  };

  public func countActiveBookings(bookings : List.List<Types.Booking>) : Nat {
    bookings.foldLeft<Nat, Types.Booking>(0, func(acc, b) {
      switch (b.status) {
        case (#confirmed or #pending) { acc + 1 };
        case (_) { acc };
      };
    });
  };

  public func seedBookings(
    bookings : List.List<Types.Booking>,
    startId : Common.EntityId,
    equipStartId : Common.EntityId,
  ) : Nat {
    let now = Time.now();
    let day : Int = 86_400_000_000_000; // 1 day in nanoseconds
    let items : [Types.Booking] = [
      {
        id = startId;
        equipmentId = equipStartId;
        workerId = null;
        workerName = "Système";
        startDate = now + day * 2;
        endDate = now + day * 5;
        status = #confirmed;
        notes = "Réservation pour les semailles de printemps";
        createdAt = now;
      },
      {
        id = startId + 1;
        equipmentId = equipStartId + 1;
        workerId = null;
        workerName = "Système";
        startDate = now - day * 1;
        endDate = now + day * 3;
        status = #pending;
        notes = "En attente de confirmation du responsable";
        createdAt = now;
      },
      {
        id = startId + 2;
        equipmentId = equipStartId + 3;
        workerId = null;
        workerName = "Système";
        startDate = now - day * 10;
        endDate = now - day * 7;
        status = #completed;
        notes = "Labour terminé avec succès";
        createdAt = now - day * 12;
      },
    ];
    for (item in items.vals()) { bookings.add(item) };
    items.size();
  };
};
