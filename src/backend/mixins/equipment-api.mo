import List "mo:core/List";
import EquipmentTypes "../types/equipment";
import Common "../types/common";
import EquipmentLib "../lib/equipment";

mixin (
  equipment : List.List<EquipmentTypes.Equipment>,
  nextEquipmentId : [var Nat],
) {
  public query func listEquipment() : async [EquipmentTypes.Equipment] {
    EquipmentLib.listEquipment(equipment);
  };

  public query func getEquipment(id : Common.EntityId) : async ?EquipmentTypes.Equipment {
    EquipmentLib.getEquipment(equipment, id);
  };

  public shared func createEquipment(req : EquipmentTypes.CreateEquipmentRequest) : async EquipmentTypes.Equipment {
    let id = nextEquipmentId[0];
    nextEquipmentId[0] += 1;
    EquipmentLib.createEquipment(equipment, id, req);
  };

  public shared func updateEquipment(req : EquipmentTypes.UpdateEquipmentRequest) : async ?EquipmentTypes.Equipment {
    EquipmentLib.updateEquipment(equipment, req);
  };

  public shared func deleteEquipment(id : Common.EntityId) : async Bool {
    EquipmentLib.deleteEquipment(equipment, id);
  };
};
