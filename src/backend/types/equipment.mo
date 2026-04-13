import Common "common";

module {
  public type EquipmentStatus = { #available; #inUse; #maintenance; #checkedOut };

  public type Equipment = {
    id : Common.EntityId;
    name : Text;
    category : Text;
    status : EquipmentStatus;
    description : Text;
    imageUrl : Text;
    createdAt : Common.Timestamp;
  };

  public type CreateEquipmentRequest = {
    name : Text;
    category : Text;
    status : EquipmentStatus;
    description : Text;
    imageUrl : Text;
  };

  public type UpdateEquipmentRequest = {
    id : Common.EntityId;
    name : Text;
    category : Text;
    status : EquipmentStatus;
    description : Text;
    imageUrl : Text;
  };
};
