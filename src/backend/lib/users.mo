import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/users";

module {
  public func registerWorker(
    workers : List.List<Types.Worker>,
    caller : Principal,
    req : Types.RegisterWorkerRequest,
  ) : Types.Worker {
    switch (workers.find(func(w) { w.id == caller })) {
      case (?existing) { existing };
      case null {
        let worker : Types.Worker = {
          id = caller;
          name = req.name;
          status = #pending;
          registeredAt = Time.now();
          reviewedAt = null;
          phone = null;
          jobTitle = null;
          department = null;
          bio = null;
          photoUrl = null;
        };
        workers.add(worker);
        worker;
      };
    };
  };

  public func getWorker(workers : List.List<Types.Worker>, caller : Principal) : ?Types.Worker {
    workers.find(func(w) { w.id == caller });
  };

  public func listPendingWorkers(workers : List.List<Types.Worker>) : [Types.Worker] {
    workers.filter(func(w) {
      switch (w.status) { case (#pending) { true }; case (_) { false } };
    }).toArray();
  };

  public func listAllWorkers(workers : List.List<Types.Worker>) : [Types.Worker] {
    workers.toArray();
  };

  public func approveWorker(workers : List.List<Types.Worker>, workerId : Principal) : ?Types.Worker {
    var updated : ?Types.Worker = null;
    workers.mapInPlace(func(w) {
      if (w.id == workerId) {
        let u : Types.Worker = { w with status = #approved; reviewedAt = ?Time.now() };
        updated := ?u;
        u;
      } else { w };
    });
    updated;
  };

  public func rejectWorker(workers : List.List<Types.Worker>, workerId : Principal) : ?Types.Worker {
    var updated : ?Types.Worker = null;
    workers.mapInPlace(func(w) {
      if (w.id == workerId) {
        let u : Types.Worker = { w with status = #rejected; reviewedAt = ?Time.now() };
        updated := ?u;
        u;
      } else { w };
    });
    updated;
  };

  // Updates profile fields for `workerId`. Returns #ok with the updated worker,
  // or #err with a descriptive reason if the worker cannot be found.
  public func updateWorkerProfile(
    workers : List.List<Types.Worker>,
    workerId : Principal,
    req : Types.UpdateWorkerProfileRequest,
  ) : Types.UpdateWorkerProfileResult {
    var updated : ?Types.Worker = null;
    workers.mapInPlace(func(w) {
      if (w.id == workerId) {
        let u : Types.Worker = {
          w with
          name = switch (req.name) { case (?n) n; case null w.name };
          phone = switch (req.phone) { case (?v) ?v; case null w.phone };
          jobTitle = switch (req.jobTitle) { case (?v) ?v; case null w.jobTitle };
          department = switch (req.department) { case (?v) ?v; case null w.department };
          bio = switch (req.bio) { case (?v) ?v; case null w.bio };
          photoUrl = switch (req.photoUrl) { case (?v) ?v; case null w.photoUrl };
        };
        updated := ?u;
        u;
      } else { w };
    });
    switch (updated) {
      case (?u) { #ok(u) };
      case null { #err("Profil introuvable : aucun compte associé à cet identifiant") };
    };
  };

  public func isApproved(workers : List.List<Types.Worker>, caller : Principal) : Bool {
    switch (workers.find(func(w) { w.id == caller })) {
      case (?w) {
        switch (w.status) { case (#approved) { true }; case (_) { false } };
      };
      case null { false };
    };
  };

  public func getWorkerName(workers : List.List<Types.Worker>, caller : Principal) : Text {
    switch (workers.find(func(w) { w.id == caller })) {
      case (?w) { w.name };
      case null { caller.toText() };
    };
  };
};
