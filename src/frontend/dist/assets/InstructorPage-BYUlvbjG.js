import { c as createLucideIcon, j as jsxRuntimeExports, b as cn, i as useParams, r as reactExports, h as Skeleton, L as Link, k as Separator, B as Button, Z as Zap, f as Shield, d as ue } from "./index-CD_fkJFy.js";
import { S as StarRating, B as BadgeVerified } from "./StarRating-DNtSnW6l.js";
import { M as Monitor } from "./monitor-BoCwyTxn.js";
import { M as MapPin } from "./map-pin-CLsgEjaJ.js";
import { I as InstructorCard } from "./InstructorCard-BBl3UNpj.js";
import { B as Badge } from "./badge-DtIs1NZB.js";
import { C as CreditCard, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CgJWinks.js";
import { T as Textarea } from "./textarea-Dmzv_uqs.js";
import { a as useInstructorProfile, b as useAvailabilitySlots, c as useInstructorReviews, d as useCreateBooking, S as SAMPLE_INSTRUCTORS } from "./use-backend-gtfiTuJu.js";
import { a as CATEGORY_ICONS, C as CATEGORY_LABELS } from "./types-DQ34FOzX.js";
import { A as ArrowLeft } from "./arrow-left-DBD8vDnY.js";
import { B as BadgeCheck } from "./badge-check-BrH0JWCC.js";
import { V as Video } from "./video-C7rdhlTD.js";
import { S as Star } from "./star-BOxfWbii.js";
import { A as Award } from "./award-B5SGksCp.js";
import { U as Users } from "./users-BuuEwa1H.js";
import { C as Calendar } from "./calendar-B-1VPz0F.js";
import { T as TrendingUp } from "./trending-up-Rtib2pnd.js";
import { C as CircleCheck } from "./circle-check-BMf6Meqe.js";
import { C as ChevronLeft } from "./chevron-left-CE7gUXHn.js";
import { C as ChevronRight, a as Clock } from "./clock-BMdkQ5lB.js";
import "./indian-rupee-BcOTuCwR.js";
import "./index-ZZ_jr6Do.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode);
function HybridModeSelector({
  value,
  onChange,
  supportsOnline = true,
  supportsOffline = true,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "inline-flex items-center gap-1 p-1 rounded-lg bg-muted border border-border",
        className
      ),
      "data-ocid": "hybrid_mode.toggle",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            disabled: !supportsOnline,
            onClick: () => onChange("online"),
            "data-ocid": "hybrid_mode.online_button",
            className: cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth",
              value === "online" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-primary/10 hover:text-primary",
              !supportsOnline && "opacity-40 cursor-not-allowed"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Monitor, { className: "w-3.5 h-3.5" }),
              "Online"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            disabled: !supportsOffline,
            onClick: () => onChange("offline"),
            "data-ocid": "hybrid_mode.offline_button",
            className: cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-smooth",
              value === "offline" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent/10 hover:text-accent",
              !supportsOffline && "opacity-40 cursor-not-allowed"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5" }),
              "Home Visit"
            ]
          }
        )
      ]
    }
  );
}
const PLATFORM_FEE_PCT = 0.1;
const GST_PCT = 0.18;
function sameDay(a, b) {
  const da = new Date(a);
  const db = new Date(b);
  return da.getFullYear() === db.getFullYear() && da.getMonth() === db.getMonth() && da.getDate() === db.getDate();
}
function formatTime(ts) {
  return new Date(ts).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}
function formatDateLong(ts) {
  return new Date(ts).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function formatDateShort(ts) {
  return new Date(ts).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short"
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
    comment: "Absolutely life-changing sessions! My scores jumped from 61% to 94% in just 3 months. The structured approach and personalised attention made all the difference. Highly recommend!",
    createdAt: Date.now() - 7 * 864e5
  },
  {
    id: "r2",
    instructorId: "",
    studentId: "u2",
    studentName: "Karan Bhatia",
    avatar: "KB",
    avatarColor: "bg-emerald-500",
    rating: 5,
    comment: "Extremely patient and knowledgeable. Breaks down complex concepts into simple steps. The hybrid mode (offline home visits) is super convenient for a busy professional like me.",
    createdAt: Date.now() - 14 * 864e5
  },
  {
    id: "r3",
    instructorId: "",
    studentId: "u3",
    studentName: "Meera Joshi",
    avatar: "MJ",
    avatarColor: "bg-pink-500",
    rating: 4,
    comment: "Great instructor with deep expertise. Highly recommend to anyone looking to build a rock-solid foundation. The sessions are well-structured and never feel rushed.",
    createdAt: Date.now() - 21 * 864e5
  },
  {
    id: "r4",
    instructorId: "",
    studentId: "u4",
    studentName: "Aditya Kumar",
    avatar: "AK",
    avatarColor: "bg-amber-500",
    rating: 5,
    comment: "Professional, punctual, and incredibly skilled. The real-time feedback during sessions is excellent. I've noticed remarkable improvement in just 6 weeks.",
    createdAt: Date.now() - 30 * 864e5
  },
  {
    id: "r5",
    instructorId: "",
    studentId: "u5",
    studentName: "Pooja Nair",
    avatar: "PN",
    avatarColor: "bg-cyan-500",
    rating: 5,
    comment: "Best investment I've ever made. Completely transformed my technique and my results are proof of it. The personalised curriculum is what sets this apart from group classes.",
    createdAt: Date.now() - 45 * 864e5
  }
];
function RatingBar({
  stars,
  count,
  total
}) {
  const pct = total > 0 ? Math.round(count / total * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 text-right text-muted-foreground font-medium", children: stars }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-amber-400 text-amber-400 flex-shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full bg-amber-400 rounded-full transition-all duration-700",
        style: { width: `${pct}%` }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "w-7 text-muted-foreground", children: [
      pct,
      "%"
    ] })
  ] });
}
function ReviewCard({ review }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border border-border/50 rounded-2xl p-5 space-y-3 hover:shadow-subtle transition-smooth", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0",
              review.avatarColor ?? "bg-primary"
            ),
            children: review.avatar ?? review.studentName[0]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: review.studentName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDateShort(review.createdAt) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5 flex-shrink-0", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          className: cn(
            "w-3.5 h-3.5",
            s <= review.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/20"
          )
        },
        s
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: review.comment })
  ] });
}
function WeekDayColumn({
  date,
  slots,
  selectedSlot,
  onSelect
}) {
  const daySlots = slots.filter((s) => sameDay(s.startTime, date.getTime()));
  const isToday = sameDay(date.getTime(), Date.now());
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 min-w-[52px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: cn(
          "text-[11px] font-semibold uppercase tracking-wider",
          isToday ? "text-primary" : "text-muted-foreground"
        ),
        children: date.toLocaleDateString("en-IN", { weekday: "short" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "w-9 h-9 flex items-center justify-center rounded-full text-sm font-bold transition-smooth",
          isToday ? "bg-primary text-primary-foreground shadow-elevated" : "text-foreground"
        ),
        children: date.getDate()
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5 w-full", children: daySlots.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 rounded-xl bg-muted/50 border border-dashed border-border/60" }) : daySlots.map((slot) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => onSelect(slot.id),
        "data-ocid": `instructor.slot.${slot.id}`,
        className: cn(
          "px-1 py-2 rounded-xl border text-[11px] font-semibold transition-smooth w-full text-center leading-none",
          selectedSlot === slot.id ? "bg-primary text-primary-foreground border-primary shadow-elevated scale-105" : "bg-card border-border hover:border-primary/50 hover:bg-primary/5 text-foreground"
        ),
        children: formatTime(slot.startTime)
      },
      slot.id
    )) })
  ] });
}
function StatPill({
  icon: Icon,
  value,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 px-4 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mb-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-white/80" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-white text-xl leading-none", children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs font-medium", children: label })
  ] });
}
function InstructorPage() {
  const { id } = useParams({ from: "/instructor/$id" });
  const { data: instructor, isLoading, isError } = useInstructorProfile(id);
  const { data: slots = [] } = useAvailabilitySlots(id);
  const { data: reviewsData = [] } = useInstructorReviews(id);
  const { mutate: createBooking, isPending } = useCreateBooking();
  const [sessionMode, setSessionMode] = reactExports.useState("online");
  const [selectedSlotId, setSelectedSlotId] = reactExports.useState(null);
  const [weekOffset, setWeekOffset] = reactExports.useState(0);
  const [showBookingModal, setShowBookingModal] = reactExports.useState(false);
  const [bookingStep, setBookingStep] = reactExports.useState(1);
  const [sessionNotes, setSessionNotes] = reactExports.useState("");
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() + weekOffset * 7 + i);
    d.setHours(0, 0, 0, 0);
    return d;
  });
  const reviews = reviewsData.length > 0 ? reviewsData : FALLBACK_REVIEWS;
  const selectedSlot = slots.find((s) => s.id === selectedSlotId);
  const sessionFee = (instructor == null ? void 0 : instructor.hourlyRate) ?? 0;
  const platformFee = Math.round(sessionFee * PLATFORM_FEE_PCT);
  const gst = Math.round(platformFee * GST_PCT);
  const totalAmount = sessionFee + platformFee + gst;
  const similarExperts = SAMPLE_INSTRUCTORS.filter(
    (i) => i.id !== id && i.category === (instructor == null ? void 0 : instructor.category)
  ).slice(0, 3);
  const ratingDist = [
    { stars: 5, count: Math.round(reviews.length * 0.7) },
    { stars: 4, count: Math.round(reviews.length * 0.2) },
    { stars: 3, count: Math.round(reviews.length * 0.07) },
    { stars: 2, count: Math.round(reviews.length * 0.02) },
    { stars: 1, count: Math.round(reviews.length * 0.01) }
  ];
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", "data-ocid": "instructor.loading_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-72 bg-muted animate-pulse" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-2xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-2xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-2xl" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[500px] rounded-2xl" }) })
      ] }) })
    ] });
  }
  if (isError || !instructor) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-5xl mx-auto px-4 py-32 text-center",
        "data-ocid": "instructor.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: "🔍" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground mb-3", children: "Expert Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 max-w-md mx-auto", children: "This profile doesn't exist or may have been removed from LiveCoach." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/browse",
              className: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:shadow-elevated transition-smooth",
              "data-ocid": "instructor.back_to_browse_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                " Browse All Experts"
              ]
            }
          )
        ]
      }
    );
  }
  function openBookingModal() {
    if (!selectedSlotId) {
      ue.error("Please select a time slot from the calendar first");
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
        notes: sessionNotes
      },
      {
        onSuccess: () => {
          setShowBookingModal(false);
          setSelectedSlotId(null);
          setSessionNotes("");
          ue.success(
            "🎉 Booking confirmed! Payment processed successfully."
          );
        },
        onError: () => {
          ue.error("Booking failed. Please try again.");
        }
      }
    );
  }
  const certDetails = [
    ...(instructor.certifications ?? []).map((cert) => {
      const parts = cert.match(/^(.+?)\s*(?:\((.+?)\))?$/);
      return {
        name: (parts == null ? void 0 : parts[1]) ?? cert,
        issuer: (parts == null ? void 0 : parts[2]) ?? "Certified Body",
        year: "2021"
      };
    })
  ];
  const methodology = [
    {
      icon: "🎯",
      title: "Goal-First Approach",
      desc: "Every session begins by revisiting your personal milestones to ensure we're always moving toward what matters."
    },
    {
      icon: "📊",
      title: "Progress Tracking",
      desc: "Regular assessments, detailed feedback reports, and performance dashboards keep you informed at every step."
    },
    {
      icon: "🔄",
      title: "Adaptive Learning",
      desc: "Sessions evolve dynamically based on your pace, strengths, and areas for improvement."
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "instructor.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.28 0.2 260) 0%, oklch(0.22 0.16 270) 50%, oklch(0.18 0.12 280) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-20",
              style: {
                backgroundImage: "radial-gradient(circle at 20% 50%, oklch(0.55 0.2 260 / 0.4) 0%, transparent 60%), radial-gradient(circle at 80% 20%, oklch(0.65 0.22 55 / 0.3) 0%, transparent 50%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-5",
              style: {
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-6xl mx-auto px-4 sm:px-6 py-10 pb-16", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/browse",
                className: "inline-flex items-center gap-1.5 text-sm font-medium text-white/60 hover:text-white transition-colors mb-8",
                "data-ocid": "instructor.back_to_browse_link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                  " Back to Browse"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-start gap-7", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-32 h-32 rounded-2xl p-0.5",
                    style: {
                      background: "linear-gradient(135deg, oklch(0.68 0.22 55), oklch(0.85 0.18 70), oklch(0.68 0.22 55))"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: instructor.photoUrl,
                        alt: instructor.name,
                        className: "w-full h-full rounded-[14px] object-cover"
                      }
                    )
                  }
                ),
                instructor.verificationStatus === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-5 h-5 text-primary" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/70 text-xs font-semibold tracking-widest uppercase", children: [
                    CATEGORY_ICONS[instructor.category],
                    " ",
                    CATEGORY_LABELS[instructor.category]
                  ] }),
                  instructor.verificationStatus === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-3.5 h-3.5" }),
                    " Verified Expert"
                  ] }),
                  instructor.supportsOnline && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-400/15 border border-sky-400/30 text-sky-300 text-xs font-semibold", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-3 h-3" }),
                    " Online Live"
                  ] }),
                  instructor.supportsOffline && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border",
                      style: {
                        background: "oklch(0.68 0.22 55 / 0.15)",
                        borderColor: "oklch(0.68 0.22 55 / 0.35)",
                        color: "oklch(0.85 0.18 65)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                        " Home Visit"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl sm:text-4xl text-white leading-tight mb-1", children: instructor.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 mt-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        className: cn(
                          "w-4 h-4",
                          s <= Math.floor(instructor.rating) ? "fill-amber-400 text-amber-400" : "text-white/20"
                        )
                      },
                      s
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold text-sm", children: instructor.rating.toFixed(1) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/50 text-sm", children: [
                      "(",
                      instructor.reviewCount,
                      " reviews)"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-white/60 text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5" }),
                    " ",
                    instructor.location
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-white/60 text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-3.5 h-3.5" }),
                    " ",
                    instructor.yearsExperience,
                    " ",
                    "yrs experience"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-white/70 text-sm leading-relaxed max-w-2xl", children: instructor.bio })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid grid-cols-3 sm:grid-cols-3 gap-0 border border-white/10 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm max-w-lg", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatPill,
                {
                  icon: Users,
                  value: `${instructor.totalStudents}+`,
                  label: "Students"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-l border-r border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatPill,
                {
                  icon: Calendar,
                  value: `${instructor.reviewCount * 3}+`,
                  label: "Sessions Done"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatPill, { icon: TrendingUp, value: "98%", label: "Response Rate" })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 -mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-8 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6 pt-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "bg-card rounded-2xl border border-border shadow-subtle p-6",
            "data-ocid": "instructor.about_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5 text-primary" }),
                "About ",
                instructor.name.split(" ")[0]
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground leading-relaxed text-sm mb-5", children: [
                instructor.bio,
                " With over ",
                instructor.yearsExperience,
                " years of proven expertise, ",
                instructor.name.split(" ")[0],
                " has built a reputation for delivering measurable, transformative results. Sessions are customised to each learner's pace, goals, and learning style — ensuring every minute counts."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-sm mb-3", children: "Key Specialisations" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mb-5", children: [
                instructor.specializations.map((spec) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/8 text-primary border border-primary/15",
                    children: spec
                  },
                  spec
                )),
                instructor.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: tag }, tag))
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-sm mb-4", children: "Teaching Methodology" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-3", children: methodology.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-muted/40 rounded-xl p-4 space-y-1.5 border border-border/50",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-2xl", children: m.icon }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-xs", children: m.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed", children: m.desc })
                  ]
                },
                m.title
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "bg-card rounded-2xl border border-border shadow-subtle p-6",
            "data-ocid": "instructor.certifications_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground mb-5 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-5 h-5 text-primary" }),
                "Qualifications & Certifications"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-3", children: certDetails.map((cert) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-start gap-3 p-4 rounded-xl border border-border bg-muted/20 hover:bg-muted/40 transition-smooth",
                  "data-ocid": `instructor.cert.${cert.name.replace(/\s/g, "-").slice(0, 12)}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm leading-snug", children: cert.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: cert.issuer }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "w-3.5 h-3.5 text-emerald-500" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-emerald-600", children: "Verified" })
                      ] })
                    ] })
                  ]
                },
                cert.name
              )) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "bg-card rounded-2xl border border-border shadow-subtle p-6",
            "data-ocid": "instructor.availability_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-5 h-5 text-primary" }),
                  "Available Slots"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setWeekOffset((w) => Math.max(0, w - 1)),
                      disabled: weekOffset === 0,
                      "data-ocid": "instructor.week_prev_button",
                      className: "p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 transition-smooth",
                      "aria-label": "Previous week",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-muted-foreground px-1", children: [
                    weekDays[0].toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric"
                    }),
                    " ",
                    "–",
                    " ",
                    weekDays[6].toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric"
                    })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setWeekOffset((w) => w + 1),
                      "data-ocid": "instructor.week_next_button",
                      className: "p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth",
                      "aria-label": "Next week",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs text-muted-foreground mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-md bg-primary/70" }),
                  " ",
                  "Available"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-md bg-muted border border-dashed border-border" }),
                  " ",
                  "Unavailable"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-md border-2 border-primary" }),
                  " ",
                  "Selected"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto -mx-1 px-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 min-w-max", children: weekDays.map((day) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                WeekDayColumn,
                {
                  date: day,
                  slots,
                  selectedSlot: selectedSlotId,
                  onSelect: (sid) => {
                    setSelectedSlotId(sid);
                    if (window.innerWidth < 1024) {
                      setTimeout(() => {
                        var _a;
                        (_a = document.querySelector(
                          "[data-ocid='instructor.booking_widget']"
                        )) == null ? void 0 : _a.scrollIntoView({
                          behavior: "smooth",
                          block: "nearest"
                        });
                      }, 100);
                    }
                  }
                },
                day.toISOString()
              )) }) }),
              slots.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-center py-8 space-y-2",
                  "data-ocid": "instructor.slots.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-8 h-8 text-muted-foreground/40 mx-auto" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No slots available this week. Try the next week." })
                  ]
                }
              ),
              selectedSlot && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-3 p-3 rounded-xl bg-primary/8 border border-primary/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                    "Selected:",
                    " "
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    formatDateLong(selectedSlot.startTime),
                    ",",
                    " ",
                    formatTime(selectedSlot.startTime),
                    " –",
                    " ",
                    formatTime(selectedSlot.endTime)
                  ] })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "bg-card rounded-2xl border border-border shadow-subtle p-6",
            "data-ocid": "instructor.reviews_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5 fill-amber-400 text-amber-400" }),
                  "Student Reviews"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "flex-shrink-0",
                    "data-ocid": "instructor.write_review_button",
                    children: "Write a Review"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-8 mb-6 p-5 bg-muted/30 rounded-2xl border border-border/50", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center flex-shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-5xl text-foreground leading-none", children: instructor.rating.toFixed(1) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-0.5 mt-2", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      className: cn(
                        "w-4 h-4",
                        s <= Math.floor(instructor.rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/20"
                      )
                    },
                    s
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                    instructor.reviewCount,
                    " reviews"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 w-full space-y-2", children: ratingDist.map(({ stars, count }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RatingBar,
                  {
                    stars,
                    count,
                    total: reviews.length
                  },
                  stars
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "instructor.reviews_list", children: reviews.slice(0, 5).map((review, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  "data-ocid": `instructor.review.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review })
                },
                review.id
              )) })
            ]
          }
        ),
        similarExperts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "bg-card rounded-2xl border border-border shadow-subtle p-6",
            "data-ocid": "instructor.similar_experts_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-xl text-foreground mb-5 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-primary" }),
                "Similar Experts in ",
                CATEGORY_LABELS[instructor.category]
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-4", children: similarExperts.map((expert, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                InstructorCard,
                {
                  instructor: expert,
                  index: idx + 1,
                  variant: "browse"
                },
                expert.id
              )) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:sticky lg:top-6 mt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl border border-border shadow-elevated overflow-hidden",
          "data-ocid": "instructor.booking_widget",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "px-6 py-5",
                style: {
                  background: "linear-gradient(135deg, oklch(0.35 0.18 260 / 0.12) 0%, oklch(0.35 0.18 260 / 0.04) 100%)",
                  borderBottom: "1px solid oklch(0.35 0.18 260 / 0.12)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-3xl text-foreground", children: [
                        instructor.currency,
                        instructor.hourlyRate.toLocaleString()
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "per session · 1 hour" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StarRating,
                      {
                        rating: instructor.rating,
                        reviewCount: instructor.reviewCount,
                        size: "sm"
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5 text-emerald-500" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Money-back guarantee · Secure payment" })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2", children: "Session Mode" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  HybridModeSelector,
                  {
                    value: sessionMode,
                    onChange: setSessionMode,
                    supportsOnline: instructor.supportsOnline,
                    supportsOffline: instructor.supportsOffline,
                    className: "w-full"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5" }),
                    " Pick a Slot"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setWeekOffset((w) => Math.max(0, w - 1)),
                        disabled: weekOffset === 0,
                        "data-ocid": "instructor.sidebar_week_prev",
                        className: "p-1 rounded-md text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors",
                        "aria-label": "Previous week",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-3.5 h-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setWeekOffset((w) => w + 1),
                        "data-ocid": "instructor.sidebar_week_next",
                        className: "p-1 rounded-md text-muted-foreground hover:text-foreground transition-colors",
                        "aria-label": "Next week",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto -mx-1 px-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 min-w-max", children: weekDays.map((day) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  WeekDayColumn,
                  {
                    date: day,
                    slots,
                    selectedSlot: selectedSlotId,
                    onSelect: setSelectedSlotId
                  },
                  day.toISOString()
                )) }) }),
                slots.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-muted-foreground text-center py-3",
                    "data-ocid": "instructor.sidebar_slots.empty_state",
                    children: "No slots this week. Try next week →"
                  }
                )
              ] }),
              selectedSlot ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl p-3 bg-primary/8 border border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground leading-snug", children: formatDateShort(selectedSlot.startTime) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-bold", children: [
                    formatTime(selectedSlot.startTime),
                    " –",
                    " ",
                    formatTime(selectedSlot.endTime)
                  ] })
                ] })
              ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "↑ Select a time slot to continue" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Session fee" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                    instructor.currency,
                    sessionFee.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Platform fee (10%)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                    instructor.currency,
                    platformFee.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "GST (18% on fee)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                    instructor.currency,
                    gst.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-base", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                    instructor.currency,
                    totalAmount.toLocaleString()
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  onClick: openBookingModal,
                  disabled: !selectedSlotId,
                  "data-ocid": "instructor.book_now_button",
                  className: "w-full font-bold text-base py-5 transition-smooth shadow-elevated",
                  style: {
                    background: selectedSlotId ? "linear-gradient(135deg, oklch(0.68 0.22 55), oklch(0.72 0.2 48))" : void 0,
                    color: selectedSlotId ? "oklch(0.15 0.04 50)" : void 0
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 mr-2" }),
                    selectedSlotId ? `Book Session · ${instructor.currency}${totalAmount.toLocaleString()}` : "Select a Slot"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3 text-emerald-500" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "7-day money-back guarantee" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Free cancellation up to 24h before" })
                ] })
              ] })
            ] })
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showBookingModal, onOpenChange: setShowBookingModal, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-lg w-full p-0 overflow-hidden rounded-2xl gap-0",
        "data-ocid": "instructor.booking_dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pt-6 pb-4 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-xl font-bold", children: "Book a Session" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0", children: [
              [1, 2, 3, 4].map((step, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => step < bookingStep && setBookingStep(step),
                    className: cn(
                      "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-smooth",
                      bookingStep === step ? "bg-primary text-primary-foreground" : bookingStep > step ? "bg-emerald-500 text-white" : "bg-muted text-muted-foreground"
                    ),
                    children: bookingStep > step ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }) : step
                  }
                ),
                idx < 3 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: cn(
                      "h-0.5 w-12 transition-smooth",
                      bookingStep > step ? "bg-emerald-500" : "bg-border"
                    )
                  }
                )
              ] }, step)),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto text-xs text-muted-foreground", children: [
                "Step ",
                bookingStep,
                " of 4"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5", children: [
            bookingStep === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "instructor.booking_step1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-3 bg-muted/30 rounded-xl", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: instructor.photoUrl,
                    alt: instructor.name,
                    className: "w-10 h-10 rounded-full object-cover border-2 border-border"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: instructor.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: CATEGORY_LABELS[instructor.category] })
                ] }),
                instructor.verificationStatus === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  BadgeVerified,
                  {
                    size: "sm",
                    label: "Verified",
                    className: "ml-auto"
                  }
                )
              ] }),
              selectedSlot ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-primary/8 border border-primary/20 rounded-xl", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: formatDateLong(selectedSlot.startTime) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-semibold mt-1", children: [
                  formatTime(selectedSlot.startTime),
                  " –",
                  " ",
                  formatTime(selectedSlot.endTime)
                ] })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground bg-muted/30 rounded-xl p-4", children: "No slot selected. Go back and click a slot on the calendar." })
            ] }),
            bookingStep === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "instructor.booking_step2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Choose Session Mode" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                HybridModeSelector,
                {
                  value: sessionMode,
                  onChange: setSessionMode,
                  supportsOnline: instructor.supportsOnline,
                  supportsOffline: instructor.supportsOffline,
                  className: "w-full"
                }
              ),
              sessionMode === "offline" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800", children: "📍 The instructor will visit your location. Please confirm your address in session notes." })
            ] }),
            bookingStep === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "instructor.booking_step3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "session-notes",
                    className: "text-sm font-semibold text-foreground block mb-1.5",
                    children: [
                      "Session Notes",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "session-notes",
                    placeholder: "Tell the instructor about your goals, current level, or anything specific you want to focus on...",
                    value: sessionNotes,
                    onChange: (e) => setSessionNotes(e.target.value),
                    className: "min-h-[120px] text-sm resize-none",
                    "data-ocid": "instructor.session_notes_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Share your goals, current skill level, and any challenges you're facing to help the instructor prepare." })
            ] }),
            bookingStep === 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "instructor.booking_step4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-3 bg-muted/30 rounded-xl", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: instructor.photoUrl,
                    alt: instructor.name,
                    className: "w-12 h-12 rounded-full object-cover border-2 border-border"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: instructor.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: CATEGORY_LABELS[instructor.category] })
                ] }),
                instructor.verificationStatus === "verified" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  BadgeVerified,
                  {
                    size: "sm",
                    label: "Verified",
                    className: "ml-auto"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Date & Time" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-right max-w-[55%]", children: selectedSlot ? `${formatDateShort(selectedSlot.startTime)}, ${formatTime(selectedSlot.startTime)}` : "—" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Mode" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: sessionMode === "online" ? "🖥️ Online Live" : "🏠 Home Visit" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Session fee" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                    instructor.currency,
                    sessionFee.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Platform fee (10%)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                    instructor.currency,
                    platformFee.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "GST (18%)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                    instructor.currency,
                    gst.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-base", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total Payable" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                    instructor.currency,
                    totalAmount.toLocaleString()
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-emerald-600 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-700", children: "Secured by Stripe · 7-day money-back guarantee" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "px-6 pb-6 flex-row gap-2", children: [
            bookingStep > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setBookingStep((s) => s - 1),
                "data-ocid": "instructor.booking_dialog.back_button",
                className: "flex-1",
                children: "Back"
              }
            ),
            bookingStep < 4 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: () => setBookingStep((s) => s + 1),
                disabled: bookingStep === 1 && !selectedSlotId,
                "data-ocid": "instructor.booking_dialog.next_button",
                className: "flex-1 font-semibold",
                children: "Continue"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                onClick: handleConfirmBooking,
                disabled: isPending,
                "data-ocid": "instructor.booking_dialog.confirm_button",
                className: "flex-1 font-bold gap-2",
                style: {
                  background: "linear-gradient(135deg, oklch(0.68 0.22 55), oklch(0.72 0.2 48))",
                  color: "oklch(0.15 0.04 50)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }),
                  isPending ? "Processing…" : `Pay ${instructor.currency}${totalAmount.toLocaleString()}`
                ]
              }
            ),
            bookingStep === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                onClick: () => setShowBookingModal(false),
                "data-ocid": "instructor.booking_dialog.cancel_button",
                className: "flex-1",
                children: "Cancel"
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
export {
  InstructorPage as default
};
