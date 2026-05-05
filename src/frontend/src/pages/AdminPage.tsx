import type {
  Booking as BackendBooking,
  Credential,
  UserApprovalInfo,
  UserProfile,
  UserStats,
} from "@/backend";
import {
  BookingStatus,
  CredentialStatus,
  PaymentStatus,
  SessionMode,
  UserRole,
  UserStatus,
} from "@/backend";
import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import { SAMPLE_INSTRUCTORS } from "@/hooks/use-backend";
import { CATEGORY_LABELS } from "@/types";
import type { InstructorCategory } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Database,
  Eye,
  IndianRupee,
  LayoutDashboard,
  Menu,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Trash2,
  TrendingUp,
  UserCheck,
  UserCog,
  UserMinus,
  UserPlus,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { useState } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

type AdminTab =
  | "dashboard"
  | "user-records"
  | "users"
  | "approvals"
  | "bookings"
  | "credentials"
  | "revenue"
  | "settings";

// ── Admin Hooks ───────────────────────────────────────────────────────────────

function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["is-admin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

function useInitAdmin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.initAdmin();
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["is-admin"] });
      void qc.invalidateQueries({ queryKey: ["user-stats"] });
    },
  });
}

function useUserStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserStats>({
    queryKey: ["user-stats"],
    queryFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.getUserStats();
    },
    enabled: !!actor && !isFetching,
  });
}

function useAllUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserProfile[]>({
    queryKey: ["all-users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUserProfiles();
    },
    enabled: !!actor && !isFetching,
  });
}

function useSuspendUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) throw new Error("Not connected");
      const { Principal } = await import("@icp-sdk/core/principal");
      const result = await actor.suspendUser(Principal.fromText(userId));
      if ("err" in result) throw new Error(result.err);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["all-users"] });
      void qc.invalidateQueries({ queryKey: ["user-stats"] });
    },
  });
}

function useActivateUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) throw new Error("Not connected");
      const { Principal } = await import("@icp-sdk/core/principal");
      const result = await actor.activateUser(Principal.fromText(userId));
      if ("err" in result) throw new Error(result.err);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["all-users"] });
      void qc.invalidateQueries({ queryKey: ["user-stats"] });
    },
  });
}

function useDeleteUser() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) throw new Error("Not connected");
      const { Principal } = await import("@icp-sdk/core/principal");
      const result = await actor.deleteUser(Principal.fromText(userId));
      if ("err" in result) throw new Error(result.err);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["all-users"] });
      void qc.invalidateQueries({ queryKey: ["user-stats"] });
    },
  });
}

function useSetUserRole() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      role,
    }: {
      userId: string;
      role: UserRole;
    }) => {
      if (!actor) throw new Error("Not connected");
      const { Principal } = await import("@icp-sdk/core/principal");
      const result = await actor.setUserRole(Principal.fromText(userId), role);
      if ("err" in result) throw new Error(result.err);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["all-users"] });
    },
  });
}

function useAllBookings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BackendBooking[]>({
    queryKey: ["admin-bookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

function useApprovals() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserApprovalInfo[]>({
    queryKey: ["approvals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listApprovals();
    },
    enabled: !!actor && !isFetching,
  });
}

function useSetApproval() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      status,
    }: {
      userId: string;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      status: any;
    }) => {
      if (!actor) throw new Error("Not connected");
      const { Principal } = await import("@icp-sdk/core/principal");
      await actor.setApproval(Principal.fromText(userId), status);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["approvals"] });
    },
  });
}

function useCredentials() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Credential[]>({
    queryKey: ["admin-credentials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllCredentials();
    },
    enabled: !!actor && !isFetching,
  });
}

function useReviewCredential() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      credentialId,
      status,
      notes,
    }: {
      credentialId: bigint;
      status: CredentialStatus;
      notes: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.reviewCredential({ credentialId, status, notes });
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["admin-credentials"] });
    },
  });
}

// ── Static Chart Data ─────────────────────────────────────────────────────────

const MONTHLY_REVENUE = [
  { month: "Nov", revenue: 48200 },
  { month: "Dec", revenue: 62100 },
  { month: "Jan", revenue: 71400 },
  { month: "Feb", revenue: 58900 },
  { month: "Mar", revenue: 84700 },
  { month: "Apr", revenue: 96300 },
  { month: "May", revenue: 41200 },
];

const CATEGORY_REVENUE = [
  { label: "Academic", pct: 38, color: "bg-primary" },
  { label: "Fitness & Gym", pct: 22, color: "bg-accent" },
  { label: "Yoga & Wellness", pct: 16, color: "bg-emerald-500" },
  { label: "Sports", pct: 12, color: "bg-sky-500" },
  { label: "Music", pct: 8, color: "bg-violet-500" },
  { label: "Dance", pct: 4, color: "bg-pink-500" },
];

const TOP_COACHES = [
  { name: "Rajesh Kumar", category: "Academic", sessions: 48, revenue: 57600 },
  {
    name: "Karan Khanna",
    category: "Fitness & Gym",
    sessions: 39,
    revenue: 58500,
  },
  { name: "Sunita Devi", category: "Yoga", sessions: 52, revenue: 31200 },
  { name: "Aarav Mehta", category: "Academic", sessions: 29, revenue: 58000 },
  { name: "Ananya Iyer", category: "Music", sessions: 37, revenue: 33300 },
];

const RECENT_ACTIVITY = [
  {
    type: "signup",
    text: "Divya Nair registered as a new student",
    time: "2 min ago",
    icon: Users,
  },
  {
    type: "booking",
    text: "New booking placed — Rajesh Kumar",
    time: "18 min ago",
    icon: BookOpen,
  },
  {
    type: "approval",
    text: "Aisha Khanna submitted verification request",
    time: "1 hr ago",
    icon: UserCheck,
  },
  {
    type: "booking",
    text: "Session completed — Ananya Iyer",
    time: "3 hrs ago",
    icon: CheckCircle2,
  },
  {
    type: "signup",
    text: "Vikram Rathore applied as a Pilates coach",
    time: "5 hrs ago",
    icon: UserCog,
  },
];

// ── Sidebar ───────────────────────────────────────────────────────────────────

interface SidebarItem {
  id: AdminTab;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "user-records", label: "User Records", icon: Database },
  { id: "users", label: "User Management", icon: Users },
  { id: "approvals", label: "Expert Approvals", icon: UserCheck },
  { id: "bookings", label: "Bookings", icon: BookOpen },
  { id: "credentials", label: "Credentials", icon: ShieldCheck },
  { id: "revenue", label: "Revenue Analytics", icon: BarChart3 },
  { id: "settings", label: "Platform Settings", icon: Settings },
];

function Sidebar({
  active,
  onSelect,
  collapsed,
  onToggle,
  pendingApprovals,
  pendingCredentials,
}: {
  active: AdminTab;
  onSelect: (t: AdminTab) => void;
  collapsed: boolean;
  onToggle: () => void;
  pendingApprovals: number;
  pendingCredentials: number;
}) {
  const badgeFor = (id: AdminTab): number | undefined => {
    if (id === "approvals") return pendingApprovals || undefined;
    if (id === "credentials") return pendingCredentials || undefined;
    return undefined;
  };

  return (
    <aside
      className={`flex flex-col h-full transition-all duration-300 ${
        collapsed ? "w-16" : "w-60"
      } bg-foreground text-background flex-shrink-0`}
      data-ocid="admin.sidebar"
    >
      <div className="flex items-center gap-3 px-4 h-16 border-b border-background/10 flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="w-4 h-4 text-background" />
        </div>
        {!collapsed && (
          <span className="font-display font-bold text-sm text-background/90 truncate">
            Admin Panel
          </span>
        )}
        <button
          type="button"
          onClick={onToggle}
          className="ml-auto text-background/50 hover:text-background transition-colors p-1 rounded"
          aria-label="Toggle sidebar"
          data-ocid="admin.sidebar_toggle"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          const badge = badgeFor(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 ${
                isActive
                  ? "bg-background/15 text-background"
                  : "text-background/60 hover:bg-background/10 hover:text-background/90"
              }`}
              data-ocid={`admin.nav.${item.id}`}
            >
              <Icon
                className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-accent" : ""}`}
              />
              {!collapsed && (
                <>
                  <span className="text-sm font-medium truncate flex-1">
                    {item.label}
                  </span>
                  {badge !== undefined && badge > 0 && (
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent text-background text-xs font-bold flex-shrink-0">
                      {badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      <div className="px-3 pb-4 border-t border-background/10 pt-3">
        <div
          className={`flex items-center gap-2 ${collapsed ? "justify-center" : ""}`}
        >
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-accent">SA</span>
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-semibold text-background/90 truncate">
                Super Admin
              </p>
              <p className="text-xs text-background/50 truncate">
                admin@livecoach.in
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

// ── KPI Card ──────────────────────────────────────────────────────────────────

function KPICard({
  icon: Icon,
  label,
  value,
  sub,
  color,
  ocid,
  loading,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sub: string;
  color: string;
  ocid: string;
  loading?: boolean;
}) {
  return (
    <div className="card-surface p-5 flex items-start gap-4" data-ocid={ocid}>
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}
      >
        <Icon className="w-5 h-5 text-background" />
      </div>
      <div className="min-w-0">
        {loading ? (
          <Skeleton className="h-7 w-16 mb-1" />
        ) : (
          <p className="text-2xl font-display font-bold text-foreground">
            {value}
          </p>
        )}
        <p className="text-sm text-foreground/80 font-medium leading-tight">
          {label}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
      </div>
    </div>
  );
}

// ── Dashboard Tab ─────────────────────────────────────────────────────────────

function DashboardTab() {
  const { data: stats, isLoading: statsLoading } = useUserStats();
  const { data: bookings = [], isLoading: bookingsLoading } = useAllBookings();
  const initAdmin = useInitAdmin();
  const { data: isAdmin } = useIsAdmin();

  const totalRevenue = bookings
    .filter((b) => b.bookingStatus !== "cancelled")
    .reduce((s, b) => s + Number(b.priceInCents) / 100, 0);
  const commission = bookings.reduce(
    (s, b) =>
      s + (Number(b.priceInCents) / 100) * (Number(b.commissionPercent) / 100),
    0,
  );
  const confirmedCount = bookings.filter(
    (b) => b.bookingStatus !== "cancelled",
  ).length;

  return (
    <div className="space-y-6" data-ocid="admin.dashboard.panel">
      {/* Init Admin banner — only when no admin exists */}
      {isAdmin === false && (
        <div
          className="card-surface p-4 border border-amber-300 bg-amber-50/50 flex items-center gap-4"
          data-ocid="admin.init_banner"
        >
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground">
              No admin initialised
            </p>
            <p className="text-xs text-muted-foreground">
              Click to make your account the first admin.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            onClick={() => initAdmin.mutate()}
            disabled={initAdmin.isPending}
            data-ocid="admin.init_admin_button"
          >
            {initAdmin.isPending ? "Initialising…" : "Initialize Admin"}
          </Button>
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <KPICard
          icon={Users}
          label="Total Users"
          value={stats ? Number(stats.total).toLocaleString("en-IN") : "—"}
          sub={stats ? `${Number(stats.active)} active` : "Loading…"}
          color="bg-primary"
          ocid="admin.kpi.users"
          loading={statsLoading}
        />
        <KPICard
          icon={UserCheck}
          label="Instructors"
          value={
            stats
              ? Number(stats.tutors + stats.coaches).toLocaleString("en-IN")
              : "—"
          }
          sub="Verified educators"
          color="bg-emerald-600"
          ocid="admin.kpi.coaches"
          loading={statsLoading}
        />
        <KPICard
          icon={BookOpen}
          label="Total Sessions"
          value={bookingsLoading ? "—" : confirmedCount.toLocaleString("en-IN")}
          sub="All time"
          color="bg-violet-600"
          ocid="admin.kpi.sessions"
          loading={bookingsLoading}
        />
        <KPICard
          icon={IndianRupee}
          label="Total Revenue"
          value={
            bookingsLoading
              ? "—"
              : `₹${Math.round(totalRevenue).toLocaleString("en-IN")}`
          }
          sub="Platform-wide"
          color="bg-accent"
          ocid="admin.kpi.revenue"
          loading={bookingsLoading}
        />
        <KPICard
          icon={TrendingUp}
          label="Suspended Users"
          value={stats ? Number(stats.suspended).toLocaleString("en-IN") : "—"}
          sub="Needs attention"
          color="bg-amber-500"
          ocid="admin.kpi.pending"
          loading={statsLoading}
        />
        <KPICard
          icon={IndianRupee}
          label="Commission Earned"
          value={
            bookingsLoading
              ? "—"
              : `₹${Math.round(commission).toLocaleString("en-IN")}`
          }
          sub="Platform commission"
          color="bg-sky-600"
          ocid="admin.kpi.commission"
          loading={bookingsLoading}
        />
      </div>

      {/* Recent Activity */}
      <div
        className="card-surface overflow-hidden"
        data-ocid="admin.activity.panel"
      >
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-display font-semibold text-foreground text-base">
            Recent Activity
          </h2>
        </div>
        <div className="divide-y divide-border">
          {RECENT_ACTIVITY.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-center gap-4 px-5 py-3.5"
                data-ocid={`admin.activity.item.${i + 1}`}
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <p className="text-sm text-foreground flex-1">{item.text}</p>
                <span className="text-xs text-muted-foreground flex-shrink-0">
                  {item.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── User Records Tab (admin-only) ─────────────────────────────────────────────

function UserRecordsTab() {
  const { data: users = [], isLoading, error, refetch } = useAllUsers();
  const suspendMut = useSuspendUser();
  const activateMut = useActivateUser();
  const deleteMut = useDeleteUser();
  const setRoleMut = useSetUserRole();

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | string>("all");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<UserProfile | null>(null);
  const [viewTarget, setViewTarget] = useState<UserProfile | null>(null);
  const perPage = 8;

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    const matchSearch =
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.principal.toText().toLowerCase().includes(q);
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const roleBadge = (role: UserProfile["role"]) => {
    const map: Record<string, string> = {
      admin: "bg-primary/10 text-primary border-primary/20",
      coach: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
      tutor: "bg-violet-500/10 text-violet-700 border-violet-200",
      student: "bg-sky-500/10 text-sky-700 border-sky-200",
    };
    return (
      <Badge className={`capitalize text-xs ${map[role] ?? ""}`}>{role}</Badge>
    );
  };

  const statusBadge = (status: UserProfile["status"]) =>
    status === "suspended" ? (
      <Badge className="bg-destructive/10 text-destructive border-destructive/20 text-xs">
        Suspended
      </Badge>
    ) : (
      <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 text-xs">
        Active
      </Badge>
    );

  const formatDate = (ns: bigint) =>
    new Date(Number(ns) / 1_000_000).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  if (isLoading) {
    return (
      <div className="space-y-3" data-ocid="admin.user_records.loading_state">
        {[0, 1, 2, 3, 4].map((n) => (
          <Skeleton key={n} className="h-14 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="card-surface p-8 text-center"
        data-ocid="admin.user_records.error_state"
      >
        <XCircle className="w-10 h-10 text-destructive mx-auto mb-3 opacity-60" />
        <p className="font-semibold text-foreground">
          Failed to load user records
        </p>
        <p className="text-sm text-muted-foreground mb-4">{String(error)}</p>
        <Button
          type="button"
          variant="outline"
          onClick={() => void refetch()}
          className="gap-1.5"
        >
          <RefreshCw className="w-4 h-4" /> Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4" data-ocid="admin.user_records.panel">
      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 bg-foreground/60 z-50 flex items-center justify-center p-4"
          data-ocid="admin.user_records.dialog"
        >
          <div className="bg-card rounded-2xl shadow-xl max-w-sm w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0">
                <Trash2 className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground">
                  Delete User?
                </h3>
                <p className="text-sm text-muted-foreground">
                  {deleteTarget.name}
                </p>
              </div>
            </div>
            <p className="text-sm text-foreground mb-6">
              This will permanently remove this user and all their data. This
              action cannot be undone.
            </p>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="destructive"
                className="flex-1"
                disabled={deleteMut.isPending}
                onClick={() => {
                  deleteMut.mutate(deleteTarget.principal.toText(), {
                    onSuccess: () => setDeleteTarget(null),
                  });
                }}
                data-ocid="admin.user_records.confirm_button"
              >
                {deleteMut.isPending ? "Deleting…" : "Delete"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setDeleteTarget(null)}
                data-ocid="admin.user_records.cancel_button"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {viewTarget && (
        <div
          className="fixed inset-0 bg-foreground/60 z-50 flex items-center justify-center p-4"
          data-ocid="admin.user_records.view.dialog"
        >
          <div className="bg-card rounded-2xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
                  {viewTarget.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground">
                    {viewTarget.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {viewTarget.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewTarget(null)}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                aria-label="Close"
                data-ocid="admin.user_records.close_button"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Role</span>
                {roleBadge(viewTarget.role)}
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                {statusBadge(viewTarget.status)}
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">City</span>
                <span className="text-foreground">
                  {viewTarget.city ?? "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phone</span>
                <span className="text-foreground">
                  {viewTarget.phone ?? "—"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Joined</span>
                <span className="text-foreground">
                  {formatDate(viewTarget.createdAt)}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block mb-1">
                  Principal ID
                </span>
                <span className="font-mono text-xs text-foreground break-all bg-muted/50 px-2 py-1 rounded">
                  {viewTarget.principal.toText()}
                </span>
              </div>
              {viewTarget.bio && (
                <div>
                  <span className="text-muted-foreground block mb-1">Bio</span>
                  <p className="text-foreground text-xs">{viewTarget.bio}</p>
                </div>
              )}
            </div>
            <Button
              type="button"
              variant="outline"
              className="w-full mt-5"
              onClick={() => setViewTarget(null)}
            >
              Close
            </Button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-semibold text-foreground">
            User Records
          </h2>
          <p className="text-sm text-muted-foreground">
            {users.length} users total
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1.5"
          onClick={() => void refetch()}
          data-ocid="admin.user_records.refresh_button"
        >
          <RefreshCw className="w-4 h-4" /> Refresh
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, email or principal…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-9"
            data-ocid="admin.user_records.search_input"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(1);
          }}
          className="border border-input bg-background text-foreground text-sm rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="admin.user_records.role_filter"
        >
          <option value="all">All Roles</option>
          <option value="student">Students</option>
          <option value="tutor">Tutors</option>
          <option value="coach">Coaches</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {/* Table */}
      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table
            className="w-full text-sm"
            data-ocid="admin.user_records.table"
          >
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {[
                  "User",
                  "Email",
                  "Role",
                  "Status",
                  "City",
                  "Joined",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className={`px-4 py-3 font-semibold text-foreground/70 whitespace-nowrap text-xs uppercase tracking-wide ${
                      h === "Actions" ? "text-right" : "text-left"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center py-12 text-muted-foreground"
                    data-ocid="admin.user_records.empty_state"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                paginated.map((user, i) => (
                  <tr
                    key={user.principal.toText()}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                    data-ocid={`admin.user_records.item.${i + 1}`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-primary">
                            {user.name.slice(0, 2).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-foreground">
                          {user.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground max-w-[180px] truncate">
                      {user.email}
                    </td>
                    <td className="px-4 py-3">{roleBadge(user.role)}</td>
                    <td className="px-4 py-3">{statusBadge(user.status)}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {user.city ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5 flex-wrap">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 text-xs px-2 gap-1"
                          onClick={() => setViewTarget(user)}
                          data-ocid={`admin.user_records.view_button.${i + 1}`}
                        >
                          <Eye className="w-3 h-3" /> View
                        </Button>
                        {user.status === "suspended" ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs px-2 gap-1 text-emerald-700 border-emerald-300 hover:bg-emerald-50"
                            disabled={activateMut.isPending}
                            onClick={() =>
                              activateMut.mutate(user.principal.toText())
                            }
                            data-ocid={`admin.user_records.activate_button.${i + 1}`}
                          >
                            <UserPlus className="w-3 h-3" /> Activate
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs px-2 gap-1 text-amber-700 border-amber-300 hover:bg-amber-50"
                            disabled={suspendMut.isPending}
                            onClick={() =>
                              suspendMut.mutate(user.principal.toText())
                            }
                            data-ocid={`admin.user_records.suspend_button.${i + 1}`}
                          >
                            <UserMinus className="w-3 h-3" /> Suspend
                          </Button>
                        )}
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 text-xs px-2 gap-1 text-destructive border-destructive/30 hover:bg-destructive/5"
                          disabled={deleteMut.isPending}
                          onClick={() => setDeleteTarget(user)}
                          data-ocid={`admin.user_records.delete_button.${i + 1}`}
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Showing {filtered.length === 0 ? 0 : (page - 1) * perPage + 1}–
            {Math.min(page * perPage, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-7 w-7 p-0"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              data-ocid="admin.user_records.pagination_prev"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-7 w-7 p-0"
              disabled={page === pages}
              onClick={() => setPage((p) => p + 1)}
              data-ocid="admin.user_records.pagination_next"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Role Change Section */}
      {users.length > 0 && (
        <div className="card-surface p-5">
          <h3 className="font-display font-semibold text-foreground mb-1">
            Change User Role
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Select a user to change their platform role.
          </p>
          <RoleChangeForm
            users={users}
            onSubmit={(userId, role) => setRoleMut.mutate({ userId, role })}
            isPending={setRoleMut.isPending}
          />
        </div>
      )}
    </div>
  );
}

function RoleChangeForm({
  users,
  onSubmit,
  isPending,
}: {
  users: UserProfile[];
  onSubmit: (userId: string, role: UserRole) => void;
  isPending: boolean;
}) {
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.student);

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <select
        value={selectedUser}
        onChange={(e) => setSelectedUser(e.target.value)}
        className="border border-input bg-background text-foreground text-sm rounded-md px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-ring"
        data-ocid="admin.user_records.role_user_select"
      >
        <option value="">Select user…</option>
        {users.map((u) => (
          <option key={u.principal.toText()} value={u.principal.toText()}>
            {u.name} ({u.role})
          </option>
        ))}
      </select>
      <select
        value={selectedRole}
        onChange={(e) => setSelectedRole(e.target.value as UserRole)}
        className="border border-input bg-background text-foreground text-sm rounded-md px-3 py-2 w-40 focus:outline-none focus:ring-2 focus:ring-ring"
        data-ocid="admin.user_records.role_select"
      >
        <option value={UserRole.student}>Student</option>
        <option value={UserRole.tutor}>Tutor</option>
        <option value={UserRole.coach}>Coach</option>
        <option value={UserRole.admin}>Admin</option>
      </select>
      <Button
        type="button"
        disabled={!selectedUser || isPending}
        onClick={() => {
          if (selectedUser) onSubmit(selectedUser, selectedRole);
        }}
        data-ocid="admin.user_records.change_role_button"
      >
        {isPending ? "Saving…" : "Change Role"}
      </Button>
    </div>
  );
}

// ── User Management Tab ───────────────────────────────────────────────────────

function UserManagementTab() {
  const { data: users = [], isLoading } = useAllUsers();
  const suspendMut = useSuspendUser();
  const activateMut = useActivateUser();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | string>("all");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    const matchSearch =
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const roleColor: Record<string, string> = {
    admin: "bg-primary/10 text-primary border-primary/20",
    coach: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
    tutor: "bg-violet-500/10 text-violet-700 border-violet-200",
    student: "bg-sky-500/10 text-sky-700 border-sky-200",
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <Skeleton key={n} className="h-14 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4" data-ocid="admin.users.panel">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search users…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-9"
            data-ocid="admin.users.search_input"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(1);
          }}
          className="border border-input bg-background text-foreground text-sm rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="admin.users.role_filter"
        >
          <option value="all">All Roles</option>
          <option value="student">Students</option>
          <option value="tutor">Tutors</option>
          <option value="coach">Coaches</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-ocid="admin.users.table">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {["Name", "Email", "Role", "Status", "Joined", "Actions"].map(
                  (h) => (
                    <th
                      key={h}
                      className={`px-4 py-3 font-semibold text-foreground/70 whitespace-nowrap ${
                        h === "Actions" ? "text-right" : "text-left"
                      }`}
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {paginated.map((user, i) => {
                const isSuspended = user.status === "suspended";
                return (
                  <tr
                    key={user.principal.toText()}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                    data-ocid={`admin.users.item.${i + 1}`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-primary">
                            {user.name.slice(0, 2).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-foreground">
                          {user.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {user.email}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        className={`capitalize text-xs ${roleColor[user.role] ?? ""}`}
                      >
                        {user.role}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      {isSuspended ? (
                        <Badge className="bg-destructive/10 text-destructive border-destructive/20 text-xs">
                          Suspended
                        </Badge>
                      ) : (
                        <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 text-xs">
                          Active
                        </Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {new Date(
                        Number(user.createdAt) / 1_000_000,
                      ).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        {isSuspended ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs px-2"
                            disabled={activateMut.isPending}
                            onClick={() =>
                              activateMut.mutate(user.principal.toText())
                            }
                            data-ocid={`admin.users.activate_button.${i + 1}`}
                          >
                            Activate
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="h-7 text-xs px-2"
                            disabled={suspendMut.isPending}
                            onClick={() =>
                              suspendMut.mutate(user.principal.toText())
                            }
                            data-ocid={`admin.users.suspend_button.${i + 1}`}
                          >
                            Suspend
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {paginated.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-12 text-muted-foreground"
                    data-ocid="admin.users.empty_state"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Showing {filtered.length === 0 ? 0 : (page - 1) * perPage + 1}–
            {Math.min(page * perPage, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-7 w-7 p-0"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              data-ocid="admin.users.pagination_prev"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-7 w-7 p-0"
              disabled={page === pages}
              onClick={() => setPage((p) => p + 1)}
              data-ocid="admin.users.pagination_next"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Expert Approvals Tab ──────────────────────────────────────────────────────

function ExpertApprovalsTab() {
  const { data: approvals = [], isLoading } = useApprovals();
  const { data: users = [] } = useAllUsers();
  const setApprovalMut = useSetApproval();
  const [sub, setSub] = useState<"pending" | "approved" | "rejected">(
    "pending",
  );

  const getUserName = (principal: { toText: () => string }) => {
    const found = users.find(
      (u) => u.principal.toText() === principal.toText(),
    );
    return found?.name ?? `${principal.toText().slice(0, 16)}…`;
  };

  const pending = approvals.filter((a) => "pending" in a.status);
  const approved = approvals.filter((a) => "approved" in a.status);
  const rejected = approvals.filter((a) => "rejected" in a.status);

  const listFor =
    sub === "pending" ? pending : sub === "approved" ? approved : rejected;

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2].map((n) => (
          <Skeleton key={n} className="h-24 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4" data-ocid="admin.approvals.panel">
      <div className="flex gap-1 bg-muted/50 p-1 rounded-lg w-fit">
        {(["pending", "approved", "rejected"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setSub(t)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
              sub === t
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid={`admin.approvals.sub_tab.${t}`}
          >
            {t}
            {t === "pending" && pending.length > 0 && (
              <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-amber-500 text-background text-xs">
                {pending.length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="space-y-3" data-ocid={`admin.approvals.${sub}.list`}>
        {listFor.length === 0 ? (
          <div
            className="card-surface flex flex-col items-center gap-3 py-16 text-center"
            data-ocid="admin.approvals.empty_state"
          >
            <CheckCircle2 className="w-12 h-12 text-emerald-400 opacity-60" />
            <p className="font-display font-semibold text-foreground">
              All caught up!
            </p>
            <p className="text-sm text-muted-foreground">
              No {sub} expert applications.
            </p>
          </div>
        ) : (
          listFor.map((approval, i) => (
            <div
              key={approval.principal.toText()}
              className="card-surface p-5"
              data-ocid={`admin.approvals.item.${i + 1}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-base font-bold text-primary flex-shrink-0">
                  {getUserName(approval.principal).slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground">
                    {getUserName(approval.principal)}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {approval.principal.toText().slice(0, 24)}…
                  </p>
                </div>
                <Badge
                  className={`capitalize text-xs ${
                    "approved" in approval.status
                      ? "bg-emerald-500/10 text-emerald-700 border-emerald-200"
                      : "rejected" in approval.status
                        ? "bg-destructive/10 text-destructive border-destructive/20"
                        : "bg-amber-400/15 text-amber-700 border-amber-200"
                  }`}
                >
                  {"approved" in approval.status
                    ? "approved"
                    : "rejected" in approval.status
                      ? "rejected"
                      : "pending"}
                </Badge>
              </div>
              {sub === "pending" && (
                <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                  <Button
                    type="button"
                    className="bg-emerald-600 hover:bg-emerald-700 text-background border-0 gap-1.5"
                    disabled={setApprovalMut.isPending}
                    onClick={() =>
                      setApprovalMut.mutate({
                        userId: approval.principal.toText(),
                        status: { approved: null } as never,
                      })
                    }
                    data-ocid={`admin.approvals.approve_button.${i + 1}`}
                  >
                    <CheckCircle2 className="w-4 h-4" /> Approve
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    className="gap-1.5"
                    disabled={setApprovalMut.isPending}
                    onClick={() =>
                      setApprovalMut.mutate({
                        userId: approval.principal.toText(),
                        status: { rejected: null } as never,
                      })
                    }
                    data-ocid={`admin.approvals.reject_button.${i + 1}`}
                  >
                    <XCircle className="w-4 h-4" /> Reject
                  </Button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ── Bookings Tab ──────────────────────────────────────────────────────────────

function BookingsTab() {
  const { data: bookings = [], isLoading } = useAllBookings();
  const [statusFilter, setStatusFilter] = useState<"all" | string>("all");

  const filtered =
    statusFilter === "all"
      ? bookings
      : bookings.filter((b) => b.bookingStatus === statusFilter);

  const totalAmount = filtered.reduce(
    (s, b) => s + Number(b.priceInCents) / 100,
    0,
  );
  const totalComm = filtered.reduce(
    (s, b) =>
      s + (Number(b.priceInCents) / 100) * (Number(b.commissionPercent) / 100),
    0,
  );

  const statusBadge = (status: BackendBooking["bookingStatus"]) => {
    const map: Record<string, string> = {
      completed: "bg-emerald-500/10 text-emerald-700 border-emerald-200",
      upcoming: "bg-sky-500/10 text-sky-700 border-sky-200",
      cancelled: "bg-destructive/10 text-destructive border-destructive/20",
    };
    return (
      <Badge className={`capitalize text-xs ${map[status] ?? ""}`}>
        {status}
      </Badge>
    );
  };

  const payBadge = (pay: BackendBooking["paymentStatus"]) => {
    const map: Record<string, string> = {
      paid: "bg-emerald-500/10 text-emerald-700",
      pending: "bg-amber-400/15 text-amber-700",
      refunded: "bg-sky-500/10 text-sky-700",
    };
    return (
      <Badge className={`capitalize text-xs ${map[pay] ?? ""}`}>{pay}</Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2, 3, 4].map((n) => (
          <Skeleton key={n} className="h-12 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4" data-ocid="admin.bookings.panel">
      <div className="grid grid-cols-3 gap-4">
        <div className="card-surface p-4 text-center">
          <p className="text-xl font-display font-bold text-foreground">
            {filtered.length}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">Total Bookings</p>
        </div>
        <div className="card-surface p-4 text-center">
          <p className="text-xl font-display font-bold text-foreground">
            ₹{Math.round(totalAmount).toLocaleString("en-IN")}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">Total Revenue</p>
        </div>
        <div className="card-surface p-4 text-center">
          <p className="text-xl font-display font-bold text-accent">
            ₹{Math.round(totalComm).toLocaleString("en-IN")}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Platform Commission
          </p>
        </div>
      </div>

      <div className="card-surface overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-input bg-background text-foreground text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="admin.bookings.status_filter"
          >
            <option value="all">All Status</option>
            <option value="upcoming">Upcoming</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <span className="text-xs text-muted-foreground ml-auto">
            {filtered.length} records
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-ocid="admin.bookings.table">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                {[
                  "Booking ID",
                  "Session Date",
                  "Mode",
                  "Amount",
                  "Commission",
                  "Payment",
                  "Status",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-2.5 font-semibold text-foreground/70 whitespace-nowrap text-xs uppercase tracking-wide"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center py-12 text-muted-foreground"
                    data-ocid="admin.bookings.empty_state"
                  >
                    No bookings found.
                  </td>
                </tr>
              ) : (
                filtered.map((b, i) => (
                  <tr
                    key={b.id.toString()}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                    data-ocid={`admin.bookings.item.${i + 1}`}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-primary font-semibold">
                      #{b.id.toString()}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {new Date(
                        Number(b.sessionDate) / 1_000_000,
                      ).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs px-2 py-0.5 rounded capitalize font-medium ${
                          b.sessionMode === SessionMode.online
                            ? "bg-sky-100 text-sky-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {b.sessionMode}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-foreground">
                      ₹{(Number(b.priceInCents) / 100).toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3 font-medium text-accent">
                      ₹
                      {(
                        (Number(b.priceInCents) / 100) *
                        (Number(b.commissionPercent) / 100)
                      ).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-4 py-3">{payBadge(b.paymentStatus)}</td>
                    <td className="px-4 py-3">
                      {statusBadge(b.bookingStatus)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── Credentials Tab ───────────────────────────────────────────────────────────

function CredentialsTab() {
  const { data: credentials = [], isLoading } = useCredentials();
  const reviewMut = useReviewCredential();
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [filter, setFilter] = useState<"all" | CredentialStatus>("all");

  const filtered =
    filter === "all"
      ? credentials
      : credentials.filter((c) => c.status === filter);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2].map((n) => (
          <Skeleton key={n} className="h-24 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  const pendingCount = credentials.filter(
    (c) => c.status === CredentialStatus.pending,
  ).length;

  return (
    <div className="space-y-4" data-ocid="admin.credentials.panel">
      <div className="flex items-center gap-3">
        <h2 className="font-display font-semibold text-foreground flex-1">
          Credential Reviews
        </h2>
        {pendingCount > 0 && (
          <Badge className="bg-amber-400/15 text-amber-700 border-amber-200">
            <Clock className="w-3 h-3 mr-1" /> {pendingCount} pending
          </Badge>
        )}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as typeof filter)}
          className="border border-input bg-background text-foreground text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="admin.credentials.filter"
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div
          className="card-surface flex flex-col items-center gap-3 py-16 text-center"
          data-ocid="admin.credentials.empty_state"
        >
          <ShieldCheck className="w-12 h-12 text-emerald-400 opacity-60" />
          <p className="font-display font-semibold text-foreground">
            No credentials to review
          </p>
          <p className="text-sm text-muted-foreground">
            All submissions have been processed.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((cred, i) => (
            <div
              key={cred.id.toString()}
              className="card-surface p-5"
              data-ocid={`admin.credentials.item.${i + 1}`}
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <p className="font-semibold text-foreground">
                    Credential #{cred.id.toString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Submitted{" "}
                    {new Date(
                      Number(cred.submittedAt) / 1_000_000,
                    ).toLocaleDateString("en-IN")}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground mt-1">
                    {cred.instructorPrincipal.toText().slice(0, 24)}…
                  </p>
                  {cred.adminNotes && (
                    <p className="text-xs text-muted-foreground mt-1 italic">
                      Admin note: {cred.adminNotes}
                    </p>
                  )}
                </div>
                <Badge
                  className={`capitalize text-xs ${
                    cred.status === CredentialStatus.approved
                      ? "bg-emerald-500/10 text-emerald-700 border-emerald-200"
                      : cred.status === CredentialStatus.rejected
                        ? "bg-destructive/10 text-destructive border-destructive/20"
                        : "bg-amber-400/15 text-amber-700 border-amber-200"
                  }`}
                >
                  {cred.status}
                </Badge>
              </div>
              {cred.status === CredentialStatus.pending && (
                <div className="mt-4 pt-4 border-t border-border">
                  <Label className="text-xs text-muted-foreground mb-1 block">
                    Admin Notes
                  </Label>
                  <Input
                    placeholder="Add notes (optional)…"
                    value={notes[cred.id.toString()] ?? ""}
                    onChange={(e) =>
                      setNotes((prev) => ({
                        ...prev,
                        [cred.id.toString()]: e.target.value,
                      }))
                    }
                    className="mb-3 h-9 text-sm"
                    data-ocid={`admin.credentials.notes.${i + 1}`}
                  />
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      className="bg-emerald-600 hover:bg-emerald-700 text-background border-0 gap-1.5"
                      disabled={reviewMut.isPending}
                      onClick={() =>
                        reviewMut.mutate({
                          credentialId: cred.id,
                          status: CredentialStatus.approved,
                          notes: notes[cred.id.toString()] ?? "",
                        })
                      }
                      data-ocid={`admin.credentials.approve_button.${i + 1}`}
                    >
                      <CheckCircle2 className="w-4 h-4" /> Approve
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      className="gap-1.5"
                      disabled={reviewMut.isPending}
                      onClick={() =>
                        reviewMut.mutate({
                          credentialId: cred.id,
                          status: CredentialStatus.rejected,
                          notes: notes[cred.id.toString()] ?? "",
                        })
                      }
                      data-ocid={`admin.credentials.reject_button.${i + 1}`}
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Revenue Analytics Tab ─────────────────────────────────────────────────────

function RevenueTab() {
  const maxRev = Math.max(...MONTHLY_REVENUE.map((m) => m.revenue));
  const totalRevenue = MONTHLY_REVENUE.reduce((s, m) => s + m.revenue, 0);

  return (
    <div className="space-y-5" data-ocid="admin.revenue.panel">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card-surface p-4">
          <p className="text-xs text-muted-foreground mb-1">
            Total Revenue (6 mo)
          </p>
          <p className="text-xl font-display font-bold text-foreground">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="card-surface p-4">
          <p className="text-xs text-muted-foreground mb-1">
            Avg Booking Value
          </p>
          <p className="text-xl font-display font-bold text-foreground">₹970</p>
        </div>
        <div className="card-surface p-4">
          <p className="text-xs text-muted-foreground mb-1">Commission Rate</p>
          <p className="text-xl font-display font-bold text-accent">10%</p>
        </div>
        <div className="card-surface p-4">
          <p className="text-xs text-muted-foreground mb-1">Revenue Growth</p>
          <p className="text-xl font-display font-bold text-emerald-600">
            +14.3%
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="card-surface p-5" data-ocid="admin.revenue.chart">
          <h3 className="font-display font-semibold text-foreground mb-4">
            Monthly Revenue
          </h3>
          <div className="flex items-end gap-2 h-36">
            {MONTHLY_REVENUE.map((m) => {
              const pct = (m.revenue / maxRev) * 100;
              const isLast = m === MONTHLY_REVENUE[MONTHLY_REVENUE.length - 1];
              return (
                <div
                  key={m.month}
                  className="flex-1 flex flex-col items-center gap-1 group"
                >
                  <span className="text-xs text-foreground font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    ₹{(m.revenue / 1000).toFixed(0)}k
                  </span>
                  <div
                    className={`w-full rounded-t-md transition-all ${isLast ? "bg-accent/70" : "bg-primary/80"}`}
                    style={{ height: `${pct}%` }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {m.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card-surface p-5" data-ocid="admin.revenue.by_category">
          <h3 className="font-display font-semibold text-foreground mb-4">
            Revenue by Category
          </h3>
          <div className="space-y-3">
            {CATEGORY_REVENUE.map((cat) => (
              <div key={cat.label}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-foreground">{cat.label}</span>
                  <span className="text-sm font-semibold text-foreground">
                    {cat.pct}%
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${cat.color}`}
                    style={{ width: `${cat.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="card-surface overflow-hidden"
        data-ocid="admin.revenue.top_coaches"
      >
        <div className="px-5 py-3.5 border-b border-border">
          <h3 className="font-display font-semibold text-foreground">
            Top 5 Earning Coaches
          </h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              {["#", "Coach", "Category", "Sessions", "Revenue"].map((h, j) => (
                <th
                  key={h}
                  className={`px-5 py-2.5 font-semibold text-foreground/70 text-xs uppercase tracking-wide ${j >= 3 ? "text-right" : "text-left"}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TOP_COACHES.map((coach, i) => (
              <tr
                key={coach.name}
                className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                data-ocid={`admin.revenue.coach.item.${i + 1}`}
              >
                <td className="px-5 py-3 text-muted-foreground font-medium">
                  {i + 1}
                </td>
                <td className="px-5 py-3 font-medium text-foreground">
                  {coach.name}
                </td>
                <td className="px-5 py-3 text-muted-foreground">
                  {coach.category}
                </td>
                <td className="px-5 py-3 text-right font-medium text-foreground">
                  {coach.sessions}
                </td>
                <td className="px-5 py-3 text-right font-semibold text-accent">
                  ₹{coach.revenue.toLocaleString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Platform Settings Tab ─────────────────────────────────────────────────────

function SettingsTab() {
  const [platformName, setPlatformName] = useState("LiveCoach");
  const [commissionRate, setCommissionRate] = useState("10");
  const [saved, setSaved] = useState(false);
  const [featuredIds, setFeaturedIds] = useState<Set<string>>(
    new Set(SAMPLE_INSTRUCTORS.filter((i) => i.featured).map((i) => i.id)),
  );

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const toggleFeatured = (id: string) => {
    setFeaturedIds((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  return (
    <div className="space-y-6 max-w-2xl" data-ocid="admin.settings.panel">
      <div className="card-surface p-5 space-y-4">
        <h3 className="font-display font-semibold text-foreground">
          General Settings
        </h3>
        <div className="space-y-1">
          <Label htmlFor="platform-name" className="text-sm">
            Platform Name
          </Label>
          <Input
            id="platform-name"
            value={platformName}
            onChange={(e) => setPlatformName(e.target.value)}
            data-ocid="admin.settings.platform_name_input"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="commission-rate" className="text-sm">
            Commission Rate (%)
          </Label>
          <Input
            id="commission-rate"
            type="number"
            min="0"
            max="50"
            value={commissionRate}
            onChange={(e) => setCommissionRate(e.target.value)}
            className="w-32"
            data-ocid="admin.settings.commission_input"
          />
          <p className="text-xs text-muted-foreground">
            Platform commission applied to each completed booking.
          </p>
        </div>
        <div className="flex items-center gap-3 pt-1">
          <Button
            type="button"
            onClick={handleSave}
            data-ocid="admin.settings.save_button"
          >
            Save Changes
          </Button>
          {saved && (
            <span
              className="text-sm text-emerald-600 flex items-center gap-1"
              data-ocid="admin.settings.success_state"
            >
              <CheckCircle2 className="w-4 h-4" /> Saved successfully
            </span>
          )}
        </div>
      </div>

      <div className="card-surface overflow-hidden">
        <div className="px-5 py-3.5 border-b border-border">
          <h3 className="font-display font-semibold text-foreground">
            Featured Coach Management
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Toggle coaches to appear in featured sections.
          </p>
        </div>
        <div className="divide-y divide-border">
          {SAMPLE_INSTRUCTORS.slice(0, 8).map((coach, i) => (
            <div
              key={coach.id}
              className="flex items-center gap-4 px-5 py-3 hover:bg-muted/30 transition-colors"
              data-ocid={`admin.settings.featured.item.${i + 1}`}
            >
              <img
                src={coach.photoUrl}
                alt={coach.name}
                className="w-9 h-9 rounded-full object-cover border border-border flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {coach.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {CATEGORY_LABELS[coach.category]}
                </p>
              </div>
              <Switch
                checked={featuredIds.has(coach.id)}
                onCheckedChange={() => toggleFeatured(coach.id)}
                data-ocid={`admin.settings.featured.toggle.${i + 1}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Access Denied ─────────────────────────────────────────────────────────────

function AccessDenied({ onGoHome }: { onGoHome: () => void }) {
  return (
    <div
      className="min-h-[70vh] flex items-center justify-center px-4"
      data-ocid="admin.access_denied"
    >
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
          <ShieldCheck className="w-8 h-8 text-destructive" />
        </div>
        <h1 className="font-display font-bold text-2xl text-foreground mb-2">
          Access Denied
        </h1>
        <p className="text-muted-foreground mb-6">
          You don't have admin privileges to view this panel. Contact the
          platform administrator.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={onGoHome}
          data-ocid="admin.access_denied.home_button"
        >
          Go to Home
        </Button>
      </div>
    </div>
  );
}

// ── Main AdminPage ─────────────────────────────────────────────────────────────

export default function AdminPage() {
  const { isAuthenticated, login } = useAuth();
  const { data: isAdmin, isLoading: adminChecking } = useIsAdmin();
  const { data: approvals = [] } = useApprovals();
  const { data: credentials = [] } = useCredentials();

  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const pendingApprovals = approvals.filter(
    (a) => "pending" in a.status,
  ).length;
  const pendingCredentials = credentials.filter(
    (c) => c.status === CredentialStatus.pending,
  ).length;

  // ── Auth guard ───────────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div
        className="min-h-[70vh] flex items-center justify-center px-4"
        data-ocid="admin.auth_required"
      >
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground mb-2">
            Admin Access Required
          </h1>
          <p className="text-muted-foreground mb-6">
            Please login with your admin credentials to access the control
            panel.
          </p>
          <Button
            type="button"
            onClick={login}
            size="lg"
            data-ocid="admin.login_button"
          >
            Login to Admin
          </Button>
        </div>
      </div>
    );
  }

  if (adminChecking) {
    return (
      <div
        className="min-h-[70vh] flex items-center justify-center"
        data-ocid="admin.loading_state"
      >
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">
            Verifying admin access…
          </p>
        </div>
      </div>
    );
  }

  if (isAdmin === false) {
    return <AccessDenied onGoHome={() => window.history.back()} />;
  }

  const tabLabels: Record<AdminTab, string> = {
    dashboard: "Dashboard",
    "user-records": "User Records",
    users: "User Management",
    approvals: "Expert Approvals",
    bookings: "Bookings",
    credentials: "Credentials",
    revenue: "Revenue Analytics",
    settings: "Platform Settings",
  };

  return (
    <div
      className="flex h-[calc(100vh-4rem)] bg-muted/30"
      data-ocid="admin.page"
    >
      {/* Mobile overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-20 lg:hidden"
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
          onClick={() => setMobileSidebarOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape" || e.key === "Enter")
              setMobileSidebarOpen(false);
          }}
        />
      )}

      {/* Sidebar — desktop */}
      <div className="hidden lg:block flex-shrink-0">
        <Sidebar
          active={activeTab}
          onSelect={(t) => setActiveTab(t)}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
          pendingApprovals={pendingApprovals}
          pendingCredentials={pendingCredentials}
        />
      </div>

      {/* Sidebar — mobile drawer */}
      <div
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] z-30 lg:hidden transition-transform duration-300 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar
          active={activeTab}
          onSelect={(t) => {
            setActiveTab(t);
            setMobileSidebarOpen(false);
          }}
          collapsed={false}
          onToggle={() => setMobileSidebarOpen(false)}
          pendingApprovals={pendingApprovals}
          pendingCredentials={pendingCredentials}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center gap-4 px-5 py-3.5 bg-card border-b border-border flex-shrink-0">
          <button
            type="button"
            className="lg:hidden p-1.5 rounded-md hover:bg-muted transition-colors"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="font-display font-bold text-lg text-foreground leading-tight">
              {tabLabels[activeTab]}
            </h1>
            <p className="text-xs text-muted-foreground">
              LiveCoach Admin ·{" "}
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {pendingApprovals > 0 && (
              <Badge className="bg-amber-400/15 text-amber-700 border-amber-200">
                <AlertTriangle className="w-3 h-3 mr-1" />
                {pendingApprovals} pending
              </Badge>
            )}
            <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200">
              <ShieldCheck className="w-3 h-3 mr-1" /> Admin
            </Badge>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-5 md:p-6 max-w-5xl">
            {activeTab === "dashboard" && <DashboardTab />}
            {activeTab === "user-records" && <UserRecordsTab />}
            {activeTab === "users" && <UserManagementTab />}
            {activeTab === "approvals" && <ExpertApprovalsTab />}
            {activeTab === "bookings" && <BookingsTab />}
            {activeTab === "credentials" && <CredentialsTab />}
            {activeTab === "revenue" && <RevenueTab />}
            {activeTab === "settings" && <SettingsTab />}
          </div>
        </div>
      </div>
    </div>
  );
}
