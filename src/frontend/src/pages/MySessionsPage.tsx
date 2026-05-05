import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { SAMPLE_INSTRUCTORS } from "@/hooks/use-backend";
import type { Booking, InstructorCategory, InstructorProfile } from "@/types";
import { CATEGORY_LABELS } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  Download,
  FileText,
  LogIn,
  MapPin,
  MessageSquare,
  Settings,
  Star,
  Trash2,
  User,
  Video,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ── Mock Data ─────────────────────────────────────────────────────────────────
const NOW = Date.now();
const DAY = 86_400_000;

type ExtendedBooking = Booking & {
  coachProfile: InstructorProfile;
  reviewGiven?: boolean;
  cancelReason?: string;
};

const MOCK_BOOKINGS: ExtendedBooking[] = [
  {
    id: "b1",
    studentId: "me",
    instructorId: "10",
    slotId: "s5",
    sessionMode: "online",
    status: "confirmed",
    createdAt: NOW - 2 * DAY,
    notes: "Focus on breathing techniques and reducing stress.",
    instructorName: "Sunita Devi",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "10")!.photoUrl,
    category: "yoga_wellness" as InstructorCategory,
    startTime: NOW + 3 * DAY + 10 * 3600000,
    endTime: NOW + 3 * DAY + 11 * 3600000,
    totalAmount: 600,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "10")!,
  },
  {
    id: "b2",
    studentId: "me",
    instructorId: "1",
    slotId: "s1",
    sessionMode: "online",
    status: "confirmed",
    createdAt: NOW - 5 * DAY,
    notes: "JEE Advanced Integration chapter",
    instructorName: "Rajesh Kumar",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "1")!.photoUrl,
    category: "academic" as InstructorCategory,
    startTime: NOW + 1 * DAY + 14 * 3600000,
    endTime: NOW + 1 * DAY + 15 * 3600000,
    totalAmount: 1200,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "1")!,
  },
  {
    id: "b3",
    studentId: "me",
    instructorId: "7",
    slotId: "sx",
    sessionMode: "offline",
    status: "pending",
    createdAt: NOW - 1 * DAY,
    notes: "",
    instructorName: "Pooja Krishnan",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "7")!.photoUrl,
    category: "dance" as InstructorCategory,
    startTime: NOW + 6 * DAY + 17 * 3600000,
    endTime: NOW + 6 * DAY + 18 * 3600000,
    totalAmount: 700,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "7")!,
  },
  {
    id: "b4",
    studentId: "me",
    instructorId: "14",
    slotId: "s9",
    sessionMode: "online",
    status: "completed",
    createdAt: NOW - 14 * DAY,
    notes: "Raga Bhairav practice session",
    instructorName: "Ananya Iyer",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "14")!.photoUrl,
    category: "music" as InstructorCategory,
    startTime: NOW - 7 * DAY + 11 * 3600000,
    endTime: NOW - 7 * DAY + 12 * 3600000,
    totalAmount: 900,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "14")!,
    reviewGiven: true,
  },
  {
    id: "b5",
    studentId: "me",
    instructorId: "16",
    slotId: "s10",
    sessionMode: "offline",
    status: "completed",
    createdAt: NOW - 21 * DAY,
    notes: "Chest and back day with compound lifts.",
    instructorName: "Karan Khanna",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "16")!.photoUrl,
    category: "fitness_gym" as InstructorCategory,
    startTime: NOW - 10 * DAY + 8 * 3600000,
    endTime: NOW - 10 * DAY + 9 * 3600000,
    totalAmount: 1500,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "16")!,
    reviewGiven: false,
  },
  {
    id: "b6",
    studentId: "me",
    instructorId: "5",
    slotId: "s11",
    sessionMode: "offline",
    status: "cancelled",
    createdAt: NOW - 30 * DAY,
    notes: "",
    instructorName: "Arjun Singh",
    instructorPhoto: SAMPLE_INSTRUCTORS.find((i) => i.id === "5")!.photoUrl,
    category: "sports" as InstructorCategory,
    startTime: NOW - 20 * DAY + 16 * 3600000,
    endTime: NOW - 20 * DAY + 17 * 3600000,
    totalAmount: 900,
    coachProfile: SAMPLE_INSTRUCTORS.find((i) => i.id === "5")!,
    cancelReason: "Coach unavailable due to tournament schedule",
  },
];

const PAYMENT_HISTORY = [
  {
    id: "p1",
    date: new Date(NOW - 2 * DAY),
    coach: "Sunita Devi",
    type: "Yoga & Wellness",
    amount: 600,
    status: "Paid" as const,
  },
  {
    id: "p2",
    date: new Date(NOW - 5 * DAY),
    coach: "Rajesh Kumar",
    type: "Academic",
    amount: 1200,
    status: "Paid" as const,
  },
  {
    id: "p3",
    date: new Date(NOW - 14 * DAY),
    coach: "Ananya Iyer",
    type: "Music",
    amount: 900,
    status: "Paid" as const,
  },
  {
    id: "p4",
    date: new Date(NOW - 21 * DAY),
    coach: "Karan Khanna",
    type: "Fitness & Gym",
    amount: 1500,
    status: "Paid" as const,
  },
  {
    id: "p5",
    date: new Date(NOW - 30 * DAY),
    coach: "Arjun Singh",
    type: "Sports",
    amount: 900,
    status: "Refunded" as const,
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────
function StarRating({
  value,
  onChange,
}: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className="transition-transform hover:scale-110"
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(n)}
          aria-label={`Rate ${n} star`}
        >
          <Star
            className={`w-7 h-7 ${
              n <= (hovered || value)
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: Booking["status"] }) {
  const map: Record<Booking["status"], string> = {
    confirmed: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    pending: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    completed: "bg-primary/10 text-primary border-primary/20",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  };
  const labels: Record<Booking["status"], string> = {
    confirmed: "Confirmed",
    pending: "Pending",
    completed: "Completed",
    cancelled: "Cancelled",
  };
  return (
    <span
      className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full border ${map[status]}`}
    >
      {labels[status]}
    </span>
  );
}

function ModeBadge({ mode }: { mode: "online" | "offline" }) {
  return mode === "online" ? (
    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 border border-blue-500/20">
      <Video className="w-3 h-3" /> Online
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-600 border border-orange-500/20">
      <MapPin className="w-3 h-3" /> Offline
    </span>
  );
}

function formatDateTime(ts: number) {
  const d = new Date(ts);
  return {
    date: d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    time: d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }),
  };
}

// ── Upcoming Session Card ─────────────────────────────────────────────────────
function UpcomingCard({
  booking,
  index,
  onCancel,
  onJoin,
}: {
  booking: ExtendedBooking;
  index: number;
  onCancel: (id: string) => void;
  onJoin: (id: string) => void;
}) {
  const { date, time } = formatDateTime(booking.startTime);
  const [showCancel, setShowCancel] = useState(false);
  return (
    <>
      <div
        data-ocid={`session.item.${index}`}
        className="group bg-card border border-border rounded-2xl p-5 flex flex-col sm:flex-row gap-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
      >
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <Avatar className="w-14 h-14 ring-2 ring-border shrink-0">
            <AvatarImage
              src={booking.instructorPhoto}
              alt={booking.instructorName}
            />
            <AvatarFallback className="bg-primary/10 text-primary font-bold">
              {booking.instructorName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-semibold text-foreground truncate">
              {booking.instructorName}
            </p>
            <p className="text-xs text-muted-foreground">
              {CATEGORY_LABELS[booking.category]}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <StatusBadge status={booking.status} />
              <ModeBadge mode={booking.sessionMode} />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 shrink-0 text-sm">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="w-4 h-4 text-primary" />
            {date}
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            {time} &bull; 1 hr
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-foreground">
            <CreditCard className="w-4 h-4 text-primary" />₹
            {booking.totalAmount}
          </span>
        </div>
        <div className="flex flex-row sm:flex-col gap-2 shrink-0 justify-end">
          {booking.sessionMode === "online" && (
            <Button
              size="sm"
              className="gap-1.5"
              onClick={() => onJoin(booking.id)}
              data-ocid={`session.join_button.${index}`}
            >
              <Video className="w-4 h-4" /> Join Session
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5 text-destructive border-destructive/30 hover:bg-destructive/10"
            onClick={() => setShowCancel(true)}
            data-ocid={`session.cancel_button.${index}`}
          >
            <Trash2 className="w-4 h-4" /> Cancel
          </Button>
        </div>
      </div>
      {booking.notes && (
        <div className="-mt-3 ml-4 mr-4 mb-1 px-4 py-2 bg-muted/40 rounded-b-xl text-xs text-muted-foreground flex gap-2 items-start border border-t-0 border-border">
          <FileText className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          <span>{booking.notes}</span>
        </div>
      )}
      <Dialog open={showCancel} onOpenChange={setShowCancel}>
        <DialogContent data-ocid="cancel.dialog">
          <DialogHeader>
            <DialogTitle>Cancel this session?</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your session with{" "}
              <strong>{booking.instructorName}</strong> on {date}? Cancellations
              within 24 hours may not be eligible for a refund.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowCancel(false)}
              data-ocid="cancel.cancel_button"
            >
              Keep Session
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onCancel(booking.id);
                setShowCancel(false);
              }}
              data-ocid="cancel.confirm_button"
            >
              Yes, Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ── Completed Session Card ────────────────────────────────────────────────────
function CompletedCard({
  booking,
  index,
}: { booking: ExtendedBooking; index: number }) {
  const { date, time } = formatDateTime(booking.startTime);
  const [showReview, setShowReview] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [submitted, setSubmitted] = useState(booking.reviewGiven ?? false);

  function handleSubmitReview() {
    if (!reviewText.trim()) {
      toast.error("Please write a review.");
      return;
    }
    setSubmitted(true);
    setShowReview(false);
    toast.success("Review submitted! Thank you.");
  }

  return (
    <>
      <div
        data-ocid={`completed.item.${index}`}
        className="group bg-card border border-border rounded-2xl p-5 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-all duration-200"
      >
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <Avatar className="w-14 h-14 ring-2 ring-border shrink-0">
            <AvatarImage
              src={booking.instructorPhoto}
              alt={booking.instructorName}
            />
            <AvatarFallback className="bg-primary/10 text-primary font-bold">
              {booking.instructorName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-semibold text-foreground">
              {booking.instructorName}
            </p>
            <p className="text-xs text-muted-foreground">
              {CATEGORY_LABELS[booking.category]}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <StatusBadge status="completed" />
              <ModeBadge mode={booking.sessionMode} />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 shrink-0 text-sm">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="w-4 h-4 text-primary" />
            {date}
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            {time} &bull; 1 hr
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-foreground">
            <CreditCard className="w-4 h-4 text-primary" />₹
            {booking.totalAmount}
          </span>
        </div>
        <div className="flex flex-col gap-2 shrink-0 justify-center">
          {submitted ? (
            <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
              <CheckCircle2 className="w-4 h-4" /> Review Submitted
            </span>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="gap-1.5"
              onClick={() => setShowReview(true)}
              data-ocid={`completed.review_button.${index}`}
            >
              <Star className="w-4 h-4" /> Leave a Review
            </Button>
          )}
        </div>
      </div>
      <Dialog open={showReview} onOpenChange={setShowReview}>
        <DialogContent data-ocid="review.dialog">
          <DialogHeader>
            <DialogTitle>Rate your session</DialogTitle>
            <DialogDescription>
              How was your experience with {booking.instructorName}?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="flex justify-center">
              <StarRating value={rating} onChange={setRating} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="review-text">Your Review</Label>
              <Textarea
                id="review-text"
                rows={4}
                placeholder="Share your experience — what did you learn?"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                data-ocid="review.textarea"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowReview(false)}
              data-ocid="review.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmitReview}
              data-ocid="review.submit_button"
            >
              Submit Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ── Cancelled Session Card ────────────────────────────────────────────────────
function CancelledCard({
  booking,
  index,
}: { booking: ExtendedBooking; index: number }) {
  const { date, time } = formatDateTime(booking.startTime);
  return (
    <div
      data-ocid={`cancelled.item.${index}`}
      className="bg-card border border-border rounded-2xl p-5 flex flex-col sm:flex-row gap-4 opacity-80"
    >
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <Avatar className="w-14 h-14 ring-2 ring-border shrink-0 grayscale">
          <AvatarImage
            src={booking.instructorPhoto}
            alt={booking.instructorName}
          />
          <AvatarFallback>{booking.instructorName.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="font-semibold text-foreground">
            {booking.instructorName}
          </p>
          <p className="text-xs text-muted-foreground">
            {CATEGORY_LABELS[booking.category]}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            <StatusBadge status="cancelled" />
            <ModeBadge mode={booking.sessionMode} />
          </div>
          {booking.cancelReason && (
            <p className="mt-2 text-xs text-muted-foreground flex gap-1.5 items-start">
              <XCircle className="w-3.5 h-3.5 mt-0.5 text-destructive shrink-0" />
              {booking.cancelReason}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1.5 shrink-0 text-sm">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Calendar className="w-4 h-4" />
          {date}
        </span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="w-4 h-4" />
          {time}
        </span>
        <span className="flex items-center gap-1.5 font-medium text-muted-foreground">
          <CreditCard className="w-4 h-4" />₹{booking.totalAmount}
        </span>
      </div>
    </div>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────
function EmptyState({
  icon: Icon,
  title,
  description,
  cta,
  ctaLabel,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  cta?: () => void;
  ctaLabel?: string;
}) {
  return (
    <div
      data-ocid="sessions.empty_state"
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-5">
        {description}
      </p>
      {cta && ctaLabel && (
        <Button onClick={cta} data-ocid="sessions.empty_cta">
          {ctaLabel}
        </Button>
      )}
    </div>
  );
}

// ── Auth Gate ─────────────────────────────────────────────────────────────────
function AuthGate({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <div
        data-ocid="auth.gate_card"
        className="bg-card border border-border rounded-2xl p-10 max-w-md w-full text-center shadow-lg"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <LogIn className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-2">
          Sign in to view your sessions
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Access your booking history, manage upcoming sessions, and track your
          learning progress.
        </p>
        <Button
          className="w-full"
          size="lg"
          onClick={onLogin}
          data-ocid="auth.login_button"
        >
          <LogIn className="w-4 h-4 mr-2" /> Sign In with Internet Identity
        </Button>
      </div>
    </div>
  );
}

// ── Payment History Tab ───────────────────────────────────────────────────────
function PaymentsTab() {
  const total = PAYMENT_HISTORY.filter((p) => p.status === "Paid").reduce(
    (a, b) => a + b.amount,
    0,
  );
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground mb-1">Total Spent</p>
          <p className="text-2xl font-bold text-primary">
            ₹{total.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground mb-1">Sessions Paid</p>
          <p className="text-2xl font-bold text-foreground">
            {PAYMENT_HISTORY.filter((p) => p.status === "Paid").length}
          </p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 col-span-2 sm:col-span-1">
          <p className="text-xs text-muted-foreground mb-1">Refunds</p>
          <p className="text-2xl font-bold text-foreground">
            {PAYMENT_HISTORY.filter((p) => p.status === "Refunded").length}
          </p>
        </div>
      </div>
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-ocid="payments.table">
            <thead className="bg-muted/40 border-b border-border">
              <tr>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide">
                  Date
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide">
                  Coach
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide hidden sm:table-cell">
                  Type
                </th>
                <th className="text-right px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide">
                  Amount
                </th>
                <th className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide">
                  Status
                </th>
                <th className="text-right px-5 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide hidden md:table-cell">
                  Receipt
                </th>
              </tr>
            </thead>
            <tbody>
              {PAYMENT_HISTORY.map((p, i) => (
                <tr
                  key={p.id}
                  data-ocid={`payments.row.${i + 1}`}
                  className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                >
                  <td className="px-5 py-3.5 text-muted-foreground whitespace-nowrap">
                    {p.date.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-foreground">
                    {p.coach}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground hidden sm:table-cell">
                    {p.type}
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums">
                    ₹{p.amount.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${
                        p.status === "Paid"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-blue-500/10 text-blue-600"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right hidden md:table-cell">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="gap-1.5 text-xs h-7"
                      onClick={() => toast.info("Receipt downloading...")}
                      data-ocid={`payments.receipt_button.${i + 1}`}
                    >
                      <Download className="w-3.5 h-3.5" /> PDF
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── Profile Settings Tab ──────────────────────────────────────────────────────
const LEARNING_GOALS = [
  "Academic Excellence",
  "Fitness & Health",
  "Dance & Arts",
  "Music Mastery",
  "Sports Training",
  "Yoga & Mindfulness",
  "Career Growth",
  "Hobby Development",
];

function ProfileTab({ userEmail }: { userEmail: string }) {
  const [name, setName] = useState("Aryan Kapoor");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [city, setCity] = useState("Mumbai");
  const [bio, setBio] = useState(
    "Passionate learner exploring music, fitness, and academic excellence.",
  );
  const [goals, setGoals] = useState<string[]>([
    "Academic Excellence",
    "Music Mastery",
  ]);
  const [saving, setSaving] = useState(false);

  function toggleGoal(g: string) {
    setGoals((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g],
    );
  }

  function handleSave() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Profile saved successfully!");
    }, 1000);
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-6 max-w-2xl">
      <div>
        <h3 className="font-semibold text-foreground text-base mb-0.5">
          Personal Information
        </h3>
        <p className="text-xs text-muted-foreground">
          Update your profile details and learning preferences.
        </p>
      </div>
      <Separator />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="p-name">Full Name</Label>
          <Input
            id="p-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            data-ocid="profile.name_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="p-email">Email Address</Label>
          <Input
            id="p-email"
            value={userEmail}
            disabled
            className="opacity-60"
            data-ocid="profile.email_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="p-phone">Phone Number</Label>
          <Input
            id="p-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            data-ocid="profile.phone_input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="p-city">City</Label>
          <Input
            id="p-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            data-ocid="profile.city_input"
          />
        </div>
        <div className="sm:col-span-2 space-y-1.5">
          <Label htmlFor="p-bio">Bio</Label>
          <Textarea
            id="p-bio"
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell coaches a bit about yourself..."
            data-ocid="profile.bio_textarea"
          />
        </div>
      </div>
      <div>
        <Label className="mb-2 block">Learning Goals</Label>
        <div className="flex flex-wrap gap-2">
          {LEARNING_GOALS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => toggleGoal(g)}
              data-ocid="profile.goal_toggle"
              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${
                goals.includes(g)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={saving}
          data-ocid="profile.save_button"
        >
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}

// ── Sessions Sub-tabs ─────────────────────────────────────────────────────────
type SessionTab = "upcoming" | "completed" | "cancelled";

const SESSION_TABS: { id: SessionTab; label: string }[] = [
  { id: "upcoming", label: "Upcoming" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

function SessionsTab({
  onBrowse,
  onJoin,
}: { onBrowse: () => void; onJoin: (id: string) => void }) {
  const [activeTab, setActiveTab] = useState<SessionTab>("upcoming");
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);

  const upcoming = bookings.filter(
    (b) => b.status === "confirmed" || b.status === "pending",
  );
  const completed = bookings.filter((b) => b.status === "completed");
  const cancelled = bookings.filter((b) => b.status === "cancelled");

  function handleCancel(id: string) {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: "cancelled" as const,
              cancelReason: "Cancelled by student",
            }
          : b,
      ),
    );
    toast.success("Session cancelled successfully.");
  }

  const currentList = { upcoming, completed, cancelled }[activeTab];

  return (
    <div className="space-y-4">
      <div className="flex gap-1 bg-muted/40 p-1 rounded-xl w-fit">
        {SESSION_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            data-ocid={`sessions.${t.id}_tab`}
            className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all ${
              activeTab === t.id
                ? "bg-card shadow text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
            {t.id === "upcoming" && upcoming.length > 0 && (
              <span className="ml-1.5 text-xs bg-primary text-primary-foreground rounded-full px-1.5 py-0.5">
                {upcoming.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {currentList.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title={
            activeTab === "upcoming"
              ? "No upcoming sessions"
              : activeTab === "completed"
                ? "No completed sessions"
                : "No cancelled sessions"
          }
          description={
            activeTab === "upcoming"
              ? "Browse our expert coaches and book your first session!"
              : activeTab === "completed"
                ? "Your completed sessions will show up here."
                : "You haven't cancelled any sessions."
          }
          cta={activeTab === "upcoming" ? onBrowse : undefined}
          ctaLabel="Browse Experts"
        />
      ) : (
        <div className="space-y-3">
          {activeTab === "upcoming" &&
            upcoming.map((b, i) => (
              <UpcomingCard
                key={b.id}
                booking={b}
                index={i + 1}
                onCancel={handleCancel}
                onJoin={onJoin}
              />
            ))}
          {activeTab === "completed" &&
            completed.map((b, i) => (
              <CompletedCard key={b.id} booking={b} index={i + 1} />
            ))}
          {activeTab === "cancelled" &&
            cancelled.map((b, i) => (
              <CancelledCard key={b.id} booking={b} index={i + 1} />
            ))}
        </div>
      )}
    </div>
  );
}

// ── Sidebar Types ───────────────────────────────────────────────────────────────
type SideTab = "sessions" | "payments" | "profile";

const SIDE_ITEMS: { id: SideTab; label: string; icon: React.ElementType }[] = [
  { id: "sessions", label: "My Sessions", icon: BookOpen },
  { id: "payments", label: "Payment History", icon: CreditCard },
  { id: "profile", label: "Profile Settings", icon: Settings },
];

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function MySessionsPage() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<SideTab>("sessions");
  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          <Skeleton className="h-60 rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-32 rounded-2xl" />
            <Skeleton className="h-32 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return <AuthGate onLogin={login} />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8" data-ocid="my_sessions.page">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">My Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Manage your sessions, payments, and profile settings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="bg-card border border-border rounded-2xl p-5 flex flex-col items-center text-center shadow-sm">
            <div className="relative mb-3">
              <Avatar className="w-20 h-20 ring-4 ring-primary/20">
                <AvatarImage
                  src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&h=200&fit=crop&crop=face"
                  alt="Aryan Kapoor"
                />
                <AvatarFallback className="bg-primary text-primary-foreground font-bold text-lg">
                  AK
                </AvatarFallback>
              </Avatar>
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-card" />
            </div>
            <h2 className="font-bold text-foreground">Aryan Kapoor</h2>
            <p className="text-xs text-muted-foreground">
              aryan.kapoor@example.com
            </p>
            <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              <span>Member since Jan 2024</span>
            </div>
            <Separator className="my-4" />
            <div className="grid grid-cols-3 w-full text-center gap-2">
              <div>
                <p className="font-bold text-foreground text-sm">
                  {MOCK_BOOKINGS.filter((b) => b.status !== "cancelled").length}
                </p>
                <p className="text-xs text-muted-foreground">Sessions</p>
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">4.9</p>
                <p className="text-xs text-muted-foreground">Avg Rating</p>
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">3</p>
                <p className="text-xs text-muted-foreground">Coaches</p>
              </div>
            </div>
          </div>

          <nav className="bg-card border border-border rounded-2xl p-2 shadow-sm">
            {SIDE_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                data-ocid={`sidebar.${item.id}_nav`}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeTab === item.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
                {activeTab === item.id && (
                  <ChevronRight className="w-4 h-4 ml-auto" />
                )}
              </button>
            ))}
          </nav>

          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Quick Stats
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Video className="w-4 h-4" /> Online Sessions
                </span>
                <span className="font-semibold text-foreground">
                  {
                    MOCK_BOOKINGS.filter((b) => b.sessionMode === "online")
                      .length
                  }
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" /> Offline Sessions
                </span>
                <span className="font-semibold text-foreground">
                  {
                    MOCK_BOOKINGS.filter((b) => b.sessionMode === "offline")
                      .length
                  }
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <MessageSquare className="w-4 h-4" /> Reviews Given
                </span>
                <span className="font-semibold text-foreground">
                  {MOCK_BOOKINGS.filter((b) => b.reviewGiven).length}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-bold text-foreground">
                {SIDE_ITEMS.find((s) => s.id === activeTab)?.label}
              </h2>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                <User className="w-3.5 h-3.5" />
                <span>Aryan Kapoor</span>
                <span>·</span>
                <span>Student Account</span>
              </div>
            </div>
            {activeTab === "sessions" && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                onClick={() => navigate({ to: "/browse" })}
                data-ocid="sessions.browse_button"
              >
                Browse Experts <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>

          {activeTab === "sessions" && (
            <SessionsTab
              onBrowse={() => navigate({ to: "/browse" })}
              onJoin={(id) =>
                navigate({
                  to: "/session/$bookingId",
                  params: { bookingId: id },
                })
              }
            />
          )}
          {activeTab === "payments" && <PaymentsTab />}
          {activeTab === "profile" && (
            <ProfileTab userEmail="aryan.kapoor@example.com" />
          )}
        </main>
      </div>
    </div>
  );
}
