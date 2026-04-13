import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCreateMaintenanceTask,
  useDeleteMaintenanceTask,
  useListEquipment,
  useListMaintenanceTasks,
  useUpdateMaintenanceTask,
} from "@/hooks/useApi";
import type {
  CreateMaintenanceTaskRequest,
  MaintenanceTask,
  UpdateMaintenanceTaskRequest,
} from "@/types";
import { MaintenanceFrequency, MaintenanceStatus } from "@/types";
import {
  AlertTriangle,
  CheckCheck,
  CheckCircle2,
  Clock,
  Pencil,
  Plus,
  Trash2,
  Wrench,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

// ─── helpers ──────────────────────────────────────────────────────────────────

const FREQ_LABELS: Record<MaintenanceFrequency, string> = {
  [MaintenanceFrequency.oneTime]: "Unique",
  [MaintenanceFrequency.weekly]: "Hebdomadaire",
  [MaintenanceFrequency.monthly]: "Mensuel",
  [MaintenanceFrequency.quarterly]: "Trimestriel",
  [MaintenanceFrequency.yearly]: "Annuel",
};

function tsToDate(ts: bigint): Date {
  return new Date(Number(ts) / 1_000_000);
}

function formatDate(ts: bigint | undefined): string {
  if (!ts) return "—";
  return tsToDate(ts).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function dateToTs(dateStr: string): bigint {
  return BigInt(new Date(dateStr).getTime()) * 1_000_000n;
}

function isOverdue(task: MaintenanceTask): boolean {
  return (
    task.status === MaintenanceStatus.pending &&
    tsToDate(task.dueDate) < new Date()
  );
}

// ─── Summary cards ────────────────────────────────────────────────────────────

interface SummaryCardsProps {
  total: number;
  pending: number;
  overdue: number;
  completed: number;
}

function SummaryCards({
  total,
  pending,
  overdue,
  completed,
}: SummaryCardsProps) {
  const cards = [
    {
      label: "En attente",
      value: pending,
      icon: <Clock className="w-5 h-5 text-amber-400" />,
      accent: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      label: "En retard",
      value: overdue,
      icon: <AlertTriangle className="w-5 h-5 text-red-400" />,
      accent: "text-red-400",
      bg: "bg-red-500/10",
    },
    {
      label: "Terminées",
      value: completed,
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
      accent: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Total",
      value: total,
      icon: <Wrench className="w-5 h-5 text-primary" />,
      accent: "text-primary",
      bg: "bg-primary/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {cards.map((c) => (
        <div
          key={c.label}
          className="stat-card bg-card border border-border rounded-lg p-3 flex items-center gap-3"
        >
          <div
            className={`w-9 h-9 rounded-lg ${c.bg} flex items-center justify-center shrink-0`}
          >
            {c.icon}
          </div>
          <div className="min-w-0">
            <p
              className={`font-display font-bold text-xl leading-none ${c.accent}`}
            >
              {c.value}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5 truncate">
              {c.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Table row ────────────────────────────────────────────────────────────────

interface RowProps {
  task: MaintenanceTask;
  equipmentName: string;
  overdue: boolean;
  onMarkDone: (task: MaintenanceTask) => void;
  onEdit: (task: MaintenanceTask) => void;
  onDelete: (task: MaintenanceTask) => void;
  markingId: string | null;
}

function TaskRow({
  task,
  equipmentName,
  overdue,
  onMarkDone,
  onEdit,
  onDelete,
  markingId,
}: RowProps) {
  const isPending = task.status === MaintenanceStatus.pending;
  const taskIdStr = task.id.toString();
  const isMarking = markingId === taskIdStr;

  return (
    <tr
      className={`border-b border-border transition-colors hover:bg-muted/10 ${overdue ? "bg-red-500/5" : ""}`}
      data-ocid="maintenance-row"
    >
      <td className="px-4 py-3 text-sm font-medium text-foreground max-w-[140px]">
        <span className="block truncate" title={equipmentName}>
          {equipmentName}
        </span>
      </td>
      <td className="px-4 py-3 text-sm text-foreground max-w-[200px]">
        <span className="block truncate" title={task.taskDescription}>
          {task.taskDescription}
        </span>
      </td>
      <td className="px-4 py-3 text-sm whitespace-nowrap">
        <span
          className={overdue ? "text-red-400 font-medium" : "text-foreground"}
        >
          {overdue && (
            <AlertTriangle className="w-3.5 h-3.5 inline mr-1 mb-0.5" />
          )}
          {formatDate(task.dueDate)}
        </span>
      </td>
      <td className="px-4 py-3 text-sm text-muted-foreground whitespace-nowrap">
        {formatDate(task.lastCompletedDate)}
      </td>
      <td className="px-4 py-3">
        <Badge
          variant="outline"
          className="text-[10px] border-border text-muted-foreground whitespace-nowrap"
        >
          {FREQ_LABELS[task.frequency]}
        </Badge>
      </td>
      <td className="px-4 py-3">
        {isPending ? (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 text-xs font-medium whitespace-nowrap">
            <Clock className="w-3 h-3" />
            En Attente
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-medium whitespace-nowrap">
            <CheckCircle2 className="w-3 h-3" />
            Terminé
          </span>
        )}
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1.5">
          {isPending && (
            <Button
              size="sm"
              variant="outline"
              className="h-7 px-2.5 text-xs gap-1.5 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10"
              onClick={() => onMarkDone(task)}
              disabled={isMarking}
              data-ocid="mark-done-btn"
              aria-label="Marquer Terminé"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Marquer Terminé</span>
            </Button>
          )}
          <Button
            size="sm"
            variant="ghost"
            className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
            onClick={() => onEdit(task)}
            data-ocid="edit-task-btn"
            aria-label="Modifier"
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
            onClick={() => onDelete(task)}
            data-ocid="delete-task-btn"
            aria-label="Supprimer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </td>
    </tr>
  );
}

// ─── Form dialog ──────────────────────────────────────────────────────────────

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  editTask: MaintenanceTask | null;
}

interface FormState {
  equipmentId: string;
  taskDescription: string;
  dueDate: string;
  frequency: MaintenanceFrequency;
  status: MaintenanceStatus;
}

const DEFAULT_FORM: FormState = {
  equipmentId: "",
  taskDescription: "",
  dueDate: "",
  frequency: MaintenanceFrequency.monthly,
  status: MaintenanceStatus.pending,
};

function TaskFormDialog({ open, onClose, editTask }: TaskFormProps) {
  const { data: equipment } = useListEquipment();
  const createTask = useCreateMaintenanceTask();
  const updateTask = useUpdateMaintenanceTask();

  const [form, setForm] = useState<FormState>(DEFAULT_FORM);

  // Sync form with editTask when dialog opens
  useEffect(() => {
    if (open) {
      if (editTask) {
        setForm({
          equipmentId: editTask.equipmentId.toString(),
          taskDescription: editTask.taskDescription,
          dueDate: tsToDate(editTask.dueDate).toISOString().split("T")[0],
          frequency: editTask.frequency,
          status: editTask.status,
        });
      } else {
        setForm(DEFAULT_FORM);
      }
    }
  }, [open, editTask]);

  const isEdit = !!editTask;
  const isPending = createTask.isPending || updateTask.isPending;

  function handleOpen(isOpen: boolean) {
    if (isOpen && editTask) {
      setForm({
        equipmentId: editTask.equipmentId.toString(),
        taskDescription: editTask.taskDescription,
        dueDate: tsToDate(editTask.dueDate).toISOString().split("T")[0],
        frequency: editTask.frequency,
        status: editTask.status,
      });
    } else if (isOpen) {
      setForm(DEFAULT_FORM);
    }
    if (!isOpen) onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.equipmentId || !form.taskDescription || !form.dueDate) return;

    try {
      if (isEdit && editTask) {
        const req: UpdateMaintenanceTaskRequest = {
          id: editTask.id,
          equipmentId: BigInt(form.equipmentId),
          taskDescription: form.taskDescription,
          dueDate: dateToTs(form.dueDate),
          frequency: form.frequency,
          status: form.status,
          lastCompletedDate: editTask.lastCompletedDate,
        };
        await updateTask.mutateAsync(req);
        toast.success("Tâche mise à jour");
      } else {
        const req: CreateMaintenanceTaskRequest = {
          equipmentId: BigInt(form.equipmentId),
          taskDescription: form.taskDescription,
          dueDate: dateToTs(form.dueDate),
          frequency: form.frequency,
          status: form.status,
        };
        await createTask.mutateAsync(req);
        toast.success("Tâche créée");
      }
      onClose();
    } catch {
      toast.error("Une erreur est survenue");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogContent
        className="bg-card border-border sm:max-w-md"
        data-ocid="task-form-dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            {isEdit ? "Modifier la tâche" : "Nouvelle tâche"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-1">
          {/* Équipement */}
          <div className="space-y-1.5">
            <Label htmlFor="task-equip">Équipement</Label>
            <Select
              value={form.equipmentId}
              onValueChange={(v) => setForm((f) => ({ ...f, equipmentId: v }))}
            >
              <SelectTrigger
                id="task-equip"
                className="bg-background border-input"
                data-ocid="equip-select"
              >
                <SelectValue placeholder="Sélectionner un équipement" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {(equipment ?? []).map((eq) => (
                  <SelectItem key={eq.id.toString()} value={eq.id.toString()}>
                    {eq.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="task-desc">Description</Label>
            <Input
              id="task-desc"
              className="bg-background border-input"
              placeholder="Décrire la tâche..."
              value={form.taskDescription}
              onChange={(e) =>
                setForm((f) => ({ ...f, taskDescription: e.target.value }))
              }
              required
              data-ocid="task-desc-input"
            />
          </div>

          {/* Date */}
          <div className="space-y-1.5">
            <Label htmlFor="task-due">Date d'Échéance</Label>
            <Input
              id="task-due"
              type="date"
              className="bg-background border-input"
              value={form.dueDate}
              onChange={(e) =>
                setForm((f) => ({ ...f, dueDate: e.target.value }))
              }
              required
              data-ocid="task-due-input"
            />
          </div>

          {/* Fréquence */}
          <div className="space-y-1.5">
            <Label htmlFor="task-freq">Fréquence</Label>
            <Select
              value={form.frequency}
              onValueChange={(v) =>
                setForm((f) => ({ ...f, frequency: v as MaintenanceFrequency }))
              }
            >
              <SelectTrigger
                id="task-freq"
                className="bg-background border-input"
                data-ocid="freq-select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {Object.entries(FREQ_LABELS).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Statut */}
          <div className="space-y-1.5">
            <Label htmlFor="task-status">Statut</Label>
            <Select
              value={form.status}
              onValueChange={(v) =>
                setForm((f) => ({ ...f, status: v as MaintenanceStatus }))
              }
            >
              <SelectTrigger
                id="task-status"
                className="bg-background border-input"
                data-ocid="status-select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value={MaintenanceStatus.pending}>
                  En Attente
                </SelectItem>
                <SelectItem value={MaintenanceStatus.completed}>
                  Terminé
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="gap-2 pt-1">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              disabled={isPending}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={
                isPending ||
                !form.equipmentId ||
                !form.taskDescription ||
                !form.dueDate
              }
              data-ocid="save-task-btn"
            >
              {isPending
                ? "Enregistrement…"
                : isEdit
                  ? "Mettre à jour"
                  : "Créer la tâche"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function Maintenance() {
  const { data: tasks, isLoading } = useListMaintenanceTasks();
  const { data: equipment } = useListEquipment();
  const updateTask = useUpdateMaintenanceTask();
  const deleteTask = useDeleteMaintenanceTask();

  const [formOpen, setFormOpen] = useState(false);
  const [editTask, setEditTask] = useState<MaintenanceTask | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MaintenanceTask | null>(
    null,
  );
  const [markingId, setMarkingId] = useState<string | null>(null);

  const equipmentMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const eq of equipment ?? []) {
      map[eq.id.toString()] = eq.name;
    }
    return map;
  }, [equipment]);

  const allTasks = tasks ?? [];
  const pending = allTasks.filter(
    (t) => t.status === MaintenanceStatus.pending,
  );
  const completed = allTasks.filter(
    (t) => t.status === MaintenanceStatus.completed,
  );
  const overdueTasks = allTasks.filter(isOverdue);

  async function handleMarkDone(task: MaintenanceTask) {
    const taskIdStr = task.id.toString();
    setMarkingId(taskIdStr);
    try {
      const req: UpdateMaintenanceTaskRequest = {
        id: task.id,
        equipmentId: task.equipmentId,
        taskDescription: task.taskDescription,
        dueDate: task.dueDate,
        frequency: task.frequency,
        status: MaintenanceStatus.completed,
        lastCompletedDate: BigInt(Date.now()) * 1_000_000n,
      };
      await updateTask.mutateAsync(req);
      toast.success("Tâche marquée comme terminée");
    } catch {
      toast.error("Erreur lors de la mise à jour");
    } finally {
      setMarkingId(null);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deleteTask.mutateAsync(deleteTarget.id);
      toast.success("Tâche supprimée");
    } catch {
      toast.error("Erreur lors de la suppression");
    } finally {
      setDeleteTarget(null);
    }
  }

  function openAdd() {
    setEditTask(null);
    setFormOpen(true);
  }

  function openEdit(task: MaintenanceTask) {
    setEditTask(task);
    setFormOpen(true);
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="font-display font-bold text-xl text-foreground">
            Maintenance
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {pending.length} tâche{pending.length !== 1 ? "s" : ""} en attente
            {overdueTasks.length > 0 && (
              <span className="ml-2 text-red-400">
                · {overdueTasks.length} en retard
              </span>
            )}
          </p>
        </div>
        <Button
          size="sm"
          className="gap-2"
          onClick={openAdd}
          data-ocid="add-maintenance-btn"
        >
          <Plus className="w-4 h-4" />
          Nouvelle Tâche
        </Button>
      </div>

      {/* Summary cards */}
      {!isLoading && allTasks.length > 0 && (
        <SummaryCards
          total={allTasks.length}
          pending={pending.length}
          overdue={overdueTasks.length}
          completed={completed.length}
        />
      )}

      {/* Content */}
      {isLoading ? (
        <div className="space-y-2">
          {["m1", "m2", "m3", "m4"].map((id) => (
            <Skeleton key={id} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : allTasks.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 gap-3 text-center"
          data-ocid="maintenance-empty"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Wrench className="w-8 h-8 text-primary/60" />
          </div>
          <p className="font-display font-semibold text-foreground">
            Aucune tâche de maintenance
          </p>
          <p className="text-muted-foreground text-sm max-w-xs">
            Planifiez votre première tâche pour suivre la maintenance de vos
            équipements.
          </p>
          <Button
            size="sm"
            className="mt-1"
            onClick={openAdd}
            data-ocid="add-first-maintenance-btn"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Ajouter une tâche
          </Button>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Équipement
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Description Tâche
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap">
                    Date d'Échéance
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap">
                    Dernière Complétion
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Fréquence
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Statut
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {allTasks.map((task) => (
                  <TaskRow
                    key={task.id.toString()}
                    task={task}
                    equipmentName={
                      equipmentMap[task.equipmentId.toString()] ??
                      `Équipement #${task.equipmentId}`
                    }
                    overdue={isOverdue(task)}
                    onMarkDone={handleMarkDone}
                    onEdit={openEdit}
                    onDelete={setDeleteTarget}
                    markingId={markingId}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Form dialog */}
      <TaskFormDialog
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditTask(null);
        }}
        editTask={editTask}
      />

      {/* Delete confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <AlertDialogContent
          className="bg-card border-border"
          data-ocid="delete-confirm-dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-foreground">
              Supprimer la tâche ?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Cette action est irréversible. La tâche «
              {deleteTarget?.taskDescription}» sera définitivement supprimée.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="bg-transparent border-border text-foreground hover:bg-muted/30"
              data-ocid="delete-cancel-btn"
            >
              Annuler
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDeleteConfirm}
              data-ocid="delete-confirm-btn"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
