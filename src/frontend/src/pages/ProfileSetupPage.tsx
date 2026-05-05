import { UserRole } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { ALL_CATEGORIES, CATEGORY_LABELS } from "@/types";
import type { InstructorCategory, SessionMode } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function ProfileSetupPage() {
  const { isAuthenticated, login, actor, setUserProfile } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [category, setCategory] = useState<InstructorCategory | "">("");
  const [location, setLocation] = useState("");
  const [sessionModes, setSessionModes] = useState<SessionMode[]>(["online"]);
  const [isPending, setIsPending] = useState(false);

  function toggleSessionMode(m: SessionMode) {
    setSessionModes((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !bio || !category || !location) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (!actor) {
      toast.error("Not connected to backend. Please try again.");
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
        location,
      );
      if (result.__kind__ === "ok") {
        setUserProfile(result.ok);
        toast.success("Profile saved! Awaiting verification.");
        void navigate({ to: "/" });
      } else {
        toast.error(result.err ?? "Failed to save profile.");
      }
    } catch (err) {
      console.error("ProfileSetup error:", err);
      toast.error("Failed to save profile. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  if (!isAuthenticated) {
    return (
      <div
        className="max-w-xl mx-auto px-4 py-24 text-center"
        data-ocid="profile_setup.auth_required"
      >
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Zap className="w-8 h-8 text-primary" />
        </div>
        <h1 className="font-display font-bold text-2xl text-foreground mb-2">
          Create Your Profile
        </h1>
        <p className="text-muted-foreground mb-6">
          Login first to set up your expert profile.
        </p>
        <Button
          onClick={login}
          data-ocid="profile_setup.login_button"
          className="gap-2"
        >
          Login with Internet Identity
        </Button>
      </div>
    );
  }

  return (
    <div
      className="max-w-2xl mx-auto px-4 sm:px-6 py-10"
      data-ocid="profile_setup.page"
    >
      <h1 className="font-display font-bold text-3xl text-foreground mb-1">
        Expert Profile Setup
      </h1>
      <p className="text-muted-foreground mb-8">
        Fill in your details to start receiving bookings
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="ps-name">Full Name *</Label>
            <Input
              id="ps-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dr. Priya Sharma"
              required
              data-ocid="profile_setup.name_input"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="ps-email">Email *</Label>
            <Input
              id="ps-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              data-ocid="profile_setup.email_input"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="ps-bio">Bio *</Label>
          <Textarea
            id="ps-bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell students about your experience, credentials, and teaching style..."
            rows={4}
            required
            data-ocid="profile_setup.bio_textarea"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Category *</Label>
          <div
            className="flex flex-wrap gap-2"
            data-ocid="profile_setup.category_selector"
          >
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                data-ocid={`profile_setup.category.${cat}`}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm border transition-smooth",
                  category === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background border-border text-muted-foreground hover:border-foreground/30",
                )}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="ps-location">Location *</Label>
            <Input
              id="ps-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Delhi"
              required
              data-ocid="profile_setup.location_input"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label>Available For *</Label>
          <div className="flex gap-3">
            {(["online", "offline"] as SessionMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => toggleSessionMode(m)}
                data-ocid={`profile_setup.session_mode.${m}`}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-smooth",
                  sessionModes.includes(m)
                    ? "bg-primary/10 border-primary text-primary"
                    : "bg-background border-border text-muted-foreground",
                )}
              >
                {m === "online" ? "Online Live" : "Home Visit"}
              </button>
            ))}
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          className="font-semibold"
          data-ocid="profile_setup.submit_button"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
              Saving...
            </>
          ) : (
            "Submit for Verification"
          )}
        </Button>
      </form>
    </div>
  );
}
