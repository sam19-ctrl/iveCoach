import { BadgeVerified } from "@/components/BadgeVerified";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { SAMPLE_INSTRUCTORS } from "@/hooks/use-backend";
import { CATEGORY_LABELS } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  Award,
  BarChart3,
  Bell,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Edit,
  IndianRupee,
  Lock,
  MessageSquare,
  MoreHorizontal,
  Save,
  Settings,
  Star,
  TrendingUp,
  Users,
  Video,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";

// ─── Demo data ──────────────────────────────────────────────────────────────
const coach = SAMPLE_INSTRUCTORS[0];

const EARNINGS_DATA = [
  { month: "Jan", gross: 18000, net: 16200 },
  { month: "Feb", gross: 22500, net: 20250 },
  { month: "Mar", gross: 19800, net: 17820 },
  { month: "Apr", gross: 27000, net: 24300 },
  { month: "May", gross: 24000, net: 21600 },
  { month: "Jun", gross: 31500, net: 28350 },
];

const UPCOMING_BOOKINGS = [
  {
    id: "b1",
    student: "Ankit Jain",
    avatar: "AJ",
    subject: "JEE Advanced – Calculus",
    date: "Today",
    time: "10:00 AM",
    mode: "online" as const,
    status: "confirmed" as const,
    amount: 1200,
    isPast: false,
  },
  {
    id: "b2",
    student: "Sneha Kapoor",
    avatar: "SK",
    subject: "Physics: Electrostatics",
    date: "Today",
    time: "2:00 PM",
    mode: "online" as const,
    status: "pending" as const,
    amount: 1200,
    isPast: false,
  },
  {
    id: "b3",
    student: "Rohan Gupta",
    avatar: "RG",
    subject: "IIT-JEE Crash Course",
    date: "Tomorrow",
    time: "9:00 AM",
    mode: "offline" as const,
    status: "confirmed" as const,
    amount: 1200,
    isPast: false,
  },
  {
    id: "b4",
    student: "Aisha Khan",
    avatar: "AK",
    subject: "Mathematics Fundamentals",
    date: "Jun 3",
    time: "4:00 PM",
    mode: "online" as const,
    status: "confirmed" as const,
    amount: 1200,
    isPast: false,
  },
  {
    id: "b5",
    student: "Divya Mehra",
    avatar: "DM",
    subject: "Algebra & Trigonometry",
    date: "Jun 4",
    time: "11:00 AM",
    mode: "offline" as const,
    status: "confirmed" as const,
    amount: 1200,
    isPast: false,
  },
  {
    id: "b6",
    student: "Kiran Yadav",
    avatar: "KY",
    subject: "Differential Equations",
    date: "Yesterday",
    time: "3:00 PM",
    mode: "online" as const,
    status: "completed" as const,
    amount: 1200,
    isPast: true,
  },
  {
    id: "b7",
    student: "Prateek Singh",
    avatar: "PS",
    subject: "Organic Chemistry",
    date: "Jun 1",
    time: "10:00 AM",
    mode: "offline" as const,
    status: "completed" as const,
    amount: 1200,
    isPast: true,
  },
];

const REVIEWS = [
  {
    id: "r1",
    student: "Ankit Jain",
    avatar: "AJ",
    rating: 5,
    comment:
      "Rajesh sir explains concepts with incredible clarity. My JEE Mains score jumped 60 marks after just 2 months of his coaching!",
    date: "2 days ago",
  },
  {
    id: "r2",
    student: "Sneha Kapoor",
    avatar: "SK",
    rating: 5,
    comment:
      "Best physics teacher I have encountered. He makes even the most complex topics feel straightforward. Highly recommend!",
    date: "1 week ago",
  },
  {
    id: "r3",
    student: "Rohan Gupta",
    avatar: "RG",
    rating: 4,
    comment:
      "Very knowledgeable and patient. The structured study plan helped me immensely during exam preparation.",
    date: "2 weeks ago",
  },
  {
    id: "r4",
    student: "Aisha Khan",
    avatar: "AK",
    rating: 5,
    comment:
      "Sir's problem-solving approach is unique. I went from failing calculus to acing it in under 3 weeks. Brilliant mentor!",
    date: "3 weeks ago",
  },
  {
    id: "r5",
    student: "Divya Mehra",
    avatar: "DM",
    rating: 5,
    comment:
      "Transformative sessions every time. He doesn't just teach — he builds confidence. Would rate 6/5 if I could.",
    date: "1 month ago",
  },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const BOOKED_SLOTS = new Set(["Mon-9", "Mon-10", "Tue-14", "Thu-9", "Fri-16"]);

const STATUS_CONFIG: Record<
  string,
  { label: string; cls: string; dot: string }
> = {
  confirmed: {
    label: "Confirmed",
    cls: "bg-primary/10 text-primary border-primary/20",
    dot: "bg-primary",
  },
  pending: {
    label: "Pending",
    cls: "bg-accent/10 text-accent border-accent/20",
    dot: "bg-accent",
  },
  completed: {
    label: "Completed",
    cls: "bg-muted text-muted-foreground border-border",
    dot: "bg-muted-foreground",
  },
  cancelled: {
    label: "Cancelled",
    cls: "bg-destructive/10 text-destructive border-destructive/20",
    dot: "bg-destructive",
  },
};

// ─── Sub-components ──────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  sub,
  trend,
  icon: Icon,
  accent = false,
  index = 0,
}: {
  label: string;
  value: string;
  sub?: string;
  trend?: string;
  icon: React.ElementType;
  accent?: boolean;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Card className="p-5 flex flex-col gap-3 h-full hover:shadow-md transition-smooth">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              accent ? "bg-accent/15" : "bg-primary/15"
            }`}
          >
            <Icon
              className={`w-5 h-5 ${accent ? "text-accent" : "text-primary"}`}
            />
          </div>
        </div>
        <div>
          <p className="font-display font-bold text-2xl text-foreground">
            {value}
          </p>
          <div className="flex items-center gap-2 mt-1">
            {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
            {trend && (
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" />
                {trend}
              </span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function EarningsChart() {
  const maxGross = Math.max(...EARNINGS_DATA.map((d) => d.gross));
  const totalGross = EARNINGS_DATA.reduce((s, d) => s + d.gross, 0);
  const totalNet = EARNINGS_DATA.reduce((s, d) => s + d.net, 0);
  const commission = totalGross - totalNet;

  return (
    <Card className="p-6" data-ocid="coach_dashboard.earnings_section">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display font-semibold text-lg text-foreground">
            Earnings Overview
          </h2>
          <p className="text-sm text-muted-foreground">
            Last 6 months performance
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-primary font-semibold bg-primary/10 px-3 py-1.5 rounded-full">
          <TrendingUp className="w-4 h-4" />
          +18% this quarter
        </div>
      </div>

      {/* Bar Chart */}
      <div className="flex items-end gap-2 h-40 mb-4">
        {EARNINGS_DATA.map((d, i) => (
          <motion.div
            key={d.month}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            style={{ transformOrigin: "bottom" }}
            className="flex-1 flex flex-col items-center gap-2"
          >
            <span className="text-xs font-bold text-foreground">
              {(d.gross / 1000).toFixed(0)}k
            </span>
            <div className="w-full flex flex-col-reverse">
              <div
                className="w-full rounded-t-lg bg-primary hover:bg-primary/80 transition-smooth cursor-default relative group"
                style={{ height: `${(d.gross / maxGross) * 100}px` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-smooth whitespace-nowrap z-10">
                  ₹{d.gross.toLocaleString()}
                </div>
              </div>
            </div>
            <span className="text-xs text-muted-foreground">{d.month}</span>
          </motion.div>
        ))}
      </div>

      {/* Breakdown table */}
      <div className="bg-muted/40 rounded-xl p-4 mt-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          6-Month Breakdown
        </p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-muted-foreground">Gross Earnings</p>
            <p className="font-display font-bold text-base text-foreground">
              ₹{totalGross.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Commission (10%)</p>
            <p className="font-display font-bold text-base text-destructive">
              -₹{commission.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Net Payout</p>
            <p className="font-display font-bold text-base text-primary">
              ₹{totalNet.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

function BookingsTable({
  completed,
  onMarkComplete,
}: {
  completed: Set<string>;
  onMarkComplete: (id: string) => void;
}) {
  const navigate = useNavigate();
  return (
    <Card
      className="overflow-hidden"
      data-ocid="coach_dashboard.sessions_table"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div>
          <h2 className="font-display font-semibold text-base text-foreground">
            Upcoming Bookings
          </h2>
          <p className="text-xs text-muted-foreground">Next 7 days</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-xs"
          data-ocid="coach_dashboard.view_all_sessions"
        >
          View All <ChevronRight className="w-3.5 h-3.5" />
        </Button>
      </div>
      <div className="divide-y divide-border">
        {UPCOMING_BOOKINGS.map((b, i) => {
          const sc = STATUS_CONFIG[b.status];
          const isDone = completed.has(b.id) || b.status === "completed";
          return (
            <div
              key={b.id}
              className="flex items-center gap-3 px-6 py-3.5 hover:bg-muted/40 transition-smooth"
              data-ocid={`coach_dashboard.session.item.${i + 1}`}
            >
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary text-xs">
                {b.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-foreground truncate">
                  {b.student}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {b.subject}
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground flex-shrink-0">
                <Calendar className="w-3.5 h-3.5" />
                {b.date} · {b.time}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span
                  className={`hidden md:flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${
                    b.mode === "online"
                      ? "bg-primary/5 text-primary border-primary/20"
                      : "bg-muted text-muted-foreground border-border"
                  }`}
                >
                  {b.mode === "online" ? (
                    <Video className="w-3 h-3" />
                  ) : (
                    <Users className="w-3 h-3" />
                  )}
                  {b.mode}
                </span>
                <span
                  className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${
                    isDone ? STATUS_CONFIG.completed.cls : sc.cls
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isDone ? STATUS_CONFIG.completed.dot : sc.dot}`}
                  />
                  {isDone ? "Completed" : sc.label}
                </span>
                <span className="text-xs font-semibold text-foreground hidden md:block">
                  ₹{b.amount}
                </span>
                {!b.isPast && !isDone && b.mode === "online" && (
                  <Button
                    size="sm"
                    className="text-xs h-7 px-2 gap-1"
                    onClick={() =>
                      void navigate({
                        to: "/session/$bookingId",
                        params: { bookingId: b.id },
                      })
                    }
                    data-ocid={`coach_dashboard.join_session_button.${i + 1}`}
                  >
                    <Video className="w-3.5 h-3.5" /> Join
                  </Button>
                )}
                {b.isPast && !isDone ? (
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-xs h-7 px-2 gap-1"
                    onClick={() => onMarkComplete(b.id)}
                    data-ocid={`coach_dashboard.mark_complete_button.${i + 1}`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Mark Done
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-7 h-7 p-0"
                    data-ocid={`coach_dashboard.session_notes_button.${i + 1}`}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function AvailabilityGrid() {
  const [available, setAvailable] = useState<Set<string>>(
    () =>
      new Set([
        "Mon-7",
        "Mon-8",
        "Tue-9",
        "Tue-10",
        "Wed-14",
        "Wed-15",
        "Thu-7",
        "Fri-9",
        "Fri-10",
        "Sat-11",
        "Sat-12",
      ]),
  );
  const [saved, setSaved] = useState(false);

  const toggle = useCallback((key: string) => {
    if (BOOKED_SLOTS.has(key)) return;
    setSaved(false);
    setAvailable((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  const handleSave = () => setSaved(true);

  return (
    <Card className="p-6" data-ocid="coach_dashboard.availability_section">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-semibold text-base text-foreground">
            Availability Manager
          </h2>
          <p className="text-xs text-muted-foreground">
            Click to toggle slots · 6 AM – 10 PM
          </p>
        </div>
        <Button
          size="sm"
          className="gap-1.5"
          onClick={handleSave}
          data-ocid="coach_dashboard.save_availability_button"
        >
          <Save className="w-3.5 h-3.5" />
          {saved ? "Saved ✓" : "Save Availability"}
        </Button>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-4">
        {[
          { color: "bg-primary", label: "Available" },
          { color: "bg-destructive/60", label: "Booked" },
          { color: "bg-muted border border-border", label: "Unavailable" },
        ].map(({ color, label }) => (
          <div
            key={label}
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <div className={`w-3 h-3 rounded-sm ${color}`} />
            {label}
          </div>
        ))}
      </div>

      {/* Grid scroll */}
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Day headers */}
          <div className="grid grid-cols-8 gap-1 mb-1">
            <div className="text-xs text-muted-foreground text-center py-1" />
            {DAYS.map((d) => (
              <div
                key={d}
                className="text-xs font-semibold text-center py-1 text-foreground"
              >
                {d}
              </div>
            ))}
          </div>
          {/* Rows */}
          {HOURS.map((h) => {
            const label =
              h === 12 ? "12 PM" : h < 12 ? `${h} AM` : `${h - 12} PM`;
            return (
              <div key={h} className="grid grid-cols-8 gap-1 mb-1">
                <div className="text-xs text-muted-foreground text-right pr-2 flex items-center justify-end">
                  {label}
                </div>
                {DAYS.map((d) => {
                  const key = `${d}-${h}`;
                  const isBooked = BOOKED_SLOTS.has(key);
                  const isAvail = available.has(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggle(key)}
                      disabled={isBooked}
                      className={`h-6 rounded-sm text-xs transition-smooth cursor-pointer ${
                        isBooked
                          ? "bg-destructive/50 cursor-not-allowed"
                          : isAvail
                            ? "bg-primary hover:bg-primary/80"
                            : "bg-muted hover:bg-muted-foreground/20 border border-border"
                      }`}
                      title={
                        isBooked
                          ? "Booked"
                          : isAvail
                            ? "Available – click to remove"
                            : "Click to mark available"
                      }
                      data-ocid={`coach_dashboard.availability_slot.${d.toLowerCase()}_${h}`}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

function ReviewCard({
  review,
  index,
}: {
  review: (typeof REVIEWS)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
    >
      <div className="flex gap-3 py-4 border-b border-border last:border-0">
        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary text-xs">
          {review.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-sm text-foreground">
              {review.student}
            </span>
            <span className="text-xs text-muted-foreground flex-shrink-0">
              {review.date}
            </span>
          </div>
          <div className="flex items-center gap-0.5 my-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`w-3.5 h-3.5 ${
                  n <= review.rating
                    ? "fill-accent text-accent"
                    : "text-border fill-border"
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {review.comment}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Auth Gate ───────────────────────────────────────────────────────────────
function AuthGate({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, login } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Skeleton className="w-16 h-16 rounded-full mx-auto mb-4" />
          <Skeleton className="w-48 h-4 mx-auto mb-2" />
          <Skeleton className="w-32 h-3 mx-auto" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center p-4"
        data-ocid="coach_dashboard.auth_gate"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full text-center"
        >
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-display font-bold text-2xl text-foreground mb-2">
            Coach Access Required
          </h1>
          <p className="text-muted-foreground mb-8">
            Sign in with your Internet Identity to access your coaching
            dashboard and manage sessions.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              onClick={login}
              className="gap-2"
              data-ocid="coach_dashboard.login_button"
            >
              Sign In to Continue
            </Button>
            <Link to="/browse">
              <Button
                variant="outline"
                size="lg"
                data-ocid="coach_dashboard.browse_coaches_link"
              >
                Browse Coaches
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}

// ─── Main Dashboard ──────────────────────────────────────────────────────────
export default function CoachDashboardPage() {
  const [completedSessions, setCompletedSessions] = useState<Set<string>>(
    new Set(),
  );
  const [activeTab, setActiveTab] = useState<
    "overview" | "bookings" | "availability" | "reviews"
  >("overview");

  const profileItems = [
    { label: "Profile Photo", done: true, icon: CheckCircle2 },
    { label: "Bio & Specializations", done: true, icon: CheckCircle2 },
    { label: "Certifications Uploaded", done: true, icon: CheckCircle2 },
    { label: "Availability Set", done: true, icon: CheckCircle2 },
    { label: "Bank Account Linked", done: false, icon: AlertCircle },
  ];
  const completeness = Math.round(
    (profileItems.filter((p) => p.done).length / profileItems.length) * 100,
  );

  const handleMarkComplete = useCallback((id: string) => {
    setCompletedSessions((prev) => new Set([...prev, id]));
  }, []);

  const TABS = [
    { id: "overview" as const, label: "Overview", icon: BarChart3 },
    { id: "bookings" as const, label: "Bookings", icon: Calendar },
    { id: "availability" as const, label: "Availability", icon: Clock },
    { id: "reviews" as const, label: "Reviews", icon: Star },
  ];

  return (
    <AuthGate>
      <div
        className="min-h-screen bg-background"
        data-ocid="coach_dashboard.page"
      >
        {/* ── Dashboard Header ────────────────────────────────────────── */}
        <div className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={coach.photoUrl}
                    alt={coach.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-primary/20 shadow-md"
                  />
                  <div className="absolute -bottom-1 -right-1">
                    <BadgeVerified size="sm" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="font-display font-bold text-xl text-foreground">
                      Welcome back, {coach.name.split(" ")[0]}!
                    </h1>
                    <BadgeVerified size="md" label="Verified Coach" />
                  </div>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <Badge variant="secondary" className="text-xs">
                      {CATEGORY_LABELS[coach.category]}
                    </Badge>
                    <StarRating
                      rating={coach.rating}
                      reviewCount={coach.reviewCount}
                      size="sm"
                    />
                    <span className="text-xs text-muted-foreground">
                      {coach.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Profile completeness bar */}
              <div className="flex flex-col items-end gap-1 min-w-[180px]">
                <div className="flex items-center gap-2 w-full justify-between">
                  <span className="text-xs text-muted-foreground">
                    Profile Complete
                  </span>
                  <span className="text-xs font-bold text-primary">
                    {completeness}%
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${completeness}%` }}
                    transition={{ duration: 0.9, delay: 0.4 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Link to="/profile/setup">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1.5 h-7 text-xs"
                      data-ocid="coach_dashboard.edit_profile_button"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit Profile
                    </Button>
                  </Link>
                  <Button
                    size="sm"
                    className="gap-1.5 h-7 text-xs"
                    data-ocid="coach_dashboard.settings_button"
                  >
                    <Settings className="w-3.5 h-3.5" /> Settings
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-7 h-7 p-0"
                    data-ocid="coach_dashboard.notifications_button"
                  >
                    <Bell className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Tab Bar */}
            <div className="flex gap-0 border-t border-border -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-smooth border-b-2 ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                  data-ocid={`coach_dashboard.${tab.id}_tab`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Page body ───────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === "overview" && (
            <>
              {/* Stats row */}
              <div
                className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                data-ocid="coach_dashboard.stats_section"
              >
                <StatCard
                  label="Total Earnings"
                  value="₹1,43,300"
                  sub="All time"
                  trend="+16%"
                  icon={IndianRupee}
                  index={0}
                />
                <StatCard
                  label="Sessions This Month"
                  value="24"
                  sub="vs 21 last month"
                  trend="+14%"
                  icon={CalendarCheck}
                  index={1}
                />
                <StatCard
                  label="Total Students"
                  value={String(coach.totalStudents)}
                  sub="Active: 24 this month"
                  trend="+8%"
                  icon={Users}
                  index={2}
                />
                <StatCard
                  label="Average Rating"
                  value={String(coach.rating)}
                  sub={`${coach.reviewCount} reviews`}
                  icon={Star}
                  accent
                  index={3}
                />
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Left: Chart + Bookings table */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    <EarningsChart />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.35 }}
                  >
                    <BookingsTable
                      completed={completedSessions}
                      onMarkComplete={handleMarkComplete}
                    />
                  </motion.div>
                </div>

                {/* Right sidebar */}
                <div className="flex flex-col gap-5">
                  {/* Profile Completion */}
                  <motion.div
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.25 }}
                  >
                    <Card
                      className="p-5"
                      data-ocid="coach_dashboard.profile_card"
                    >
                      <h3 className="font-display font-semibold text-sm text-foreground mb-4">
                        Profile Completion
                      </h3>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">
                          {completeness}% complete
                        </span>
                        <span className="text-sm font-bold text-primary">
                          {completeness}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${completeness}%` }}
                          transition={{ duration: 0.9, delay: 0.5 }}
                          className="h-full bg-primary rounded-full"
                        />
                      </div>
                      <div className="flex flex-col gap-2.5">
                        {profileItems.map(({ label, done, icon: Icon }) => (
                          <div
                            key={label}
                            className="flex items-center gap-2.5 text-xs"
                          >
                            <Icon
                              className={`w-4 h-4 flex-shrink-0 ${
                                done ? "text-primary" : "text-muted-foreground"
                              }`}
                            />
                            <span
                              className={
                                done
                                  ? "text-foreground"
                                  : "text-muted-foreground"
                              }
                            >
                              {label}
                            </span>
                            {!done && (
                              <Link to="/profile/setup" className="ml-auto">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-5 px-2 text-xs text-primary"
                                  data-ocid={`coach_dashboard.complete_${label.toLowerCase().replace(/\s+/g, "_")}_button`}
                                >
                                  Fix →
                                </Button>
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    </Card>
                  </motion.div>

                  {/* Certifications */}
                  <motion.div
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.35 }}
                  >
                    <Card
                      className="p-5"
                      data-ocid="coach_dashboard.certifications_card"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-display font-semibold text-sm text-foreground">
                          Certifications
                        </h3>
                        <Award className="w-4 h-4 text-accent" />
                      </div>
                      <div className="flex flex-col gap-2 mb-3">
                        {coach.certifications.map((cert) => (
                          <div key={cert} className="flex items-start gap-2">
                            <BadgeVerified size="sm" />
                            <span className="text-xs text-foreground leading-relaxed">
                              {cert}
                            </span>
                          </div>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-xs"
                        data-ocid="coach_dashboard.add_cert_button"
                      >
                        + Add Certification
                      </Button>
                    </Card>
                  </motion.div>

                  {/* Quick Actions */}
                  <motion.div
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.45 }}
                  >
                    <Card
                      className="p-5"
                      data-ocid="coach_dashboard.quick_actions_card"
                    >
                      <h3 className="font-display font-semibold text-sm text-foreground mb-3">
                        Quick Actions
                      </h3>
                      <div className="flex flex-col gap-2">
                        <Button
                          size="sm"
                          className="w-full justify-start gap-2"
                          onClick={() => setActiveTab("availability")}
                          data-ocid="coach_dashboard.set_availability_button"
                        >
                          <CalendarCheck className="w-4 h-4" /> Set Availability
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full justify-start gap-2"
                          data-ocid="coach_dashboard.payout_button"
                        >
                          <IndianRupee className="w-4 h-4" /> Request Payout
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full justify-start gap-2"
                          onClick={() => setActiveTab("reviews")}
                          data-ocid="coach_dashboard.view_reviews_button"
                        >
                          <Star className="w-4 h-4" /> View My Reviews
                        </Button>
                        <Link to="/admin">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start gap-2 text-muted-foreground"
                            data-ocid="coach_dashboard.admin_link"
                          >
                            <Settings className="w-4 h-4" /> Admin Panel
                          </Button>
                        </Link>
                      </div>
                    </Card>
                  </motion.div>
                </div>
              </div>
            </>
          )}

          {activeTab === "bookings" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-bold text-xl text-foreground">
                    All Bookings
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Next 7 days · {UPCOMING_BOOKINGS.length} sessions
                  </p>
                </div>
                <div className="flex gap-2">
                  {(["All", "Upcoming", "Completed"] as const).map((f) => (
                    <Button
                      key={f}
                      variant={f === "All" ? "default" : "outline"}
                      size="sm"
                      data-ocid={`coach_dashboard.filter_${f.toLowerCase()}_button`}
                    >
                      {f}
                    </Button>
                  ))}
                </div>
              </div>
              <BookingsTable
                completed={completedSessions}
                onMarkComplete={handleMarkComplete}
              />
            </motion.div>
          )}

          {activeTab === "availability" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="mb-6">
                <h2 className="font-display font-bold text-xl text-foreground">
                  Availability Management
                </h2>
                <p className="text-sm text-muted-foreground">
                  Set your available slots for students to book sessions
                </p>
              </div>
              <AvailabilityGrid />
            </motion.div>
          )}

          {activeTab === "reviews" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-bold text-xl text-foreground">
                    My Reviews
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {coach.reviewCount} reviews · {coach.rating} avg rating
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1"
                  data-ocid="coach_dashboard.view_all_reviews_link"
                >
                  See all <ChevronRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Rating Summary */}
              <Card
                className="p-5 mb-6"
                data-ocid="coach_dashboard.rating_summary"
              >
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="font-display font-bold text-5xl text-foreground">
                      {coach.rating}
                    </p>
                    <div className="flex items-center gap-0.5 justify-center mt-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${
                            n <= Math.floor(coach.rating)
                              ? "fill-accent text-accent"
                              : "text-border fill-border"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {coach.reviewCount} reviews
                    </p>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const pct =
                        star === 5
                          ? 78
                          : star === 4
                            ? 16
                            : star === 3
                              ? 4
                              : star === 2
                                ? 1
                                : 1;
                      return (
                        <div
                          key={star}
                          className="flex items-center gap-2 mb-1.5"
                        >
                          <span className="text-xs w-3 text-muted-foreground">
                            {star}
                          </span>
                          <Star className="w-3 h-3 fill-accent text-accent" />
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-6">
                            {pct}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Card>

              {/* Review List */}
              <Card className="p-5" data-ocid="coach_dashboard.reviews_list">
                {REVIEWS.map((r, i) => (
                  <ReviewCard key={r.id} review={r} index={i} />
                ))}
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </AuthGate>
  );
}
