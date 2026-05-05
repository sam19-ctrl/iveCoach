import { c as createLucideIcon, a as useNavigate, j as jsxRuntimeExports, L as Link, f as Shield, G as GraduationCap, g as BookOpen, B as Button, h as Skeleton, Z as Zap, r as reactExports, C as ChevronDown } from "./index-CD_fkJFy.js";
import { B as BadgeVerified } from "./StarRating-DNtSnW6l.js";
import { I as InstructorCard } from "./InstructorCard-BBl3UNpj.js";
import { u as useListInstructors } from "./use-backend-gtfiTuJu.js";
import { A as ALL_CATEGORIES, a as CATEGORY_ICONS, C as CATEGORY_LABELS } from "./types-DQ34FOzX.js";
import { m as motion } from "./proxy-CN8I1yu1.js";
import { U as Users } from "./users-BuuEwa1H.js";
import { S as Star } from "./star-BOxfWbii.js";
import { M as MapPin } from "./map-pin-CLsgEjaJ.js";
import { T as Trophy } from "./trophy-CgJoW9WO.js";
import { S as Search } from "./index-4lZkzLVL.js";
import { C as Calendar } from "./calendar-B-1VPz0F.js";
import { T as TrendingUp } from "./trending-up-Rtib2pnd.js";
import { C as CircleCheck } from "./circle-check-BMf6Meqe.js";
import { A as AnimatePresence } from "./index-mUKnSRBc.js";
import "./badge-check-BrH0JWCC.js";
import "./badge-DtIs1NZB.js";
import "./indian-rupee-BcOTuCwR.js";
import "./monitor-BoCwyTxn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
const CATEGORY_COUNTS = {
  academic: 3,
  sports: 3,
  dance: 3,
  yoga_wellness: 3,
  music: 3,
  fitness_gym: 3
};
const CATEGORY_DESCRIPTIONS = {
  academic: "JEE, NEET, Coding & More",
  sports: "Cricket, Football, Swimming",
  dance: "Bollywood, Classical & Hip-Hop",
  yoga_wellness: "Hatha, Meditation & Zumba",
  music: "Guitar, Vocals & Piano",
  fitness_gym: "Personal Training & CrossFit"
};
const HERO_CHIPS = [
  { icon: Users, value: "10K+", label: "Students" },
  { icon: Shield, value: "500+", label: "Verified Coaches" },
  { icon: Star, value: "4.9★", label: "Rating" },
  { icon: MapPin, value: "50+", label: "Cities" }
];
const COUNTER_STATS = [
  {
    icon: GraduationCap,
    from: 0,
    to: 1e4,
    suffix: "+",
    label: "Students Enrolled"
  },
  { icon: Shield, from: 0, to: 500, suffix: "+", label: "Verified Experts" },
  {
    icon: BookOpen,
    from: 0,
    to: 5e4,
    suffix: "+",
    label: "Sessions Completed"
  },
  { icon: Trophy, from: 0, to: 98, suffix: "%", label: "Satisfaction Rate" }
];
const HOW_IT_WORKS = [
  {
    icon: Search,
    step: "01",
    title: "Search & Browse",
    desc: "Find the perfect expert by category, location, and rating. Every coach is credential-verified before listing.",
    color: "from-primary/20 to-primary/5"
  },
  {
    icon: Calendar,
    step: "02",
    title: "Book & Pay",
    desc: "Pick an available slot, choose Online or Home Visit, and pay securely via Stripe. Cancel up to 24 hours before for a full refund.",
    color: "from-accent/20 to-accent/5"
  },
  {
    icon: TrendingUp,
    step: "03",
    title: "Learn & Grow",
    desc: "Attend your session via video call or at your door. Track progress, leave reviews, and book more sessions with your favourite coach.",
    color: "from-chart-3/20 to-chart-3/5"
  }
];
const TESTIMONIALS = [
  {
    name: "Ananya Verma",
    role: "JEE Aspirant, Delhi",
    photo: "https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?w=80&h=80&fit=crop&crop=face",
    text: "Rajesh sir's personalised approach helped me crack JEE Advanced in just 6 months! His verified IIT credentials gave me confidence from the very first lesson.",
    rating: 5,
    course: "Mathematics & Physics"
  },
  {
    name: "Karan Singhania",
    role: "Fitness Enthusiast, Mumbai",
    photo: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=80&h=80&fit=crop&crop=face",
    text: "Karan sir's NSCA-certified training completely transformed my physique in just 3 months. The hybrid mode was perfect — online sessions when I was travelling.",
    rating: 5,
    course: "Strength & Conditioning"
  },
  {
    name: "Meera Krishnamurthy",
    role: "Working Professional, Chennai",
    photo: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=80&h=80&fit=crop&crop=face",
    text: "Sunita ma'am's live correction during yoga is a total game-changer. She spots posture mistakes instantly over video. My back pain is gone in just 8 weeks!",
    rating: 5,
    course: "Therapeutic Yoga"
  }
];
const FAQS = [
  {
    q: "What is LiveCoach?",
    a: "LiveCoach is India's premium coaching marketplace connecting students and learners with verified tutors, sports coaches, dance instructors, yoga teachers, musicians, and fitness trainers — all in one place. Every expert undergoes a rigorous credential verification process before going live."
  },
  {
    q: "How do I book a session?",
    a: "Simply browse experts by category, view their profile and availability, pick a suitable time slot, choose between Online or Home Visit mode, and complete a secure Stripe payment. You'll receive an instant confirmation with session details."
  },
  {
    q: "Are the coaches verified?",
    a: "Yes! Every coach and tutor on LiveCoach is manually verified by our admin team. We review degree certificates, professional certifications, and background documents before approving any listing. Verified experts display a blue shield badge prominently on their profiles."
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept all major credit and debit cards (Visa, Mastercard, Rupay), UPI, net banking, and popular wallets through our Stripe-powered checkout. All transactions are encrypted and PCI-DSS compliant."
  },
  {
    q: "Can I reschedule or cancel a session?",
    a: "Yes. You can reschedule or cancel up to 24 hours before the session start time for a full refund. Cancellations within 24 hours are subject to a 50% fee. Coaches can also suggest alternative time slots if they need to reschedule."
  },
  {
    q: "How does the rating system work?",
    a: "After every completed session, students can leave a star rating (1–5) and a written review. Ratings are publicly visible on expert profiles and inform our Featured Expert recommendations. We never allow fake or unverified reviews."
  }
];
function AnimatedCounter({ to, suffix }) {
  const [count, setCount] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const started = reactExports.useRef(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2e3;
          const steps = 60;
          const increment = to / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= to) {
              setCount(to);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [to]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, children: [
    count.toLocaleString("en-IN"),
    suffix
  ] });
}
function FaqItem({ q, a, index }) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.07 },
      className: "border border-border rounded-xl overflow-hidden",
      "data-ocid": `home.faq.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex items-center justify-between gap-3 p-5 text-left bg-card hover:bg-primary/3 transition-smooth",
            onClick: () => setOpen((v) => !v),
            "aria-expanded": open,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm sm:text-base text-foreground", children: q }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { rotate: open ? 180 : 0 },
                  transition: { duration: 0.2 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.25, ease: "easeInOut" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-5 pb-5 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border bg-card", children: a })
          },
          "content"
        ) })
      ]
    }
  );
}
function HomePage() {
  const navigate = useNavigate();
  const { data: instructors, isLoading } = useListInstructors();
  const featured = (instructors == null ? void 0 : instructors.filter((i) => i.featured).slice(0, 6)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[90vh] flex items-center overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.22 0.14 265) 0%, oklch(0.18 0.10 258) 45%, oklch(0.14 0.06 250) 100%)"
        },
        "data-ocid": "home.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none",
              style: {
                background: "radial-gradient(circle, oklch(0.35 0.18 260 / 0.35) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none",
              style: {
                background: "radial-gradient(circle, oklch(0.68 0.22 55 / 0.20) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl pointer-events-none opacity-10",
              style: {
                background: "radial-gradient(circle, oklch(0.55 0.2 280) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 lg:gap-16 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 40 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                className: "flex flex-col gap-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, x: -20 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: 0.2, duration: 0.45 },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        BadgeVerified,
                        {
                          size: "sm",
                          label: "India's #1 Verified Coaching Marketplace"
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "h1",
                    {
                      className: "hero-text",
                      style: { color: "oklch(0.97 0.01 60)" },
                      children: [
                        "Find Your",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            style: { color: "oklch(0.75 0.22 55)", display: "block" },
                            children: "Perfect Coach"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.92 0.03 260)" }, children: "& Mentor" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-lg leading-relaxed max-w-lg",
                      style: { color: "oklch(0.78 0.04 260)" },
                      children: "Connect with 500+ verified tutors, sports coaches, dance instructors, yoga teachers, musicians & fitness trainers across 50+ Indian cities."
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 16 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.4, duration: 0.45 },
                      className: "flex flex-wrap gap-3",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/browse", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base transition-premium hover:scale-105 hover:shadow-elevated",
                            style: {
                              background: "oklch(0.75 0.22 55)",
                              color: "oklch(0.15 0.01 55)"
                            },
                            "data-ocid": "home.hero_browse_cta",
                            children: [
                              "Browse Experts",
                              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                            ]
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            className: "flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base transition-smooth hover:scale-105",
                            style: {
                              background: "oklch(0.97 0.01 260 / 0.10)",
                              color: "oklch(0.95 0.02 260)",
                              border: "1px solid oklch(0.7 0.05 260 / 0.35)"
                            },
                            onClick: () => {
                              var _a;
                              (_a = document.getElementById("how-it-works")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                            },
                            "data-ocid": "home.hero_howitworks_link",
                            children: "How It Works"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: { delay: 0.6 },
                      className: "flex flex-wrap gap-2 pt-2",
                      children: HERO_CHIPS.map((chip) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold",
                          style: {
                            background: "oklch(0.97 0.01 260 / 0.12)",
                            color: "oklch(0.92 0.04 260)",
                            border: "1px solid oklch(0.8 0.05 260 / 0.20)"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(chip.icon, { className: "w-3 h-3" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.78 0.22 55)" }, children: chip.value }),
                            " ",
                            chip.label
                          ]
                        },
                        chip.label
                      ))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold",
                      style: {
                        background: "oklch(0.35 0.18 145 / 0.20)",
                        color: "oklch(0.80 0.18 145)",
                        border: "1px solid oklch(0.50 0.18 145 / 0.30)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-current animate-pulse" }),
                        "Hybrid Mode: Online + Home Visits Available"
                      ]
                    }
                  ) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.9, x: 40 },
                animate: { opacity: 1, scale: 1, x: 0 },
                transition: {
                  duration: 0.75,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1]
                },
                className: "hidden lg:block relative",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 rounded-3xl blur-2xl opacity-40",
                      style: {
                        background: "linear-gradient(135deg, oklch(0.45 0.18 260), oklch(0.68 0.22 55))"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: "/assets/generated/hero-livecoach.dim_900x600.jpg",
                      alt: "LiveCoach — Premium Coaching & Tutoring Marketplace",
                      className: "relative w-full rounded-3xl shadow-elevated object-cover",
                      style: { border: "1px solid oklch(0.5 0.1 260 / 0.3)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.9 },
                      className: "absolute -bottom-5 -left-5 rounded-2xl px-4 py-3 shadow-elevated flex items-center gap-3",
                      style: {
                        background: "oklch(0.22 0.12 260)",
                        border: "1px solid oklch(0.40 0.10 260 / 0.50)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                            style: { background: "oklch(0.35 0.18 260 / 0.50)" },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Users,
                              {
                                className: "w-5 h-5",
                                style: { color: "oklch(0.75 0.22 55)" }
                              }
                            )
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "font-display font-bold text-sm",
                              style: { color: "oklch(0.97 0.01 60)" },
                              children: "10,000+"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-xs",
                              style: { color: "oklch(0.68 0.04 260)" },
                              children: "Happy Students"
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: -20 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 1 },
                      className: "absolute -top-5 -right-5 rounded-2xl px-4 py-3 shadow-elevated flex items-center gap-3",
                      style: {
                        background: "oklch(0.22 0.12 260)",
                        border: "1px solid oklch(0.40 0.10 260 / 0.50)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                            style: { background: "oklch(0.68 0.22 55 / 0.20)" },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Shield,
                              {
                                className: "w-5 h-5",
                                style: { color: "oklch(0.75 0.22 55)" }
                              }
                            )
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "font-display font-bold text-sm",
                              style: { color: "oklch(0.97 0.01 60)" },
                              children: "500+"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-xs",
                              style: { color: "oklch(0.68 0.04 260)" },
                              children: "Verified Coaches"
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, x: 20 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: 1.1 },
                      className: "absolute top-1/2 -right-8 -translate-y-1/2 rounded-2xl px-4 py-3 shadow-elevated flex items-center gap-3",
                      style: {
                        background: "oklch(0.22 0.12 260)",
                        border: "1px solid oklch(0.40 0.10 260 / 0.50)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Star,
                          {
                            className: "w-5 h-5",
                            style: { color: "oklch(0.75 0.22 55)" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "font-display font-bold text-sm",
                              style: { color: "oklch(0.97 0.01 60)" },
                              children: "4.9 / 5"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-xs",
                              style: { color: "oklch(0.68 0.04 260)" },
                              children: "Avg. Rating"
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ]
              }
            )
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "py-16 sm:py-20 relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.26 0.15 262) 0%, oklch(0.22 0.12 258) 100%)"
        },
        "data-ocid": "home.stats_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-5",
              style: {
                backgroundImage: "radial-gradient(circle, oklch(0.97 0 0) 1px, transparent 1px)",
                backgroundSize: "24px 24px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                className: "text-center mb-12",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "section-heading",
                      style: { color: "oklch(0.97 0.01 60)" },
                      children: "Numbers That Speak"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "mt-2 text-base",
                      style: { color: "oklch(0.72 0.06 260)" },
                      children: "Our platform's impact across India"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: COUNTER_STATS.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.85 },
                whileInView: { opacity: 1, scale: 1 },
                viewport: { once: true },
                transition: {
                  delay: i * 0.1,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1]
                },
                className: "flex flex-col items-center gap-3 p-6 rounded-2xl text-center",
                style: {
                  background: "oklch(0.97 0.01 260 / 0.07)",
                  border: "1px solid oklch(0.6 0.07 260 / 0.25)"
                },
                "data-ocid": `home.counter.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-12 h-12 rounded-xl flex items-center justify-center",
                      style: {
                        background: "oklch(0.68 0.22 55 / 0.18)",
                        border: "1px solid oklch(0.68 0.22 55 / 0.35)"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        stat.icon,
                        {
                          className: "w-6 h-6",
                          style: { color: "oklch(0.75 0.22 55)" }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-display font-bold text-3xl sm:text-4xl",
                      style: { color: "oklch(0.97 0.01 60)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { to: stat.to, suffix: stat.suffix })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm font-medium",
                      style: { color: "oklch(0.72 0.06 260)" },
                      children: stat.label
                    }
                  )
                ]
              },
              stat.label
            )) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "how-it-works",
        className: "py-16 sm:py-24 bg-background",
        "data-ocid": "home.how_it_works_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "category-pill mb-4 inline-block", children: "Simple Process" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-heading text-foreground mt-2", children: "How LiveCoach Works" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 text-base max-w-xl mx-auto", children: "From discovery to transformation — get started in minutes, not days." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-3 gap-6 lg:gap-10 relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "hidden md:block absolute top-16 left-1/4 right-1/4 h-px",
                style: {
                  background: "linear-gradient(90deg, transparent, oklch(0.35 0.18 260 / 0.4), transparent)"
                }
              }
            ),
            HOW_IT_WORKS.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: {
                  delay: i * 0.15,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1]
                },
                className: "relative flex flex-col gap-5 p-7 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-elevated transition-smooth group",
                "data-ocid": `home.how_it_works.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${step.color} group-hover:scale-110 transition-premium`,
                        style: { border: "1px solid oklch(0.35 0.18 260 / 0.2)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(step.icon, { className: "w-7 h-7 text-primary" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "font-display font-black text-5xl leading-none",
                        style: { color: "oklch(0.35 0.18 260 / 0.12)" },
                        children: step.step
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: step.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: step.desc })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs font-semibold text-primary", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                    "Step ",
                    i + 1,
                    " of 3"
                  ] })
                ]
              },
              step.step
            ))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/browse", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              className: "gap-2",
              "data-ocid": "home.how_it_works_cta",
              children: [
                "Start Your Journey ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          ) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 sm:py-24 bg-muted/30",
        "data-ocid": "home.categories_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "category-pill mb-4 inline-block", children: "All Disciplines" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-heading text-foreground mt-2", children: "Explore by Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 text-base max-w-xl mx-auto", children: "18 verified experts across 6 disciplines. Find your perfect match." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6", children: ALL_CATEGORIES.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.9 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true },
              transition: {
                delay: i * 0.08,
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1]
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "w-full flex flex-col gap-4 p-6 rounded-2xl border border-border bg-card hover:border-primary/50 hover:shadow-elevated hover:-translate-y-1 transition-premium group text-left cursor-pointer",
                  onClick: () => void navigate({ to: "/browse" }),
                  "data-ocid": `home.category.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl leading-none", children: CATEGORY_ICONS[cat] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge-verified text-[10px] px-2 py-0.5", children: [
                        CATEGORY_COUNTS[cat],
                        " Experts"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground group-hover:text-primary transition-smooth", children: CATEGORY_LABELS[cat] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: CATEGORY_DESCRIPTIONS[cat] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-smooth", children: [
                      "Browse experts ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                    ] })
                  ]
                }
              )
            },
            cat
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 sm:py-24 bg-background border-t border-border",
        "data-ocid": "home.featured_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "category-pill mb-3 inline-block", children: "Hand-Picked" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-heading text-foreground", children: "Meet Our Top Coaches" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2 text-sm", children: "Top-rated · Verified credentials · Real results" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/browse", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "gap-1.5 shrink-0",
                "data-ocid": "home.view_all_button",
                children: [
                  "View All Coaches ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                ]
              }
            ) })
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
              "data-ocid": "home.experts.loading_state",
              children: ["a", "b", "c", "d", "e", "f"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-72 rounded-2xl" }, k))
            }
          ) : featured.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-16",
              "data-ocid": "home.experts.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-medium text-muted-foreground", children: "No featured experts yet." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "mt-4", "data-ocid": "home.experts.empty_cta", children: "Join as Expert" }) })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: featured.map((instructor, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.08, duration: 0.5 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(InstructorCard, { instructor, index: i + 1 })
            },
            instructor.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mt-10 sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/browse", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              className: "gap-1.5",
              "data-ocid": "home.mobile_view_all_button",
              children: [
                "View All Experts ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          ) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 sm:py-24 bg-muted/30 border-t border-border",
        "data-ocid": "home.testimonials_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "category-pill mb-4 inline-block", children: "Student Stories" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-heading text-foreground mt-2", children: "Trusted Across India" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 text-base max-w-xl mx-auto", children: "Real transformations from students & athletes on their journey." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-5", children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: {
                opacity: 0,
                x: i === 0 ? -30 : i === 2 ? 30 : 0,
                y: i === 1 ? 20 : 0
              },
              whileInView: { opacity: 1, x: 0, y: 0 },
              viewport: { once: true },
              transition: {
                delay: i * 0.12,
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1]
              },
              className: "card-surface p-6 flex flex-col gap-4",
              "data-ocid": `home.testimonial.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: Array.from({ length: t.rating }, (_, j) => j).map((j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-4 h-4 fill-amber-400 text-amber-400"
                  },
                  j
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground leading-relaxed flex-1", children: [
                  "“",
                  t.text,
                  "”"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-accent text-[11px] self-start", children: t.course }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-3 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: t.photo,
                      alt: t.name,
                      className: "w-10 h-10 rounded-full object-cover flex-shrink-0",
                      onError: (e) => {
                        const target = e.target;
                        target.style.display = "none";
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: t.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: t.role })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeVerified, { size: "sm", label: "Verified" })
                ] })
              ]
            },
            t.name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 sm:py-24 bg-background border-t border-border",
        "data-ocid": "home.faq_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "category-pill mb-4 inline-block", children: "Got Questions?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-heading text-foreground mt-2", children: "Frequently Asked Questions" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 text-base", children: "Everything you need to know before getting started." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: FAQS.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FaqItem, { q: faq.q, a: faq.a, index: i }, faq.q)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "py-16 sm:py-24 relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.62 0.22 50) 0%, oklch(0.72 0.23 58) 50%, oklch(0.60 0.20 42) 100%)"
        },
        "data-ocid": "home.cta_banner_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-20",
              style: { background: "oklch(0.90 0.15 55)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute -bottom-20 -left-20 w-96 h-96 rounded-full opacity-15",
              style: { background: "oklch(0.50 0.20 42)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.55 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "font-display font-black text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4",
                    style: { color: "oklch(0.18 0.06 50)" },
                    children: [
                      "Ready to Start Your",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      "Learning Journey?"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-base sm:text-lg mb-8 max-w-xl mx-auto",
                    style: { color: "oklch(0.30 0.08 50)" },
                    children: "Join 10,000+ students & athletes already levelling up with verified experts across 50+ cities."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/browse", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-premium hover:scale-105 hover:shadow-elevated w-full sm:w-auto justify-center",
                      style: {
                        background: "oklch(0.22 0.12 260)",
                        color: "oklch(0.95 0.02 260)"
                      },
                      "data-ocid": "home.cta_banner_browse_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" }),
                        "Browse Experts"
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-smooth hover:scale-105 hover:shadow-elevated w-full sm:w-auto justify-center",
                      style: {
                        background: "oklch(0.18 0.06 50 / 0.15)",
                        color: "oklch(0.18 0.06 50)",
                        border: "2px solid oklch(0.22 0.08 50 / 0.40)"
                      },
                      "data-ocid": "home.cta_banner_coach_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
                        "Join as a Coach"
                      ]
                    }
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex flex-wrap justify-center gap-6 mt-10 text-sm",
                    style: { color: "oklch(0.30 0.08 50)" },
                    children: [
                      "Free to Browse",
                      "Verified Credentials",
                      "Secure Payments",
                      "Hybrid Online + Offline"
                    ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 font-medium", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
                      t
                    ] }, t))
                  }
                )
              ]
            }
          ) })
        ]
      }
    )
  ] });
}
export {
  HomePage as default
};
