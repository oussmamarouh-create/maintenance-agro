import { useIsMobile } from "@/hooks/use-mobile";
import { useGetMyWorkerProfile, useIsAdmin } from "@/hooks/useApi";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Shield, User } from "lucide-react";

interface HeaderProps {
  onMenuToggle: () => void;
  sidebarOpen: boolean;
}

const routeLabels: Record<string, string> = {
  "/": "Tableau de Bord",
  "/equipements": "Équipements",
  "/reservations": "Réservations",
  "/maintenance": "Maintenance",
  "/notifications": "Notifications",
  "/profil": "Profil",
  "/admin": "Administration",
  "/signup": "Inscription",
};

export function Header({ onMenuToggle }: HeaderProps) {
  const isMobile = useIsMobile();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  const { data: isAdmin } = useIsAdmin();
  const { data: profile } = useGetMyWorkerProfile();

  const pageTitle = routeLabels[pathname] ?? "MAINTENANCE AGRO";
  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((w: string) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : isAdmin
      ? "AD"
      : "U";

  return (
    <header
      data-ocid="header"
      className={cn(
        "fixed top-0 right-0 z-20 h-14",
        "bg-card border-b border-border shadow-subtle",
        "flex items-center px-4 gap-3",
        "transition-all duration-300",
        isMobile ? "left-0" : "left-64",
      )}
    >
      {isMobile && (
        <button
          type="button"
          onClick={onMenuToggle}
          className="p-1.5 rounded-md text-foreground/60 hover:text-foreground hover:bg-muted transition-colors shrink-0"
          aria-label="Ouvrir le menu"
          data-ocid="hamburger-btn"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      <h1 className="flex-1 font-display font-semibold text-foreground text-[15px] truncate">
        {pageTitle}
      </h1>

      {isAdmin && (
        <span
          className="hidden sm:flex items-center gap-1 text-[11px] font-medium text-yellow-400/90 bg-yellow-400/10 border border-yellow-400/20 rounded-full px-2 py-0.5"
          title="Administrateur"
        >
          <Shield className="w-3 h-3" />
          Admin
        </span>
      )}

      {/* User avatar */}
      <Link
        to="/profil"
        className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0 cursor-pointer hover:bg-primary/30 transition-colors"
        data-ocid="user-avatar"
        title="Profil utilisateur"
        aria-label="Accéder au profil"
      >
        {profile?.name ? (
          <span className="text-primary font-semibold text-xs leading-none select-none">
            {initials}
          </span>
        ) : (
          <User className="w-4 h-4 text-primary" />
        )}
      </Link>
    </header>
  );
}
