# Ken Research Report Store — Full UI/UX Audit Report

**Page:** Ken Research Report Store
**Audit Date:** March 10, 2026
**Design System:** Ken Bold DS v3.2 (amber/coral-terracotta palette, DM Sans)
**Architecture:** Atomic Design (Atoms > Molecules > Organisms > Templates > Pages)
**Entry Point:** `/src/app/App.tsx`

---

## 1. PAGE ARCHITECTURE OVERVIEW

### What We Designed
A single-page B2B market research report store with two primary modes:
- **Home Mode** — Discovery-oriented browse experience with 13+ content sections
- **Listing Mode** — Filter-driven report search with sidebar, toolbar, and paginated results

### Why We Designed It
Ken Research serves B2B professionals who need to discover, evaluate, and purchase market research reports across 14 industry verticals. The page must balance editorial browsing (showcase & discovery) with utilitarian search (filter & find specific reports).

### Where It Will Be Used
Primary product page at `kenresearch.com/report-store` — the main revenue-generating page of the platform, visited by procurement managers, strategy consultants, and research analysts.

### When It Will Be Used
- Initial visit: Home mode for discovery and brand impression
- Return visits: Direct search or industry-filtered listing mode
- Research workflow: Bookmark/compare reports, export data

### How It Will Be Used
1. User lands on Hero → searches or browses via sidebar industry selection
2. Sidebar click transitions from Home → Listing mode with filtered results
3. Users toggle list/grid views, apply sub-filters, sort results
4. Cards link to individual report detail pages (not yet built)

---

## 2. COMPONENT INVENTORY — BY ATOMIC DESIGN LEVEL

### 2A. ATOMS (Foundational Building Blocks)

| Component | File | What | Why | Where Used |
|-----------|------|------|-----|------------|
| **Badge** | `Badge.tsx` | CSS-custom-property-driven badge system with 11 themes x 2 modes, 3 variants (minimal/rounded/pill), 4 sizes | Unified badge system avoiding 22-selector CSS explosion. JS owns theme selection, CSS owns transitions | Cards, banners, section labels, status indicators — ~15+ locations |
| **Button** | `Button.tsx` | 4 variants (primary/secondary/ghost/brand), 5 sizes, shimmer + ripple effects, animated arrow option | Core CTA element with brand-red gradient, hover elevation, loading states | Hero, cards, CTAs, toolbars, modals — ~25+ locations |
| **CTALink** | `CTALink.tsx` | Text + animated arrow link (middle tier: Button > CTALink > InlineLink) | "View All" / "Explore" secondary actions with lighter visual weight than buttons | Section footers, section headings — ~10 locations |
| **InlineLink** | `InlineLink.tsx` | Underlined text link for paragraph context (lowest tier) | In-body text links with brand-red hover | Footer, testimonials, inline references |
| **AnimatedArrow** | `AnimatedArrow.tsx` | Dual ArrowUpRight with crossfade translate animation on hover | Micro-interaction conveying "go to" with editorial polish | Inside Button (showArrow) and CTALink |
| **Tooltip** | `Tooltip.tsx` | Portal-based tooltip via `createPortal` to `document.body` with `position: fixed` | Solves clipping inside `overflow: hidden` containers (old CSS approach failed) | ViewToggle, card meta abbreviations, CAGR labels, growth badges — 10 spots |
| **Container** | `Container.tsx` | Semantic width wrapper with 5 presets (page/content/narrow/prose/compact) mapped to CSS vars | Consistent max-width + padding across all sections | Every section wrapper, header, footer |
| **iconColors** | `iconColors.ts` | Two-color icon system: content (#806ce0 periwinkle) vs utility (#737373 gray) | Semantic icon coloring per DS — content icons highlight data, utility icons for navigation/controls | Every icon across all components |

### 2B. MOLECULES (Composed Atoms)

| Component | File | What | Why | Where Used |
|-----------|------|------|-----|------------|
| **IndustryBadge** | `molecules/IndustryBadge.tsx` | Text-only uppercase label for industry/subcategory | No chip/background — minimalist category identifier matching editorial aesthetic | All card types (grid, list, compact, analyst pick) |
| **CardMetaRow** | `molecules/CardMetaRow.tsx` | Inline meta with 2 variants: A (projection+region), B (region+date) | Standardized card anatomy between title and footer | ResourceCard (grid/list), ReportGridCard, AnalystPickCardB |
| **CardFooterRow** | `molecules/CardFooterRow.tsx` | Calendar icon + date, pinned to bottom via `mt-auto` | Consistent card footer date display | ReportGridCard (variant A only) |
| **ReportGridCard** | `molecules/ReportGridCard.tsx` | Clean grid card: image > badge > title > meta > footer | Section-specific card for Industry Reports and Recommended (no save/view button — simpler than ResourceCard) | HomeSectionsA (Recommended), IndustryReportSection grid view |
| **StatCard** | `molecules/StatCard.tsx` | Data card: category badge + icon > value > label > growth > description > CTA | Key Market Indicators display with serif numbers and green growth metrics | HomeSectionsA (Trending Statistics) |
| **DataHighlightCard** | `molecules/DataHighlightCard.tsx` | Compact data card: time > value > title > growth > source | Daily Data Highlights with real-time data feel | HomeSectionsA (Daily Data Highlights) |
| **AnalystPickCardB** | `molecules/AnalystPickCardB.tsx` | Analyst-first card: analyst header > blockquote > report mini-card > like counter + CTA | Expert recommendation format emphasizing human curation over data | HomeSectionsA (Analyst Picks section) |
| **AnalystPickCard** | `molecules/AnalystPickCard.tsx` | **(UNUSED — Variant A)** — Original analyst card design, superseded by B | Legacy component to be deleted | Exported but not imported anywhere active |
| **BackToTop** | `molecules/BackToTop.tsx` | Fixed floating button, appears after 600px scroll | Quick return navigation for long page | App.tsx — bottom-right corner |
| **ScrollFade** | `molecules/ScrollFade.tsx` | Horizontal scroll wrapper with edge fade masks and optional chevron buttons | Tab/filter pill overflow with native scroll + visual edge indicators | Industry tabs, subcategory pills, Quick Access tabs |
| **HorizontalScroll** | `molecules/HorizontalScroll.tsx` | Transform-based horizontal scroll with `overflow-x: clip; overflow-y: visible` | Card carousels where hover-lift shadows must NOT be clipped vertically | Recommended For You, Analyst Picks, Region cards |
| **RevealImage** | `molecules/RevealImage.tsx` | Image wrapper with blur-to-sharp fade on load | Prevents raw image "pop" appearance | ResourceCard grid/list image slots |
| **EmptyState** | `molecules/EmptyState.tsx` | Centered no-results state with dashed border, icon, message, action | Friendly empty state for zero filter matches | Listing mode when no reports match |
| **SkeletonCard** | `molecules/SkeletonCard.tsx` | Shimmer loading placeholders (grid + list variants) | Progressive loading feel during infinite scroll load-more | Listing mode during load-more |
| **CardReveal** | `molecules/CardReveal.tsx` | IntersectionObserver-based card entrance animation with stagger delays | Viewport-aware reveal preventing above-fold animation waste | Listing mode card wrappers |

### 2C. ORGANISMS (Complex Composed Components)

| Component | File | What | Why | Where Used |
|-----------|------|------|-----|------------|
| **Header** | `Header.tsx` | Utility bar + sticky nav + mobile hamburger menu | Global navigation with search shortcut (Cmd+K hint), industry dropdown, auth CTAs | App.tsx — top of page |
| **HeroSection** | `HeroSection.tsx` | Full-viewport dark hero: globe visualization + search bar + stats row | First impression, search entry point, trust metrics (25K+ reports, 50K+ clients, 150+ countries) | App.tsx — below header |
| **IndustrySidebar** | `IndustrySidebar.tsx` | Persistent left sidebar: industry tree + multi-faceted filters (sub-industries, tags, regions, years) | Primary navigation mechanism for switching Home → Listing mode and applying filters | App.tsx — left column |
| **IndustrySectorsGrid** | `IndustrySectorsGrid.tsx` | 14-industry icon grid with report counts and hover reveal | Industry discovery with visual hierarchy (icons + counts) | Home mode section 3 |
| **FeaturedResearch** | `FeaturedResearch.tsx` | Hero featured card + 4 compact side cards | Editorial showcase of top reports | Home mode section 1 |
| **IndustryReportSection** | `IndustryReportSection.tsx` | Tabbed industry browser with subcategory pills + meta variant toggle + view mode toggle | Mid-page deep dive into specific industry with rich filtering | Home mode full-width section |
| **ResourceCard** | `ResourceCard.tsx` | Multi-variant card system: grid, list, compact, featured | Unified card interface with variant dispatch — single component handles all card layouts | Listing mode (grid/list), Featured Research, Industry Reports |
| **ListingContextBanner** | `ListingContextBanner.tsx` | Active filter visualization: industry hero banner + filter chips | User context awareness — shows what's filtered, allows chip removal | Listing mode when filters are active |
| **CustomResearchCTA** | `CustomResearchCTA.tsx` | Full-width dark CTA section with feature grid | Lead generation for custom research services | Home mode — pre-footer |
| **Footer** | `Footer.tsx` | Multi-column footer with industry/service/company links, newsletter, social, legal | Standard B2B footer with trust signals (ISO, partnership badges) | App.tsx — bottom of page |
| **ViewToggle** | `ViewToggle.tsx` | List/grid mode switcher with pill-style toggle | User preference for report browsing layout | Listing toolbar, IndustryReportSection |

### 2D. SECTION COMPONENTS (Home Mode Content Blocks)

| Section | File | What | Why |
|---------|------|------|-----|
| **Recommended For You** | `HomeSectionsA.tsx` | Horizontal scroll of ReportGridCards | Personalized discovery |
| **Analyst Picks** | `HomeSectionsA.tsx` | HorizontalScroll of AnalystPickCardB | Expert curation / social proof |
| **Trending Statistics** | `HomeSectionsA.tsx` | Grid of StatCards with key market indicators | Data-driven trust building |
| **Daily Data Highlights** | `HomeSectionsA.tsx` | Grid of DataHighlightCards | Real-time relevance / freshness signal |
| **Quick Access** | `HomeSectionsA.tsx` | Tabbed panel (Recently Viewed / Most Downloaded / Trending Now) | Quick navigation for returning users |
| **Trending Topics** | `HomeSectionsB.tsx` | 5-column grid of topic cards with growth percentages | Trend awareness / SEO |
| **Explore by Region** | `HomeSectionsB.tsx` | Region cards with flag emojis and report counts | Geographic market access |
| **Testimonials** | `HomeSectionsC.tsx` | 3 testimonial cards + auto-scrolling trust logo marquee | Social proof from Fortune 500 clients |
| **Upcoming Reports** | `HomeSectionsC.tsx` | Single-column list in bordered block container with "Notify Me" buttons | Pre-registration for upcoming research |

---

## 3. DESIGN TOKEN SYSTEM

### 3A. Typography Scale (Major Third 1.25 Ratio)

| Token | Value | Usage |
|-------|-------|-------|
| `--text-2xs` | 0.75rem (12px) | Badge labels, meta text, timestamps, subcategory pills |
| `--text-xs` | 0.8rem (12.8px) | Body small, filter labels, card meta, growth metrics |
| `--text-compact` | 0.875rem (14px) | Compact body text |
| `--text-nav` | 0.875rem (14px) | Navigation items, card titles, button labels, subtitles |
| `--text-sm` | 1rem (16px) | Base body text, hero description |
| `--text-base` | 1.25rem (20px) | H4, labels, featured card values |
| `--text-lg` | 1.563rem (25px) | H3 |
| `--text-xl` | 1.953rem (31.25px) | H2, stat card values |
| `--text-2xl` | 2.441rem (39px) | H1 |
| `--text-3xl` | 3.052rem (48.8px) | Hero heading (clamped) |
| `--text-4xl` | 3.815rem (61px) | Display (unused currently) |
| `--text-5xl` | 4.768rem (76.3px) | Display (unused currently) |

**Font Weights Used:**
- `300` — Serif headings (Noto Serif) for editorial lightness
- `400` — Body text (DM Sans)
- `500` — `--font-weight-medium` — used in base `h1-h4`, `label`, `button` defaults
- `600` — DS spec says headings/labels should use 600 (skip 500) ← **migration pending**

**Justified Exceptions:**
- `9px` — Brand logo tagline in Header.tsx / Footer.tsx
- `10px` — Unused AnalystPickCard.tsx Variant A
- `11px` — Analyst initials in AnalystPickCardB.tsx

### 3B. Color Palette

| Category | Token | Value | Usage |
|----------|-------|-------|-------|
| **Brand** | `--brand-red` | #b01f24 | CTAs, active states, focus rings |
| **Brand** | `--brand-red-hover` | #8f181d | Button hover |
| **Warm** | `--warm-100` to `--warm-700` | 6-stop warm scale | Backgrounds, borders, subtle UI elements |
| **Semantic Text** | `--text-primary` | #000000 | Primary text |
| **Semantic Text** | `--text-secondary` | rgba(0,0,0,0.60) | Secondary text |
| **Accent: Coral** | `--coral-50/500/600/900` | Coral/terracotta scale | Badge themes, analyst pick accents |
| **Accent: Purple** | `--purple-50/500/600/900` | Purple scale | Content icons, premium indicators |
| **Accent: Periwinkle** | `--periwinkle-*` | Periwinkle scale | Trust/reliability indicators |
| **Utility: Green** | `--green-50/500/600/700/900` | Green scale | Growth metrics, positive states |
| **Utility: Amber** | `--amber-*` | Amber scale | Warning states |
| **Utility: Rose** | `--rose-*` | Rose scale | Error states |
| **Icon Colors** | content: `#806ce0`, utility: `#737373` | Two-color icon system | Semantic icon coloring |

### 3C. Spacing & Layout

| Token | Value | Usage |
|-------|-------|-------|
| `--container-page` | 75rem (1200px) | Page max-width |
| `--container-content` | 62.5rem (1000px) | Content sections |
| `--container-narrow` | 56.25rem (900px) | Focused content |
| `--container-prose` | 43.75rem (700px) | Reading content |
| `--container-compact` | 37.5rem (600px) | Narrow modals/forms |
| `--section-py-standard` | 3.5rem | Section vertical padding |
| `--section-header-mb` | 2.5rem | Section heading bottom margin |
| `--rc-radius-card` | 10px | Card border radius |
| `--rc-radius-card-inner` | 9px | Inner card radius (e.g., embedded mini-cards) |
| `--rc-radius-image` | 2.5px | Image border radius |

### 3D. Card Design Pattern (Shared Across All Cards)

```
Base state:
  border: 1px solid rgba(0,0,0,0.06)
  border-radius: var(--rc-radius-card)
  box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)

Hover state:
  box-shadow: 0 8px 30px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)
  transform: translateY(-2px)

Transition:
  0.4s cubic-bezier(0.16, 1, 0.3, 1)
```

This pattern is repeated inline in **9+ components**: ResourceCard (grid/list), ReportGridCard, StatCard, DataHighlightCard, AnalystPickCardB, TrendingTopicsSection cards, ExploreByRegion cards, UpcomingReportsSection outer block, and IndustryReportSection empty state.

---

## 4. INTERACTION PATTERNS

### 4A. Navigation Flow
1. **Home → Listing:** Sidebar industry click, search submit, popular tag click, industry grid click, "Explore all X reports" CTA
2. **Listing → Home:** "Back to Report Store" button
3. **Within Listing:** Sidebar filters (sub-industry, tags, regions, years), sort dropdown, view toggle, subcategory pills in IndustryReportSection

### 4B. Animation System

| Pattern | Implementation | Where |
|---------|---------------|-------|
| **FadeInSection** | IntersectionObserver, 0.6s cubic-bezier, 16px translateY | Home mode sections |
| **CardReveal** | IntersectionObserver, stagger delays, `is-visible` class | Listing mode cards |
| **Crossfade** | Filter fingerprint change triggers opacity dip (100ms out, 280ms in) | Listing content container |
| **Shimmer** | CSS `translateX` on pseudo-element, dual arrow crossfade | Buttons, badges |
| **RevealImage** | `onLoad` → opacity 0→1, 0.4s ease | Card images |
| **BackToTop** | Scale + translateY + opacity with `pointer-events` toggle | Floating button |
| **Banner enter/exit** | requestAnimationFrame double-pump, maxHeight + opacity + transform | ListingContextBanner |

### 4C. Scroll Patterns

| Pattern | Component | Mechanism |
|---------|-----------|-----------|
| **Edge-faded native scroll** | ScrollFade | `overflow-x: auto` + gradient masks + optional chevrons |
| **Transform-based scroll** | HorizontalScroll | `overflow-x: clip; overflow-y: visible` + translateX + touch/mouse/wheel drag + momentum |
| **Infinite scroll** | App.tsx | IntersectionObserver on sentinel div, 200px rootMargin |
| **Logo marquee** | Testimonials | CSS `@keyframes marquee` with duplicated logo array |

### 4D. Tooltip System
Portal-based (`createPortal` to `document.body`) with `position: fixed`, scroll repositioning, 80ms hide delay, CSS arrow, 10 application points across the page. BackToTop uses native `title` attribute instead (fixed positioning conflict with tooltip's relative wrapper).

---

## 5. RESPONSIVE BEHAVIOR

| Breakpoint | Behavior |
|------------|----------|
| **Mobile (<640px)** | Single column, sidebar hidden, mobile filter sheet, hamburger nav, simplified card layouts |
| **SM (640px+)** | 2-col grids begin, sidebar visible, desktop card meta appears |
| **LG (1024px+)** | Full sidebar + content layout, 3-col grids, desktop nav, utility bar |
| **XL (1280px+)** | Max container widths take effect, optimal reading width |

---

## 6. STATE MANAGEMENT

### 6A. useReportFilters Hook
Central state manager encapsulating:
- `viewMode`: "home" | "listing"
- `sidebarIndustry`: Selected industry (null = all)
- `sidebarSubIndustries`, `sidebarTags`, `sidebarRegions`, `sidebarYears`: Multi-select filters
- `searchQuery`, `searchCategory`: Search state
- `sortBy`: Sort preference
- `filteredReports`: Computed filtered + sorted report array

Cross-industry consistency rules:
- Sub-industry toggle outside current industry → clears industry (cross-industry mode)
- Industry selection → clears non-matching sub-industries

### 6B. Local Component State
- `listingViewMode` (App.tsx): list | grid toggle
- `metaVariant` (IndustryReportSection): A | B card meta layout
- `visibleCount` + `isLoadingMore` (App.tsx): Infinite scroll progressive loading
- `contentVisible` (App.tsx): Crossfade system driven by filter fingerprint
- `bannerMounted` + `bannerVisible` (App.tsx): Smooth banner enter/exit
- `saved` / `liked` (AnalystPickCardB, ResourceCard): Local bookmark/like toggles

---

## 7. ACCESSIBILITY

| Feature | Implementation |
|---------|---------------|
| **Focus rings** | `:focus-visible` with `--brand-red` outline, 2px offset |
| **Dark bg focus** | White outline for elements on dark backgrounds |
| **Reduced motion** | FadeInSection + CardReveal respect `prefers-reduced-motion: reduce` |
| **ARIA labels** | Buttons with icon-only content have `aria-label` |
| **Keyboard nav** | Badge `onClick` gets `role="button"` + `tabIndex={0}` |
| **BackToTop** | `tabIndex={-1}` when hidden, `tabIndex={0}` when visible |
| **Scrollbar hide** | `.scrollbar-hide` utility class for hidden but functional scrollbars |

---

## 8. KNOWN PENDING ITEMS (From Background Context)

| Item | Status |
|------|--------|
| Remove heart/save icons from ResourceCard.tsx (3 instances) | Pending |
| Migrate remaining `font-weight: 500` to `600` per DS spec | Pending |
| Delete unused AnalystPickCard.tsx (Variant A) | Pending |
| Add tooltips to Trending Topics growth percentages | Optional |
| Add tooltips to sidebar industry report counts | Optional |

---

## 9. FILE STRUCTURE SUMMARY

```
/src/app/
  App.tsx                          — Page entry, mode switching, listing logic
  components/
    Header.tsx                     — Global navigation
    HeroSection.tsx                — Dark hero with globe + search
    FeaturedResearch.tsx            — Featured report cards
    IndustrySectorsGrid.tsx         — 14-industry icon grid
    IndustryReportSection.tsx       — Tabbed industry browser
    IndustrySidebar.tsx             — Left sidebar filters
    ResourceCard.tsx                — Multi-variant card (grid/list/compact/featured)
    ListingContextBanner.tsx        — Active filters display
    CustomResearchCTA.tsx           — Lead gen CTA section
    Footer.tsx                      — Site footer
    HomeSectionsA.tsx               — Recommended, Analyst Picks, Stats, Highlights, Quick Access
    HomeSectionsB.tsx               — Trending Topics, Explore by Region
    HomeSectionsC.tsx               — Testimonials, Upcoming Reports
    Badge.tsx                       — Badge system (11 themes, 3 variants, 4 sizes)
    Button.tsx                      — Button system (4 variants, 5 sizes)
    CTALink.tsx                     — CTA link with animated arrow
    InlineLink.tsx                  — Inline text link
    AnimatedArrow.tsx               — Dual arrow crossfade animation
    Container.tsx                   — Width wrapper (5 presets)
    SectionWrapper.tsx              — Section bg + padding
    SectionHeading.tsx              — Section header with label + title + subtitle + CTA
    FadeInSection.tsx               — Viewport-aware fade-in wrapper
    Tooltip.tsx                     — Portal-based tooltip
    ViewToggle.tsx                  — List/grid toggle
    FilterBar.tsx                   — (Legacy) filter bar
    FiltersPanel.tsx                — (Legacy) filters panel
    MobileFilterSheet.tsx           — Mobile filter overlay
    Pagination.tsx                  — Page pagination (currently unused — replaced by infinite scroll)
    ReportCard.tsx                  — (Legacy) report card
    ActiveFiltersBanner.tsx         — (Legacy) active filters display
    iconColors.ts                   — Icon color constants
    data.ts                         — Mock data (14 industries, 30+ reports, analyst picks, stats, etc.)
    hooks/
      useReportFilters.ts           — Central filter/search/sort state hook
    molecules/
      IndustryBadge.tsx             — Text-only industry label
      CardMetaRow.tsx               — Inline meta row (A/B variants)
      CardFooterRow.tsx             — Date footer row
      ReportGridCard.tsx            — Section grid card
      ReportListItem.tsx            — (May be legacy)
      StatCard.tsx                  — Statistics card
      DataHighlightCard.tsx         — Data highlight card
      AnalystPickCard.tsx           — (UNUSED Variant A — to be deleted)
      AnalystPickCardB.tsx          — Analyst pick card (active variant)
      BackToTop.tsx                 — Floating scroll-to-top
      ScrollFade.tsx                — Edge-faded native scroll
      HorizontalScroll.tsx          — Transform-based card scroll
      RevealImage.tsx               — Fade-in image loader
      EmptyState.tsx                — No-results state
      SkeletonCard.tsx              — Loading skeleton
      CardReveal.tsx                — Viewport reveal animation
      index.ts                      — Barrel export
    ui/                             — shadcn/ui primitives (50+ files — mostly unused)
    figma/
      ImageWithFallback.tsx         — Protected image component
/src/styles/
  fonts.css                         — Google Fonts imports (DM Sans + Noto Serif)
  theme.css                         — All CSS custom properties + base styles + badge system
  index.css                         — Main CSS entry
  tailwind.css                      — Tailwind v4 config
```

---

*This audit captures the complete state of the Ken Research Report Store page as of March 10, 2026. Step 2 will cross-reference this against the GitHub design system repository to identify discrepancies.*
