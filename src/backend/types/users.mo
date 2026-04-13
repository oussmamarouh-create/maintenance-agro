import Common "common";

module {
  public type WorkerStatus = { #pending; #approved; #rejected };

  public type Worker = {
    id : Principal;
    name : Text;
    status : WorkerStatus;
    registeredAt : Common.Timestamp;
    reviewedAt : ?Common.Timestamp;
    phone : ?Text;
    jobTitle : ?Text;
    department : ?Text;
    bio : ?Text;
    photoUrl : ?Text;
  };

  public type RegisterWorkerRequest = {
    name : Text;
  };

  public type UpdateWorkerProfileRequest = {
    name : ?Text;
    phone : ?Text;
    jobTitle : ?Text;
    department : ?Text;
    bio : ?Text;
    photoUrl : ?Text;
  };

  // Result type for profile update operations — #ok with updated worker, #err with reason
  public type UpdateWorkerProfileResult = { #ok : Worker; #err : Text };
};
