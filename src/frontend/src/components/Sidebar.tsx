import { useIsMobile } from "@/hooks/use-mobile";
import {
  useIsAdmin,
  useListConversations,
  useListNotifications,
} from "@/hooks/useApi";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  Bell,
  CalendarCheck,
  LogOut,
  MessageCircle,
  Newspaper,
  Settings2,
  Shield,
  User,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { useState } from "react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

/** Logo image with graceful fallback to a colored monogram */
function LogoImg() {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0">
      <span className="text-primary font-display font-bold text-xs select-none">
        AA
      </span>
    </div>
  ) : (
    <img
      src="/assets/logo.png"
      alt="Agro industrielle Al Atlas"
      width={32}
      height={32}
      className="w-8 h-8 object-contain rounded-md shrink-0"
      onError={() => setFailed(true)}
    />
  );
}

const mainNavItems = [
  { to: "/", label: "Tableau de Bord", icon: BarChart3, end: true },
  { to: "/travailleurs", label: "Travailleurs", icon: Users },
  { to: "/machines", label: "Machines", icon: Settings2 },
  { to: "/reservations", label: "Réservations", icon: CalendarCheck },
  { to: "/maintenance", label: "Maintenance", icon: Wrench },
  { to: "/notifications", label: "Notifications", icon: Bell, badge: "notif" },
  { to: "/feed", label: "Fil d'actualité", icon: Newspaper },
  { to: "/messages", label: "Messages", icon: MessageCircle, badge: "msg" },
  { to: "/profil", label: "Profil", icon: User },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const isMobile = useIsMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const { clear } = useInternetIdentity();
  const { data: notifications } = useListNotifications();
  const { data: conversations } = useListConversations();
  const { data: isAdmin } = useIsAdmin();

  const unreadNotifCount = notifications?.filter((n) => !n.isRead).length ?? 0;
  const unreadMsgCount =
    conversations?.reduce((acc, c) => acc + Number(c.unreadCount ?? 0n), 0) ??
    0;

  function handleLogout() {
    clear();
    navigate({ to: "/" });
  }

  const allNavItems = isAdmin
    ? [...mainNavItems, { to: "/admin", label: "Administration", icon: Shield }]
    : mainNavItems;

  function getBadgeCount(badge: string | undefined): number {
    if (badge === "notif") return unreadNotifCount;
    if (badge === "msg") return unreadMsgCount;
    return 0;
  }

  return (
    <>
      {/* Overlay for mobile */}
      {isMobile && open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          role="presentation"
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        data-ocid="sidebar"
        className={cn(
          "fixed left-0 top-0 z-40 h-full flex flex-col",
          "w-64 bg-sidebar border-r border-sidebar-border",
          "transition-transform duration-300 ease-in-out",
          isMobile
            ? open
              ? "translate-x-0 shadow-elevated"
              : "-translate-x-full"
            : "translate-x-0",
        )}
        aria-label="Navigation principale"
      >
        {/* Logo / Brand */}
        <div className="flex items-center justify-between h-14 px-4 border-b border-sidebar-border shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <LogoImg />
            <span className="font-display font-bold text-[13px] tracking-tight leading-tight min-w-0 truncate">
              <span className="text-primary">Agro</span>{" "}
              <span className="text-sidebar-foreground">industrielle</span>{" "}
              <span className="text-accent">Al Atlas</span>
            </span>
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-md text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
              aria-label="Fermer le menu"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {allNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              "end" in item && item.end
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);
            const isAdminItem = item.to === "/admin";
            const badgeCount = getBadgeCount(
              "badge" in item ? item.badge : undefined,
            );

            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={isMobile ? onClose : undefined}
                data-ocid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-").replace(/'/g, "")}`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : isAdminItem
                      ? "text-yellow-400/90 hover:text-yellow-300 hover:bg-sidebar-accent"
                      : "text-sidebar-foreground/75 hover:text-sidebar-foreground hover:bg-sidebar-accent",
                )}
              >
                <Icon className="w-4.5 h-4.5 shrink-0" />
                <span className="flex-1 min-w-0 truncate">{item.label}</span>
                {badgeCount > 0 && (
                  <span
                    className={cn(
                      "inline-flex items-center justify-center min-w-[18px] h-[18px] px-1",
                      "rounded-full text-[11px] font-semibold leading-none",
                      isActive
                        ? "bg-primary-foreground text-primary"
                        : "bg-primary text-primary-foreground",
                    )}
                    data-ocid={`badge-${"badge" in item ? item.badge : ""}`}
                  >
                    {badgeCount > 99 ? "99+" : badgeCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom logout */}
        <div className="border-t border-sidebar-border px-2 py-3 shrink-0">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            data-ocid="nav-logout"
          >
            <LogOut className="w-4.5 h-4.5 shrink-0" />
            <span>DÉCONNEXION</span>
          </button>
        </div>
      </aside>
    </>
  );
}
