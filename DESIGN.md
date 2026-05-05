# Design Brief

## Direction

LiveCoach — Premium marketplace for verified coaching & tutoring across academics, sports, yoga, dance, music, fitness. Luxe brand positioning inspired by Toptal × Coursera × Airbnb.

## Tone

Trustworthy, aspirational, energetic. Award-winning professional aesthetic — clean typography, polished micro-interactions, premium shadows, verified trust signals throughout.

## Differentiation

Verified expert badges with star ratings as primary trust anchor. Deep indigo primary (luxury/professionalism) + vibrant gold accent (warmth/premium feel). Bold Plus Jakarta Sans headlines, clean Satoshi body. Smooth premium animations (cubic-bezier spring easing).

## Color Palette

| Token           | OKLCH           | Role                           |
|-----------------|-----------------|--------------------------------|
| background      | 0.99 0.005 260  | Clean white, airy main surface |
| foreground      | 0.15 0.01 260   | Deep charcoal text             |
| card            | 1.0 0.0 0       | Pure white cards               |
| primary         | 0.35 0.18 260   | Deep indigo (trust, luxury)    |
| accent          | 0.68 0.22 55    | Vibrant gold (premium warmth)  |
| muted           | 0.95 0.01 260   | Soft greys for inactive        |
| destructive     | 0.55 0.22 25    | Action red for critical        |
| border          | 0.9 0.01 260    | Subtle grey dividers           |

## Typography

- Display: Plus Jakarta Sans — bold, modern headings; hero `text-5xl md:text-7xl font-bold tracking-tight`
- Body: Satoshi — clean readable text; body `text-base leading-relaxed`
- Mono: JetBrains Mono — code/data
- Scale: section heading `text-3xl md:text-5xl font-bold`, label `text-xs font-bold uppercase tracking-widest`

## Elevation & Depth

Premium two-tier shadow: `shadow-subtle` (0 2px 8px, 6% opacity) for cards at rest + `shadow-elevated` (0 12px 32px, 12% opacity) on hover. No gradients; depth via layered surfaces and precise shadows.

## Structural Zones

| Zone      | Background  | Border   | Notes                                  |
|-----------|-------------|----------|----------------------------------------|
| Header    | bg-card     | border-b | Sticky nav, logo, search, profile      |
| Hero      | bg-background | —     | Featured expert, bold copy, CTAs       |
| Browse    | bg-background | —     | Expert grid, category filters, search  |
| Booking   | bg-card     | border   | Calendar picker, mode selector, CTA    |
| Social    | bg-background | —     | Trust stats, testimonial cards         |
| Footer    | bg-secondary/5 | border-t | Links, legal, contact                |

## Spacing & Rhythm

Generously spaced sections (5–6rem vertical gaps). Expert cards in 3-column grid (2 tablet, 1 mobile). Micro-spacing inside cards (12–20px). Section alternation via muted overlays for rhythm.

## Component Patterns

- **Buttons:** Rounded-lg, bold Plus Jakarta Sans, indigo primary + gold accent variants. Hover: shadow-elevated + spring easing.
- **Cards:** White bg, subtle border, shadow-subtle, hover shadow-elevated. Verified badge top-right, icon + "Verified" text.
- **Badges:** Rounded-full, bold tracking-wide, primary/accent variants. Category pills: muted bg, muted-foreground text.
- **Expert Cards:** Profile image, name, verified badge, ⭐ rating (numeric), category tag, description, CTA button.
- **Ratings:** 5-star display with numeric (e.g., "4.9/5"), gold accent color.

## Motion

- **Entrance:** Fade-in stagger on expert cards (0.15s intervals), smooth opacity
- **Hover:** Cards lift (shadow-elevated), button opacity-hover, spring cubic-bezier (0.34, 1.56, 0.64, 1)
- **Interactive:** Tab switches, booking flow state changes — 0.3s smooth transitions

## Constraints

- No gradients; depth via shadows + layering only
- Verified badges on every expert card, consistent positioning
- Gold accent used sparingly: CTAs, highlights, star ratings
- Mobile-first responsive: 320px+ to 2560px
- All UI text must use semantic color tokens, never raw hex
- Dark mode support via `.dark` class toggle

## Signature Detail

Premium verified expert badges with integrated star ratings (✓ Verified + ⭐ 4.9) positioned consistently on expert cards. Smooth spring-eased hover lift creates tactile, luxury interaction feel without over-animation.
