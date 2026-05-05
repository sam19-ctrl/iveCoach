import { BadgeVerified } from "@/components/BadgeVerified";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { SAMPLE_INSTRUCTORS, useListInstructors } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import { ALL_CATEGORIES, CATEGORY_ICONS, CATEGORY_LABELS } from "@/types";
import type { InstructorCategory, InstructorProfile } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  FilterX,
  IndianRupee,
  LayoutGrid,
  MapPin,
  Monitor,
  Search,
  Shield,
  SlidersHorizontal,
  Star,
  Users,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";

type ModeFilter = "all" | "online" | "offline";
type SortOption =
  | "recommended"
  | "rating_desc"
  | "price_asc"
  | "price_desc"
  | "reviews_desc";

const SORT_LABELS: Record<SortOption, string> = {
  recommended: "Recommended",
  rating_desc: "Rating: High to Low",
  price_asc: "Price: Low to High",
  price_desc: "Price: High to Low",
  reviews_desc: "Most Reviews",
};

const MIN_PRICE = 0;
const MAX_PRICE = 5000;

export default function BrowsePage() {
  const [search, setSearch] = useState("");
  const [activeCategories, setActiveCategories] = useState<
    Set<InstructorCategory>
  >(new Set());
  const [modeFilter, setModeFilter] = useState<ModeFilter>("all");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    MIN_PRICE,
    MAX_PRICE,
  ]);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [sortOpen, setSortOpen] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  const { data: allInstructors, isLoading } = useListInstructors(undefined);
  const instructors = allInstructors ?? SAMPLE_INSTRUCTORS;

  // Category count map
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of ALL_CATEGORIES) {
      counts[cat] = SAMPLE_INSTRUCTORS.filter((i) => i.category === cat).length;
    }
    return counts;
  }, []);

  // Active category from pill (single-select pill = toggle in set)
  const activePillCategory =
    activeCategories.size === 1 ? [...activeCategories][0] : undefined;

  function toggleCategoryPill(cat: InstructorCategory) {
    setActiveCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else {
        next.clear();
        next.add(cat);
      }
      return next;
    });
  }

  function toggleCategoryCheckbox(cat: InstructorCategory) {
    setActiveCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }

  const filtered = useMemo(() => {
    let results = instructors;
    if (activeCategories.size > 0)
      results = results.filter((i) => activeCategories.has(i.category));
    if (verifiedOnly)
      results = results.filter((i) => i.verificationStatus === "verified");
    if (modeFilter === "online")
      results = results.filter((i) => i.supportsOnline);
    if (modeFilter === "offline")
      results = results.filter((i) => i.supportsOffline);
    if (minRating > 0) results = results.filter((i) => i.rating >= minRating);
    results = results.filter(
      (i) => i.hourlyRate >= priceRange[0] && i.hourlyRate <= priceRange[1],
    );
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q) ||
          i.specializations.some((s) => s.toLowerCase().includes(q)) ||
          i.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    // Sort
    const sorted = [...results];
    if (sortBy === "rating_desc") sorted.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "price_asc")
      sorted.sort((a, b) => a.hourlyRate - b.hourlyRate);
    else if (sortBy === "price_desc")
      sorted.sort((a, b) => b.hourlyRate - a.hourlyRate);
    else if (sortBy === "reviews_desc")
      sorted.sort((a, b) => b.reviewCount - a.reviewCount);
    else sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return sorted;
  }, [
    instructors,
    activeCategories,
    verifiedOnly,
    modeFilter,
    minRating,
    priceRange,
    search,
    sortBy,
  ]);

  const hasActiveFilters =
    !!search ||
    activeCategories.size > 0 ||
    modeFilter !== "all" ||
    verifiedOnly ||
    minRating > 0 ||
    priceRange[0] !== MIN_PRICE ||
    priceRange[1] !== MAX_PRICE;

  function clearFilters() {
    setSearch("");
    setActiveCategories(new Set());
    setModeFilter("all");
    setVerifiedOnly(false);
    setMinRating(0);
    setPriceRange([MIN_PRICE, MAX_PRICE]);
  }

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Category
        </p>
        <div className="space-y-2">
          {ALL_CATEGORIES.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={activeCategories.has(cat)}
                onChange={() => toggleCategoryCheckbox(cat)}
                className="w-4 h-4 rounded border-border accent-primary cursor-pointer"
                data-ocid={`filter.category.${cat}`}
              />
              <span className="flex items-center gap-1.5 text-sm text-foreground group-hover:text-primary transition-colors">
                <span>{CATEGORY_ICONS[cat]}</span>
                {CATEGORY_LABELS[cat]}
              </span>
              <span className="ml-auto text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full">
                {categoryCounts[cat]}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Session Mode */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Session Mode
        </p>
        <div className="flex flex-col gap-2">
          {(["all", "online", "offline"] as ModeFilter[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModeFilter(m)}
              data-ocid={`filter.mode.${m}`}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border transition-colors text-left",
                modeFilter === m
                  ? "bg-primary/10 border-primary text-primary"
                  : "bg-background border-border text-muted-foreground hover:bg-muted",
              )}
            >
              {m === "online" ? (
                <Monitor className="w-4 h-4" />
              ) : m === "offline" ? (
                <MapPin className="w-4 h-4" />
              ) : (
                <LayoutGrid className="w-4 h-4" />
              )}
              {m === "all"
                ? "All Modes"
                : m === "online"
                  ? "Online"
                  : "Offline / Home Visit"}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Price Range (₹/hr)
        </p>
        <div className="px-1">
          <Slider
            min={MIN_PRICE}
            max={MAX_PRICE}
            step={100}
            value={[priceRange[0], priceRange[1]]}
            onValueChange={(v) => setPriceRange([v[0], v[1]])}
            data-ocid="filter.price_range"
            className="mb-3"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span className="font-medium text-foreground">
              ₹{priceRange[0].toLocaleString()}
            </span>
            <span className="font-medium text-foreground">
              ₹{priceRange[1].toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Rating */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Minimum Rating
        </p>
        <div className="space-y-1.5">
          {[0, 3, 4, 4.5].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setMinRating(r)}
              data-ocid={`filter.rating.${r}`}
              className={cn(
                "flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-medium border transition-colors",
                minRating === r
                  ? "bg-primary/10 border-primary text-primary"
                  : "bg-background border-border text-muted-foreground hover:bg-muted",
              )}
            >
              {r === 0 ? (
                <span>Any Rating</span>
              ) : (
                <>
                  <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                  <span>{r}+ Stars</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Verified only */}
      <div className="flex items-center justify-between py-2 border-t border-border">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">
            Verified Only
          </span>
        </div>
        <Switch
          checked={verifiedOnly}
          onCheckedChange={setVerifiedOnly}
          data-ocid="filter.verified_toggle"
        />
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearFilters}
          data-ocid="filter.clear_button"
          className="flex items-center gap-2 w-full justify-center px-4 py-2 rounded-lg border-2 border-dashed border-muted-foreground/30 text-sm font-medium text-muted-foreground hover:border-primary hover:text-primary transition-colors"
        >
          <FilterX className="w-4 h-4" />
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background" data-ocid="browse.page">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/70">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v6h6v-6h-6zm6 6v6h6v-6h-6zm-12 0h6v6h-6v-6zm-6 0h-6v6h6v-6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/15 text-white/90 border border-white/20">
                <Users className="w-3.5 h-3.5" />
                {SAMPLE_INSTRUCTORS.length} Verified Experts
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-3">
              Browse Expert Coaches
              <span className="block text-accent">&amp; Tutors</span>
            </h1>
            <p className="text-white/75 text-base sm:text-lg max-w-xl leading-relaxed">
              Discover verified professionals across academics, sports, dance,
              yoga, music, and fitness — all in one place.
            </p>
            {/* Hero Search */}
            <div
              className="mt-6 relative max-w-xl"
              data-ocid="browse.hero_search"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none z-10" />
              <Input
                className="pl-11 pr-11 h-12 text-base bg-white/95 backdrop-blur border-0 shadow-xl text-foreground placeholder:text-muted-foreground rounded-xl"
                placeholder="Search by name, subject, or specialty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-ocid="browse.search_input"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors z-10"
                  onClick={() => setSearch("")}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
          {/* Stats strip */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {ALL_CATEGORIES.map((cat) => (
              <div
                key={cat}
                className="flex items-center gap-1.5 text-xs font-medium text-white/80"
              >
                <span>{CATEGORY_ICONS[cat]}</span>
                <span>
                  {categoryCounts[cat]} {CATEGORY_LABELS[cat]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="bg-card border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex gap-2 overflow-x-auto py-3"
            style={{ scrollbarWidth: "none" }}
            data-ocid="browse.category_pills"
          >
            <button
              type="button"
              onClick={() => setActiveCategories(new Set())}
              data-ocid="browse.category_pill.all"
              className={cn(
                "flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-smooth whitespace-nowrap",
                activeCategories.size === 0
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "bg-background border-border text-muted-foreground hover:border-primary/50 hover:text-primary",
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              All Experts
              <span
                className={cn(
                  "text-xs px-1.5 py-0.5 rounded-full font-medium",
                  activeCategories.size === 0
                    ? "bg-white/20 text-white"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {SAMPLE_INSTRUCTORS.length}
              </span>
            </button>
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategoryPill(cat)}
                data-ocid={`browse.category_pill.${cat}`}
                className={cn(
                  "flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-smooth whitespace-nowrap",
                  activePillCategory === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                    : "bg-background border-border text-muted-foreground hover:border-primary/50 hover:text-primary",
                )}
              >
                <span className="text-base leading-none">
                  {CATEGORY_ICONS[cat]}
                </span>
                {CATEGORY_LABELS[cat]}
                <span
                  className={cn(
                    "text-xs px-1.5 py-0.5 rounded-full font-medium",
                    activePillCategory === cat
                      ? "bg-white/20 text-white"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {categoryCounts[cat]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filter Sidebar desktop */}
          <aside
            className="hidden lg:block w-64 flex-shrink-0"
            data-ocid="browse.filter_sidebar"
          >
            <div className="bg-card border border-border rounded-xl p-5 sticky top-[61px]">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display font-semibold text-sm text-foreground flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-primary" />
                  Filters
                </h3>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-xs text-primary font-medium hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
              <FilterPanel />
            </div>
          </aside>

          {/* Results Area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden flex items-center gap-2"
                  onClick={() => setFilterDrawerOpen(true)}
                  data-ocid="browse.filter_drawer_button"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {hasActiveFilters && (
                    <span className="w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-bold">
                      !
                    </span>
                  )}
                </Button>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {isLoading ? "..." : filtered.length}
                  </span>{" "}
                  expert{filtered.length !== 1 ? "s" : ""} found
                </p>
              </div>
              <div className="relative" ref={sortRef}>
                <button
                  type="button"
                  onClick={() => setSortOpen((o) => !o)}
                  data-ocid="browse.sort_button"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  <span className="text-muted-foreground text-xs hidden sm:inline">
                    Sort:
                  </span>
                  {SORT_LABELS[sortBy]}
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-muted-foreground transition-transform",
                      sortOpen && "rotate-180",
                    )}
                  />
                </button>
                {sortOpen && (
                  <div
                    className="absolute right-0 top-full mt-1.5 z-50 bg-card border border-border rounded-xl shadow-xl overflow-hidden min-w-[200px]"
                    data-ocid="browse.sort_dropdown"
                  >
                    {(Object.keys(SORT_LABELS) as SortOption[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setSortBy(opt);
                          setSortOpen(false);
                        }}
                        data-ocid={`browse.sort.${opt}`}
                        className={cn(
                          "w-full text-left px-4 py-2.5 text-sm transition-colors",
                          sortBy === opt
                            ? "bg-primary/10 text-primary font-semibold"
                            : "text-foreground hover:bg-muted",
                        )}
                      >
                        {SORT_LABELS[opt]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Active filter chips */}
            {hasActiveFilters && !isLoading && (
              <div className="flex flex-wrap gap-2 mb-4">
                {[...activeCategories].map((cat) => (
                  <Badge
                    key={cat}
                    variant="secondary"
                    className="gap-1 text-xs pr-1"
                  >
                    {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
                    <button
                      type="button"
                      aria-label={`Remove ${cat} filter`}
                      onClick={() => toggleCategoryCheckbox(cat)}
                      className="ml-0.5 hover:opacity-70 rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                {modeFilter !== "all" && (
                  <Badge
                    variant="secondary"
                    className="gap-1 text-xs pr-1 capitalize"
                  >
                    {modeFilter === "online" ? "Online" : "Offline"}
                    <button
                      type="button"
                      aria-label="Remove mode filter"
                      onClick={() => setModeFilter("all")}
                      className="ml-0.5 hover:opacity-70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {verifiedOnly && (
                  <Badge variant="secondary" className="gap-1 text-xs pr-1">
                    <Shield className="w-3 h-3" /> Verified
                    <button
                      type="button"
                      aria-label="Remove verified filter"
                      onClick={() => setVerifiedOnly(false)}
                      className="ml-0.5 hover:opacity-70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {minRating > 0 && (
                  <Badge variant="secondary" className="gap-1 text-xs pr-1">
                    <Star className="w-3 h-3 fill-accent text-accent" />{" "}
                    {minRating}+ Stars
                    <button
                      type="button"
                      aria-label="Remove rating filter"
                      onClick={() => setMinRating(0)}
                      className="ml-0.5 hover:opacity-70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {(priceRange[0] !== MIN_PRICE ||
                  priceRange[1] !== MAX_PRICE) && (
                  <Badge variant="secondary" className="gap-1 text-xs pr-1">
                    ₹{priceRange[0].toLocaleString()}–₹
                    {priceRange[1].toLocaleString()}/hr
                    <button
                      type="button"
                      aria-label="Remove price filter"
                      onClick={() => setPriceRange([MIN_PRICE, MAX_PRICE])}
                      className="ml-0.5 hover:opacity-70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                <button
                  type="button"
                  onClick={clearFilters}
                  data-ocid="browse.clear_filters_button"
                  className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground border border-dashed border-border hover:border-foreground/30 transition-colors"
                >
                  <FilterX className="w-3 h-3" /> Clear all
                </button>
              </div>
            )}

            {/* Results */}
            {isLoading ? (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                data-ocid="browse.instructors.loading_state"
              >
                {Array.from({ length: 6 }).map((_, k) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: skeleton key
                  <div key={k} className="card-surface overflow-hidden">
                    <Skeleton className="h-1" />
                    <div className="p-5 space-y-3">
                      <div className="flex gap-3">
                        <Skeleton className="w-16 h-16 rounded-xl flex-shrink-0" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-4 w-3/4" />
                          <Skeleton className="h-3 w-1/2" />
                          <Skeleton className="h-3 w-1/3" />
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Skeleton className="h-5 w-16 rounded-full" />
                        <Skeleton className="h-5 w-20 rounded-full" />
                      </div>
                      <Skeleton className="h-10 rounded-lg mt-4" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <EmptyState
                hasFilters={hasActiveFilters}
                query={search}
                onClear={clearFilters}
              />
            ) : (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                data-ocid="browse.instructors.list"
              >
                {filtered.map((instructor, i) => (
                  <ExpertCard
                    key={instructor.id}
                    instructor={instructor}
                    index={i + 1}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {filterDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          data-ocid="browse.filter_drawer"
        >
          <button
            type="button"
            aria-label="Close filters"
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setFilterDrawerOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-card shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-primary" />
                Filter Experts
              </h3>
              <button
                type="button"
                aria-label="Close filter drawer"
                onClick={() => setFilterDrawerOpen(false)}
                data-ocid="browse.filter_drawer.close_button"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-border transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterPanel />
            </div>
            <div className="p-5 border-t border-border">
              <Button
                className="w-full"
                onClick={() => setFilterDrawerOpen(false)}
                data-ocid="browse.filter_drawer.apply_button"
              >
                View {filtered.length} Expert{filtered.length !== 1 ? "s" : ""}
              </Button>
            </div>
          </div>
        </div>
      )}

      {sortOpen && (
        <button
          type="button"
          aria-label="Close sort menu"
          className="fixed inset-0 z-40"
          onClick={() => setSortOpen(false)}
        />
      )}
    </div>
  );
}

function ExpertCard({
  instructor,
  index,
}: { instructor: InstructorProfile; index: number }) {
  return (
    <div
      className="card-surface relative flex flex-col overflow-hidden group hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
      data-ocid={`instructor.item.${index}`}
    >
      <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/70 to-accent transition-all duration-500 group-hover:from-accent group-hover:to-primary" />
      <div className="p-5 flex flex-col gap-3.5 flex-1">
        <div className="flex items-start gap-3.5">
          <div className="relative flex-shrink-0">
            <img
              src={instructor.photoUrl}
              alt={instructor.name}
              className="w-16 h-16 rounded-xl object-cover border-2 border-border bg-muted"
              loading="lazy"
            />
            {instructor.verificationStatus === "verified" && (
              <div className="absolute -bottom-1.5 -right-1.5">
                <BadgeVerified size="sm" />
              </div>
            )}
          </div>
          <div className="flex flex-col gap-0.5 min-w-0 flex-1">
            <p className="font-display font-bold text-foreground text-sm leading-tight line-clamp-1">
              {instructor.name}
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary bg-primary/8 px-2 py-0.5 rounded-full w-fit">
              {CATEGORY_ICONS[instructor.category]}{" "}
              {CATEGORY_LABELS[instructor.category]}
            </span>
            <StarRating
              rating={instructor.rating}
              reviewCount={instructor.reviewCount}
              size="sm"
            />
          </div>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-1">
          {instructor.specializations.slice(0, 3).join(" · ")}
        </p>
        <div className="flex flex-wrap gap-1">
          {instructor.tags.slice(0, 3).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-[11px] py-0 px-2"
            >
              {tag}
            </Badge>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {instructor.totalStudents} students
          </span>
          <span>{instructor.yearsExperience}y exp</span>
          <span className="ml-auto">{instructor.location}</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-border/60 mt-auto">
          <div className="flex items-center gap-0.5 text-foreground font-bold text-base">
            <IndianRupee className="w-4 h-4" />
            <span>{instructor.hourlyRate.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground font-normal ml-0.5">
              /hr
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {instructor.supportsOnline && (
              <span className="flex items-center gap-0.5 text-[11px] text-primary font-semibold bg-primary/8 px-2 py-0.5 rounded-full">
                <Monitor className="w-3 h-3" /> Online
              </span>
            )}
            {instructor.supportsOffline && (
              <span className="flex items-center gap-0.5 text-[11px] text-accent font-semibold bg-accent/8 px-2 py-0.5 rounded-full">
                <MapPin className="w-3 h-3" /> Visit
              </span>
            )}
          </div>
        </div>
        <Link to="/instructor/$id" params={{ id: instructor.id }}>
          <Button
            className="w-full font-semibold transition-smooth"
            data-ocid={`instructor.view_profile_button.${index}`}
          >
            View Profile &amp; Book
          </Button>
        </Link>
      </div>
    </div>
  );
}

function EmptyState({
  hasFilters,
  query,
  onClear,
}: { hasFilters: boolean; query: string; onClear: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 text-center"
      data-ocid="browse.instructors.empty_state"
    >
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-3xl flex items-center justify-center bg-primary/8 shadow-inner">
          <Users className="w-10 h-10 text-primary/40" />
        </div>
        <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
          <Search className="w-4 h-4 text-accent" />
        </div>
      </div>
      <h3 className="font-display font-bold text-xl text-foreground mb-2">
        No experts found
      </h3>
      <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
        {query
          ? `No results for "${query}" — try a different keyword or broaden your filters.`
          : "Try adjusting your filters or explore a different category."}
      </p>
      {hasFilters && (
        <button
          type="button"
          onClick={onClear}
          data-ocid="browse.empty_state.clear_filters_button"
          className="mt-6 px-6 py-2.5 rounded-full text-sm font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
