import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDashboardStats,
  useListMaintenanceTasks,
  useRecentActivity,
} from "@/hooks/useApi";
import { ActivityKind, MaintenanceStatus } from "@/types";
import type { MaintenanceTask, RecentActivity } from "@/types";
import {
  AlertTriangle,
  BarChart3,
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  Package,
  Wrench,
} from "lucide-react";

// ─── Stat Card ─────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  icon: Icon,
  iconBg,
  isLoading,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  iconBg: string;
  isLoading: boolean;
}) {
  if (isLoading) {
    return <Skeleton className="h-24 rounded-lg" />;
  }
  return (
    <div
      className="stat-card bg-card border border-border rounded-xl p-4 hover:border-primary/40 transition-colors"
      data-ocid="stat-card"
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider leading-tight">
          {label}
        </p>
        <div
          className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center shrink-0`}
        >
          <Icon className="w-4 h-4 text-primary-foreground" />
        </div>
      </div>
      <p className="font-display text-3xl font-bold text-foreground tabular-nums">
        {value}
      </p>
    </div>
  );
}

// ─── Activity Icon ──────────────────────────────────────────────────────────

function ActivityIcon({ kind }: { kind: ActivityKind }) {
  if (kind === ActivityKind.booking) {
    return (
      <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
        <CalendarCheck className="w-3.5 h-3.5 text-primary" />
      </div>
    );
  }
  return (
    <div className="w-8 h-8 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0">
      <Package className="w-3.5 h-3.5 text-emerald-400" />
    </div>
  );
}

// ─── Activity Row ───────────────────────────────────────────────────────────

function ActivityRow({ item }: { item: RecentActivity }) {
  const date = new Date(Number(item.timestamp) / 1_000_000);
  const formattedDate = date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className="flex items-start gap-3 px-4 py-3 hover:bg-muted/20 transition-colors"
      data-ocid="activity-row"
    >
      <ActivityIcon kind={item.kind} />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground/85 leading-snug break-words">
          {item.description}
        </p>
        <p className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1">
          <Clock className="w-3 h-3 shrink-0" />
          {formattedDate}
        </p>
      </div>
    </div>
  );
}

// ─── Maintenance Alert Row ─────────────────────────────────────────────────

const frequencyLabels: Record<string, string> = {
  oneTime: "Ponctuel",
  weekly: "Hebdomadaire",
  monthly: "Mensuel",
  quarterly: "Trimestriel",
  yearly: "Annuel",
};

function MaintenanceAlertRow({ task }: { task: MaintenanceTask }) {
  const dueDate = new Date(Number(task.dueDate) / 1_000_000);
  const now = Date.now();
  const msUntilDue = dueDate.getTime() - now;
  const daysUntilDue = Math.ceil(msUntilDue / (1000 * 60 * 60 * 24));

  const isOverdue = daysUntilDue < 0;
  const urgencyClass = isOverdue
    ? "text-destructive"
    : daysUntilDue <= 2
      ? "text-amber-400"
      : "text-muted-foreground";

  const dueDateLabel = isOverdue
    ? `En retard de ${Math.abs(daysUntilDue)} j`
    : daysUntilDue === 0
      ? "Aujourd'hui"
      : `Dans ${daysUntilDue} j`;

  return (
    <div
      className="flex items-start gap-3 px-4 py-3 hover:bg-amber-500/5 transition-colors"
      data-ocid="maintenance-alert-row"
    >
      <div className="w-8 h-8 rounded-full bg-amber-500/15 flex items-center justify-center shrink-0 mt-0.5">
        <Wrench className="w-3.5 h-3.5 text-amber-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {task.taskDescription}
        </p>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          <Badge
            variant="outline"
            className="text-[10px] px-1.5 py-0 border-amber-500/30 text-amber-400 bg-amber-500/10"
          >
            {frequencyLabels[task.frequency] ?? task.frequency}
          </Badge>
          <span className={`text-[11px] font-medium ${urgencyClass}`}>
            {dueDateLabel}
          </span>
        </div>
      </div>
      <span className="text-[11px] text-muted-foreground shrink-0">
        {dueDate.toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "short",
        })}
      </span>
    </div>
  );
}

// ─── Dashboard Page ────────────────────────────────────────────────────────

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: activity, isLoading: actLoading } = useRecentActivity();
  const { data: maintenance, isLoading: maintLoading } =
    useListMaintenanceTasks();

  // Filter: pending tasks due within 7 days (or overdue)
  const now = Date.now();
  const sevenDays = 7 * 24 * 60 * 60 * 1000;
  const upcomingMaintenance = (maintenance ?? [])
    .filter((t) => {
      if (t.status === MaintenanceStatus.completed) return false;
      const dueMs = Number(t.dueDate) / 1_000_000;
      return dueMs <= now + sevenDays;
    })
    .sort((a, b) => Number(a.dueDate) - Number(b.dueDate));

  const recentActivities = (activity ?? []).slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard
          label="Total Équipements"
          value={stats ? stats.totalEquipment.toString() : "—"}
          icon={Package}
          iconBg="bg-primary/80"
          isLoading={statsLoading}
        />
        <StatCard
          label="Réservations Actives"
          value={stats ? stats.activeBookings.toString() : "—"}
          icon={CalendarCheck}
          iconBg="bg-emerald-600/80"
          isLoading={statsLoading}
        />
        <StatCard
          label="Maintenances en Attente"
          value={stats ? stats.pendingMaintenance.toString() : "—"}
          icon={Wrench}
          iconBg="bg-amber-600/80"
          isLoading={statsLoading}
        />
      </div>

      {/* ── Upcoming Maintenance Alerts ── */}
      <section
        className="bg-card border border-border rounded-xl overflow-hidden"
        data-ocid="maintenance-alerts-section"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h2 className="font-display font-semibold text-foreground text-sm">
            Maintenances à venir — 7 prochains jours
          </h2>
          {!maintLoading && upcomingMaintenance.length > 0 && (
            <Badge
              variant="outline"
              className="ml-auto text-[11px] border-amber-500/30 text-amber-400 bg-amber-500/10"
            >
              {upcomingMaintenance.length}
            </Badge>
          )}
        </div>

        {maintLoading ? (
          <div className="p-4 space-y-3">
            {["m1", "m2", "m3"].map((id) => (
              <Skeleton key={id} className="h-14 rounded" />
            ))}
          </div>
        ) : upcomingMaintenance.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 gap-2"
            data-ocid="maintenance-alerts-empty"
          >
            <CheckCircle2 className="w-8 h-8 text-emerald-400/50" />
            <p className="text-muted-foreground text-sm text-center px-4">
              Aucune maintenance prévue dans les 7 prochains jours
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {upcomingMaintenance.map((task) => (
              <MaintenanceAlertRow key={task.id.toString()} task={task} />
            ))}
          </div>
        )}
      </section>

      {/* ── Recent Activity ── */}
      <section
        className="bg-card border border-border rounded-xl overflow-hidden"
        data-ocid="activity-section"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
          <BarChart3 className="w-4 h-4 text-primary" />
          <h2 className="font-display font-semibold text-foreground text-sm">
            Activité Récente
          </h2>
          {!actLoading && recentActivities.length > 0 && (
            <span className="ml-auto text-xs text-muted-foreground flex items-center gap-1">
              <CalendarClock className="w-3.5 h-3.5" />5 dernières actions
            </span>
          )}
        </div>

        {actLoading ? (
          <div className="p-4 space-y-3">
            {["a1", "a2", "a3", "a4", "a5"].map((id) => (
              <Skeleton key={id} className="h-12 rounded" />
            ))}
          </div>
        ) : recentActivities.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-10 gap-2"
            data-ocid="activity-empty"
          >
            <BarChart3 className="w-8 h-8 text-muted-foreground/30" />
            <p className="text-muted-foreground text-sm text-center px-4">
              Aucune activité récente à afficher
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {recentActivities.map((item) => (
              <ActivityRow key={item.id.toString()} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
