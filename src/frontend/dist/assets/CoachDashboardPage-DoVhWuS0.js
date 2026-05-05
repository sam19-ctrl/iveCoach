import { c as createLucideIcon, j as jsxRuntimeExports, b as cn, r as reactExports, L as Link, B as Button, E as Settings, u as useAuth, h as Skeleton, a as useNavigate } from "./index-CD_fkJFy.js";
import { B as BadgeVerified, S as StarRating } from "./StarRating-DNtSnW6l.js";
import { B as Badge } from "./badge-DtIs1NZB.js";
import { S as SAMPLE_INSTRUCTORS } from "./use-backend-gtfiTuJu.js";
import { C as CATEGORY_LABELS } from "./types-DQ34FOzX.js";
import { C as CircleCheck } from "./circle-check-BMf6Meqe.js";
import { m as motion } from "./proxy-CN8I1yu1.js";
import { C as ChartColumn } from "./chart-column-BY7M3g0L.js";
import { C as Calendar } from "./calendar-B-1VPz0F.js";
import { a as Clock, C as ChevronRight } from "./clock-BMdkQ5lB.js";
import { S as Star } from "./star-BOxfWbii.js";
import { I as IndianRupee } from "./indian-rupee-BcOTuCwR.js";
import { U as Users } from "./users-BuuEwa1H.js";
import { A as Award } from "./award-B5SGksCp.js";
import { T as TrendingUp } from "./trending-up-Rtib2pnd.js";
import { V as Video } from "./video-C7rdhlTD.js";
import { M as MessageSquare } from "./message-square-DiXr1vjA.js";
import "./badge-check-BrH0JWCC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
];
const CalendarCheck = createLucideIcon("calendar-check", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode);
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
const coach = SAMPLE_INSTRUCTORS[0];
const EARNINGS_DATA = [
  { month: "Jan", gross: 18e3, net: 16200 },
  { month: "Feb", gross: 22500, net: 20250 },
  { month: "Mar", gross: 19800, net: 17820 },
  { month: "Apr", gross: 27e3, net: 24300 },
  { month: "May", gross: 24e3, net: 21600 },
  { month: "Jun", gross: 31500, net: 28350 }
];
const UPCOMING_BOOKINGS = [
  {
    id: "b1",
    student: "Ankit Jain",
    avatar: "AJ",
    subject: "JEE Advanced – Calculus",
    date: "Today",
    time: "10:00 AM",
    mode: "online",
    status: "confirmed",
    amount: 1200,
    isPast: false
  },
  {
    id: "b2",
    student: "Sneha Kapoor",
    avatar: "SK",
    subject: "Physics: Electrostatics",
    date: "Today",
    time: "2:00 PM",
    mode: "online",
    status: "pending",
    amount: 1200,
    isPast: false
  },
  {
    id: "b3",
    student: "Rohan Gupta",
    avatar: "RG",
    subject: "IIT-JEE Crash Course",
    date: "Tomorrow",
    time: "9:00 AM",
    mode: "offline",
    status: "confirmed",
    amount: 1200,
    isPast: false
  },
  {
    id: "b4",
    student: "Aisha Khan",
    avatar: "AK",
    subject: "Mathematics Fundamentals",
    date: "Jun 3",
    time: "4:00 PM",
    mode: "online",
    status: "confirmed",
    amount: 1200,
    isPast: false
  },
  {
    id: "b5",
    student: "Divya Mehra",
    avatar: "DM",
    subject: "Algebra & Trigonometry",
    date: "Jun 4",
    time: "11:00 AM",
    mode: "offline",
    status: "confirmed",
    amount: 1200,
    isPast: false
  },
  {
    id: "b6",
    student: "Kiran Yadav",
    avatar: "KY",
    subject: "Differential Equations",
    date: "Yesterday",
    time: "3:00 PM",
    mode: "online",
    status: "completed",
    amount: 1200,
    isPast: true
  },
  {
    id: "b7",
    student: "Prateek Singh",
    avatar: "PS",
    subject: "Organic Chemistry",
    date: "Jun 1",
    time: "10:00 AM",
    mode: "offline",
    status: "completed",
    amount: 1200,
    isPast: true
  }
];
const REVIEWS = [
  {
    id: "r1",
    student: "Ankit Jain",
    avatar: "AJ",
    rating: 5,
    comment: "Rajesh sir explains concepts with incredible clarity. My JEE Mains score jumped 60 marks after just 2 months of his coaching!",
    date: "2 days ago"
  },
  {
    id: "r2",
    student: "Sneha Kapoor",
    avatar: "SK",
    rating: 5,
    comment: "Best physics teacher I have encountered. He makes even the most complex topics feel straightforward. Highly recommend!",
    date: "1 week ago"
  },
  {
    id: "r3",
    student: "Rohan Gupta",
    avatar: "RG",
    rating: 4,
    comment: "Very knowledgeable and patient. The structured study plan helped me immensely during exam preparation.",
    date: "2 weeks ago"
  },
  {
    id: "r4",
    student: "Aisha Khan",
    avatar: "AK",
    rating: 5,
    comment: "Sir's problem-solving approach is unique. I went from failing calculus to acing it in under 3 weeks. Brilliant mentor!",
    date: "3 weeks ago"
  },
  {
    id: "r5",
    student: "Divya Mehra",
    avatar: "DM",
    rating: 5,
    comment: "Transformative sessions every time. He doesn't just teach — he builds confidence. Would rate 6/5 if I could.",
    date: "1 month ago"
  }
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const BOOKED_SLOTS = /* @__PURE__ */ new Set(["Mon-9", "Mon-10", "Tue-14", "Thu-9", "Fri-16"]);
const STATUS_CONFIG = {
  confirmed: {
    label: "Confirmed",
    cls: "bg-primary/10 text-primary border-primary/20",
    dot: "bg-primary"
  },
  pending: {
    label: "Pending",
    cls: "bg-accent/10 text-accent border-accent/20",
    dot: "bg-accent"
  },
  completed: {
    label: "Completed",
    cls: "bg-muted text-muted-foreground border-border",
    dot: "bg-muted-foreground"
  },
  cancelled: {
    label: "Cancelled",
    cls: "bg-destructive/10 text-destructive border-destructive/20",
    dot: "bg-destructive"
  }
};
function StatCard({
  label,
  value,
  sub,
  trend,
  icon: Icon,
  accent = false,
  index = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, delay: index * 0.08 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5 flex flex-col gap-3 h-full hover:shadow-md transition-smooth", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-10 h-10 rounded-xl flex items-center justify-center ${accent ? "bg-accent/15" : "bg-primary/15"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Icon,
                {
                  className: `w-5 h-5 ${accent ? "text-accent" : "text-primary"}`
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
            sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: sub }),
            trend && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3 h-3" }),
              trend
            ] })
          ] })
        ] })
      ] })
    }
  );
}
function EarningsChart() {
  const maxGross = Math.max(...EARNINGS_DATA.map((d) => d.gross));
  const totalGross = EARNINGS_DATA.reduce((s, d) => s + d.gross, 0);
  const totalNet = EARNINGS_DATA.reduce((s, d) => s + d.net, 0);
  const commission = totalGross - totalNet;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", "data-ocid": "coach_dashboard.earnings_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Earnings Overview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Last 6 months performance" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm text-primary font-semibold bg-primary/10 px-3 py-1.5 rounded-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
        "+18% this quarter"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-2 h-40 mb-4", children: EARNINGS_DATA.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { scaleY: 0, opacity: 0 },
        animate: { scaleY: 1, opacity: 1 },
        transition: { delay: i * 0.1, duration: 0.5 },
        style: { transformOrigin: "bottom" },
        className: "flex-1 flex flex-col items-center gap-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-foreground", children: [
            (d.gross / 1e3).toFixed(0),
            "k"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full flex flex-col-reverse", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-full rounded-t-lg bg-primary hover:bg-primary/80 transition-smooth cursor-default relative group",
              style: { height: `${d.gross / maxGross * 100}px` },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-smooth whitespace-nowrap z-10", children: [
                "₹",
                d.gross.toLocaleString()
              ] })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: d.month })
        ]
      },
      d.month
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-4 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: "6-Month Breakdown" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Gross Earnings" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-base text-foreground", children: [
            "₹",
            totalGross.toLocaleString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Commission (10%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-base text-destructive", children: [
            "-₹",
            commission.toLocaleString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Net Payout" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-base text-primary", children: [
            "₹",
            totalNet.toLocaleString()
          ] })
        ] })
      ] })
    ] })
  ] });
}
function BookingsTable({
  completed,
  onMarkComplete
}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "overflow-hidden",
      "data-ocid": "coach_dashboard.sessions_table",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground", children: "Upcoming Bookings" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Next 7 days" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "gap-1.5 text-xs",
              "data-ocid": "coach_dashboard.view_all_sessions",
              children: [
                "View All ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: UPCOMING_BOOKINGS.map((b, i) => {
          const sc = STATUS_CONFIG[b.status];
          const isDone = completed.has(b.id) || b.status === "completed";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 px-6 py-3.5 hover:bg-muted/40 transition-smooth",
              "data-ocid": `coach_dashboard.session.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary text-xs", children: b.avatar }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: b.student }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: b.subject })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground flex-shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5" }),
                  b.date,
                  " · ",
                  b.time
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `hidden md:flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${b.mode === "online" ? "bg-primary/5 text-primary border-primary/20" : "bg-muted text-muted-foreground border-border"}`,
                      children: [
                        b.mode === "online" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3 h-3" }),
                        b.mode
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${isDone ? STATUS_CONFIG.completed.cls : sc.cls}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `w-1.5 h-1.5 rounded-full ${isDone ? STATUS_CONFIG.completed.dot : sc.dot}`
                          }
                        ),
                        isDone ? "Completed" : sc.label
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-foreground hidden md:block", children: [
                    "₹",
                    b.amount
                  ] }),
                  !b.isPast && !isDone && b.mode === "online" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      className: "text-xs h-7 px-2 gap-1",
                      onClick: () => void navigate({
                        to: "/session/$bookingId",
                        params: { bookingId: b.id }
                      }),
                      "data-ocid": `coach_dashboard.join_session_button.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-3.5 h-3.5" }),
                        " Join"
                      ]
                    }
                  ),
                  b.isPast && !isDone ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      className: "text-xs h-7 px-2 gap-1",
                      onClick: () => onMarkComplete(b.id),
                      "data-ocid": `coach_dashboard.mark_complete_button.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                        " Mark Done"
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "w-7 h-7 p-0",
                      "data-ocid": `coach_dashboard.session_notes_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] })
              ]
            },
            b.id
          );
        }) })
      ]
    }
  );
}
function AvailabilityGrid() {
  const [available, setAvailable] = reactExports.useState(
    () => /* @__PURE__ */ new Set([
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
      "Sat-12"
    ])
  );
  const [saved, setSaved] = reactExports.useState(false);
  const toggle = reactExports.useCallback((key) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6", "data-ocid": "coach_dashboard.availability_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground", children: "Availability Manager" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Click to toggle slots · 6 AM – 10 PM" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          className: "gap-1.5",
          onClick: handleSave,
          "data-ocid": "coach_dashboard.save_availability_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5" }),
            saved ? "Saved ✓" : "Save Availability"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4 mb-4", children: [
      { color: "bg-primary", label: "Available" },
      { color: "bg-destructive/60", label: "Booked" },
      { color: "bg-muted border border-border", label: "Unavailable" }
    ].map(({ color, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-1.5 text-xs text-muted-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-3 h-3 rounded-sm ${color}` }),
          label
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[600px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-8 gap-1 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground text-center py-1" }),
        DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-xs font-semibold text-center py-1 text-foreground",
            children: d
          },
          d
        ))
      ] }),
      HOURS.map((h) => {
        const label = h === 12 ? "12 PM" : h < 12 ? `${h} AM` : `${h - 12} PM`;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-8 gap-1 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground text-right pr-2 flex items-center justify-end", children: label }),
          DAYS.map((d) => {
            const key = `${d}-${h}`;
            const isBooked = BOOKED_SLOTS.has(key);
            const isAvail = available.has(key);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => toggle(key),
                disabled: isBooked,
                className: `h-6 rounded-sm text-xs transition-smooth cursor-pointer ${isBooked ? "bg-destructive/50 cursor-not-allowed" : isAvail ? "bg-primary hover:bg-primary/80" : "bg-muted hover:bg-muted-foreground/20 border border-border"}`,
                title: isBooked ? "Booked" : isAvail ? "Available – click to remove" : "Click to mark available",
                "data-ocid": `coach_dashboard.availability_slot.${d.toLowerCase()}_${h}`
              },
              key
            );
          })
        ] }, h);
      })
    ] }) })
  ] });
}
function ReviewCard({
  review,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, x: -12 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.07 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 py-4 border-b border-border last:border-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary text-xs", children: review.avatar }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-sm text-foreground", children: review.student }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex-shrink-0", children: review.date })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5 my-1", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              className: `w-3.5 h-3.5 ${n <= review.rating ? "fill-accent text-accent" : "text-border fill-border"}`
            },
            n
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: review.comment })
        ] })
      ] })
    }
  );
}
function AuthGate({ children }) {
  const { isAuthenticated, isLoading, login } = useAuth();
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-16 h-16 rounded-full mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-48 h-4 mx-auto mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-32 h-3 mx-auto" })
    ] }) });
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen bg-background flex items-center justify-center p-4",
        "data-ocid": "coach_dashboard.auth_gate",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            className: "max-w-md w-full text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-10 h-10 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Coach Access Required" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Sign in with your Internet Identity to access your coaching dashboard and manage sessions." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "lg",
                    onClick: login,
                    className: "gap-2",
                    "data-ocid": "coach_dashboard.login_button",
                    children: "Sign In to Continue"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/browse", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "lg",
                    "data-ocid": "coach_dashboard.browse_coaches_link",
                    children: "Browse Coaches"
                  }
                ) })
              ] })
            ]
          }
        )
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
function CoachDashboardPage() {
  const [completedSessions, setCompletedSessions] = reactExports.useState(
    /* @__PURE__ */ new Set()
  );
  const [activeTab, setActiveTab] = reactExports.useState("overview");
  const profileItems = [
    { label: "Profile Photo", done: true, icon: CircleCheck },
    { label: "Bio & Specializations", done: true, icon: CircleCheck },
    { label: "Certifications Uploaded", done: true, icon: CircleCheck },
    { label: "Availability Set", done: true, icon: CircleCheck },
    { label: "Bank Account Linked", done: false, icon: CircleAlert }
  ];
  const completeness = Math.round(
    profileItems.filter((p) => p.done).length / profileItems.length * 100
  );
  const handleMarkComplete = reactExports.useCallback((id) => {
    setCompletedSessions((prev) => /* @__PURE__ */ new Set([...prev, id]));
  }, []);
  const TABS = [
    { id: "overview", label: "Overview", icon: ChartColumn },
    { id: "bookings", label: "Bookings", icon: Calendar },
    { id: "availability", label: "Availability", icon: Clock },
    { id: "reviews", label: "Reviews", icon: Star }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthGate, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background",
      "data-ocid": "coach_dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: coach.photoUrl,
                    alt: coach.name,
                    className: "w-16 h-16 rounded-2xl object-cover border-2 border-primary/20 shadow-md"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeVerified, { size: "sm" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-xl text-foreground", children: [
                    "Welcome back, ",
                    coach.name.split(" ")[0],
                    "!"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeVerified, { size: "md", label: "Verified Coach" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: CATEGORY_LABELS[coach.category] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StarRating,
                    {
                      rating: coach.rating,
                      reviewCount: coach.reviewCount,
                      size: "sm"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: coach.location })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1 min-w-[180px]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 w-full justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Profile Complete" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-bold text-primary", children: [
                  completeness,
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { width: 0 },
                  animate: { width: `${completeness}%` },
                  transition: { duration: 0.9, delay: 0.4 },
                  className: "h-full bg-primary rounded-full"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/profile/setup", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "gap-1.5 h-7 text-xs",
                    "data-ocid": "coach_dashboard.edit_profile_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3.5 h-3.5" }),
                      " Edit Profile"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    className: "gap-1.5 h-7 text-xs",
                    "data-ocid": "coach_dashboard.settings_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "w-3.5 h-3.5" }),
                      " Settings"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "w-7 h-7 p-0",
                    "data-ocid": "coach_dashboard.notifications_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-4 h-4" })
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0 border-t border-border -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8", children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab(tab.id),
              className: `flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-smooth border-b-2 ${activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`,
              "data-ocid": `coach_dashboard.${tab.id}_tab`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(tab.icon, { className: "w-4 h-4" }),
                tab.label
              ]
            },
            tab.id
          )) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: [
          activeTab === "overview" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-8",
                "data-ocid": "coach_dashboard.stats_section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StatCard,
                    {
                      label: "Total Earnings",
                      value: "₹1,43,300",
                      sub: "All time",
                      trend: "+16%",
                      icon: IndianRupee,
                      index: 0
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StatCard,
                    {
                      label: "Sessions This Month",
                      value: "24",
                      sub: "vs 21 last month",
                      trend: "+14%",
                      icon: CalendarCheck,
                      index: 1
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StatCard,
                    {
                      label: "Total Students",
                      value: String(coach.totalStudents),
                      sub: "Active: 24 this month",
                      trend: "+8%",
                      icon: Users,
                      index: 2
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StatCard,
                    {
                      label: "Average Rating",
                      value: String(coach.rating),
                      sub: `${coach.reviewCount} reviews`,
                      icon: Star,
                      accent: true,
                      index: 3
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 flex flex-col gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 16 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.4, delay: 0.2 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(EarningsChart, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 16 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.4, delay: 0.35 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      BookingsTable,
                      {
                        completed: completedSessions,
                        onMarkComplete: handleMarkComplete
                      }
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, x: 16 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.4, delay: 0.25 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Card,
                      {
                        className: "p-5",
                        "data-ocid": "coach_dashboard.profile_card",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground mb-4", children: "Profile Completion" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                              completeness,
                              "% complete"
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-primary", children: [
                              completeness,
                              "%"
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted rounded-full overflow-hidden mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            motion.div,
                            {
                              initial: { width: 0 },
                              animate: { width: `${completeness}%` },
                              transition: { duration: 0.9, delay: 0.5 },
                              className: "h-full bg-primary rounded-full"
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2.5", children: profileItems.map(({ label, done, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "flex items-center gap-2.5 text-xs",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Icon,
                                  {
                                    className: `w-4 h-4 flex-shrink-0 ${done ? "text-primary" : "text-muted-foreground"}`
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    className: done ? "text-foreground" : "text-muted-foreground",
                                    children: label
                                  }
                                ),
                                !done && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/profile/setup", className: "ml-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Button,
                                  {
                                    variant: "ghost",
                                    size: "sm",
                                    className: "h-5 px-2 text-xs text-primary",
                                    "data-ocid": `coach_dashboard.complete_${label.toLowerCase().replace(/\s+/g, "_")}_button`,
                                    children: "Fix →"
                                  }
                                ) })
                              ]
                            },
                            label
                          )) })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, x: 16 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.4, delay: 0.35 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Card,
                      {
                        className: "p-5",
                        "data-ocid": "coach_dashboard.certifications_card",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Certifications" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-4 h-4 text-accent" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 mb-3", children: coach.certifications.map((cert) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeVerified, { size: "sm" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground leading-relaxed", children: cert })
                          ] }, cert)) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Button,
                            {
                              variant: "outline",
                              size: "sm",
                              className: "w-full text-xs",
                              "data-ocid": "coach_dashboard.add_cert_button",
                              children: "+ Add Certification"
                            }
                          )
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, x: 16 },
                    animate: { opacity: 1, x: 0 },
                    transition: { duration: 0.4, delay: 0.45 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Card,
                      {
                        className: "p-5",
                        "data-ocid": "coach_dashboard.quick_actions_card",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground mb-3", children: "Quick Actions" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Button,
                              {
                                size: "sm",
                                className: "w-full justify-start gap-2",
                                onClick: () => setActiveTab("availability"),
                                "data-ocid": "coach_dashboard.set_availability_button",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "w-4 h-4" }),
                                  " Set Availability"
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Button,
                              {
                                variant: "outline",
                                size: "sm",
                                className: "w-full justify-start gap-2",
                                "data-ocid": "coach_dashboard.payout_button",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-4 h-4" }),
                                  " Request Payout"
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Button,
                              {
                                variant: "outline",
                                size: "sm",
                                className: "w-full justify-start gap-2",
                                onClick: () => setActiveTab("reviews"),
                                "data-ocid": "coach_dashboard.view_reviews_button",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4" }),
                                  " View My Reviews"
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Button,
                              {
                                variant: "ghost",
                                size: "sm",
                                className: "w-full justify-start gap-2 text-muted-foreground",
                                "data-ocid": "coach_dashboard.admin_link",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "w-4 h-4" }),
                                  " Admin Panel"
                                ]
                              }
                            ) })
                          ] })
                        ]
                      }
                    )
                  }
                )
              ] })
            ] })
          ] }),
          activeTab === "bookings" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              className: "max-w-4xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "All Bookings" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                      "Next 7 days · ",
                      UPCOMING_BOOKINGS.length,
                      " sessions"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["All", "Upcoming", "Completed"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: f === "All" ? "default" : "outline",
                      size: "sm",
                      "data-ocid": `coach_dashboard.filter_${f.toLowerCase()}_button`,
                      children: f
                    },
                    f
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  BookingsTable,
                  {
                    completed: completedSessions,
                    onMarkComplete: handleMarkComplete
                  }
                )
              ]
            }
          ),
          activeTab === "availability" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "Availability Management" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Set your available slots for students to book sessions" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityGrid, {})
              ]
            }
          ),
          activeTab === "reviews" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              className: "max-w-2xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "My Reviews" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                      coach.reviewCount,
                      " reviews · ",
                      coach.rating,
                      " avg rating"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "gap-1",
                      "data-ocid": "coach_dashboard.view_all_reviews_link",
                      children: [
                        "See all ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "p-5 mb-6",
                    "data-ocid": "coach_dashboard.rating_summary",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-5xl text-foreground", children: coach.rating }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5 justify-center mt-1", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Star,
                          {
                            className: `w-4 h-4 ${n <= Math.floor(coach.rating) ? "fill-accent text-accent" : "text-border fill-border"}`
                          },
                          n
                        )) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                          coach.reviewCount,
                          " reviews"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", children: [5, 4, 3, 2, 1].map((star) => {
                        const pct = star === 5 ? 78 : star === 4 ? 16 : star === 3 ? 4 : star === 2 ? 1 : 1;
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "flex items-center gap-2 mb-1.5",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs w-3 text-muted-foreground", children: star }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-accent text-accent" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  className: "h-full bg-accent rounded-full",
                                  style: { width: `${pct}%` }
                                }
                              ) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground w-6", children: [
                                pct,
                                "%"
                              ] })
                            ]
                          },
                          star
                        );
                      }) })
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "p-5", "data-ocid": "coach_dashboard.reviews_list", children: REVIEWS.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review: r, index: i }, r.id)) })
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
export {
  CoachDashboardPage as default
};
