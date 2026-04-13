import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/equipment";
import Common "../types/common";

module {
  public func listEquipment(equipment : List.List<Types.Equipment>) : [Types.Equipment] {
    equipment.toArray();
  };

  public func getEquipment(equipment : List.List<Types.Equipment>, id : Common.EntityId) : ?Types.Equipment {
    equipment.find(func(e) { e.id == id });
  };

  public func createEquipment(
    equipment : List.List<Types.Equipment>,
    id : Common.EntityId,
    req : Types.CreateEquipmentRequest,
  ) : Types.Equipment {
    let item : Types.Equipment = {
      id;
      name = req.name;
      category = req.category;
      status = req.status;
      description = req.description;
      imageUrl = req.imageUrl;
      createdAt = Time.now();
    };
    equipment.add(item);
    item;
  };

  public func updateEquipment(
    equipment : List.List<Types.Equipment>,
    req : Types.UpdateEquipmentRequest,
  ) : ?Types.Equipment {
    var updated : ?Types.Equipment = null;
    equipment.mapInPlace(func(e) {
      if (e.id == req.id) {
        let u : Types.Equipment = {
          e with
          name = req.name;
          category = req.category;
          status = req.status;
          description = req.description;
          imageUrl = req.imageUrl;
        };
        updated := ?u;
        u;
      } else { e };
    });
    updated;
  };

  public func deleteEquipment(equipment : List.List<Types.Equipment>, id : Common.EntityId) : Bool {
    let sizeBefore = equipment.size();
    let filtered = equipment.filter(func(e) { e.id != id });
    equipment.clear();
    equipment.append(filtered);
    equipment.size() < sizeBefore;
  };

  public func seedEquipment(equipment : List.List<Types.Equipment>, startId : Common.EntityId) : Nat {
    let items : [Types.Equipment] = [
      {
        id = startId;
        name = "Tracteur John Deere 6120M";
        category = "Tracteurs";
        status = #available;
        description = "Tracteur polyvalent 120 ch, idéal pour les travaux des champs";
        imageUrl = "";
        createdAt = Time.now();
      },
      {
        id = startId + 1;
        name = "Moissonneuse-batteuse Claas Lexion";
        category = "Récolte";
        status = #inUse;
        description = "Moissonneuse haute performance pour grandes cultures";
        imageUrl = "";
        createdAt = Time.now();
      },
      {
        id = startId + 2;
        name = "Pulvérisateur Amazone UX";
        category = "Traitement";
        status = #maintenance;
        description = "Pulvérisateur automoteur 4200 L, traitement des cultures";
        imageUrl = "";
        createdAt = Time.now();
      },
      {
        id = startId + 3;
        name = "Charrue Kuhn Varimaster";
        category = "Travail du sol";
        status = #available;
        description = "Charrue réversible 5 corps, labour de précision";
        imageUrl = "";
        createdAt = Time.now();
      },
    ];
    for (item in items.vals()) { equipment.add(item) };
    items.size();
  };
};
