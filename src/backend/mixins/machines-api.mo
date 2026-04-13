import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/machines";
import UserTypes "../types/users";
import Common "../types/common";
import MachineLib "../lib/machines";

mixin (
  admins : List.List<Principal>,
  workers : List.List<UserTypes.Worker>,
  machines : List.List<Types.Machine>,
  documents : List.List<Types.MachineDocument>,
  nextMachineId : [var Nat],
  nextDocumentId : [var Nat],
) {
  func requireMachineAdmin(caller : Principal) {
    if (not admins.any(func(a : Principal) : Bool = a == caller)) {
      Runtime.trap("Accès refusé : rôle administrateur requis");
    };
  };

  func requireMachineUser(caller : Principal) {
    let isAdminCaller = admins.any(func(a : Principal) : Bool = a == caller);
    if (isAdminCaller) return;
    let worker = workers.find(func(w : UserTypes.Worker) : Bool = w.id == caller);
    switch (worker) {
      case (?w) {
        if (w.status != #approved) {
          Runtime.trap("Accès refusé : compte non approuvé");
        };
      };
      case null {
        Runtime.trap("Accès refusé : utilisateur non enregistré");
      };
    };
  };

  // ── Read — accessible to all approved users ──────────────────────────────

  public query ({ caller }) func listMachines() : async [Types.Machine] {
    requireMachineUser(caller);
    MachineLib.listMachines(machines);
  };

  public query ({ caller }) func getMachine(machineId : Common.EntityId) : async ?Types.Machine {
    requireMachineUser(caller);
    MachineLib.getMachine(machines, machineId);
  };

  public query ({ caller }) func listMachineDocuments(machineId : Common.EntityId) : async [Types.MachineDocument] {
    requireMachineUser(caller);
    MachineLib.listMachineDocuments(documents, machineId);
  };

  // ── Write — admin only ───────────────────────────────────────────────────

  public shared ({ caller }) func createMachine(req : Types.CreateMachineRequest) : async Types.Machine {
    requireMachineAdmin(caller);
    MachineLib.createMachine(machines, nextMachineId, req);
  };

  public shared ({ caller }) func updateMachine(req : Types.UpdateMachineRequest) : async ?Types.Machine {
    requireMachineAdmin(caller);
    MachineLib.updateMachine(machines, req);
  };

  public shared ({ caller }) func deleteMachine(machineId : Common.EntityId) : async Bool {
    requireMachineAdmin(caller);
    MachineLib.deleteMachine(machines, documents, machineId);
  };

  public shared ({ caller }) func addMachineDocument(req : Types.AddDocumentRequest) : async { #ok : Types.MachineDocument; #err : Text } {
    requireMachineAdmin(caller);
    // Verify machine exists before adding document
    switch (MachineLib.getMachine(machines, req.machineId)) {
      case null { #err("Machine introuvable") };
      case (?_) {
        MachineLib.addDocument(documents, nextDocumentId, caller, req);
      };
    };
  };

  public shared ({ caller }) func deleteMachineDocument(documentId : Common.EntityId) : async Bool {
    requireMachineAdmin(caller);
    MachineLib.deleteDocument(documents, documentId);
  };
};
