import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/maintenance";
import Common "../types/common";

module {
  public func listMaintenanceTasks(tasks : List.List<Types.MaintenanceTask>) : [Types.MaintenanceTask] {
    tasks.toArray();
  };

  public func getMaintenanceTask(tasks : List.List<Types.MaintenanceTask>, id : Common.EntityId) : ?Types.MaintenanceTask {
    tasks.find(func(t) { t.id == id });
  };

  public func createMaintenanceTask(
    tasks : List.List<Types.MaintenanceTask>,
    id : Common.EntityId,
    req : Types.CreateMaintenanceTaskRequest,
  ) : Types.MaintenanceTask {
    let item : Types.MaintenanceTask = {
      id;
      equipmentId = req.equipmentId;
      taskDescription = req.taskDescription;
      dueDate = req.dueDate;
      lastCompletedDate = req.lastCompletedDate;
      frequency = req.frequency;
      status = req.status;
      createdAt = Time.now();
    };
    tasks.add(item);
    item;
  };

  public func updateMaintenanceTask(
    tasks : List.List<Types.MaintenanceTask>,
    req : Types.UpdateMaintenanceTaskRequest,
  ) : ?Types.MaintenanceTask {
    var updated : ?Types.MaintenanceTask = null;
    tasks.mapInPlace(func(t) {
      if (t.id == req.id) {
        let u : Types.MaintenanceTask = {
          t with
          equipmentId = req.equipmentId;
          taskDescription = req.taskDescription;
          dueDate = req.dueDate;
          lastCompletedDate = req.lastCompletedDate;
          frequency = req.frequency;
          status = req.status;
        };
        updated := ?u;
        u;
      } else { t };
    });
    updated;
  };

  public func deleteMaintenanceTask(tasks : List.List<Types.MaintenanceTask>, id : Common.EntityId) : Bool {
    let sizeBefore = tasks.size();
    let filtered = tasks.filter(func(t) { t.id != id });
    tasks.clear();
    tasks.append(filtered);
    tasks.size() < sizeBefore;
  };

  public func countPendingTasks(tasks : List.List<Types.MaintenanceTask>) : Nat {
    tasks.foldLeft<Nat, Types.MaintenanceTask>(0, func(acc, t) {
      switch (t.status) {
        case (#pending) { acc + 1 };
        case (_) { acc };
      };
    });
  };

  public func seedMaintenanceTasks(
    tasks : List.List<Types.MaintenanceTask>,
    startId : Common.EntityId,
    equipStartId : Common.EntityId,
  ) : Nat {
    let now = Time.now();
    let day : Int = 86_400_000_000_000;
    let items : [Types.MaintenanceTask] = [
      {
        id = startId;
        equipmentId = equipStartId + 2; // pulvérisateur en maintenance
        taskDescription = "Révision annuelle et remplacement des buses";
        dueDate = now + day * 3;
        lastCompletedDate = ?(now - day * 362);
        frequency = #yearly;
        status = #pending;
        createdAt = now;
      },
      {
        id = startId + 1;
        equipmentId = equipStartId;
        taskDescription = "Vidange moteur et remplacement filtre à huile";
        dueDate = now + day * 14;
        lastCompletedDate = ?(now - day * 90);
        frequency = #quarterly;
        status = #pending;
        createdAt = now;
      },
      {
        id = startId + 2;
        equipmentId = equipStartId + 1;
        taskDescription = "Vérification et graissage de la table de coupe";
        dueDate = now - day * 5;
        lastCompletedDate = null;
        frequency = #monthly;
        status = #completed;
        createdAt = now - day * 30;
      },
    ];
    for (item in items.vals()) { tasks.add(item) };
    items.size();
  };
};
