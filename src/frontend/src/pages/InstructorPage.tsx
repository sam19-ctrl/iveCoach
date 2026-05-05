import { BadgeVerified } from "@/components/BadgeVerified";
import { HybridModeSelector } from "@/components/HybridModeSelector";
import { InstructorCard } from "@/components/InstructorCard";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  SAMPLE_INSTRUCTORS,
  useAvailabilitySlots,
  useCreateBooking,
  useInstructorProfile,
  useInstructorReviews,
} from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import { CATEGORY_ICONS, CATEGORY_LABELS } from "@/types";
import type { AvailabilitySlot, SessionMode } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Shield,
  Star,
  TrendingUp,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PLATFORM_FEE_PCT = 0.1;
const GST_PCT = 0.18;

function sameDay(a: number, b: number) {
  const da = new Date(a);
  const db = new Date(b);
  return (
    da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate()
  );
}

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function formatDateLong(ts: number) {
  return new Date(ts).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatDateShort(ts: number) {
  return new Date(ts).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

const FALLBACK_REVIEWS = [
  {
    id: "r1",
    instructorId: "",
    studentId: "u1",
    studentName: "Riya Verma",
    avatar: "RV",
    avatarColor: "bg-violet-500",
    rating: 5,
    comment:
      "Absolutely life-changing sessions! My scores jumped from 61% to 94% in just 3 months. The structured approach and personalised attention made all the difference. Highly recommend!",
    createdAt: Date.now() - 7 * 86400000,
  },
  {
    id: "r2",
    instructorId: "",
    studentId: "u2",
    studentName: "Karan Bhatia",
    avatar: "KB",
    avatarColor: "bg-emerald-500",
    rating: 5,
    comment:
      "Extremely patient and knowledgeable. Breaks down complex concepts into simple steps. The hybrid mode (offline home visits) is super convenient for a busy professional like me.",
    createdAt: Date.now() - 14 * 86400000,
  },
  {
    id: "r3",
    instructorId: "",
    studentId: "u3",
    studentName: "Meera Joshi",
    avatar: "MJ",
    avatarColor: "bg-pink-500",
    rating: 4,
    comment:
      "Great instructor with deep expertise. Highly recommend to anyone looking to build a rock-solid foundation. The sessions are well-structured and never feel rushed.",
    createdAt: Date.now() - 21 * 86400000,
  },
  {
    id: "r4",
    instructorId: "",
    studentId: "u4",
    studentName: "Aditya Kumar",
    avatar: "AK",
    avatarColor: "bg-amber-500",
    rating: 5,
    comment:
      "Professional, punctual, and incredibly skilled. The real-time feedback during sessions is excellent. I've noticed remarkable improvement in just 6 weeks.",
    createdAt: Date.now() - 30 * 86400000,
  },
  {
    id: "r5",
    instructorId: "",
    studentId: "u5",
    studentName: "Pooja Nair",
    avatar: "PN",
    avatarColor: "bg-cyan-500",
    rating: 5,
    comment:
      "Best investment I've ever made. Completely transformed my technique and my results are proof of it. The personalised curriculum is what sets this apart from group classes.",
    createdAt: Date.now() - 45 * 86400000,
  },
];

type BookingStep = 1 | 2 | 3 | 4;

function RatingBar({
  stars,
  count,
  total,
}: { stars: number; count: number; total: number }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-4 text-right text-muted-foreground font-medium">
        {stars}
      </span>
      <Star className="w-3 h-3 fill-amber-400 text-amber-400 flex-shrink-0" />
      <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-amber-400 rounded-full transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-7 text-muted-foreground">{pct}%</span>
    </div>
  );
}

type ReviewLike = {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  createdAt: number;
  avatar?: string;
  avatarColor?: string;
};

function ReviewCard({ review }: { review: ReviewLike }) {
  return (
    <div className="bg-muted/30 border border-border/50 rounded-2xl p-5 space-y-3 hover:shadow-subtle transition-smooth">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0",
              review.avatarColor ?? "bg-primary",
            )}
          >
            {review.avatar ?? review.studentName[0]}
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground">
              {review.studentName}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatDateShort(review.createdAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-0.5 flex-shrink-0">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              className={cn(
                "w-3.5 h-3.5",
                s <= review.rating
                  ? "fill-amber-400 text-amber-400"
                  : "text-muted-foreground/20",
              )}
            />
          ))}
        </div>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {review.comment}
      </p>
    </div>
  );
}

function WeekDayColumn({
  date,
  slots,
  selectedSlot,
  onSelect,
}: {
  date: Date;
  slots: AvailabilitySlot[];
  selectedSlot: string | null;
  onSelect: (id: string) => void;
}) {
  const daySlots = slots.filter((s) => sameDay(s.startTime, date.getTime()));
  const isToday = sameDay(date.getTime(), Date.now());

  return (
    <div className="flex flex-col items-center gap-2 min-w-[52px]">
      <p
        className={cn(
          "text-[11px] font-semibold uppercase tracking-wider",
          isToday ? "text-primary" : "text-muted-foreground",
        )}
      >
        {date.toLocaleDateString("en-IN", { weekday: "short" })}
      </p>
      <div
        className={cn(
          "w-9 h-9 flex items-center justify-center rounded-full text-sm font-bold transition-smooth",
          isToday
            ? "bg-primary text-primary-foreground shadow-elevated"
            : "text-foreground",
        )}
      >
        {date.getDate()}
      </div>
      <div className="flex flex-col gap-1.5 w-full">
        {daySlots.length === 0 ? (
          <div className="h-9 rounded-xl bg-muted/50 border border-dashed border-border/60" />
        ) : (
          daySlots.map((slot) => (
            <button
              key={slot.id}
              type="button"
              onClick={() => onSelect(slot.id)}
              data-ocid={`instructor.slot.${slot.id}`}
              className={cn(
                "px-1 py-2 rounded-xl border text-[11px] font-semibold transition-smooth w-full text-center leading-none",
                selectedSlot === slot.id
                  ? "bg-primary text-primary-foreground border-primary shadow-elevated scale-105"
                  : "bg-card border-border hover:border-primary/50 hover:bg-primary/5 text-foreground",
              )}
            >
              {formatTime(slot.startTime)}
            </button>
          ))
        )}
      </div>
    </div>
  );
}

function StatPill({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 px-4 py-3">
      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mb-0.5">
        <Icon className="w-4 h-4 text-white/80" />
      </div>
      <p className="font-bold text-white text-xl leading-none">{value}</p>
      <p className="text-white/60 text-xs font-medium">{label}</p>
    </div>
  );
}

export default function InstructorPage() {
  const { id } = useParams({ from: "/instructor/$id" });
  const { data: instructor, isLoading, isError } = useInstructorProfile(id);
  const { data: slots = [] } = useAvailabilitySlots(id);
  const { data: reviewsData = [] } = useInstructorReviews(id);
  const { mutate: createBooking, isPending } = useCreateBooking();

  const [sessionMode, setSessionMode] = useState<SessionMode>("online");
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [weekOffset, setWeekOffset] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState<BookingStep>(1);
  const [sessionNotes, setSessionNotes] = useState("");

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + weekOffset * 7 + i);
    d.setHours(0, 0, 0, 0);
    return d;
  });

  const reviews = reviewsData.length > 0 ? reviewsData : FALLBACK_REVIEWS;
  const selectedSlot = slots.find((s) => s.id === selectedSlotId);
  const sessionFee = instructor?.hourlyRate ?? 0;
  const platformFee = Math.round(sessionFee * PLATFORM_FEE_PCT);
  const gst = Math.round(platformFee * GST_PCT);
  const totalAmount = sessionFee + platformFee + gst;

  const similarExperts = SAMPLE_INSTRUCTORS.filter(
    (i) => i.id !== id && i.category === instructor?.category,
  ).slice(0, 3);

  // Rating distribution (mock 5:4:1 split)
  const ratingDist = [
    { stars: 5, count: Math.round(reviews.length * 0.7) },
    { stars: 4, count: Math.round(reviews.length * 0.2) },
    { stars: 3, count: Math.round(reviews.length * 0.07) },
    { stars: 2, count: Math.round(reviews.length * 0.02) },
    { stars: 1, count: Math.round(reviews.length * 0.01) },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen" data-ocid="instructor.loading_state">
        <div className="h-72 bg-muted animate-pulse" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-48 rounded-2xl" />
              <Skeleton className="h-40 rounded-2xl" />
              <Skeleton className="h-64 rounded-2xl" />
            </div>
            <div>
              <Skeleton className="h-[500px] rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !instructor) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 py-32 text-center"
        data-ocid="instructor.error_state"
      >
        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <span className="text-5xl">🔍</span>
        </div>
        <h2 className="font-display font-bold text-3xl text-foreground mb-3">
          Expert Not Found
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          This profile doesn't exist or may have been removed from LiveCoach.
        </p>
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:shadow-elevated transition-smooth"
          data-ocid="instructor.back_to_browse_link"
        >
          <ArrowLeft className="w-4 h-4" /> Browse All Experts
        </Link>
      </div>
    );
  }

  function openBookingModal() {
    if (!selectedSlotId) {
      toast.error("Please select a time slot from the calendar first");
      return;
    }
    setBookingStep(1);
    setShowBookingModal(true);
  }

  function handleConfirmBooking() {
    if (!selectedSlotId) return;
    createBooking(
      {
        instructorId: id,
        slotId: selectedSlotId,
        sessionMode,
        notes: sessionNotes,
      },
      {
        onSuccess: () => {
          setShowBookingModal(false);
          setSelectedSlotId(null);
          setSessionNotes("");
          toast.success(
            "🎉 Booking confirmed! Payment processed successfully.",
          );
        },
        onError: () => {
          toast.error("Booking failed. Please try again.");
        },
      },
    );
  }

  const certDetails = [
    ...(instructor.certifications ?? []).map((cert) => {
      const parts = cert.match(/^(.+?)\s*(?:\((.+?)\))?$/);
      return {
        name: parts?.[1] ?? cert,
        issuer: parts?.[2] ?? "Certified Body",
        year: "2021",
      };
    }),
  ];

  const methodology = [
    {
      icon: "🎯",
      title: "Goal-First Approach",
      desc: "Every session begins by revisiting your personal milestones to ensure we're always moving toward what matters.",
    },
    {
      icon: "📊",
      title: "Progress Tracking",
      desc: "Regular assessments, detailed feedback reports, and performance dashboards keep you informed at every step.",
    },
    {
      icon: "🔄",
      title: "Adaptive Learning",
      desc: "Sessions evolve dynamically based on your pace, strengths, and areas for improvement.",
    },
  ];

  return (
    <div data-ocid="instructor.page">
      {/* ── HERO BANNER ─────────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.28 0.2 260) 0%, oklch(0.22 0.16 270) 50%, oklch(0.18 0.12 280) 100%)",
        }}
      >
        {/* Decorative mesh */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, oklch(0.55 0.2 260 / 0.4) 0%, transparent 60%), radial-gradient(circle at 80% 20%, oklch(0.65 0.22 55 / 0.3) 0%, transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 pb-16">
          {/* Back nav */}
          <Link
            to="/browse"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/60 hover:text-white transition-colors mb-8"
            data-ocid="instructor.back_to_browse_link"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Browse
          </Link>

          <div className="flex flex-col md:flex-row items-start gap-7">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div
                className="w-32 h-32 rounded-2xl p-0.5"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.68 0.22 55), oklch(0.85 0.18 70), oklch(0.68 0.22 55))",
                }}
              >
                <img
                  src={instructor.photoUrl}
                  alt={instructor.name}
                  className="w-full h-full rounded-[14px] object-cover"
                />
              </div>
              {instructor.verificationStatus === "verified" && (
                <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-elevated">
                  <BadgeCheck className="w-5 h-5 text-primary" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/70 text-xs font-semibold tracking-widest uppercase">
                  {CATEGORY_ICONS[instructor.category]}{" "}
                  {CATEGORY_LABELS[instructor.category]}
                </span>
                {instructor.verificationStatus === "verified" && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                    <BadgeCheck className="w-3.5 h-3.5" /> Verified Expert
                  </span>
                )}
                {instructor.supportsOnline && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-400/15 border border-sky-400/30 text-sky-300 text-xs font-semibold">
                    <Video className="w-3 h-3" /> Online Live
                  </span>
                )}
                {instructor.supportsOffline && (
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border"
                    style={{
                      background: "oklch(0.68 0.22 55 / 0.15)",
                      borderColor: "oklch(0.68 0.22 55 / 0.35)",
                      color: "oklch(0.85 0.18 65)",
                    }}
                  >
                    <MapPin className="w-3 h-3" /> Home Visit
                  </span>
                )}
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight mb-1">
                {instructor.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-3">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={cn(
                          "w-4 h-4",
                          s <= Math.floor(instructor.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-white/20",
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-white font-bold text-sm">
                    {instructor.rating.toFixed(1)}
                  </span>
                  <span className="text-white/50 text-sm">
                    ({instructor.reviewCount} reviews)
                  </span>
                </div>
                <span className="flex items-center gap-1 text-white/60 text-sm">
                  <MapPin className="w-3.5 h-3.5" /> {instructor.location}
                </span>
                <span className="flex items-center gap-1 text-white/60 text-sm">
                  <Award className="w-3.5 h-3.5" /> {instructor.yearsExperience}{" "}
                  yrs experience
                </span>
              </div>

              <p className="mt-4 text-white/70 text-sm leading-relaxed max-w-2xl">
                {instructor.bio}
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-8 grid grid-cols-3 sm:grid-cols-3 gap-0 border border-white/10 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm max-w-lg">
            <StatPill
              icon={Users}
              value={`${instructor.totalStudents}+`}
              label="Students"
            />
            <div className="border-l border-r border-white/10">
              <StatPill
                icon={Calendar}
                value={`${instructor.reviewCount * 3}+`}
                label="Sessions Done"
              />
            </div>
            <StatPill icon={TrendingUp} value="98%" label="Response Rate" />
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ─────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* ── LEFT COLUMN ────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-6 pt-0">
            {/* About */}
            <section
              className="bg-card rounded-2xl border border-border shadow-subtle p-6"
              data-ocid="instructor.about_section"
            >
              <h2 className="font-display font-bold text-xl text-foreground mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-primary" />
                About {instructor.name.split(" ")[0]}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm mb-5">
                {instructor.bio} With over {instructor.yearsExperience} years of
                proven expertise, {instructor.name.split(" ")[0]} has built a
                reputation for delivering measurable, transformative results.
                Sessions are customised to each learner's pace, goals, and
                learning style — ensuring every minute counts.
              </p>

              <h3 className="font-semibold text-foreground text-sm mb-3">
                Key Specialisations
              </h3>
              <div className="flex flex-wrap gap-2 mb-5">
                {instructor.specializations.map((spec) => (
                  <span
                    key={spec}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/8 text-primary border border-primary/15"
                  >
                    {spec}
                  </span>
                ))}
                {instructor.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <Separator className="my-5" />

              <h3 className="font-semibold text-foreground text-sm mb-4">
                Teaching Methodology
              </h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {methodology.map((m) => (
                  <div
                    key={m.title}
                    className="bg-muted/40 rounded-xl p-4 space-y-1.5 border border-border/50"
                  >
                    <div className="text-2xl">{m.icon}</div>
                    <p className="font-semibold text-foreground text-xs">
                      {m.title}
                    </p>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section
              className="bg-card rounded-2xl border border-border shadow-subtle p-6"
              data-ocid="instructor.certifications_section"
            >
              <h2 className="font-display font-bold text-xl text-foreground mb-5 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Qualifications &amp; Certifications
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {certDetails.map((cert) => (
                  <div
                    key={cert.name}
                    className="flex items-start gap-3 p-4 rounded-xl border border-border bg-muted/20 hover:bg-muted/40 transition-smooth"
                    data-ocid={`instructor.cert.${cert.name.replace(/\s/g, "-").slice(0, 12)}`}
                  >
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground text-sm leading-snug">
                        {cert.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {cert.issuer}
                      </p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-xs font-medium text-emerald-600">
                          Verified
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Availability Calendar */}
            <section
              className="bg-card rounded-2xl border border-border shadow-subtle p-6"
              data-ocid="instructor.availability_section"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-xl text-foreground flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Available Slots
                </h2>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
                    disabled={weekOffset === 0}
                    data-ocid="instructor.week_prev_button"
                    className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 transition-smooth"
                    aria-label="Previous week"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-semibold text-muted-foreground px-1">
                    {weekDays[0].toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    –{" "}
                    {weekDays[6].toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => setWeekOffset((w) => w + 1)}
                    data-ocid="instructor.week_next_button"
                    className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                    aria-label="Next week"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-md bg-primary/70" />{" "}
                  Available
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-md bg-muted border border-dashed border-border" />{" "}
                  Unavailable
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-md border-2 border-primary" />{" "}
                  Selected
                </span>
              </div>

              <div className="overflow-x-auto -mx-1 px-1">
                <div className="flex gap-2 min-w-max">
                  {weekDays.map((day) => (
                    <WeekDayColumn
                      key={day.toISOString()}
                      date={day}
                      slots={slots}
                      selectedSlot={selectedSlotId}
                      onSelect={(sid) => {
                        setSelectedSlotId(sid);
                        if (window.innerWidth < 1024) {
                          setTimeout(() => {
                            document
                              .querySelector(
                                "[data-ocid='instructor.booking_widget']",
                              )
                              ?.scrollIntoView({
                                behavior: "smooth",
                                block: "nearest",
                              });
                          }, 100);
                        }
                      }}
                    />
                  ))}
                </div>
              </div>

              {slots.length === 0 && (
                <div
                  className="text-center py-8 space-y-2"
                  data-ocid="instructor.slots.empty_state"
                >
                  <Calendar className="w-8 h-8 text-muted-foreground/40 mx-auto" />
                  <p className="text-sm text-muted-foreground">
                    No slots available this week. Try the next week.
                  </p>
                </div>
              )}

              {selectedSlot && (
                <div className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-primary/8 border border-primary/20">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <div className="text-sm">
                    <span className="font-semibold text-foreground">
                      Selected:{" "}
                    </span>
                    <span className="text-muted-foreground">
                      {formatDateLong(selectedSlot.startTime)},{" "}
                      {formatTime(selectedSlot.startTime)} –{" "}
                      {formatTime(selectedSlot.endTime)}
                    </span>
                  </div>
                </div>
              )}
            </section>

            {/* Reviews */}
            <section
              className="bg-card rounded-2xl border border-border shadow-subtle p-6"
              data-ocid="instructor.reviews_section"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <h2 className="font-display font-bold text-xl text-foreground flex items-center gap-2">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  Student Reviews
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-shrink-0"
                  data-ocid="instructor.write_review_button"
                >
                  Write a Review
                </Button>
              </div>

              {/* Rating breakdown */}
              <div className="flex flex-col sm:flex-row items-center gap-8 mb-6 p-5 bg-muted/30 rounded-2xl border border-border/50">
                <div className="text-center flex-shrink-0">
                  <p className="font-display font-bold text-5xl text-foreground leading-none">
                    {instructor.rating.toFixed(1)}
                  </p>
                  <div className="flex items-center justify-center gap-0.5 mt-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={cn(
                          "w-4 h-4",
                          s <= Math.floor(instructor.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/20",
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {instructor.reviewCount} reviews
                  </p>
                </div>
                <div className="flex-1 w-full space-y-2">
                  {ratingDist.map(({ stars, count }) => (
                    <RatingBar
                      key={stars}
                      stars={stars}
                      count={count}
                      total={reviews.length}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4" data-ocid="instructor.reviews_list">
                {reviews.slice(0, 5).map((review, idx) => (
                  <div
                    key={review.id}
                    data-ocid={`instructor.review.${idx + 1}`}
                  >
                    <ReviewCard review={review} />
                  </div>
                ))}
              </div>
            </section>

            {/* Similar Experts */}
            {similarExperts.length > 0 && (
              <section
                className="bg-card rounded-2xl border border-border shadow-subtle p-6"
                data-ocid="instructor.similar_experts_section"
              >
                <h2 className="font-display font-bold text-xl text-foreground mb-5 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Similar Experts in {CATEGORY_LABELS[instructor.category]}
                </h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {similarExperts.map((expert, idx) => (
                    <InstructorCard
                      key={expert.id}
                      instructor={expert}
                      index={idx + 1}
                      variant="browse"
                    />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* ── STICKY BOOKING CARD ─────────────────────────────── */}
          <div className="lg:sticky lg:top-6 mt-0">
            <div
              className="bg-card rounded-2xl border border-border shadow-elevated overflow-hidden"
              data-ocid="instructor.booking_widget"
            >
              {/* Price header */}
              <div
                className="px-6 py-5"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.35 0.18 260 / 0.12) 0%, oklch(0.35 0.18 260 / 0.04) 100%)",
                  borderBottom: "1px solid oklch(0.35 0.18 260 / 0.12)",
                }}
              >
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-display font-bold text-3xl text-foreground">
                      {instructor.currency}
                      {instructor.hourlyRate.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      per session · 1 hour
                    </p>
                  </div>
                  <div className="text-right">
                    <StarRating
                      rating={instructor.rating}
                      reviewCount={instructor.reviewCount}
                      size="sm"
                    />
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Shield className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Money-back guarantee · Secure payment</span>
                </div>
              </div>

              <div className="p-5 space-y-5">
                {/* Session mode selector */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
                    Session Mode
                  </p>
                  <HybridModeSelector
                    value={sessionMode}
                    onChange={setSessionMode}
                    supportsOnline={instructor.supportsOnline}
                    supportsOffline={instructor.supportsOffline}
                    className="w-full"
                  />
                </div>

                <Separator />

                {/* Mini calendar in sidebar */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> Pick a Slot
                    </p>
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
                        disabled={weekOffset === 0}
                        data-ocid="instructor.sidebar_week_prev"
                        className="p-1 rounded-md text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                        aria-label="Previous week"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setWeekOffset((w) => w + 1)}
                        data-ocid="instructor.sidebar_week_next"
                        className="p-1 rounded-md text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Next week"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto -mx-1 px-1">
                    <div className="flex gap-1 min-w-max">
                      {weekDays.map((day) => (
                        <WeekDayColumn
                          key={day.toISOString()}
                          date={day}
                          slots={slots}
                          selectedSlot={selectedSlotId}
                          onSelect={setSelectedSlotId}
                        />
                      ))}
                    </div>
                  </div>

                  {slots.length === 0 && (
                    <p
                      className="text-xs text-muted-foreground text-center py-3"
                      data-ocid="instructor.sidebar_slots.empty_state"
                    >
                      No slots this week. Try next week →
                    </p>
                  )}
                </div>

                {/* Selected slot display */}
                {selectedSlot ? (
                  <div className="rounded-xl p-3 bg-primary/8 border border-primary/20">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      <div className="text-sm min-w-0">
                        <p className="font-semibold text-foreground leading-snug">
                          {formatDateShort(selectedSlot.startTime)}
                        </p>
                        <p className="text-primary font-bold">
                          {formatTime(selectedSlot.startTime)} –{" "}
                          {formatTime(selectedSlot.endTime)}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-2">
                    <p className="text-xs text-muted-foreground">
                      ↑ Select a time slot to continue
                    </p>
                  </div>
                )}

                <Separator />

                {/* Price breakdown */}
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Session fee</span>
                    <span className="text-foreground">
                      {instructor.currency}
                      {sessionFee.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Platform fee (10%)</span>
                    <span className="text-foreground">
                      {instructor.currency}
                      {platformFee.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>GST (18% on fee)</span>
                    <span className="text-foreground">
                      {instructor.currency}
                      {gst.toLocaleString()}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-base">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary">
                      {instructor.currency}
                      {totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  size="lg"
                  onClick={openBookingModal}
                  disabled={!selectedSlotId}
                  data-ocid="instructor.book_now_button"
                  className="w-full font-bold text-base py-5 transition-smooth shadow-elevated"
                  style={{
                    background: selectedSlotId
                      ? "linear-gradient(135deg, oklch(0.68 0.22 55), oklch(0.72 0.2 48))"
                      : undefined,
                    color: selectedSlotId ? "oklch(0.15 0.04 50)" : undefined,
                  }}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  {selectedSlotId
                    ? `Book Session · ${instructor.currency}${totalAmount.toLocaleString()}`
                    : "Select a Slot"}
                </Button>

                <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Shield className="w-3 h-3 text-emerald-500" />
                    <span>7-day money-back guarantee</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span>Free cancellation up to 24h before</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOOKING MODAL ─────────────────────────────────────────────── */}
      <Dialog open={showBookingModal} onOpenChange={setShowBookingModal}>
        <DialogContent
          className="max-w-lg w-full p-0 overflow-hidden rounded-2xl gap-0"
          data-ocid="instructor.booking_dialog"
        >
          {/* Step indicator */}
          <div className="px-6 pt-6 pb-4 border-b border-border">
            <DialogHeader className="mb-3">
              <DialogTitle className="font-display text-xl font-bold">
                Book a Session
              </DialogTitle>
            </DialogHeader>
            <div className="flex items-center gap-0">
              {([1, 2, 3, 4] as BookingStep[]).map((step, idx) => (
                <div key={step} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => step < bookingStep && setBookingStep(step)}
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-smooth",
                      bookingStep === step
                        ? "bg-primary text-primary-foreground"
                        : bookingStep > step
                          ? "bg-emerald-500 text-white"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {bookingStep > step ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      step
                    )}
                  </button>
                  {idx < 3 && (
                    <div
                      className={cn(
                        "h-0.5 w-12 transition-smooth",
                        bookingStep > step ? "bg-emerald-500" : "bg-border",
                      )}
                    />
                  )}
                </div>
              ))}
              <div className="ml-auto text-xs text-muted-foreground">
                Step {bookingStep} of 4
              </div>
            </div>
          </div>

          <div className="px-6 py-5">
            {/* Step 1: Date/Time slot */}
            {bookingStep === 1 && (
              <div className="space-y-4" data-ocid="instructor.booking_step1">
                <div className="flex items-center gap-2 p-3 bg-muted/30 rounded-xl">
                  <img
                    src={instructor.photoUrl}
                    alt={instructor.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-border"
                  />
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      {instructor.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {CATEGORY_LABELS[instructor.category]}
                    </p>
                  </div>
                  {instructor.verificationStatus === "verified" && (
                    <BadgeVerified
                      size="sm"
                      label="Verified"
                      className="ml-auto"
                    />
                  )}
                </div>
                {selectedSlot ? (
                  <div className="p-4 bg-primary/8 border border-primary/20 rounded-xl">
                    <p className="font-bold text-foreground">
                      {formatDateLong(selectedSlot.startTime)}
                    </p>
                    <p className="text-primary font-semibold mt-1">
                      {formatTime(selectedSlot.startTime)} –{" "}
                      {formatTime(selectedSlot.endTime)}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground bg-muted/30 rounded-xl p-4">
                    No slot selected. Go back and click a slot on the calendar.
                  </p>
                )}
              </div>
            )}

            {/* Step 2: Online / Offline */}
            {bookingStep === 2 && (
              <div className="space-y-4" data-ocid="instructor.booking_step2">
                <p className="text-sm font-semibold text-foreground">
                  Choose Session Mode
                </p>
                <HybridModeSelector
                  value={sessionMode}
                  onChange={setSessionMode}
                  supportsOnline={instructor.supportsOnline}
                  supportsOffline={instructor.supportsOffline}
                  className="w-full"
                />
                {sessionMode === "offline" && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
                    📍 The instructor will visit your location. Please confirm
                    your address in session notes.
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Notes */}
            {bookingStep === 3 && (
              <div className="space-y-3" data-ocid="instructor.booking_step3">
                <div>
                  <label
                    htmlFor="session-notes"
                    className="text-sm font-semibold text-foreground block mb-1.5"
                  >
                    Session Notes{" "}
                    <span className="text-muted-foreground font-normal">
                      (optional)
                    </span>
                  </label>
                  <Textarea
                    id="session-notes"
                    placeholder="Tell the instructor about your goals, current level, or anything specific you want to focus on..."
                    value={sessionNotes}
                    onChange={(e) => setSessionNotes(e.target.value)}
                    className="min-h-[120px] text-sm resize-none"
                    data-ocid="instructor.session_notes_input"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Share your goals, current skill level, and any challenges
                  you're facing to help the instructor prepare.
                </p>
              </div>
            )}

            {/* Step 4: Review & Pay */}
            {bookingStep === 4 && (
              <div className="space-y-4" data-ocid="instructor.booking_step4">
                <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
                  <img
                    src={instructor.photoUrl}
                    alt={instructor.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-border"
                  />
                  <div>
                    <p className="font-semibold text-foreground">
                      {instructor.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {CATEGORY_LABELS[instructor.category]}
                    </p>
                  </div>
                  {instructor.verificationStatus === "verified" && (
                    <BadgeVerified
                      size="sm"
                      label="Verified"
                      className="ml-auto"
                    />
                  )}
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Date &amp; Time
                    </span>
                    <span className="font-medium text-foreground text-right max-w-[55%]">
                      {selectedSlot
                        ? `${formatDateShort(selectedSlot.startTime)}, ${formatTime(selectedSlot.startTime)}`
                        : "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mode</span>
                    <span className="font-medium text-foreground">
                      {sessionMode === "online"
                        ? "🖥️ Online Live"
                        : "🏠 Home Visit"}
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Session fee</span>
                    <span className="text-foreground">
                      {instructor.currency}
                      {sessionFee.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Platform fee (10%)
                    </span>
                    <span className="text-foreground">
                      {instructor.currency}
                      {platformFee.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">GST (18%)</span>
                    <span className="text-foreground">
                      {instructor.currency}
                      {gst.toLocaleString()}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-base">
                    <span className="text-foreground">Total Payable</span>
                    <span className="text-primary">
                      {instructor.currency}
                      {totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <Shield className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <p className="text-xs text-emerald-700">
                    Secured by Stripe · 7-day money-back guarantee
                  </p>
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="px-6 pb-6 flex-row gap-2">
            {bookingStep > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setBookingStep((s) => (s - 1) as BookingStep)}
                data-ocid="instructor.booking_dialog.back_button"
                className="flex-1"
              >
                Back
              </Button>
            )}
            {bookingStep < 4 ? (
              <Button
                type="button"
                onClick={() => setBookingStep((s) => (s + 1) as BookingStep)}
                disabled={bookingStep === 1 && !selectedSlotId}
                data-ocid="instructor.booking_dialog.next_button"
                className="flex-1 font-semibold"
              >
                Continue
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleConfirmBooking}
                disabled={isPending}
                data-ocid="instructor.booking_dialog.confirm_button"
                className="flex-1 font-bold gap-2"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.68 0.22 55), oklch(0.72 0.2 48))",
                  color: "oklch(0.15 0.04 50)",
                }}
              >
                <CreditCard className="w-4 h-4" />
                {isPending
                  ? "Processing…"
                  : `Pay ${instructor.currency}${totalAmount.toLocaleString()}`}
              </Button>
            )}
            {bookingStep === 1 && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => setShowBookingModal(false)}
                data-ocid="instructor.booking_dialog.cancel_button"
                className="flex-1"
              >
                Cancel
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
