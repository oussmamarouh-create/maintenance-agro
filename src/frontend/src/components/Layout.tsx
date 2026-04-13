import { useIsMobile } from "@/hooks/use-mobile";
import {
  useGetMyWorkerProfile,
  useIsAdmin,
  useIsApprovedWorker,
} from "@/hooks/useApi";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
}

// Routes that do NOT require auth gating
const PUBLIC_ROUTES = ["/signup"];

function PendingApprovalScreen() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div
        className="max-w-sm w-full bg-card border border-border rounded-2xl p-8 text-center space-y-4 shadow-elevated"
        data-ocid="pending-approval-screen"
      >
        <div className="w-16 h-16 rounded-full bg-yellow-400/10 border-2 border-yellow-400/30 flex items-center justify-center mx-auto">
          <Loader2 className="w-7 h-7 text-yellow-400 animate-spin" />
        </div>
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">
            En attente d'approbation
          </h2>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            Votre demande d'inscription a été soumise. Un administrateur doit
            approuver votre compte avant que vous puissiez accéder à
            l'application.
          </p>
        </div>
        <div className="rounded-lg bg-muted/40 border border-border px-4 py-3 text-xs text-muted-foreground">
          Veuillez réessayer plus tard ou contacter votre responsable.
        </div>
      </div>
    </div>
  );
}

export function Layout({ children }: LayoutProps) {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const { loginStatus } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";

  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: isApproved, isLoading: approvedLoading } =
    useIsApprovedWorker();
  const { data: workerProfile, isLoading: profileLoading } =
    useGetMyWorkerProfile();

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
  const authLoading = adminLoading || approvedLoading || profileLoading;

  useEffect(() => {
    if (!isLoggedIn || isPublicRoute || authLoading) return;
    // Redirect unauthenticated (no profile + not admin) to signup
    if (!isAdmin && !isApproved && workerProfile === null) {
      navigate({ to: "/signup" });
    }
  }, [
    isLoggedIn,
    isAdmin,
    isApproved,
    workerProfile,
    authLoading,
    isPublicRoute,
    navigate,
  ]);

  const handleMenuToggle = () => setSidebarOpen((v) => !v);
  const handleClose = () => setSidebarOpen(false);

  // Show loading while checking auth
  if (isLoggedIn && !isPublicRoute && authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  // Show pending screen: has a profile but not approved and not admin
  if (
    isLoggedIn &&
    !isPublicRoute &&
    !authLoading &&
    !isAdmin &&
    !isApproved &&
    workerProfile !== null &&
    workerProfile !== undefined
  ) {
    return <PendingApprovalScreen />;
  }

  return (
    <div className="min-h-screen bg-background flex">
      {!isPublicRoute && <Sidebar open={sidebarOpen} onClose={handleClose} />}

      {/* Main content area */}
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 transition-all duration-300",
          !isPublicRoute && !isMobile && "ml-64",
        )}
      >
        {!isPublicRoute && (
          <Header onMenuToggle={handleMenuToggle} sidebarOpen={sidebarOpen} />
        )}

        {/* Page content */}
        <main
          className={cn("flex-1 overflow-auto", !isPublicRoute && "pt-14")}
          data-ocid="main-content"
        >
          <div className="p-4 md:p-6">{children}</div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border bg-card px-4 py-3 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Construit avec amour par{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              window.location.hostname,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
