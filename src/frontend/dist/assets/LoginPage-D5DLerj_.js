import { c as createLucideIcon, u as useAuth, a as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link, d as ue } from "./index-CD_fkJFy.js";
import { R as Rocket, F as Fingerprint } from "./rocket-DGYEcHAz.js";
import { U as Users } from "./users-BuuEwa1H.js";
import { T as Trophy } from "./trophy-CgJoW9WO.js";
import { S as Star } from "./star-BOxfWbii.js";
import { S as ShieldCheck } from "./shield-check-DdvpoyRF.js";
import { L as LoaderCircle } from "./loader-circle-CjHD-mLd.js";
import { B as BadgeCheck } from "./badge-check-BrH0JWCC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
const TESTIMONIALS = [
  {
    quote: "LiveCoach helped me crack JEE Advanced. Rajesh sir's sessions were priceless!",
    name: "Aryan Mehta",
    role: "IIT Delhi, 2024 Batch",
    rating: 5
  },
  {
    quote: "Found an amazing yoga teacher in 10 minutes. My back pain is gone after 2 months!",
    name: "Priya Agarwal",
    role: "Verified Student",
    rating: 5
  },
  {
    quote: "Booked my first cricket coaching session seamlessly. The platform is world-class.",
    name: "Rohan Singh",
    role: "U-19 Cricket Aspirant",
    rating: 5
  }
];
const STATS = [
  { value: "12,000+", label: "Active Students", icon: Users },
  { value: "500+", label: "Verified Coaches", icon: Trophy },
  { value: "4.9★", label: "Avg. Rating", icon: Star }
];
function LoginPage() {
  const {
    login,
    isLoading,
    loginStatus,
    isAuthenticated,
    isRegistered,
    profileLoading
  } = useAuth();
  const navigate = useNavigate();
  const [activeTestimonial, setActiveTestimonial] = reactExports.useState(0);
  const [loginInitiated, setLoginInitiated] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!loginInitiated) return;
    if (!isAuthenticated) return;
    if (profileLoading) return;
    if (isRegistered === false) {
      void navigate({ to: "/register" });
    } else if (isRegistered === true) {
      void navigate({ to: "/" });
    }
  }, [loginInitiated, isAuthenticated, isRegistered, profileLoading, navigate]);
  const handleLogin = () => {
    setLoginInitiated(true);
    try {
      login();
    } catch {
      ue.error("Login failed. Please try again.");
    }
  };
  const handleBrowse = () => {
    void navigate({ to: "/browse" });
  };
  const showSpinner = isLoading && loginInitiated;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex overflow-hidden", "data-ocid": "login.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "hidden lg:flex lg:w-[52%] relative flex-col justify-between p-12 overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.22 0.18 270) 0%, oklch(0.28 0.20 255) 40%, oklch(0.18 0.16 280) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-10",
              style: {
                backgroundImage: "url('/assets/generated/auth-bg-pattern.dim_900x1200.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-[-80px] right-[-80px] w-[360px] h-[360px] rounded-full opacity-10",
              style: {
                background: "radial-gradient(circle, oklch(0.68 0.22 55) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-[-60px] left-[-60px] w-[280px] h-[280px] rounded-full opacity-8",
              style: {
                background: "radial-gradient(circle, oklch(0.55 0.18 260) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-10 h-10 rounded-xl flex items-center justify-center shadow-lg",
                style: { background: "oklch(0.68 0.22 55)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Rocket,
                  {
                    className: "w-5 h-5",
                    style: { color: "oklch(0.15 0.01 55)" }
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xl font-display font-bold tracking-tight",
                style: { color: "oklch(0.98 0.005 260)" },
                children: "LiveCoach"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold w-fit",
                  style: {
                    background: "oklch(0.68 0.22 55 / 0.15)",
                    color: "oklch(0.88 0.16 55)",
                    border: "1px solid oklch(0.68 0.22 55 / 0.3)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3 h-3" }),
                    "India's Premier Coaching Platform"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "h1",
                {
                  className: "font-display font-bold text-5xl leading-[1.1] tracking-tight",
                  style: { color: "oklch(0.97 0.01 260)" },
                  children: [
                    "Transform Your",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.82 0.20 55)" }, children: "Learning" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "Journey"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-base leading-relaxed max-w-xs",
                  style: { color: "oklch(0.70 0.06 260)" },
                  children: "Connect with 500+ verified coaches across academics, sports, dance, yoga, and music. Real sessions, real results."
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: STATS.map(({ value, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col gap-1.5 p-3 rounded-xl",
                style: {
                  background: "oklch(1.0 0.0 0 / 0.06)",
                  border: "1px solid oklch(1.0 0.0 0 / 0.12)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Icon,
                    {
                      className: "w-4 h-4",
                      style: { color: "oklch(0.82 0.20 55)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-display font-bold text-lg",
                      style: { color: "oklch(0.97 0.01 260)" },
                      children: value
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs",
                      style: { color: "oklch(0.60 0.05 260)" },
                      children: label
                    }
                  )
                ]
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-4 rounded-2xl",
                  style: {
                    background: "oklch(1.0 0.0 0 / 0.08)",
                    border: "1px solid oklch(1.0 0.0 0 / 0.14)",
                    backdropFilter: "blur(12px)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-2", children: Array.from({
                      length: TESTIMONIALS[activeTestimonial].rating
                    }).map((_, s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        className: "w-3.5 h-3.5 fill-current",
                        style: { color: "oklch(0.82 0.20 55)" }
                      },
                      s
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-sm leading-relaxed mb-3 italic",
                        style: { color: "oklch(0.82 0.06 260)" },
                        children: [
                          "“",
                          TESTIMONIALS[activeTestimonial].quote,
                          "”"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold",
                          style: {
                            background: "oklch(0.68 0.22 55)",
                            color: "oklch(0.15 0.01 55)"
                          },
                          children: TESTIMONIALS[activeTestimonial].name[0]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs font-semibold",
                            style: { color: "oklch(0.90 0.01 260)" },
                            children: TESTIMONIALS[activeTestimonial].name
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs",
                            style: { color: "oklch(0.58 0.04 260)" },
                            children: TESTIMONIALS[activeTestimonial].role
                          }
                        )
                      ] })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": `Testimonial ${i + 1}`,
                  onClick: () => setActiveTestimonial(i),
                  className: "w-1.5 h-1.5 rounded-full transition-smooth",
                  style: {
                    background: i === activeTestimonial ? "oklch(0.82 0.20 55)" : "oklch(1.0 0.0 0 / 0.25)"
                  }
                },
                t.name
              )) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "relative z-10 flex items-center gap-2 text-xs",
              style: { color: "oklch(0.50 0.04 260)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ShieldCheck,
                  {
                    className: "w-4 h-4",
                    style: { color: "oklch(0.68 0.22 55)" }
                  }
                ),
                "All instructors verified • Secure payments • Cancel anytime"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center px-6 py-10 bg-background overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[420px] flex flex-col gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex lg:hidden items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Rocket, { className: "w-4 h-4 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg text-foreground", children: "LiveCoach" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground tracking-tight", children: "Welcome back" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Sign in to continue your learning journey" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "w-full h-12 text-base font-semibold gap-2.5 rounded-xl shadow-elevated hover:scale-[1.01] transition-premium",
            onClick: handleLogin,
            disabled: showSpinner,
            "data-ocid": "login.ii_button",
            children: [
              showSpinner ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-5 h-5" }),
              showSpinner ? profileLoading ? "Loading your profile…" : loginStatus === "logging-in" ? "Connecting to Internet Identity…" : "Verifying…" : "Sign In with Internet Identity"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "Decentralized • No passwords stored • Instant access" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium px-1", children: "or continue as guest" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          className: "w-full h-11 font-semibold rounded-xl hover:bg-primary/5 hover:border-primary transition-premium",
          onClick: handleBrowse,
          "data-ocid": "login.browse_button",
          children: "Browse Coaches Without Signing In"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: [
        { icon: ShieldCheck, text: "Secure &amp; Private" },
        { icon: BadgeCheck, text: "Verified Coaches" },
        { icon: Sparkles, text: "Instant Booking" }
      ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-muted/50 border border-border",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[10px] text-muted-foreground text-center font-medium leading-tight",
                dangerouslySetInnerHTML: { __html: text }
              }
            )
          ]
        },
        text
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground", children: [
        "Don't have an account?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/register",
            className: "text-primary font-semibold hover:underline",
            "data-ocid": "login.register_link",
            children: "Register here"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  LoginPage as default
};
