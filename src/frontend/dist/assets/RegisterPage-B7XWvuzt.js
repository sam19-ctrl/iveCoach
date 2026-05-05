import { c as createLucideIcon, u as useAuth, a as useNavigate, r as reactExports, j as jsxRuntimeExports, G as GraduationCap, Z as Zap, g as BookOpen, L as Link, B as Button, d as ue, U as UserRole, f as Shield } from "./index-CD_fkJFy.js";
import { B as Badge } from "./badge-DtIs1NZB.js";
import { I as Input } from "./input-BPxw0kpn.js";
import { L as Label } from "./label-BxAzD1QG.js";
import { T as Textarea } from "./textarea-Dmzv_uqs.js";
import { A as ALL_CATEGORIES, a as CATEGORY_ICONS, C as CATEGORY_LABELS } from "./types-DQ34FOzX.js";
import { R as Rocket, F as Fingerprint } from "./rocket-DGYEcHAz.js";
import { S as Star } from "./star-BOxfWbii.js";
import { B as BadgeCheck } from "./badge-check-BrH0JWCC.js";
import { A as ArrowLeft } from "./arrow-left-DBD8vDnY.js";
import { U as Users } from "./users-BuuEwa1H.js";
import { L as LoaderCircle } from "./loader-circle-CjHD-mLd.js";
import { M as MapPin } from "./map-pin-CLsgEjaJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode);
const ROLE_OPTIONS = [
  {
    value: "student",
    label: "I want to Learn",
    sublabel: "Student",
    description: "Access 500+ verified coaches across all disciplines",
    icon: GraduationCap,
    benefits: [
      "Book sessions instantly",
      "Online & offline sessions",
      "Verified expert coaches",
      "Flexible scheduling"
    ]
  },
  {
    value: "instructor",
    label: "I want to Teach / Coach",
    sublabel: "Tutor / Coach",
    description: "Earn by sharing your expertise with thousands of learners",
    icon: Zap,
    benefits: [
      "Set your own rates",
      "Flexible hours",
      "Reach 12,000+ students",
      "Verified badge on profile"
    ]
  }
];
function StepIndicator({ step, total }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex items-center gap-2",
      "aria-label": `Step ${step} of ${total}`,
      children: Array.from({ length: total }).map((_, i) => {
        const num = i + 1;
        const done = num < step;
        const active = num === step;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-smooth ${done ? "bg-primary text-primary-foreground" : active ? "bg-primary text-primary-foreground shadow-subtle ring-2 ring-primary/30" : "bg-muted text-muted-foreground"}`,
              children: done ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5" }) : num
            }
          ),
          num < total && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-0.5 w-12 rounded-full transition-smooth ${done ? "bg-primary" : "bg-border"}`
            }
          )
        ] }, num);
      })
    }
  );
}
function StudentForm({
  onSubmit,
  isSubmitting
}) {
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [city, setCity] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email))
      e.email = "Enter a valid email";
    if (!phone.trim()) e.phone = "Phone number is required";
    if (!city.trim()) e.city = "City is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (validate()) onSubmit({ name, email, phone, city });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, noValidate: true, className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-name", className: "font-medium text-sm", children: "Full Name *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "s-name",
          placeholder: "e.g. Priya Sharma",
          value: name,
          onChange: (e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: "" }));
          },
          className: `h-11 rounded-xl ${errors.name ? "border-destructive" : ""}`,
          "data-ocid": "register.student.name_input"
        }
      ),
      errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "register.student.name_field_error",
          children: errors.name
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-email", className: "font-medium text-sm", children: "Email *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "s-email",
            type: "email",
            placeholder: "you@example.com",
            value: email,
            onChange: (e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            },
            className: `h-11 rounded-xl ${errors.email ? "border-destructive" : ""}`,
            "data-ocid": "register.student.email_input"
          }
        ),
        errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive",
            "data-ocid": "register.student.email_field_error",
            children: errors.email
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-phone", className: "font-medium text-sm", children: "Phone *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "s-phone",
            type: "tel",
            placeholder: "e.g. 9876543210",
            value: phone,
            onChange: (e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
            },
            className: `h-11 rounded-xl ${errors.phone ? "border-destructive" : ""}`,
            "data-ocid": "register.student.phone_input"
          }
        ),
        errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive",
            "data-ocid": "register.student.phone_field_error",
            children: errors.phone
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "s-city", className: "font-medium text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5" }),
        " City *"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "s-city",
          placeholder: "e.g. Mumbai, Delhi, Bangalore",
          value: city,
          onChange: (e) => {
            setCity(e.target.value);
            if (errors.city) setErrors((p) => ({ ...p, city: "" }));
          },
          className: `h-11 rounded-xl ${errors.city ? "border-destructive" : ""}`,
          "data-ocid": "register.student.city_input"
        }
      ),
      errors.city && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "register.student.city_field_error",
          children: errors.city
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        className: "w-full h-12 text-base font-semibold gap-2.5 rounded-xl shadow-elevated hover:scale-[1.01] transition-premium mt-2",
        disabled: isSubmitting,
        "data-ocid": "register.student.submit_button",
        type: "submit",
        children: [
          isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-5 h-5" }),
          isSubmitting ? "Creating your account…" : "Complete Registration"
        ]
      }
    )
  ] });
}
function InstructorForm({
  onSubmit,
  isSubmitting
}) {
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [bio, setBio] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState(null);
  const [city, setCity] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email))
      e.email = "Enter a valid email";
    if (!bio.trim()) e.bio = "Bio is required";
    else if (bio.length < 40) e.bio = "Bio should be at least 40 characters";
    if (!category) e.category = "Please select your category";
    if (!city.trim()) e.city = "City is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (validate()) onSubmit({ name, email, bio, city, category });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, noValidate: true, className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-name", className: "font-medium text-sm", children: "Full Name *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "i-name",
          placeholder: "e.g. Karan Malhotra",
          value: name,
          onChange: (e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: "" }));
          },
          className: `h-11 rounded-xl ${errors.name ? "border-destructive" : ""}`,
          "data-ocid": "register.coach.name_input"
        }
      ),
      errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "register.coach.name_field_error",
          children: errors.name
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-email", className: "font-medium text-sm", children: "Email *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "i-email",
          type: "email",
          placeholder: "you@example.com",
          value: email,
          onChange: (e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((p) => ({ ...p, email: "" }));
          },
          className: `h-11 rounded-xl ${errors.email ? "border-destructive" : ""}`,
          "data-ocid": "register.coach.email_input"
        }
      ),
      errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "register.coach.email_field_error",
          children: errors.email
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-bio", className: "font-medium text-sm", children: "Professional Bio *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "i-bio",
          placeholder: "Describe your expertise, certifications and teaching approach (min 40 chars)...",
          value: bio,
          onChange: (e) => {
            setBio(e.target.value);
            if (errors.bio) setErrors((p) => ({ ...p, bio: "" }));
          },
          rows: 3,
          className: `rounded-xl resize-none ${errors.bio ? "border-destructive" : ""}`,
          "data-ocid": "register.coach.bio_textarea"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        errors.bio && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs text-destructive",
            "data-ocid": "register.coach.bio_field_error",
            children: errors.bio
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-auto", children: [
          bio.length,
          " chars"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-medium text-sm", children: "Expertise Category *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2", children: ALL_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setCategory(cat);
            if (errors.category) setErrors((p) => ({ ...p, category: "" }));
          },
          "data-ocid": `register.coach.category_${cat}`,
          className: `flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-smooth ${category === cat ? "border-primary bg-primary/8 text-primary" : "border-border text-muted-foreground hover:border-primary/40 hover:bg-muted"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: CATEGORY_ICONS[cat] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: CATEGORY_LABELS[cat] })
          ]
        },
        cat
      )) }),
      errors.category && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "register.coach.category_field_error",
          children: errors.category
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "i-city", className: "font-medium text-sm", children: "City *" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "i-city",
          placeholder: "e.g. Delhi",
          value: city,
          onChange: (e) => {
            setCity(e.target.value);
            if (errors.city) setErrors((p) => ({ ...p, city: "" }));
          },
          className: `h-11 rounded-xl ${errors.city ? "border-destructive" : ""}`,
          "data-ocid": "register.coach.city_input"
        }
      ),
      errors.city && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "register.coach.city_field_error",
          children: errors.city
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 p-4 rounded-xl bg-accent/8 border border-accent/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-accent mt-0.5 flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground", children: "Credential Verification" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "After sign-up, upload your degree/certification. Our team reviews within 24 hours." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        className: "w-full h-12 text-base font-semibold gap-2.5 rounded-xl shadow-elevated hover:scale-[1.01] transition-premium",
        disabled: isSubmitting,
        "data-ocid": "register.coach.submit_button",
        type: "submit",
        children: [
          isSubmitting ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-5 h-5" }),
          isSubmitting ? "Creating your account…" : "Sign Up as Coach"
        ]
      }
    )
  ] });
}
function RegisterPage() {
  const {
    login,
    isLoading,
    loginStatus,
    isAuthenticated,
    actor,
    setUserProfile
  } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = reactExports.useState(1);
  const [role, setRole] = reactExports.useState(null);
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (isAuthenticated && step === 1 && role !== null) {
      setStep(2);
    }
  }, [isAuthenticated, step, role]);
  const handleRoleSelect = (r) => {
    setRole(r);
    if (isAuthenticated) {
      setStep(2);
    } else {
      setStep(2);
    }
  };
  const doSignUp = async (data, userRole) => {
    if (!actor) {
      ue.error("Not connected to backend. Please try again.");
      return;
    }
    setIsSubmitting(true);
    try {
      if (!isAuthenticated) {
        ue.error("Please sign in with Internet Identity first.");
        setIsSubmitting(false);
        return;
      }
      const result = await actor.signUp(
        data.name,
        data.email,
        userRole,
        data.bio ?? null,
        data.phone ?? null,
        data.city ?? null
      );
      if (result.__kind__ === "ok") {
        setUserProfile(result.ok);
        ue.success("Account created successfully! Welcome to LiveCoach.");
        void navigate({ to: "/" });
      } else {
        ue.error(result.err ?? "Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("signUp error:", err);
      ue.error("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleStudentSubmit = async (data) => {
    if (!isAuthenticated) {
      login();
      ue.info(
        "Please complete Internet Identity sign-in first, then fill in your details."
      );
      return;
    }
    await doSignUp(
      {
        name: data.name,
        email: data.email,
        phone: data.phone,
        city: data.city
      },
      UserRole.student
    );
  };
  const handleCoachSubmit = async (data) => {
    if (!isAuthenticated) {
      login();
      ue.info(
        "Please complete Internet Identity sign-in first, then fill in your details."
      );
      return;
    }
    await doSignUp(
      { name: data.name, email: data.email, bio: data.bio, city: data.city },
      UserRole.tutor
    );
  };
  const isFormLoading = isLoading || isSubmitting;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex overflow-hidden",
      "data-ocid": "register.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "hidden lg:flex lg:w-[42%] relative flex-col justify-between p-12 overflow-hidden",
            style: {
              background: "linear-gradient(150deg, oklch(0.22 0.18 270) 0%, oklch(0.28 0.20 255) 50%, oklch(0.18 0.16 280) 100%)"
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
                  className: "absolute top-[-80px] right-[-80px] w-[300px] h-[300px] rounded-full opacity-10",
                  style: {
                    background: "radial-gradient(circle, oklch(0.68 0.22 55) 0%, transparent 70%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-10 h-10 rounded-xl flex items-center justify-center",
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
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "font-display font-bold text-4xl leading-tight",
                    style: { color: "oklch(0.97 0.01 260)" },
                    children: [
                      "Join the",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.82 0.20 55)" }, children: "Future of" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      "Learning"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm leading-relaxed max-w-xs",
                    style: { color: "oklch(0.65 0.05 260)" },
                    children: "Whether you want to learn or teach, LiveCoach is India's most trusted platform connecting learners with world-class coaches."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: ALL_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: CATEGORY_ICONS[cat] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm font-medium",
                      style: { color: "oklch(0.78 0.06 260)" },
                      children: CATEGORY_LABELS[cat]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "ml-auto flex items-center gap-1 px-2 py-0.5 rounded-full text-xs",
                      style: {
                        background: "oklch(1.0 0.0 0 / 0.08)",
                        color: "oklch(0.68 0.15 55)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-2.5 h-2.5 fill-current" }),
                        "4.8+"
                      ]
                    }
                  )
                ] }, cat)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex gap-6 pt-4 border-t",
                    style: { borderColor: "oklch(1.0 0.0 0 / 0.10)" },
                    children: [
                      { val: "500+", lbl: "Verified Coaches" },
                      { val: "12K+", lbl: "Active Learners" },
                      { val: "6", lbl: "Categories" }
                    ].map(({ val, lbl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-display font-bold text-xl",
                          style: { color: "oklch(0.97 0.01 260)" },
                          children: val
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs",
                          style: { color: "oklch(0.55 0.04 260)" },
                          children: lbl
                        }
                      )
                    ] }, lbl))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "relative z-10 flex items-center gap-2 text-xs",
                  style: { color: "oklch(0.45 0.03 260)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      BadgeCheck,
                      {
                        className: "w-4 h-4",
                        style: { color: "oklch(0.68 0.22 55)" }
                      }
                    ),
                    "Free to join • No credit card needed • Instant access"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-start justify-center px-6 py-10 bg-background overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-[520px] flex flex-col gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex lg:hidden items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Rocket, { className: "w-4 h-4 text-primary-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg text-foreground", children: "LiveCoach" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { step, total: 2 }),
            step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setStep(1),
                className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors",
                "data-ocid": "register.back_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
                  "Back"
                ]
              }
            )
          ] }),
          step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col gap-6",
              "data-ocid": "register.step1_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground tracking-tight", children: "Create your account" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1.5", children: "How would you like to use LiveCoach?" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: ROLE_OPTIONS.map(
                  ({
                    value,
                    label,
                    sublabel,
                    description,
                    icon: Icon,
                    benefits
                  }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleRoleSelect(value),
                      "data-ocid": `register.role_${value}`,
                      className: "flex flex-col gap-4 p-5 rounded-2xl border-2 border-border hover:border-primary/60 hover:shadow-elevated transition-premium text-left group bg-card",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary/15 flex items-center justify-center transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-primary" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: sublabel })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: label }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: description })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-1.5", children: benefits.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "li",
                          {
                            className: "flex items-center gap-2 text-xs text-muted-foreground",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-primary flex-shrink-0" }),
                              b
                            ]
                          },
                          b
                        )) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-2 border-t border-border", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary", children: "Get started" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary", children: "→" })
                        ] })
                      ]
                    },
                    value
                  )
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-4 justify-center", children: [
                  { icon: Users, text: "12,000+ active learners" },
                  { icon: BookOpen, text: "6 expert categories" },
                  { icon: Star, text: "4.9 avg. rating" }
                ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-1.5 text-xs text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5 text-primary" }),
                      text
                    ]
                  },
                  text
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground", children: [
                  "Already have an account?",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/login",
                      className: "text-primary font-semibold hover:underline",
                      "data-ocid": "register.login_link",
                      children: "Sign in"
                    }
                  )
                ] })
              ]
            }
          ),
          step === 2 && role && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col gap-5",
              "data-ocid": "register.step2_section",
              children: [
                !isAuthenticated && loginStatus !== "logging-in" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 p-5 rounded-2xl bg-muted/40 border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-5 h-5 text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: "Connect your identity first" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Required to create a secure account" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      onClick: login,
                      className: "w-full h-11 gap-2 font-semibold rounded-xl",
                      "data-ocid": "register.ii_connect_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-4 h-4" }),
                        "Connect with Internet Identity"
                      ]
                    }
                  )
                ] }),
                loginStatus === "logging-in" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-4 rounded-xl bg-muted/40 border border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Connecting to Internet Identity…" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center", children: role === "student" ? /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-5 h-5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground tracking-tight", children: role === "student" ? "Student Registration" : "Coach Registration" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: role === "student" ? "Tell us about yourself to personalize your experience" : "Set up your coaching profile to start earning" })
                  ] })
                ] }),
                role === "student" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StudentForm,
                  {
                    onSubmit: handleStudentSubmit,
                    isSubmitting: isFormLoading
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  InstructorForm,
                  {
                    onSubmit: handleCoachSubmit,
                    isSubmitting: isFormLoading
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground", children: [
                  "Already have an account?",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/login",
                      className: "text-primary font-semibold hover:underline",
                      "data-ocid": "register.step2.login_link",
                      children: "Sign in"
                    }
                  )
                ] })
              ]
            }
          )
        ] }) })
      ]
    }
  );
}
export {
  RegisterPage as default
};
