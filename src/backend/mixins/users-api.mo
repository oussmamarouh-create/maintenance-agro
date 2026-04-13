import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import UserTypes "../types/users";
import UserLib "../lib/users";

mixin (
  workers : List.List<UserTypes.Worker>,
) {
  public shared ({ caller }) func registerWorker(req : UserTypes.RegisterWorkerRequest) : async UserTypes.Worker {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentification requise : connexion anonyme non autorisée");
    };
    UserLib.registerWorker(workers, caller, req);
  };

  public query ({ caller }) func getMyWorkerProfile() : async ?UserTypes.Worker {
    if (caller.isAnonymous()) { return null };
    UserLib.getWorker(workers, caller);
  };

  public query ({ caller }) func isApprovedWorker() : async Bool {
    if (caller.isAnonymous()) { return false };
    UserLib.isApproved(workers, caller);
  };

  // A user can only update their OWN profile — caller Principal is used as workerId.
  // Returns #ok with the saved worker, or #err with a reason on failure.
  public shared ({ caller }) func updateMyWorkerProfile(req : UserTypes.UpdateWorkerProfileRequest) : async UserTypes.UpdateWorkerProfileResult {
    if (caller.isAnonymous()) {
      return #err("Authentification requise : connexion anonyme non autorisée");
    };
    UserLib.updateWorkerProfile(workers, caller, req);
  };
};
