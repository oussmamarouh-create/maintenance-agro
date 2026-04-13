import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/machines";
import Common "../types/common";

module {
  let maxFileSize : Nat = 52428800; // 50 MB

  public func createMachine(
    machines : List.List<Types.Machine>,
    nextId : [var Nat],
    req : Types.CreateMachineRequest,
  ) : Types.Machine {
    let now = Time.now();
    let machine : Types.Machine = {
      id = nextId[0];
      name = req.name;
      category = req.category;
      description = req.description;
      status = req.status;
      createdAt = now;
      updatedAt = now;
    };
    nextId[0] += 1;
    machines.add(machine);
    machine;
  };

  public func updateMachine(
    machines : List.List<Types.Machine>,
    req : Types.UpdateMachineRequest,
  ) : ?Types.Machine {
    switch (machines.findIndex(func(m : Types.Machine) : Bool = m.id == req.id)) {
      case null { null };
      case (?idx) {
        let existing = machines.at(idx);
        let updated : Types.Machine = {
          existing with
          name = req.name;
          category = req.category;
          description = req.description;
          status = req.status;
          updatedAt = Time.now();
        };
        machines.put(idx, updated);
        ?updated;
      };
    };
  };

  public func deleteMachine(
    machines : List.List<Types.Machine>,
    documents : List.List<Types.MachineDocument>,
    machineId : Common.EntityId,
  ) : Bool {
    switch (machines.find(func(m : Types.Machine) : Bool = m.id == machineId)) {
      case null { false };
      case (?_) {
        let remaining = machines.filter(func(m : Types.Machine) : Bool = m.id != machineId);
        machines.clear();
        machines.append(remaining);
        let remainingDocs = documents.filter(func(d : Types.MachineDocument) : Bool = d.machineId != machineId);
        documents.clear();
        documents.append(remainingDocs);
        true;
      };
    };
  };

  public func getMachine(
    machines : List.List<Types.Machine>,
    machineId : Common.EntityId,
  ) : ?Types.Machine {
    machines.find(func(m : Types.Machine) : Bool = m.id == machineId);
  };

  public func listMachines(machines : List.List<Types.Machine>) : [Types.Machine] {
    machines.toArray();
  };

  public func addDocument(
    documents : List.List<Types.MachineDocument>,
    nextId : [var Nat],
    caller : Principal,
    req : Types.AddDocumentRequest,
  ) : { #ok : Types.MachineDocument; #err : Text } {
    if (req.fileSize > maxFileSize) {
      return #err("Le fichier dépasse la taille maximale autorisée de 50 Mo");
    };
    let doc : Types.MachineDocument = {
      id = nextId[0];
      machineId = req.machineId;
      fileName = req.fileName;
      fileSize = req.fileSize;
      fileType = req.fileType;
      objectKey = req.objectKey;
      uploadedAt = Time.now();
      uploadedBy = caller;
    };
    nextId[0] += 1;
    documents.add(doc);
    #ok(doc);
  };

  public func deleteDocument(
    documents : List.List<Types.MachineDocument>,
    documentId : Common.EntityId,
  ) : Bool {
    switch (documents.find(func(d : Types.MachineDocument) : Bool = d.id == documentId)) {
      case null { false };
      case (?_) {
        let remaining = documents.filter(func(d : Types.MachineDocument) : Bool = d.id != documentId);
        documents.clear();
        documents.append(remaining);
        true;
      };
    };
  };

  public func listMachineDocuments(
    documents : List.List<Types.MachineDocument>,
    machineId : Common.EntityId,
  ) : [Types.MachineDocument] {
    documents.filter(func(d : Types.MachineDocument) : Bool = d.machineId == machineId).toArray();
  };
};
