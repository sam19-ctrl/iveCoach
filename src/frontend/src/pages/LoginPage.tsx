import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BadgeCheck,
  Fingerprint,
  Loader2,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const TESTIMONIALS = [
  {
    quote:
      "LiveCoach helped me crack JEE Advanced. Rajesh sir's sessions were priceless!",
    name: "Aryan Mehta",
    role: "IIT Delhi, 2024 Batch",
    rating: 5,
  },
  {
    quote:
      "Found an amazing yoga teacher in 10 minutes. My back pain is gone after 2 months!",
    name: "Priya Agarwal",
    role: "Verified Student",
    rating: 5,
  },
  {
    quote:
      "Booked my first cricket coaching session seamlessly. The platform is world-class.",
    name: "Rohan Singh",
    role: "U-19 Cricket Aspirant",
    rating: 5,
  },
];

const STATS = [
  { value: "12,000+", label: "Active Students", icon: Users },
  { value: "500+", label: "Verified Coaches", icon: Trophy },
  { value: "4.9★", label: "Avg. Rating", icon: Star },
];

export default function LoginPage() {
  const {
    login,
    isLoading,
    loginStatus,
    isAuthenticated,
    isRegistered,
    profileLoading,
  } = useAuth();
  const navigate = useNavigate();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [loginInitiated, setLoginInitiated] = useState(false);

  // Redirect after successful login
  useEffect(() => {
    if (!loginInitiated) return;
    if (!isAuthenticated) return;
    // Wait for profile check to finish
    if (profileLoading) return;

    if (isRegistered === false) {
      // Not registered yet — go to registration
      void navigate({ to: "/register" });
    } else if (isRegistered === true) {
      // Already registered — go home
      void navigate({ to: "/" });
    }
  }, [loginInitiated, isAuthenticated, isRegistered, profileLoading, navigate]);

  const handleLogin = () => {
    setLoginInitiated(true);
    try {
      login();
    } catch {
      toast.error("Login failed. Please try again.");
    }
  };

  const handleBrowse = () => {
    void navigate({ to: "/browse" });
  };

  const showSpinner = isLoading && loginInitiated;

  return (
    <div className="min-h-screen flex overflow-hidden" data-ocid="login.page">
      {/* ── Left panel ── */}
      <div
        className="hidden lg:flex lg:w-[52%] relative flex-col justify-between p-12 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.18 270) 0%, oklch(0.28 0.20 255) 40%, oklch(0.18 0.16 280) 100%)",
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
          className="absolute top-[-80px] right-[-80px] w-[360px] h-[360px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.68 0.22 55) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-[-60px] left-[-60px] w-[280px] h-[280px] rounded-full opacity-8"
          style={{
            background:
              "radial-gradient(circle, oklch(0.55 0.18 260) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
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

        {/* Hero copy */}
        <div className="relative z-10 flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold w-fit"
              style={{
                background: "oklch(0.68 0.22 55 / 0.15)",
                color: "oklch(0.88 0.16 55)",
                border: "1px solid oklch(0.68 0.22 55 / 0.3)",
              }}
            >
              <Sparkles className="w-3 h-3" />
              India's Premier Coaching Platform
            </div>
            <h1
              className="font-display font-bold text-5xl leading-[1.1] tracking-tight"
              style={{ color: "oklch(0.97 0.01 260)" }}
            >
              Transform Your
              <br />
              <span style={{ color: "oklch(0.82 0.20 55)" }}>Learning</span>
              <br />
              Journey
            </h1>
            <p
              className="text-base leading-relaxed max-w-xs"
              style={{ color: "oklch(0.70 0.06 260)" }}
            >
              Connect with 500+ verified coaches across academics, sports,
              dance, yoga, and music. Real sessions, real results.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {STATS.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="flex flex-col gap-1.5 p-3 rounded-xl"
                style={{
                  background: "oklch(1.0 0.0 0 / 0.06)",
                  border: "1px solid oklch(1.0 0.0 0 / 0.12)",
                }}
              >
                <Icon
                  className="w-4 h-4"
                  style={{ color: "oklch(0.82 0.20 55)" }}
                />
                <span
                  className="font-display font-bold text-lg"
                  style={{ color: "oklch(0.97 0.01 260)" }}
                >
                  {value}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "oklch(0.60 0.05 260)" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Testimonial cards */}
          <div className="flex flex-col gap-3">
            <div
              className="p-4 rounded-2xl"
              style={{
                background: "oklch(1.0 0.0 0 / 0.08)",
                border: "1px solid oklch(1.0 0.0 0 / 0.14)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div className="flex gap-1 mb-2">
                {Array.from({
                  length: TESTIMONIALS[activeTestimonial].rating,
                }).map((_, s) => (
                  <Star
                    // biome-ignore lint/suspicious/noArrayIndexKey: static star rating count
                    key={s}
                    className="w-3.5 h-3.5 fill-current"
                    style={{ color: "oklch(0.82 0.20 55)" }}
                  />
                ))}
              </div>
              <p
                className="text-sm leading-relaxed mb-3 italic"
                style={{ color: "oklch(0.82 0.06 260)" }}
              >
                &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: "oklch(0.68 0.22 55)",
                    color: "oklch(0.15 0.01 55)",
                  }}
                >
                  {TESTIMONIALS[activeTestimonial].name[0]}
                </div>
                <div>
                  <p
                    className="text-xs font-semibold"
                    style={{ color: "oklch(0.90 0.01 260)" }}
                  >
                    {TESTIMONIALS[activeTestimonial].name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.58 0.04 260)" }}
                  >
                    {TESTIMONIALS[activeTestimonial].role}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setActiveTestimonial(i)}
                  className="w-1.5 h-1.5 rounded-full transition-smooth"
                  style={{
                    background:
                      i === activeTestimonial
                        ? "oklch(0.82 0.20 55)"
                        : "oklch(1.0 0.0 0 / 0.25)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div
          className="relative z-10 flex items-center gap-2 text-xs"
          style={{ color: "oklch(0.50 0.04 260)" }}
        >
          <ShieldCheck
            className="w-4 h-4"
            style={{ color: "oklch(0.68 0.22 55)" }}
          />
          All instructors verified &bull; Secure payments &bull; Cancel anytime
        </div>
      </div>

      {/* ── Right panel ── */}
      <div className="flex-1 flex items-center justify-center px-6 py-10 bg-background overflow-y-auto">
        <div className="w-full max-w-[420px] flex flex-col gap-8">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Rocket className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              LiveCoach
            </span>
          </div>

          {/* Heading */}
          <div className="flex flex-col gap-1.5">
            <h2 className="font-display font-bold text-3xl text-foreground tracking-tight">
              Welcome back
            </h2>
            <p className="text-muted-foreground text-sm">
              Sign in to continue your learning journey
            </p>
          </div>

          {/* Internet Identity CTA */}
          <div className="flex flex-col gap-3">
            <Button
              className="w-full h-12 text-base font-semibold gap-2.5 rounded-xl shadow-elevated hover:scale-[1.01] transition-premium"
              onClick={handleLogin}
              disabled={showSpinner}
              data-ocid="login.ii_button"
            >
              {showSpinner ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Fingerprint className="w-5 h-5" />
              )}
              {showSpinner
                ? profileLoading
                  ? "Loading your profile…"
                  : loginStatus === "logging-in"
                    ? "Connecting to Internet Identity…"
                    : "Verifying…"
                : "Sign In with Internet Identity"}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Decentralized &bull; No passwords stored &bull; Instant access
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground font-medium px-1">
              or continue as guest
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Guest option */}
          <Button
            variant="outline"
            className="w-full h-11 font-semibold rounded-xl hover:bg-primary/5 hover:border-primary transition-premium"
            onClick={handleBrowse}
            data-ocid="login.browse_button"
          >
            Browse Coaches Without Signing In
          </Button>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: ShieldCheck, text: "Secure &amp; Private" },
              { icon: BadgeCheck, text: "Verified Coaches" },
              { icon: Sparkles, text: "Instant Booking" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-muted/50 border border-border"
              >
                <Icon className="w-4 h-4 text-primary" />
                <span
                  className="text-[10px] text-muted-foreground text-center font-medium leading-tight"
                  // biome-ignore lint/security/noDangerouslySetInnerHtml: static safe HTML
                  dangerouslySetInnerHTML={{ __html: text }}
                />
              </div>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="text-primary font-semibold hover:underline"
              data-ocid="login.register_link"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
