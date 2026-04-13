import { Layout } from "@/components/Layout";
import {
  Link,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

import { Skeleton } from "@/components/ui/skeleton";
// ---- Lazy page imports ----
import { Suspense, lazy } from "react";

const Dashboard = lazy(() => import("@/pages/Dashboard"));
const Travailleurs = lazy(() => import("@/pages/Travailleurs"));
const Reservations = lazy(() => import("@/pages/Reservations"));
const Maintenance = lazy(() => import("@/pages/Maintenance"));
const Notifications = lazy(() => import("@/pages/Notifications"));
const Profil = lazy(() => import("@/pages/Profil"));
const Admin = lazy(() => import("@/pages/Admin"));
const Signup = lazy(() => import("@/pages/Signup"));
const Feed = lazy(() => import("@/pages/Feed"));
const Messages = lazy(() => import("@/pages/Messages"));
const WorkerProfile = lazy(() => import("@/pages/WorkerProfile"));
const Machines = lazy(() => import("@/pages/Machines"));

function PageLoader() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-48" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {["s1", "s2", "s3", "s4"].map((id) => (
          <Skeleton key={id} className="h-28 rounded-lg" />
        ))}
      </div>
      <Skeleton className="h-64 rounded-lg" />
    </div>
  );
}

function RootComponent() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4 text-center">
      <p className="text-6xl font-display font-bold text-primary">404</p>
      <p className="text-foreground/60 text-lg">Page introuvable</p>
      <Link to="/" className="text-primary hover:underline text-sm font-medium">
        ← Retour au tableau de bord
      </Link>
    </div>
  );
}

// ---- Route tree ----
const rootRoute = createRootRoute({ component: RootComponent });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Dashboard />,
});

const travailleursRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/travailleurs",
  component: () => <Travailleurs />,
});

const machinesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/machines",
  component: () => <Machines />,
});

const reservationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reservations",
  component: () => <Reservations />,
});

const maintenanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/maintenance",
  component: () => <Maintenance />,
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: () => <Notifications />,
});

const profilRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profil",
  component: () => <Profil />,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => <Admin />,
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  component: () => <Signup />,
});

const feedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/feed",
  component: () => <Feed />,
});

const messagesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/messages",
  component: () => <Messages />,
});

const messagesThreadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/messages/$workerId",
  component: () => <Messages />,
});

const workerProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/workers/$workerId",
  component: () => <WorkerProfile />,
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  component: NotFound,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  travailleursRoute,
  machinesRoute,
  reservationsRoute,
  maintenanceRoute,
  notificationsRoute,
  profilRoute,
  adminRoute,
  signupRoute,
  feedRoute,
  messagesRoute,
  messagesThreadRoute,
  workerProfileRoute,
  notFoundRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
