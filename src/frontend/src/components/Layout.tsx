import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, Twitter, Youtube, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { toast } from "sonner";
import { NavBar } from "./NavBar";

interface LayoutProps {
  children: ReactNode;
}

const FOOTER_COLS = [
  {
    title: "About LiveCoach",
    links: [
      { label: "Our Story", href: "#" },
      { label: "How It Works", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press & Media", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "For Students",
    links: [
      { label: "Find a Tutor", href: "/browse" },
      { label: "Find a Coach", href: "/browse" },
      { label: "Pricing", href: "#" },
      { label: "My Sessions", href: "/my-sessions" },
      { label: "Help Centre", href: "#" },
    ],
  },
  {
    title: "For Coaches",
    links: [
      { label: "Become a Coach", href: "/register" },
      { label: "Coach Dashboard", href: "/coach-dashboard" },
      { label: "Verification Process", href: "#" },
      { label: "Earnings & Payouts", href: "#" },
      { label: "Coach Resources", href: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact Us", href: "#" },
      { label: "Community Forum", href: "#" },
      { label: "Partner With Us", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

const SOCIALS = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Mail, label: "Email", href: "#" },
];

export function Layout({ children }: LayoutProps) {
  const [email, setEmail] = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("You're subscribed! Welcome to LiveCoach updates.");
    setEmail("");
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <NavBar />
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border" data-ocid="footer">
        {/* Main footer columns */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand column */}
            <div className="lg:col-span-1 flex flex-col gap-4">
              <Link to="/" className="flex items-center gap-2 group w-fit">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Zap
                    className="w-4 h-4 text-primary-foreground"
                    strokeWidth={2.5}
                  />
                </div>
                <span className="font-display font-bold text-lg text-foreground">
                  Live<span className="text-primary">Coach</span>
                </span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                India&apos;s premium coaching marketplace. Verified experts
                across academics, sports, dance, yoga, music &amp; fitness.
              </p>
              <div className="flex items-center gap-2 mt-1">
                {SOCIALS.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-8 h-8 rounded-full bg-muted hover:bg-primary/10 hover:text-primary flex items-center justify-center text-muted-foreground transition-smooth"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {FOOTER_COLS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h3 className="font-display font-semibold text-sm text-foreground">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link
                          to={link.href as "/"}
                          className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {/* Newsletter */}
            <div className="flex flex-col gap-3">
              <h3 className="font-display font-semibold text-sm text-foreground">
                Stay Updated
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Get tips, session offers &amp; expert spotlights in your inbox.
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-ocid="footer.newsletter_input"
                  className="h-9 w-full rounded-lg border border-border bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <button
                  type="submit"
                  data-ocid="footer.newsletter_submit"
                  className="h-9 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-smooth"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <Separator />

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} LiveCoach. All rights reserved.
          </span>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
