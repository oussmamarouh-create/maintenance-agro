import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useClearAllNotifications,
  useListNotifications,
  useMarkNotificationRead,
} from "@/hooks/useApi";
import { cn } from "@/lib/utils";
import type { Notification } from "@/types";
import { NotificationType } from "@/types";
import {
  Bell,
  BellOff,
  Calendar,
  CheckCheck,
  Heart,
  Info,
  MessageCircle,
  Trash2,
  UserPlus,
  Wrench,
} from "lucide-react";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function relativeTime(timestamp: bigint | number): string {
  const ms =
    typeof timestamp === "bigint"
      ? Number(timestamp) / 1_000_000
      : Number(timestamp);
  const diffSec = Math.floor((Date.now() - ms) / 1000);

  if (diffSec < 60) return "à l'instant";
  if (diffSec < 3600) {
    const m = Math.floor(diffSec / 60);
    return `il y a ${m} minute${m > 1 ? "s" : ""}`;
  }
  if (diffSec < 86400) {
    const h = Math.floor(diffSec / 3600);
    return `il y a ${h} heure${h > 1 ? "s" : ""}`;
  }
  const d = Math.floor(diffSec / 86400);
  if (d < 30) return `il y a ${d} jour${d > 1 ? "s" : ""}`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `il y a ${mo} mois`;
  const y = Math.floor(mo / 12);
  return `il y a ${y} an${y > 1 ? "s" : ""}`;
}

// ─── Type config ─────────────────────────────────────────────────────────────

const typeConfig: Record<
  NotificationType,
  {
    label: string;
    icon: React.ReactNode;
    badgeClass: string;
    iconClass: string;
  }
> = {
  [NotificationType.systemAlert]: {
    label: "Alerte système",
    icon: <Info className="w-4 h-4" />,
    badgeClass: "bg-destructive/15 text-destructive border-destructive/20",
    iconClass: "bg-destructive/10 text-destructive",
  },
  [NotificationType.bookingApproaching]: {
    label: "Réservation à venir",
    icon: <Calendar className="w-4 h-4" />,
    badgeClass: "bg-primary/15 text-primary border-primary/20",
    iconClass: "bg-primary/10 text-primary",
  },
  [NotificationType.maintenanceReminder]: {
    label: "Rappel maintenance",
    icon: <Wrench className="w-4 h-4" />,
    badgeClass: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    iconClass: "bg-amber-500/10 text-amber-400",
  },
  [NotificationType.socialLike]: {
    label: "J'aime",
    icon: <Heart className="w-4 h-4" />,
    badgeClass: "bg-rose-500/15 text-rose-400 border-rose-500/20",
    iconClass: "bg-rose-500/10 text-rose-400",
  },
  [NotificationType.socialComment]: {
    label: "Commentaire",
    icon: <MessageCircle className="w-4 h-4" />,
    badgeClass: "bg-primary/15 text-primary border-primary/20",
    iconClass: "bg-primary/10 text-primary",
  },
  [NotificationType.socialFollow]: {
    label: "Nouvel abonné",
    icon: <UserPlus className="w-4 h-4" />,
    badgeClass: "bg-green-500/15 text-green-400 border-green-500/20",
    iconClass: "bg-green-500/10 text-green-400",
  },
  [NotificationType.newMessage]: {
    label: "Nouveau message",
    icon: <MessageCircle className="w-4 h-4" />,
    badgeClass: "bg-primary/15 text-primary border-primary/20",
    iconClass: "bg-primary/10 text-primary",
  },
};

// ─── Notification row ─────────────────────────────────────────────────────────

function NotificationRow({
  notif,
  onToggleRead,
}: {
  notif: Notification;
  onToggleRead: (id: Notification["id"], currentRead: boolean) => void;
}) {
  const config = typeConfig[notif.notifType];

  return (
    <button
      type="button"
      onClick={() => onToggleRead(notif.id, notif.isRead)}
      className={cn(
        "w-full flex items-start gap-3 px-4 py-3.5 transition-colors text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
        notif.isRead
          ? "opacity-60 hover:opacity-90 hover:bg-muted/10 cursor-pointer"
          : "bg-primary/[0.06] hover:bg-primary/[0.1] cursor-pointer",
      )}
      data-ocid="notification-row"
      aria-label={
        notif.isRead
          ? `Marquer non lu : ${notif.message}`
          : `Marquer comme lu : ${notif.message}`
      }
      title={
        notif.isRead
          ? "Cliquer pour marquer non lu"
          : "Cliquer pour marquer comme lu"
      }
    >
      {/* Icon + unread indicator */}
      <div className="relative shrink-0 mt-0.5">
        <div
          className={cn(
            "w-8 h-8 rounded-full flex items-center justify-center",
            config.iconClass,
          )}
        >
          {config.icon}
        </div>
        {!notif.isRead && (
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-background" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm leading-relaxed break-words",
            notif.isRead
              ? "text-muted-foreground"
              : "text-foreground font-medium",
          )}
        >
          {notif.message}
        </p>
        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <Badge
            variant="outline"
            className={cn("text-[10px] border shrink-0", config.badgeClass)}
          >
            {config.label}
          </Badge>
          <span className="text-[11px] text-muted-foreground">
            {relativeTime(notif.timestamp)}
          </span>
          {notif.isRead && (
            <span className="text-[10px] text-muted-foreground/50 italic">
              lu
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

// ─── Loading skeletons ────────────────────────────────────────────────────────

function NotificationsSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden divide-y divide-border">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-start gap-3 px-4 py-3.5">
          <Skeleton className="w-8 h-8 rounded-full shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4 rounded" />
            <Skeleton className="h-3 w-1/3 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Empty state ─────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 gap-4 text-center"
      data-ocid="notifications-empty"
    >
      <div className="relative w-20 h-20 rounded-2xl bg-muted flex items-center justify-center">
        <Bell className="w-9 h-9 text-muted-foreground/30" />
        <BellOff className="w-4 h-4 text-muted-foreground/50 absolute bottom-2 right-2" />
      </div>
      <div className="space-y-1.5">
        <p className="font-display font-semibold text-foreground text-base">
          Aucune notification pour le moment
        </p>
        <p className="text-muted-foreground text-sm max-w-xs">
          Vous serez notifié ici lorsqu'une réservation, un rappel de
          maintenance ou une alerte vous sera adressée.
        </p>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function Notifications() {
  const { data: notifications, isLoading } = useListNotifications();
  const { mutate: markRead } = useMarkNotificationRead();
  const { mutate: clearAll, isPending: clearing } = useClearAllNotifications();

  const list = notifications ?? [];
  const unreadItems = list.filter((n) => !n.isRead);
  const unread = unreadItems.length;

  function markAllRead() {
    for (const n of unreadItems) {
      markRead({ id: n.id, isRead: true });
    }
  }

  function handleToggleRead(id: Notification["id"], currentRead: boolean) {
    // Toggle: if read → mark unread; if unread → mark read
    markRead({ id, isRead: !currentRead });
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display font-bold text-xl text-foreground">
              Notifications
            </h1>
            {unread > 0 && (
              <Badge
                className="bg-primary text-primary-foreground text-[10px] font-semibold px-1.5 py-0.5 rounded-full min-w-[1.25rem] text-center"
                data-ocid="unread-count-badge"
              >
                {unread}
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm mt-0.5">
            {list.length === 0
              ? "Aucune notification"
              : unread > 0
                ? `${unread} non lue${unread > 1 ? "s" : ""} — cliquer sur une notification pour changer son statut`
                : "Tout est lu"}
          </p>
        </div>

        {/* Actions */}
        {list.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            {unread > 0 && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                onClick={markAllRead}
                data-ocid="mark-all-read-btn"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Marquer tout comme lu</span>
                <span className="sm:hidden">Tout lu</span>
              </Button>
            )}

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-xs text-muted-foreground hover:text-destructive hover:border-destructive/30"
                  disabled={clearing}
                  data-ocid="clear-notifications-btn"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Effacer tout</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Effacer toutes les notifications ?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    Cette action est irréversible. Toutes vos notifications
                    seront supprimées définitivement.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Annuler</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => clearAll()}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    data-ocid="confirm-clear-btn"
                  >
                    Effacer tout
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        )}
      </div>

      {/* Body */}
      {isLoading ? (
        <NotificationsSkeleton />
      ) : list.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="divide-y divide-border">
            {list.map((notif) => (
              <NotificationRow
                key={notif.id.toString()}
                notif={notif}
                onToggleRead={handleToggleRead}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
