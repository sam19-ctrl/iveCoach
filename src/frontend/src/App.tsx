import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  useNavigate,
} from "@tanstack/react-router";
import { Suspense, lazy, useEffect } from "react";

const HomePage = lazy(() => import("@/pages/HomePage"));
const BrowsePage = lazy(() => import("@/pages/BrowsePage"));
const InstructorPage = lazy(() => import("@/pages/InstructorPage"));
const MySessionsPage = lazy(() => import("@/pages/MySessionsPage"));
const AdminPage = lazy(() => import("@/pages/AdminPage"));
const ProfileSetupPage = lazy(() => import("@/pages/ProfileSetupPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/RegisterPage"));
const CoachDashboardPage = lazy(() => import("@/pages/CoachDashboardPage"));
const VideoSessionPage = lazy(() => import("@/pages/VideoSessionPage"));

const PageLoader = () => (
  <div className="max-w-7xl mx-auto px-4 py-12">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {["a", "b", "c", "d", "e", "f"].map((k) => (
        <Skeleton key={k} className="h-72 rounded-lg" />
      ))}
    </div>
  </div>
);

// Redirect unauthenticated / unregistered users to /register on app open
function AuthRedirect() {
  const { isAuthenticated, isLoading, isRegistered } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated || isRegistered === false) {
      void navigate({ to: "/register", replace: true });
    }
  }, [isAuthenticated, isLoading, isRegistered, navigate]);

  return null;
}

function RootLayout() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

const rootRoute = createRootRoute({ component: RootLayout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AuthRedirect />
      <HomePage />
    </Suspense>
  ),
});

const browseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/browse",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <BrowsePage />
    </Suspense>
  ),
});

const instructorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/instructor/$id",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <InstructorPage />
    </Suspense>
  ),
});

const mySessionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/my-sessions",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <MySessionsPage />
    </Suspense>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminPage />
    </Suspense>
  ),
});

const profileSetupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/setup",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ProfileSetupPage />
    </Suspense>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <RegisterPage />
    </Suspense>
  ),
});

const coachDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/coach-dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <CoachDashboardPage />
    </Suspense>
  ),
});

const videoSessionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/session/$bookingId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <VideoSessionPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  browseRoute,
  instructorRoute,
  mySessionsRoute,
  adminRoute,
  profileSetupRoute,
  loginRoute,
  registerRoute,
  coachDashboardRoute,
  videoSessionRoute,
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
