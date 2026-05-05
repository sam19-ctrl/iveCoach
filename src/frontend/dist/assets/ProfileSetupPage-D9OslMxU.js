import { u as useAuth, a as useNavigate, r as reactExports, j as jsxRuntimeExports, Z as Zap, B as Button, b as cn, d as ue, U as UserRole } from "./index-CD_fkJFy.js";
import { I as Input } from "./input-BPxw0kpn.js";
import { L as Label } from "./label-BxAzD1QG.js";
import { T as Textarea } from "./textarea-Dmzv_uqs.js";
import { A as ALL_CATEGORIES, C as CATEGORY_LABELS } from "./types-DQ34FOzX.js";
import { L as LoaderCircle } from "./loader-circle-CjHD-mLd.js";
function ProfileSetupPage() {
  const { isAuthenticated, login, actor, setUserProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [bio, setBio] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("");
  const [location, setLocation] = reactExports.useState("");
  const [sessionModes, setSessionModes] = reactExports.useState(["online"]);
  const [isPending, setIsPending] = reactExports.useState(false);
  function toggleSessionMode(m) {
    setSessionModes(
      (prev) => prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    );
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !bio || !category || !location) {
      ue.error("Please fill in all required fields");
      return;
    }
    if (!actor) {
      ue.error("Not connected to backend. Please try again.");
      return;
    }
    setIsPending(true);
    try {
      const result = await actor.signUp(
        name,
        email,
        UserRole.tutor,
        bio,
        null,
        location
      );
      if (result.__kind__ === "ok") {
        setUserProfile(result.ok);
        ue.success("Profile saved! Awaiting verification.");
        void navigate({ to: "/" });
      } else {
        ue.error(result.err ?? "Failed to save profile.");
      }
    } catch (err) {
      console.error("ProfileSetup error:", err);
      ue.error("Failed to save profile. Please try again.");
    } finally {
      setIsPending(false);
    }
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-xl mx-auto px-4 py-24 text-center",
        "data-ocid": "profile_setup.auth_required",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-8 h-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Create Your Profile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Login first to set up your expert profile." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: login,
              "data-ocid": "profile_setup.login_button",
              className: "gap-2",
              children: "Login with Internet Identity"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-2xl mx-auto px-4 sm:px-6 py-10",
      "data-ocid": "profile_setup.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl text-foreground mb-1", children: "Expert Profile Setup" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Fill in your details to start receiving bookings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ps-name", children: "Full Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "ps-name",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  placeholder: "Dr. Priya Sharma",
                  required: true,
                  "data-ocid": "profile_setup.name_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ps-email", children: "Email *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "ps-email",
                  type: "email",
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  placeholder: "you@example.com",
                  required: true,
                  "data-ocid": "profile_setup.email_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ps-bio", children: "Bio *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "ps-bio",
                value: bio,
                onChange: (e) => setBio(e.target.value),
                placeholder: "Tell students about your experience, credentials, and teaching style...",
                rows: 4,
                required: true,
                "data-ocid": "profile_setup.bio_textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Category *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex flex-wrap gap-2",
                "data-ocid": "profile_setup.category_selector",
                children: ALL_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setCategory(cat),
                    "data-ocid": `profile_setup.category.${cat}`,
                    className: cn(
                      "px-3 py-1.5 rounded-full text-sm border transition-smooth",
                      category === cat ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border text-muted-foreground hover:border-foreground/30"
                    ),
                    children: CATEGORY_LABELS[cat]
                  },
                  cat
                ))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ps-location", children: "Location *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "ps-location",
                value: location,
                onChange: (e) => setLocation(e.target.value),
                placeholder: "Delhi",
                required: true,
                "data-ocid": "profile_setup.location_input"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Available For *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: ["online", "offline"].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => toggleSessionMode(m),
                "data-ocid": `profile_setup.session_mode.${m}`,
                className: cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-smooth",
                  sessionModes.includes(m) ? "bg-primary/10 border-primary text-primary" : "bg-background border-border text-muted-foreground"
                ),
                children: m === "online" ? "Online Live" : "Home Visit"
              },
              m
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              size: "lg",
              disabled: isPending,
              className: "font-semibold",
              "data-ocid": "profile_setup.submit_button",
              children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin mr-2" }),
                "Saving..."
              ] }) : "Submit for Verification"
            }
          )
        ] })
      ]
    }
  );
}
export {
  ProfileSetupPage as default
};
