import { UserRole } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { ALL_CATEGORIES, CATEGORY_ICONS, CATEGORY_LABELS } from "@/types";
import type { InstructorCategory } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Check,
  Fingerprint,
  GraduationCap,
  Loader2,
  MapPin,
  Rocket,
  Shield,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Step = 1 | 2;
type Role = "student" | "instructor";

const ROLE_OPTIONS = [
  {
    value: "student" as Role,
    label: "I want to Learn",
    sublabel: "Student",
    description: "Access 500+ verified coaches across all disciplines",
    icon: GraduationCap,
    benefits: [
      "Book sessions instantly",
      "Online & offline sessions",
      "Verified expert coaches",
      "Flexible scheduling",
    ],
  },
  {
    value: "instructor" as Role,
    label: "I want to Teach / Coach",
    sublabel: "Tutor / Coach",
    description: "Earn by sharing your expertise with thousands of learners",
    icon: Zap,
    benefits: [
      "Set your own rates",
      "Flexible hours",
      "Reach 12,000+ students",
      "Verified badge on profile",
    ],
  },
];

function StepIndicator({ step, total }: { step: Step; total: number }) {
  return (
    <div
      className="flex items-center gap-2"
      aria-label={`Step ${step} of ${total}`}
    >
      {Array.from({ length: total }).map((_, i) => {
        const num = i + 1;
        const done = num < step;
        const active = num === step;
        return (
          <div key={num} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-smooth ${
                done
                  ? "bg-primary text-primary-foreground"
                  : active
                    ? "bg-primary text-primary-foreground shadow-subtle ring-2 ring-primary/30"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {done ? <Check className="w-3.5 h-3.5" /> : num}
            </div>
            {num < total && (
              <div
                className={`h-0.5 w-12 rounded-full transition-smooth ${
                  done ? "bg-primary" : "bg-border"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// Student registration form
function StudentForm({
  onSubmit,
  isSubmitting,
}: {
  onSubmit: (data: {
    name: string;
    email: string;
    phone: string;
    city: string;
  }) => void;
  isSubmitting: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email))
      e.email = "Enter a valid email";
    if (!phone.trim()) e.phone = "Phone number is required";
    if (!city.trim()) e.city = "City is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) onSubmit({ name, email, phone, city });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="s-name" className="font-medium text-sm">
          Full Name *
        </Label>
        <Input
          id="s-name"
          placeholder="e.g. Priya Sharma"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: "" }));
          }}
          className={`h-11 rounded-xl ${errors.name ? "border-destructive" : ""}`}
          data-ocid="register.student.name_input"
        />
        {errors.name && (
          <p
            className="text-xs text-destructive"
            data-ocid="register.student.name_field_error"
          >
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="s-email" className="font-medium text-sm">
            Email *
          </Label>
          <Input
            id="s-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            }}
            className={`h-11 rounded-xl ${errors.email ? "border-destructive" : ""}`}
            data-ocid="register.student.email_input"
          />
          {errors.email && (
            <p
              className="text-xs text-destructive"
              data-ocid="register.student.email_field_error"
            >
              {errors.email}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="s-phone" className="font-medium text-sm">
            Phone *
          </Label>
          <Input
            id="s-phone"
            type="tel"
            placeholder="e.g. 9876543210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
            }}
            className={`h-11 rounded-xl ${errors.phone ? "border-destructive" : ""}`}
            data-ocid="register.student.phone_input"
          />
          {errors.phone && (
            <p
              className="text-xs text-destructive"
              data-ocid="register.student.phone_field_error"
            >
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="s-city" className="font-medium text-sm">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> City *
          </span>
        </Label>
        <Input
          id="s-city"
          placeholder="e.g. Mumbai, Delhi, Bangalore"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            if (errors.city) setErrors((p) => ({ ...p, city: "" }));
          }}
          className={`h-11 rounded-xl ${errors.city ? "border-destructive" : ""}`}
          data-ocid="register.student.city_input"
        />
        {errors.city && (
          <p
            className="text-xs text-destructive"
            data-ocid="register.student.city_field_error"
          >
            {errors.city}
          </p>
        )}
      </div>

      <Button
        className="w-full h-12 text-base font-semibold gap-2.5 rounded-xl shadow-elevated hover:scale-[1.01] transition-premium mt-2"
        disabled={isSubmitting}
        data-ocid="register.student.submit_button"
        type="submit"
      >
        {isSubmitting ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <Fingerprint className="w-5 h-5" />
        )}
        {isSubmitting ? "Creating your account…" : "Complete Registration"}
      </Button>
    </form>
  );
}

// Instructor registration form
function InstructorForm({
  onSubmit,
  isSubmitting,
}: {
  onSubmit: (data: {
    name: string;
    email: string;
    bio: string;
    city: string;
    category: InstructorCategory | null;
  }) => void;
  isSubmitting: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [category, setCategory] = useState<InstructorCategory | null>(null);
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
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

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) onSubmit({ name, email, bio, city, category });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="i-name" className="font-medium text-sm">
          Full Name *
        </Label>
        <Input
          id="i-name"
          placeholder="e.g. Karan Malhotra"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: "" }));
          }}
          className={`h-11 rounded-xl ${errors.name ? "border-destructive" : ""}`}
          data-ocid="register.coach.name_input"
        />
        {errors.name && (
          <p
            className="text-xs text-destructive"
            data-ocid="register.coach.name_field_error"
          >
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="i-email" className="font-medium text-sm">
          Email *
        </Label>
        <Input
          id="i-email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((p) => ({ ...p, email: "" }));
          }}
          className={`h-11 rounded-xl ${errors.email ? "border-destructive" : ""}`}
          data-ocid="register.coach.email_input"
        />
        {errors.email && (
          <p
            className="text-xs text-destructive"
            data-ocid="register.coach.email_field_error"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="i-bio" className="font-medium text-sm">
          Professional Bio *
        </Label>
        <Textarea
          id="i-bio"
          placeholder="Describe your expertise, certifications and teaching approach (min 40 chars)..."
          value={bio}
          onChange={(e) => {
            setBio(e.target.value);
            if (errors.bio) setErrors((p) => ({ ...p, bio: "" }));
          }}
          rows={3}
          className={`rounded-xl resize-none ${errors.bio ? "border-destructive" : ""}`}
          data-ocid="register.coach.bio_textarea"
        />
        <div className="flex justify-between">
          {errors.bio && (
            <p
              className="text-xs text-destructive"
              data-ocid="register.coach.bio_field_error"
            >
              {errors.bio}
            </p>
          )}
          <span className="text-xs text-muted-foreground ml-auto">
            {bio.length} chars
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label className="font-medium text-sm">Expertise Category *</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                if (errors.category) setErrors((p) => ({ ...p, category: "" }));
              }}
              data-ocid={`register.coach.category_${cat}`}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-smooth ${
                category === cat
                  ? "border-primary bg-primary/8 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:bg-muted"
              }`}
            >
              <span>{CATEGORY_ICONS[cat]}</span>
              <span className="truncate">{CATEGORY_LABELS[cat]}</span>
            </button>
          ))}
        </div>
        {errors.category && (
          <p
            className="text-xs text-destructive"
            data-ocid="register.coach.category_field_error"
          >
            {errors.category}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="i-city" className="font-medium text-sm">
          City *
        </Label>
        <Input
          id="i-city"
          placeholder="e.g. Delhi"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            if (errors.city) setErrors((p) => ({ ...p, city: "" }));
          }}
          className={`h-11 rounded-xl ${errors.city ? "border-destructive" : ""}`}
          data-ocid="register.coach.city_input"
        />
        {errors.city && (
          <p
            className="text-xs text-destructive"
            data-ocid="register.coach.city_field_error"
          >
            {errors.city}
          </p>
        )}
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/8 border border-accent/20">
        <Shield className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-xs font-semibold text-foreground">
            Credential Verification
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            After sign-up, upload your degree/certification. Our team reviews
            within 24 hours.
          </p>
        </div>
      </div>

      <Button
        className="w-full h-12 text-base font-semibold gap-2.5 rounded-xl shadow-elevated hover:scale-[1.01] transition-premium"
        disabled={isSubmitting}
        data-ocid="register.coach.submit_button"
        type="submit"
      >
        {isSubmitting ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <Fingerprint className="w-5 h-5" />
        )}
        {isSubmitting ? "Creating your account…" : "Sign Up as Coach"}
      </Button>
    </form>
  );
}

export default function RegisterPage() {
  const {
    login,
    isLoading,
    loginStatus,
    isAuthenticated,
    actor,
    setUserProfile,
  } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [role, setRole] = useState<Role | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If not authenticated yet, trigger II login when user submits the form
  // If already authenticated, skip II step and show form directly
  useEffect(() => {
    if (isAuthenticated && step === 1 && role !== null) {
      setStep(2);
    }
  }, [isAuthenticated, step, role]);

  const handleRoleSelect = (r: Role) => {
    setRole(r);
    if (isAuthenticated) {
      setStep(2);
    } else {
      // Login first, then advance
      setStep(2);
    }
  };

  const doSignUp = async (
    data: {
      name: string;
      email: string;
      bio?: string;
      phone?: string;
      city?: string;
    },
    userRole: UserRole,
  ) => {
    if (!actor) {
      toast.error("Not connected to backend. Please try again.");
      return;
    }
    setIsSubmitting(true);
    try {
      // Ensure authenticated
      if (!isAuthenticated) {
        toast.error("Please sign in with Internet Identity first.");
        setIsSubmitting(false);
        return;
      }
      const result = await actor.signUp(
        data.name,
        data.email,
        userRole,
        data.bio ?? null,
        data.phone ?? null,
        data.city ?? null,
      );
      if (result.__kind__ === "ok") {
        setUserProfile(result.ok);
        toast.success("Account created successfully! Welcome to LiveCoach.");
        void navigate({ to: "/" });
      } else {
        toast.error(result.err ?? "Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("signUp error:", err);
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStudentSubmit = async (data: {
    name: string;
    email: string;
    phone: string;
    city: string;
  }) => {
    if (!isAuthenticated) {
      // Need to login first
      login();
      // Store pending data and wait — handled by a separate effect if needed
      // For now, show a prompt
      toast.info(
        "Please complete Internet Identity sign-in first, then fill in your details.",
      );
      return;
    }
    await doSignUp(
      {
        name: data.name,
        email: data.email,
        phone: data.phone,
        city: data.city,
      },
      UserRole.student,
    );
  };

  const handleCoachSubmit = async (data: {
    name: string;
    email: string;
    bio: string;
    city: string;
    category: InstructorCategory | null;
  }) => {
    if (!isAuthenticated) {
      login();
      toast.info(
        "Please complete Internet Identity sign-in first, then fill in your details.",
      );
      return;
    }
    await doSignUp(
      { name: data.name, email: data.email, bio: data.bio, city: data.city },
      UserRole.tutor,
    );
  };

  const isFormLoading = isLoading || isSubmitting;

  return (
    <div
      className="min-h-screen flex overflow-hidden"
      data-ocid="register.page"
    >
      {/* ── Left Branding Panel ── */}
      <div
        className="hidden lg:flex lg:w-[42%] relative flex-col justify-between p-12 overflow-hidden"
        style={{
          background:
            "linear-gradient(150deg, oklch(0.22 0.18 270) 0%, oklch(0.28 0.20 255) 50%, oklch(0.18 0.16 280) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url('/assets/generated/auth-bg-pattern.dim_900x1200.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          className="absolute top-[-80px] right-[-80px] w-[300px] h-[300px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.68 0.22 55) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "oklch(0.68 0.22 55)" }}
          >
            <Rocket
              className="w-5 h-5"
              style={{ color: "oklch(0.15 0.01 55)" }}
            />
          </div>
          <span
            className="text-xl font-display font-bold tracking-tight"
            style={{ color: "oklch(0.98 0.005 260)" }}
          >
            LiveCoach
          </span>
        </div>

        {/* Copy */}
        <div className="relative z-10 flex flex-col gap-6">
          <h2
            className="font-display font-bold text-4xl leading-tight"
            style={{ color: "oklch(0.97 0.01 260)" }}
          >
            Join the
            <br />
            <span style={{ color: "oklch(0.82 0.20 55)" }}>Future of</span>
            <br />
            Learning
          </h2>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ color: "oklch(0.65 0.05 260)" }}
          >
            Whether you want to learn or teach, LiveCoach is India's most
            trusted platform connecting learners with world-class coaches.
          </p>
          <div className="flex flex-col gap-2">
            {ALL_CATEGORIES.map((cat) => (
              <div key={cat} className="flex items-center gap-3 py-2">
                <span className="text-lg">{CATEGORY_ICONS[cat]}</span>
                <span
                  className="text-sm font-medium"
                  style={{ color: "oklch(0.78 0.06 260)" }}
                >
                  {CATEGORY_LABELS[cat]}
                </span>
                <div
                  className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-full text-xs"
                  style={{
                    background: "oklch(1.0 0.0 0 / 0.08)",
                    color: "oklch(0.68 0.15 55)",
                  }}
                >
                  <Star className="w-2.5 h-2.5 fill-current" />
                  4.8+
                </div>
              </div>
            ))}
          </div>
          <div
            className="flex gap-6 pt-4 border-t"
            style={{ borderColor: "oklch(1.0 0.0 0 / 0.10)" }}
          >
            {[
              { val: "500+", lbl: "Verified Coaches" },
              { val: "12K+", lbl: "Active Learners" },
              { val: "6", lbl: "Categories" },
            ].map(({ val, lbl }) => (
              <div key={lbl} className="flex flex-col gap-0.5">
                <span
                  className="font-display font-bold text-xl"
                  style={{ color: "oklch(0.97 0.01 260)" }}
                >
                  {val}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "oklch(0.55 0.04 260)" }}
                >
                  {lbl}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative z-10 flex items-center gap-2 text-xs"
          style={{ color: "oklch(0.45 0.03 260)" }}
        >
          <BadgeCheck
            className="w-4 h-4"
            style={{ color: "oklch(0.68 0.22 55)" }}
          />
          Free to join &bull; No credit card needed &bull; Instant access
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div className="flex-1 flex items-start justify-center px-6 py-10 bg-background overflow-y-auto">
        <div className="w-full max-w-[520px] flex flex-col gap-6">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Rocket className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              LiveCoach
            </span>
          </div>

          {/* Step indicator */}
          <div className="flex items-center justify-between">
            <StepIndicator step={step} total={2} />
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="register.back_button"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            )}
          </div>

          {/* Step 1 — Role selection */}
          {step === 1 && (
            <div
              className="flex flex-col gap-6"
              data-ocid="register.step1_section"
            >
              <div>
                <h2 className="font-display font-bold text-3xl text-foreground tracking-tight">
                  Create your account
                </h2>
                <p className="text-muted-foreground text-sm mt-1.5">
                  How would you like to use LiveCoach?
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ROLE_OPTIONS.map(
                  ({
                    value,
                    label,
                    sublabel,
                    description,
                    icon: Icon,
                    benefits,
                  }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => handleRoleSelect(value)}
                      data-ocid={`register.role_${value}`}
                      className="flex flex-col gap-4 p-5 rounded-2xl border-2 border-border hover:border-primary/60 hover:shadow-elevated transition-premium text-left group bg-card"
                    >
                      <div className="flex items-start justify-between">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary/15 flex items-center justify-center transition-smooth">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {sublabel}
                        </Badge>
                      </div>
                      <div>
                        <p className="font-display font-bold text-base text-foreground">
                          {label}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                          {description}
                        </p>
                      </div>
                      <ul className="flex flex-col gap-1.5">
                        {benefits.map((b) => (
                          <li
                            key={b}
                            className="flex items-center gap-2 text-xs text-muted-foreground"
                          >
                            <Check className="w-3 h-3 text-primary flex-shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-2 pt-2 border-t border-border">
                        <span className="text-xs font-semibold text-primary">
                          Get started
                        </span>
                        <span className="text-xs text-primary">→</span>
                      </div>
                    </button>
                  ),
                )}
              </div>

              <div className="flex flex-wrap gap-4 justify-center">
                {[
                  { icon: Users, text: "12,000+ active learners" },
                  { icon: BookOpen, text: "6 expert categories" },
                  { icon: Star, text: "4.9 avg. rating" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    <Icon className="w-3.5 h-3.5 text-primary" />
                    {text}
                  </div>
                ))}
              </div>

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-primary font-semibold hover:underline"
                  data-ocid="register.login_link"
                >
                  Sign in
                </Link>
              </p>
            </div>
          )}

          {/* Step 2 — Registration form */}
          {step === 2 && role && (
            <div
              className="flex flex-col gap-5"
              data-ocid="register.step2_section"
            >
              {/* II auth gate */}
              {!isAuthenticated && loginStatus !== "logging-in" && (
                <div className="flex flex-col gap-3 p-5 rounded-2xl bg-muted/40 border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Fingerprint className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">
                        Connect your identity first
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Required to create a secure account
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={login}
                    className="w-full h-11 gap-2 font-semibold rounded-xl"
                    data-ocid="register.ii_connect_button"
                  >
                    <Fingerprint className="w-4 h-4" />
                    Connect with Internet Identity
                  </Button>
                </div>
              )}
              {loginStatus === "logging-in" && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/40 border border-border">
                  <Loader2 className="w-5 h-5 animate-spin text-primary" />
                  <span className="text-sm text-muted-foreground">
                    Connecting to Internet Identity…
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  {role === "student" ? (
                    <GraduationCap className="w-5 h-5 text-primary" />
                  ) : (
                    <Zap className="w-5 h-5 text-primary" />
                  )}
                </div>
                <div>
                  <h2 className="font-display font-bold text-2xl text-foreground tracking-tight">
                    {role === "student"
                      ? "Student Registration"
                      : "Coach Registration"}
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    {role === "student"
                      ? "Tell us about yourself to personalize your experience"
                      : "Set up your coaching profile to start earning"}
                  </p>
                </div>
              </div>

              {role === "student" ? (
                <StudentForm
                  onSubmit={handleStudentSubmit}
                  isSubmitting={isFormLoading}
                />
              ) : (
                <InstructorForm
                  onSubmit={handleCoachSubmit}
                  isSubmitting={isFormLoading}
                />
              )}

              <p className="text-center text-xs text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-primary font-semibold hover:underline"
                  data-ocid="register.step2.login_link"
                >
                  Sign in
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
