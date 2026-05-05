import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronDown,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Settings,
  Shield,
  User,
  UserPlus,
  X,
  Zap,
} from "lucide-react";
import { useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Browse Experts", to: "/browse" as const, anchor: null },
  { label: "How It Works", to: "/" as const, anchor: "how-it-works" },
  { label: "Categories", to: "/" as const, anchor: "categories" },
];

export function NavBar() {
  const { isAuthenticated, isLoading, login, logout, principalText, isAdmin } =
    useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const navigate = useNavigate();
  const pathname = router.state.location.pathname;

  function handleNavClick(
    e: React.MouseEvent,
    to: string,
    anchor: string | null,
  ) {
    if (!anchor) return; // normal link behaviour
    e.preventDefault();
    const scrollToAnchor = () => {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };
    if (pathname === "/" || pathname === to) {
      scrollToAnchor();
    } else {
      navigate({ to: "/" }).then(() => {
        setTimeout(scrollToAnchor, 80);
      });
    }
  }

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle"
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            data-ocid="navbar.logo_link"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-subtle group-hover:shadow-elevated transition-smooth">
              <Zap
                className="w-4.5 h-4.5 text-primary-foreground"
                strokeWidth={2.5}
              />
            </div>
            <span className="font-display font-bold text-xl text-foreground tracking-tight">
              Live<span className="text-primary">Coach</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={(e) => handleNavClick(e, link.to, link.anchor)}
                data-ocid={`navbar.${link.label.toLowerCase().replace(/ /g, "_")}_link`}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                  pathname === link.to
                    ? "text-primary bg-primary/8"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions — desktop */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((o) => !o)}
                  data-ocid="navbar.user_menu_button"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-smooth text-sm font-medium text-foreground"
                >
                  <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="max-w-[80px] truncate text-xs">
                    {principalText?.slice(0, 8)}…
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-muted-foreground transition-smooth ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {dropdownOpen && (
                  <div
                    className="absolute right-0 top-full mt-1.5 w-52 bg-card border border-border rounded-xl shadow-elevated py-1.5 z-50"
                    data-ocid="navbar.user_dropdown"
                  >
                    <Link
                      to="/my-sessions"
                      onClick={() => setDropdownOpen(false)}
                      data-ocid="navbar.my_sessions_link"
                      className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-foreground hover:bg-muted transition-smooth"
                    >
                      <BookOpen className="w-4 h-4 text-primary" /> My Sessions
                    </Link>
                    <Link
                      to="/coach-dashboard"
                      onClick={() => setDropdownOpen(false)}
                      data-ocid="navbar.coach_dashboard_link"
                      className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-foreground hover:bg-muted transition-smooth"
                    >
                      <LayoutDashboard className="w-4 h-4 text-primary" /> Coach
                      Dashboard
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setDropdownOpen(false)}
                        data-ocid="navbar.admin_link"
                        className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-foreground hover:bg-muted transition-smooth"
                      >
                        <Shield className="w-4 h-4 text-primary" /> Admin Panel
                      </Link>
                    )}
                    <Link
                      to="/profile/setup"
                      onClick={() => setDropdownOpen(false)}
                      data-ocid="navbar.settings_link"
                      className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-foreground hover:bg-muted transition-smooth"
                    >
                      <Settings className="w-4 h-4 text-muted-foreground" />{" "}
                      Settings
                    </Link>
                    <div className="border-t border-border my-1" />
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setDropdownOpen(false);
                      }}
                      data-ocid="navbar.logout_button"
                      className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-sm text-destructive hover:bg-destructive/5 transition-smooth"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" data-ocid="navbar.login_link">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-1.5"
                    disabled={isLoading}
                  >
                    <LogIn className="w-4 h-4" />
                    {isLoading ? "Connecting…" : "Login"}
                  </Button>
                </Link>
                <Link to="/register" data-ocid="navbar.register_link">
                  <Button size="sm" className="gap-1.5">
                    <UserPlus className="w-4 h-4" />
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            data-ocid="navbar.mobile_menu_toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={(e) => {
                handleNavClick(e, link.to, link.anchor);
                setMenuOpen(false);
              }}
              data-ocid={`navbar.mobile_${link.label.toLowerCase().replace(/ /g, "_")}_link`}
              className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-smooth"
            >
              {link.label}
            </Link>
          ))}
          <div className="border-t border-border my-2" />
          {isAuthenticated ? (
            <>
              <Link
                to="/my-sessions"
                onClick={() => setMenuOpen(false)}
                data-ocid="navbar.mobile_sessions_link"
                className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm text-foreground hover:bg-muted"
              >
                <BookOpen className="w-4 h-4" /> My Sessions
              </Link>
              <Link
                to="/coach-dashboard"
                onClick={() => setMenuOpen(false)}
                data-ocid="navbar.mobile_dashboard_link"
                className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm text-foreground hover:bg-muted"
              >
                <LayoutDashboard className="w-4 h-4" /> Coach Dashboard
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-sm text-destructive hover:bg-destructive/5 w-full"
                data-ocid="navbar.mobile_logout_button"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-2">
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => {
                  login();
                  setMenuOpen(false);
                }}
                disabled={isLoading}
                data-ocid="navbar.mobile_login_button"
              >
                <LogIn className="w-4 h-4" />
                {isLoading ? "Connecting…" : "Login"}
              </Button>
              <Link to="/register" onClick={() => setMenuOpen(false)}>
                <Button
                  className="w-full gap-2"
                  data-ocid="navbar.mobile_register_button"
                >
                  <GraduationCap className="w-4 h-4" /> Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
