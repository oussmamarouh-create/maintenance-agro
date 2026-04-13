import { b as useListMaintenanceTasks, n as useListEquipment, s as useUpdateMaintenanceTask, t as useDeleteMaintenanceTask, r as reactExports, M as MaintenanceStatus, j as jsxRuntimeExports, S as Skeleton, W as Wrench, v as useCreateMaintenanceTask, w as MaintenanceFrequency } from "./index-xCKZxBCG.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction, C as CheckCheck } from "./alert-dialog-Czm6TLYe.js";
import { B as Badge } from "./badge-CoJSHBe6.js";
import { B as Button } from "./button-B5f_7bsw.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-VptuWniF.js";
import { I as Input } from "./input-Bz0qahxJ.js";
import { u as ue, L as Label } from "./index-EyWq358I.js";
import { P as Plus, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D-CjMplS.js";
import { T as TriangleAlert } from "./triangle-alert-js89Kb72.js";
import { C as Clock } from "./clock-Cs7sB-Yb.js";
import { C as CircleCheck } from "./circle-check-rPRnnT4Y.js";
import { P as Pencil } from "./pencil-DxtIzrUM.js";
import { T as Trash2 } from "./trash-2-CcW2LTJp.js";
import "./index-CuaBjr9k.js";
import "./index-BMbOf1XO.js";
import "./index-Cb1HhN49.js";
import "./index-DBkPIU5K.js";
import "./index-tIaqeGoJ.js";
import "./check-DgTLJzl1.js";
const FREQ_LABELS = {
  [MaintenanceFrequency.oneTime]: "Unique",
  [MaintenanceFrequency.weekly]: "Hebdomadaire",
  [MaintenanceFrequency.monthly]: "Mensuel",
  [MaintenanceFrequency.quarterly]: "Trimestriel",
  [MaintenanceFrequency.yearly]: "Annuel"
};
function tsToDate(ts) {
  return new Date(Number(ts) / 1e6);
}
function formatDate(ts) {
  if (!ts) return "—";
  return tsToDate(ts).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function dateToTs(dateStr) {
  return BigInt(new Date(dateStr).getTime()) * 1000000n;
}
function isOverdue(task) {
  return task.status === MaintenanceStatus.pending && tsToDate(task.dueDate) < /* @__PURE__ */ new Date();
}
function SummaryCards({
  total,
  pending,
  overdue,
  completed
}) {
  const cards = [
    {
      label: "En attente",
      value: pending,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-amber-400" }),
      accent: "text-amber-400",
      bg: "bg-amber-500/10"
    },
    {
      label: "En retard",
      value: overdue,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 text-red-400" }),
      accent: "text-red-400",
      bg: "bg-red-500/10"
    },
    {
      label: "Terminées",
      value: completed,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-emerald-400" }),
      accent: "text-emerald-400",
      bg: "bg-emerald-500/10"
    },
    {
      label: "Total",
      value: total,
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-5 h-5 text-primary" }),
      accent: "text-primary",
      bg: "bg-primary/10"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: cards.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "stat-card bg-card border border-border rounded-lg p-3 flex items-center gap-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-9 h-9 rounded-lg ${c.bg} flex items-center justify-center shrink-0`,
            children: c.icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `font-display font-bold text-xl leading-none ${c.accent}`,
              children: c.value
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: c.label })
        ] })
      ]
    },
    c.label
  )) });
}
function TaskRow({
  task,
  equipmentName,
  overdue,
  onMarkDone,
  onEdit,
  onDelete,
  markingId
}) {
  const isPending = task.status === MaintenanceStatus.pending;
  const taskIdStr = task.id.toString();
  const isMarking = markingId === taskIdStr;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: `border-b border-border transition-colors hover:bg-muted/10 ${overdue ? "bg-red-500/5" : ""}`,
      "data-ocid": "maintenance-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm font-medium text-foreground max-w-[140px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate", title: equipmentName, children: equipmentName }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-foreground max-w-[200px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block truncate", title: task.taskDescription, children: task.taskDescription }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm whitespace-nowrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: overdue ? "text-red-400 font-medium" : "text-foreground",
            children: [
              overdue && /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5 inline mr-1 mb-0.5" }),
              formatDate(task.dueDate)
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-muted-foreground whitespace-nowrap", children: formatDate(task.lastCompletedDate) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-[10px] border-border text-muted-foreground whitespace-nowrap",
            children: FREQ_LABELS[task.frequency]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 text-xs font-medium whitespace-nowrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
          "En Attente"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-medium whitespace-nowrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3" }),
          "Terminé"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "h-7 px-2.5 text-xs gap-1.5 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10",
              onClick: () => onMarkDone(task),
              disabled: isMarking,
              "data-ocid": "mark-done-btn",
              "aria-label": "Marquer Terminé",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Marquer Terminé" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "h-7 w-7 p-0 text-muted-foreground hover:text-foreground",
              onClick: () => onEdit(task),
              "data-ocid": "edit-task-btn",
              "aria-label": "Modifier",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "ghost",
              className: "h-7 w-7 p-0 text-muted-foreground hover:text-destructive",
              onClick: () => onDelete(task),
              "data-ocid": "delete-task-btn",
              "aria-label": "Supprimer",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ] }) })
      ]
    }
  );
}
const DEFAULT_FORM = {
  equipmentId: "",
  taskDescription: "",
  dueDate: "",
  frequency: MaintenanceFrequency.monthly,
  status: MaintenanceStatus.pending
};
function TaskFormDialog({ open, onClose, editTask }) {
  const { data: equipment } = useListEquipment();
  const createTask = useCreateMaintenanceTask();
  const updateTask = useUpdateMaintenanceTask();
  const [form, setForm] = reactExports.useState(DEFAULT_FORM);
  reactExports.useEffect(() => {
    if (open) {
      if (editTask) {
        setForm({
          equipmentId: editTask.equipmentId.toString(),
          taskDescription: editTask.taskDescription,
          dueDate: tsToDate(editTask.dueDate).toISOString().split("T")[0],
          frequency: editTask.frequency,
          status: editTask.status
        });
      } else {
        setForm(DEFAULT_FORM);
      }
    }
  }, [open, editTask]);
  const isEdit = !!editTask;
  const isPending = createTask.isPending || updateTask.isPending;
  function handleOpen(isOpen) {
    if (isOpen && editTask) {
      setForm({
        equipmentId: editTask.equipmentId.toString(),
        taskDescription: editTask.taskDescription,
        dueDate: tsToDate(editTask.dueDate).toISOString().split("T")[0],
        frequency: editTask.frequency,
        status: editTask.status
      });
    } else if (isOpen) {
      setForm(DEFAULT_FORM);
    }
    if (!isOpen) onClose();
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.equipmentId || !form.taskDescription || !form.dueDate) return;
    try {
      if (isEdit && editTask) {
        const req = {
          id: editTask.id,
          equipmentId: BigInt(form.equipmentId),
          taskDescription: form.taskDescription,
          dueDate: dateToTs(form.dueDate),
          frequency: form.frequency,
          status: form.status,
          lastCompletedDate: editTask.lastCompletedDate
        };
        await updateTask.mutateAsync(req);
        ue.success("Tâche mise à jour");
      } else {
        const req = {
          equipmentId: BigInt(form.equipmentId),
          taskDescription: form.taskDescription,
          dueDate: dateToTs(form.dueDate),
          frequency: form.frequency,
          status: form.status
        };
        await createTask.mutateAsync(req);
        ue.success("Tâche créée");
      }
      onClose();
    } catch {
      ue.error("Une erreur est survenue");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border-border sm:max-w-md",
      "data-ocid": "task-form-dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: isEdit ? "Modifier la tâche" : "Nouvelle tâche" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-equip", children: "Équipement" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.equipmentId,
                onValueChange: (v) => setForm((f) => ({ ...f, equipmentId: v })),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "task-equip",
                      className: "bg-background border-input",
                      "data-ocid": "equip-select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sélectionner un équipement" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-popover border-border", children: (equipment ?? []).map((eq) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: eq.id.toString(), children: eq.name }, eq.id.toString())) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-desc", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "task-desc",
                className: "bg-background border-input",
                placeholder: "Décrire la tâche...",
                value: form.taskDescription,
                onChange: (e) => setForm((f) => ({ ...f, taskDescription: e.target.value })),
                required: true,
                "data-ocid": "task-desc-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-due", children: "Date d'Échéance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "task-due",
                type: "date",
                className: "bg-background border-input",
                value: form.dueDate,
                onChange: (e) => setForm((f) => ({ ...f, dueDate: e.target.value })),
                required: true,
                "data-ocid": "task-due-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-freq", children: "Fréquence" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.frequency,
                onValueChange: (v) => setForm((f) => ({ ...f, frequency: v })),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "task-freq",
                      className: "bg-background border-input",
                      "data-ocid": "freq-select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-popover border-border", children: Object.entries(FREQ_LABELS).map(([key, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: key, children: label }, key)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "task-status", children: "Statut" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.status,
                onValueChange: (v) => setForm((f) => ({ ...f, status: v })),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "task-status",
                      className: "bg-background border-input",
                      "data-ocid": "status-select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "bg-popover border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: MaintenanceStatus.pending, children: "En Attente" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: MaintenanceStatus.completed, children: "Terminé" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                onClick: onClose,
                disabled: isPending,
                children: "Annuler"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isPending || !form.equipmentId || !form.taskDescription || !form.dueDate,
                "data-ocid": "save-task-btn",
                children: isPending ? "Enregistrement…" : isEdit ? "Mettre à jour" : "Créer la tâche"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function Maintenance() {
  const { data: tasks, isLoading } = useListMaintenanceTasks();
  const { data: equipment } = useListEquipment();
  const updateTask = useUpdateMaintenanceTask();
  const deleteTask = useDeleteMaintenanceTask();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editTask, setEditTask] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(
    null
  );
  const [markingId, setMarkingId] = reactExports.useState(null);
  const equipmentMap = reactExports.useMemo(() => {
    const map = {};
    for (const eq of equipment ?? []) {
      map[eq.id.toString()] = eq.name;
    }
    return map;
  }, [equipment]);
  const allTasks = tasks ?? [];
  const pending = allTasks.filter(
    (t) => t.status === MaintenanceStatus.pending
  );
  const completed = allTasks.filter(
    (t) => t.status === MaintenanceStatus.completed
  );
  const overdueTasks = allTasks.filter(isOverdue);
  async function handleMarkDone(task) {
    const taskIdStr = task.id.toString();
    setMarkingId(taskIdStr);
    try {
      const req = {
        id: task.id,
        equipmentId: task.equipmentId,
        taskDescription: task.taskDescription,
        dueDate: task.dueDate,
        frequency: task.frequency,
        status: MaintenanceStatus.completed,
        lastCompletedDate: BigInt(Date.now()) * 1000000n
      };
      await updateTask.mutateAsync(req);
      ue.success("Tâche marquée comme terminée");
    } catch {
      ue.error("Erreur lors de la mise à jour");
    } finally {
      setMarkingId(null);
    }
  }
  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deleteTask.mutateAsync(deleteTarget.id);
      ue.success("Tâche supprimée");
    } catch {
      ue.error("Erreur lors de la suppression");
    } finally {
      setDeleteTarget(null);
    }
  }
  function openAdd() {
    setEditTask(null);
    setFormOpen(true);
  }
  function openEdit(task) {
    setEditTask(task);
    setFormOpen(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "Maintenance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
          pending.length,
          " tâche",
          pending.length !== 1 ? "s" : "",
          " en attente",
          overdueTasks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-red-400", children: [
            "· ",
            overdueTasks.length,
            " en retard"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "gap-2",
          onClick: openAdd,
          "data-ocid": "add-maintenance-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "Nouvelle Tâche"
          ]
        }
      )
    ] }),
    !isLoading && allTasks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SummaryCards,
      {
        total: allTasks.length,
        pending: pending.length,
        overdue: overdueTasks.length,
        completed: completed.length
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["m1", "m2", "m3", "m4"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, id)) }) : allTasks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 gap-3 text-center",
        "data-ocid": "maintenance-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-8 h-8 text-primary/60" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Aucune tâche de maintenance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "Planifiez votre première tâche pour suivre la maintenance de vos équipements." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "mt-1",
              onClick: openAdd,
              "data-ocid": "add-first-maintenance-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
                "Ajouter une tâche"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto scrollbar-thin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[700px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Équipement" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Description Tâche" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap", children: "Date d'Échéance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap", children: "Dernière Complétion" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Fréquence" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Statut" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: allTasks.map((task) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        TaskRow,
        {
          task,
          equipmentName: equipmentMap[task.equipmentId.toString()] ?? `Équipement #${task.equipmentId}`,
          overdue: isOverdue(task),
          onMarkDone: handleMarkDone,
          onEdit: openEdit,
          onDelete: setDeleteTarget,
          markingId
        },
        task.id.toString()
      )) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      TaskFormDialog,
      {
        open: formOpen,
        onClose: () => {
          setFormOpen(false);
          setEditTask(null);
        },
        editTask
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          AlertDialogContent,
          {
            className: "bg-card border-border",
            "data-ocid": "delete-confirm-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "font-display text-foreground", children: "Supprimer la tâche ?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { className: "text-muted-foreground", children: [
                  "Cette action est irréversible. La tâche «",
                  deleteTarget == null ? void 0 : deleteTarget.taskDescription,
                  "» sera définitivement supprimée."
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AlertDialogCancel,
                  {
                    className: "bg-transparent border-border text-foreground hover:bg-muted/30",
                    "data-ocid": "delete-cancel-btn",
                    children: "Annuler"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AlertDialogAction,
                  {
                    className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                    onClick: handleDeleteConfirm,
                    "data-ocid": "delete-confirm-btn",
                    children: "Supprimer"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  Maintenance as default
};
