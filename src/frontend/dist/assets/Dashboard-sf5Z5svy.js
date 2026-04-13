import { c as createLucideIcon, u as useDashboardStats, a as useRecentActivity, b as useListMaintenanceTasks, M as MaintenanceStatus, j as jsxRuntimeExports, C as CalendarCheck, W as Wrench, S as Skeleton, d as ChartColumn, A as ActivityKind } from "./index-xCKZxBCG.js";
import { B as Badge } from "./badge-CoJSHBe6.js";
import { P as Package } from "./package-BIKOmbo4.js";
import { T as TriangleAlert } from "./triangle-alert-js89Kb72.js";
import { C as CircleCheck } from "./circle-check-rPRnnT4Y.js";
import { C as Clock } from "./clock-Cs7sB-Yb.js";
import "./index-BMbOf1XO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5", key: "1osxxc" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M3 10h5", key: "r794hk" }],
  ["path", { d: "M17.5 17.5 16 16.3V14", key: "akvzfd" }],
  ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
];
const CalendarClock = createLucideIcon("calendar-clock", __iconNode);
function StatCard({
  label,
  value,
  icon: Icon,
  iconBg,
  isLoading
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-lg" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "stat-card bg-card border border-border rounded-xl p-4 hover:border-primary/40 transition-colors",
      "data-ocid": "stat-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs font-medium uppercase tracking-wider leading-tight", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center shrink-0`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary-foreground" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-bold text-foreground tabular-nums", children: value })
      ]
    }
  );
}
function ActivityIcon({ kind }) {
  if (kind === ActivityKind.booking) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-3.5 h-3.5 text-primary" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-3.5 h-3.5 text-emerald-400" }) });
}
function ActivityRow({ item }) {
  const date = new Date(Number(item.timestamp) / 1e6);
  const formattedDate = date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-3 px-4 py-3 hover:bg-muted/20 transition-colors",
      "data-ocid": "activity-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityIcon, { kind: item.kind }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/85 leading-snug break-words", children: item.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground mt-1 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 shrink-0" }),
            formattedDate
          ] })
        ] })
      ]
    }
  );
}
const frequencyLabels = {
  oneTime: "Ponctuel",
  weekly: "Hebdomadaire",
  monthly: "Mensuel",
  quarterly: "Trimestriel",
  yearly: "Annuel"
};
function MaintenanceAlertRow({ task }) {
  const dueDate = new Date(Number(task.dueDate) / 1e6);
  const now = Date.now();
  const msUntilDue = dueDate.getTime() - now;
  const daysUntilDue = Math.ceil(msUntilDue / (1e3 * 60 * 60 * 24));
  const isOverdue = daysUntilDue < 0;
  const urgencyClass = isOverdue ? "text-destructive" : daysUntilDue <= 2 ? "text-amber-400" : "text-muted-foreground";
  const dueDateLabel = isOverdue ? `En retard de ${Math.abs(daysUntilDue)} j` : daysUntilDue === 0 ? "Aujourd'hui" : `Dans ${daysUntilDue} j`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-3 px-4 py-3 hover:bg-amber-500/5 transition-colors",
      "data-ocid": "maintenance-alert-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-amber-500/15 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-3.5 h-3.5 text-amber-400" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: task.taskDescription }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-[10px] px-1.5 py-0 border-amber-500/30 text-amber-400 bg-amber-500/10",
                children: frequencyLabels[task.frequency] ?? task.frequency
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[11px] font-medium ${urgencyClass}`, children: dueDateLabel })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground shrink-0", children: dueDate.toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "short"
        }) })
      ]
    }
  );
}
function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: activity, isLoading: actLoading } = useRecentActivity();
  const { data: maintenance, isLoading: maintLoading } = useListMaintenanceTasks();
  const now = Date.now();
  const sevenDays = 7 * 24 * 60 * 60 * 1e3;
  const upcomingMaintenance = (maintenance ?? []).filter((t) => {
    if (t.status === MaintenanceStatus.completed) return false;
    const dueMs = Number(t.dueDate) / 1e6;
    return dueMs <= now + sevenDays;
  }).sort((a, b) => Number(a.dueDate) - Number(b.dueDate));
  const recentActivities = (activity ?? []).slice(0, 5);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Équipements",
          value: stats ? stats.totalEquipment.toString() : "—",
          icon: Package,
          iconBg: "bg-primary/80",
          isLoading: statsLoading
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Réservations Actives",
          value: stats ? stats.activeBookings.toString() : "—",
          icon: CalendarCheck,
          iconBg: "bg-emerald-600/80",
          isLoading: statsLoading
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Maintenances en Attente",
          value: stats ? stats.pendingMaintenance.toString() : "—",
          icon: Wrench,
          iconBg: "bg-amber-600/80",
          isLoading: statsLoading
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "bg-card border border-border rounded-xl overflow-hidden",
        "data-ocid": "maintenance-alerts-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-3 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-amber-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm", children: "Maintenances à venir — 7 prochains jours" }),
            !maintLoading && upcomingMaintenance.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "ml-auto text-[11px] border-amber-500/30 text-amber-400 bg-amber-500/10",
                children: upcomingMaintenance.length
              }
            )
          ] }),
          maintLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: ["m1", "m2", "m3"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded" }, id)) }) : upcomingMaintenance.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-10 gap-2",
              "data-ocid": "maintenance-alerts-empty",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-emerald-400/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center px-4", children: "Aucune maintenance prévue dans les 7 prochains jours" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: upcomingMaintenance.map((task) => /* @__PURE__ */ jsxRuntimeExports.jsx(MaintenanceAlertRow, { task }, task.id.toString())) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "bg-card border border-border rounded-xl overflow-hidden",
        "data-ocid": "activity-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-3 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm", children: "Activité Récente" }),
            !actLoading && recentActivities.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarClock, { className: "w-3.5 h-3.5" }),
              "5 dernières actions"
            ] })
          ] }),
          actLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: ["a1", "a2", "a3", "a4", "a5"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded" }, id)) }) : recentActivities.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-10 gap-2",
              "data-ocid": "activity-empty",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-8 h-8 text-muted-foreground/30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center px-4", children: "Aucune activité récente à afficher" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: recentActivities.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(ActivityRow, { item }, item.id.toString())) })
        ]
      }
    )
  ] });
}
export {
  Dashboard as default
};
