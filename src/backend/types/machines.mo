import Common "common";

module {
  public type MachineStatus = {
    #active;
    #en_panne;
    #en_maintenance;
    #inactif;
  };

  public type DocumentFileType = {
    #pdf;
    #xlsx;
    #xls;
    #docx;
    #doc;
    #jpg;
    #jpeg;
  };

  public type MachineDocument = {
    id : Common.EntityId;
    machineId : Common.EntityId;
    fileName : Text;
    fileSize : Nat;
    fileType : DocumentFileType;
    objectKey : Text;
    uploadedAt : Common.Timestamp;
    uploadedBy : Principal;
  };

  public type Machine = {
    id : Common.EntityId;
    name : Text;
    category : Text;
    description : Text;
    status : MachineStatus;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type CreateMachineRequest = {
    name : Text;
    category : Text;
    description : Text;
    status : MachineStatus;
  };

  public type UpdateMachineRequest = {
    id : Common.EntityId;
    name : Text;
    category : Text;
    description : Text;
    status : MachineStatus;
  };

  public type AddDocumentRequest = {
    machineId : Common.EntityId;
    fileName : Text;
    fileSize : Nat;
    fileType : DocumentFileType;
    objectKey : Text;
  };
};
