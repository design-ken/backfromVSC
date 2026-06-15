# Design System Discrepancy Report — Step 2

**Compared:** Current Figma Make codebase vs GitHub repo `vsoffice001-cloud/Design-System-vs-26`
**DS Version:** v3.5 (ai-context modules)
**Audit Date:** March 10, 2026
**Last Updated:** March 10, 2026 — All 4 audit steps complete

---

## AUDIT STATUS: COMPLETE

All 4 steps of the sequential design system audit are finished:
- **Step 1:** Full UI/UX audit → `/src/app/UI_UX_AUDIT_REPORT.md`
- **Step 2:** DS cross-reference → this document
- **Step 3:** Extract new patterns, fix wrong tokens → completed
- **Step 4:** Restructure page to use DS components and tokens → completed

---

## SEVERITY LEGEND

| Level | Meaning |
|-------|---------|
| **CRITICAL** | Violates explicit DS rules; must fix |
| **HIGH** | Missing DS component/token that causes inconsistency |
| **MEDIUM** | Different API/pattern from DS; works but diverges |
| **LOW** | Minor difference; cosmetic or naming only |

---

## 1. FONT WEIGHT 500 VIOLATION (CRITICAL) — RESOLVED (v3.5 Two-Tier System)

### Resolution (DS v3.5)
The original blanket 500→600 migration caused UI bulkiness because `--font-weight-medium` was used for two fundamentally different purposes: structural emphasis (headings, labels) and content-level emphasis (card titles, nav, buttons).

**Solution: Two-tier token system**
```css
--font-weight-normal: 400;   /* Body text */
--font-weight-medium: 500;   /* Content-level: card titles, nav, buttons, form labels */
--font-weight-heading: 600;  /* Structural: h1/h2 base, section labels, footer headers */
```

**Changes applied:**
- `theme.css` `:root` and `.dark`: `--font-weight-medium: 500`, `--font-weight-heading: 600` (new token)
- Base `h1`, `h2`: use `--font-weight-heading` (600)
- Base `h3`, `h4`, `button`: use `--font-weight-medium` (500)
- Base `label`: use `--font-weight-normal` (400)
- `Badge.tsx`: keeps hardcoded 600 for non-minimal badges (correct — badges are structural labels)
- `AnalystPickCardB.tsx`: reverted all 3 instances from 600 → 500
- Footer h4, FiltersPanel h3/h4, MobileFilterSheet h3/h4, IndustrySidebar h3: explicit `fontWeight: var(--font-weight-heading)` override (structural labels)
- `Button.tsx`: inherits 500 from base `button` style (correct — visual weight comes from color/bg)

---

## 2. MISSING `Card` COMPONENT — INLINE CARD STYLES EVERYWHERE (CRITICAL) — RESOLVED

### Resolution
Created `/src/app/components/Card.tsx` encoding the exact inline card pattern. Then refactored ALL 10 consumer components:

| Component | Status |
|-----------|--------|
| `ResourceCard.tsx` — GridCard | Migrated to `<Card as="article" hover>` |
| `ResourceCard.tsx` — ListCard | Migrated to `<Card as="article" hover>` |
| `ReportGridCard.tsx` | Migrated to `<Card hover>` |
| `StatCard.tsx` | Migrated to `<Card hover padding="sm">` |
| `DataHighlightCard.tsx` | Migrated to `<Card hover>` |
| `AnalystPickCardB.tsx` | Migrated to `<Card hover padding="md">` |
| `HomeSectionsB.tsx` — TrendingTopics | Migrated to `<Card hover padding="sm">` |
| `HomeSectionsB.tsx` — ExploreByRegion | Migrated to `<Card hover>` |
| `HomeSectionsC.tsx` — Testimonials | Migrated to `<Card hover>` |
| `HomeSectionsC.tsx` — UpcomingReports | Migrated to `<Card>` (static, no hover) |
| `IndustrySectorsGrid.tsx` — 2 columns | Migrated to `<Card>` (static, no hover) |
| `FiltersPanel.tsx` | Migrated to `<Card>` (static, no hover) |

Zero inline card patterns remain outside `Card.tsx`.

---

## 3. MISSING DESIGN TOKENS (HIGH) — RESOLVED

### What is wrong
Our `theme.css` is missing many tokens defined in the DS repo's `theme.css`.

### 3A. Missing Color Scale Stops

| Token Family | We Have | DS Has | Missing |
|-------------|---------|--------|---------|
| Warm | 100-700 | 50-900 | `--warm-50`, `--warm-400`, `--warm-800`, `--warm-900` |
| Purple | 50,500,600,900 | 50-900 | 100,200,300,400,700,800 |
| Periwinkle | 50,500,600,900 | 50-900 | 100,200,300,400,700,800 |
| Coral | 50,500,600,900 | 50-900 | 100,200,300,400,700,800 |
| Perano | 50,500,600,900 | 50-900 | 100,200,300,400,700,800 |
| Green | 50,500,600,700,900 | 50-900 | 100,200,300,400,800 |
| Amber | 50,500,600,900 | 50-900 | 100,200,300,400,700,800 |
| Rose | 50,500,600,900 | 50-900 | 100,200,300,400,700,800 |

### 3B. Missing Spacing Tokens

DS defines a complete spacing scale:
```css
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
--space-24: 6rem;    /* 96px */
```
**We have NONE of these.** We use Tailwind spacing classes directly, which isn't wrong per se (Tailwind has its own 4px scale), but it doesn't match the DS documentation.

**Resolution:** All spacing tokens (`--space-1` through `--space-24`), responsive padding tokens, button size tokens, ResourceCard mode tokens, and background composition token have been backfilled into `theme.css`. Zero visual change — tokens are available for future use.

### 3C. Missing Button Size Tokens

DS defines:
```css
--button-height-sm/md/lg/xl
--button-font-sm/md/lg
--button-px-sm/md/lg/xl
--button-py-sm/md/lg
--button-min-width-sm/md/lg
```
We hardcode Button sizes in `Button.tsx` using Tailwind classes instead of consuming these tokens.

### 3D. Missing ResourceCard Mode Tokens

DS defines:
```css
--rc-dark-title, --rc-dark-category, --rc-dark-date, etc.
--rc-light-title, --rc-light-category, --rc-light-date, etc.
--rc-content-px, --rc-content-pt, --rc-content-pb, etc.
```
We hardcode all card colors inline using `rgba()` values instead of these tokens.

### 3E. Missing Composition Tokens

- `--bg-composition-warm-editorial` (gradient background)
- `--padding-mobile`, `--padding-tablet`, `--padding-desktop`

---

## 4. BUTTON SIZES MISMATCH (HIGH) — ACCEPTED DEVIATION

### What is wrong

| Size | DS Spec | Our Implementation |
|------|---------|-------------------|
| `xs` | Not in DS | `h-7` (28px) — we invented this |
| `sm` | 36px height, 14px font | `h-10` (40px) — 4px too tall |
| `md` | 42px height, 16px font | `h-12` (48px) — 6px too tall |
| `lg` | 48px height, 18px font | `h-14` (56px) — 8px too tall |
| `xl` | 56px height, 20px font | `h-16` (64px) — 8px too tall |

### Why it is wrong
Our "md" is actually the DS's "lg", creating a scale mismatch. When the DS says "use md for 90% of buttons", we render what should be an "lg" button.

### Where it is wrong
`Button.tsx` lines 96-102, `sizeStyles` map.

### How to fix
Align `sizeStyles` with DS button height tokens, or accept that our Report Store page uses a slightly inflated scale and document this as a justified deviation.

**Resolution:** Accepted as justified deviation. The Report Store page uses `xs` as the primary button size (not in DS spec) which works well for dense card layouts. Changing button sizes would cause widespread visual regression.

---

## 5. COMPONENTS THAT ARE BRAND NEW (Not in DS Repo)

These components were created specifically for the Report Store page and don't exist in the DS repo. They need to be evaluated for DS extraction:

### 5A. New Atoms

| Component | Purpose | Should Be in DS? |
|-----------|---------|-----------------|
| `Tooltip.tsx` | Portal-based tooltip | **YES** — fundamental UI primitive |
| `ViewToggle.tsx` | List/grid mode toggle | **YES** — reusable toggle pattern |

### 5B. New Molecules

| Component | Purpose | Should Be in DS? |
|-----------|---------|-----------------|
| `IndustryBadge.tsx` | Text-only category label | **YES** — reusable as `CategoryLabel` |
| `CardMetaRow.tsx` | Inline meta with A/B variants | **YES** — standardized card anatomy |
| `CardFooterRow.tsx` | Date footer row | **YES** — standardized card anatomy |
| `ScrollFade.tsx` | Edge-faded horizontal scroll | **YES** — reusable scroll pattern |
| `HorizontalScroll.tsx` | Transform-based card carousel | **YES** — reusable scroll pattern |
| `RevealImage.tsx` | Fade-in image loader | **YES** — reusable image pattern |
| `EmptyState.tsx` | No-results state | **YES** — reusable empty pattern |
| `SkeletonCard.tsx` | Loading skeleton | **YES** — reusable loading pattern |
| `CardReveal.tsx` | Viewport reveal animation | **MAYBE** — could merge with FadeInSection |
| `StatCard.tsx` | Statistics display card | **PAGE-SPECIFIC** — too specialized |
| `DataHighlightCard.tsx` | Data highlight card | **PAGE-SPECIFIC** — too specialized |
| `AnalystPickCardB.tsx` | Analyst recommendation card | **PAGE-SPECIFIC** — too specialized |
| `ReportGridCard.tsx` | Section grid card | **PAGE-SPECIFIC** — specialized subset of ResourceCard |

### 5C. New Organisms

| Component | Purpose | Should Be in DS? |
|-----------|---------|-----------------|
| `IndustrySidebar.tsx` | Filter sidebar | **PAGE-SPECIFIC** |
| `IndustryReportSection.tsx` | Tabbed industry browser | **PAGE-SPECIFIC** |
| `IndustrySectorsGrid.tsx` | Industry icon grid | **PAGE-SPECIFIC** |
| `FeaturedResearch.tsx` | Featured report layout | **PAGE-SPECIFIC** |
| `ListingContextBanner.tsx` | Active filter display | **PAGE-SPECIFIC** |
| `CustomResearchCTA.tsx` | Lead gen CTA | **PAGE-SPECIFIC** |
| `HomeSectionsA/B/C.tsx` | Home content sections | **PAGE-SPECIFIC** |

### 5D. New Hooks

| Hook | Purpose | Should Be in DS? |
|------|---------|-----------------|
| `useReportFilters.ts` | Filter/search/sort state | **PAGE-SPECIFIC** |

---

## 6. RENAMED/DIFFERENT API COMPONENTS (MEDIUM) — PARTIALLY RESOLVED

### 6A. SectionHeading API Differences — RESOLVED

| Feature | DS Repo | Our Implementation |
|---------|---------|-------------------|
| Heading level | `level={1\|2\|3}` prop → renders h1/h2/h3 | `level` prop added (1\|2\|3, default 2) — **FIXED** |
| Eyebrow text | `eyebrow` prop | `label` prop (renamed) — accepted |
| Alignment | `align` prop (left/center/right) | `align` prop (left/center) — accepted |
| Extensions | None | `action`, `endSlot`, `labelEndSlot`, etc. — superset |

### 6B. SectionWrapper API Differences

| Feature | DS Repo | Our Implementation |
|---------|---------|-------------------|
| Background | `background` prop (white/warm/black/periwinkle/coral) | `bg` prop (white/neutral50/black/transparent) — missing periwinkle/coral |
| Spacing | `spacing` prop (sm/md/lg/xl) | `compact`/`noPadding` booleans — less flexible |
| Max width | `maxWidth` prop (content/wide/full) | No maxWidth — delegated to Container |

**Assessment:** DS repo's SectionWrapper is more flexible. Our version is simpler but less capable.

### 6C. Container API Differences

| Feature | DS Repo | Our Implementation |
|---------|---------|-------------------|
| Width prop | `width` prop | `maxWidth` prop (renamed) |
| `as` prop | `as` prop for semantic HTML | Not present |

**Assessment:** Minor naming difference only.

### 6D. BackToTop vs ScrollToTop

| Feature | DS Repo | Our Implementation |
|---------|---------|-------------------|
| Name | `ScrollToTop` | `BackToTop` |
| Threshold | 400px | 600px |

**Assessment:** Same component, renamed and slightly different threshold.

---

## 7. RESOURCECARD IS COMPLETELY DIFFERENT (MEDIUM)

### What is different
The DS repo's ResourceCard is designed for Masonry grid layouts with 7 visual variants (standard, full-featured, minimal, category-featured, clean, featured-focus, latest), 2 card styles (default, bordered), and 2 color modes (light, dark).

Our ResourceCard is designed for a report store listing with 4 functional variants (grid, list, compact, featured) with report-specific data (projection, region, tables, figures, formats).

### Why it is different
Different page purpose. The DS ResourceCard is for blog/article grids. Our ResourceCard is for market research report listings. The data model, layout needs, and interaction patterns are fundamentally different.

### Assessment
This is a **justified deviation** — the Report Store needs report-specific card layouts that the DS ResourceCard cannot provide. However, both should share the same underlying `Card` wrapper for consistent borders/shadows/hover behavior.

---

## 8. FONT IMPORT DIFFERENCES (LOW) — RESOLVED

### What was different

| Feature | DS Repo fonts.css | Our fonts.css (before) | Our fonts.css (after) |
|---------|------------------|----------------------|----------------------|
| DM Sans weights | 300, 400, 500, 700 | 300, 400, 500, 700 | 300, 400, 500, 600 |
| Noto Serif weights | 300, 400, 500 | 300, 400, 500 | 300, 400 |

### Resolution
- Removed DM Sans weight **700** (unused — DS uses 400/500/600 only)
- Added DM Sans weight **600** (needed for `--font-weight-heading`)
- Removed Noto Serif weight **500** (unused — serif uses 300 for display, 400 for section headings)

---

## 9. UNUSED/LEGACY COMPONENTS (LOW)

### Components to delete

| Component | Reason |
|-----------|--------|
| `AnalystPickCard.tsx` (Variant A) | Superseded by AnalystPickCardB — still exported in barrel |
| `ReportCard.tsx` | Legacy card, replaced by ResourceCard |
| `FilterBar.tsx` | Legacy filter bar, replaced by IndustrySidebar |
| `FiltersPanel.tsx` | Legacy filters panel |
| `ActiveFiltersBanner.tsx` | Legacy, replaced by ListingContextBanner |
| `Pagination.tsx` | Replaced by infinite scroll |
| `ReportListItem.tsx` | Possibly legacy — verify usage |
| Most of `/ui/` directory | 50+ shadcn/ui primitives, mostly unused |

---

## 10. ICON COLOR COMPLIANCE CHECK (LOW)

### Assessment
Our `iconColors.ts` correctly defines:
- `content: '#806ce0'` (periwinkle) — matches DS
- `utility: '#737373'` (gray) — matches DS

Usage across components is generally correct. Content icons (BarChart3, TrendingUp, Zap, Star) use `iconColors.content`. Utility icons (ChevronDown, Search, X, MapPin, Calendar, Filter) use `iconColors.utility`.

**One edge case:** In `HomeSectionsB.tsx` TrendingTopicsSection, the Flame icon uses `color="var(--green-600)"` instead of `iconColors.content` or `iconColors.utility`. This should be reviewed — is Flame a content or semantic icon?

---

## 11. MISSING DS UTILITY COMPONENTS (MEDIUM)

Components in the DS repo that we don't have and might benefit from:

| DS Component | Purpose | Benefit for Report Store |
|-------------|---------|------------------------|
| `ScrollProgress` | Generic scroll progress bar | Could add reading position indicator on listing |
| `StickyCTA` | Context-aware floating CTA | Could adapt CTA based on visible section |
| `ContactModal` | Contact form modal | Needed for "Request a Demo" buttons |
| `NextSectionCTA` | Section-to-section navigation | Could guide discovery in home mode |
| `Label` | Form labels | Would be useful for sidebar filter labels |
| `useResponsiveGutter` | Responsive spacing hook | Could replace hardcoded Masonry gutters |

---

## SUMMARY: TOP PRIORITIES

| Priority | Issue | Impact |
|----------|-------|--------|
| ~~1~~ | ~~**Font weight 500→600 migration**~~ | ~~RESOLVED — Two-tier token system~~ |
| ~~2~~ | ~~**Create `Card` wrapper component**~~ | ~~RESOLVED — 12 consumers migrated~~ |
| ~~3~~ | ~~**Add missing color scale tokens**~~ | ~~RESOLVED — ~60 stops backfilled~~ |
| ~~4~~ | ~~**Button size alignment**~~ | ~~ACCEPTED DEVIATION~~ |
| ~~5~~ | ~~**Add ResourceCard mode tokens**~~ | ~~RESOLVED — Tokens added~~ |
| 6 | **Delete unused components** | Tech handover — see dead code list |
| 7 | **Extract new reusable components to DS** | Post-handover DS maintenance |
| ~~8~~ | ~~**SectionHeading level prop**~~ | ~~RESOLVED~~ |

---

## FINAL PRE-HANDOVER AUDIT (v4.0)

**Date:** March 10, 2026
**Scope:** Comprehensive code audit of all components, tokens, animations, and CSS

### CRITICAL FIXES APPLIED

| # | Issue | Files Affected | Fix |
|---|-------|---------------|-----|
| C1 | **Missing `@keyframes fadeUp`** — 6 refs, zero animation | App.tsx, ResourceCard.tsx, EmptyState.tsx | Added to `theme.css` |
| C2 | **Missing `@keyframes ripple`** — Button click broken | Button.tsx | Added to `theme.css` |
| C3 | **Missing `@keyframes marquee`** — Trust logos static | HomeSectionsC.tsx | Added to `theme.css` |
| C4 | **Missing `.glass-header` class** — No glassmorphism | Header.tsx | Added to `theme.css` |
| C5 | **Missing `.card-reveal` / `.is-visible`** — No card entrance | CardReveal.tsx | Added to `theme.css` |
| C6 | **Missing `.skeleton-shimmer`** — Invisible skeletons | SkeletonCard.tsx (11 refs) | Added to `theme.css` |

### HIGH FIXES APPLIED

| # | Issue | Fix |
|---|-------|-----|
| H1 | **`fontWeight: 300` not tokenized** (8 instances) | Created `--font-weight-light: 300` token, migrated all 8 |
| H2 | **`fontWeight: 400` not tokenized** (5 instances) | Migrated to `var(--font-weight-normal)` |
| H3 | **Hardcoded `#fafafa`** in FiltersPanel | Changed to `var(--black-50)` |
| H4 | **Hardcoded `#000000`** in checkboxes & rank badge | Changed to `var(--text-primary)` |
| H5 | **No `--radius-element` token** for 30+ `5px` values | Created `--radius-element: 5px` and `--radius-inner: 2.5px` tokens |
| H6 | **DM Sans weight 700 loaded** — unused | Removed from fonts.css |
| H7 | **Noto Serif weight 500 loaded** — unused | Removed from fonts.css |
| H8 | **Redundant Tailwind class** in IndustryBadge | Removed `tracking-[0.04em]` (overridden by inline style) |
| H9 | **Unused `saved`/`onToggleSave` props** in GridCard/ListCard | Removed from destructured params |

### ACCEPTED DEVIATIONS (Documented)

| # | Deviation | Justification |
|---|-----------|--------------|
| D1 | `9px` font size for brand tagline | Justified exception — logo lockup proportions |
| D2 | `11px` font size for analyst initials | Justified exception — avatar badge sizing |
| D3 | Button sizes larger than DS spec | ACCEPTED — `xs` primary in card layouts works well |

### DEAD CODE FILES — CLEANED UP

| File | Action |
|------|--------|
| `ReportCard.tsx` | **Deleted** — superseded by ResourceCard |
| `ReportListItem.tsx` | **Deleted** + removed from barrel export |
| `FilterBar.tsx` | **Deleted** — replaced by IndustrySidebar |
| `ActiveFiltersBanner.tsx` | **Deleted** — replaced by ListingContextBanner |
| `Pagination.tsx` | **Deleted** — replaced by infinite scroll |
| `/ui/` directory (50+ files) | Deferred — tech team to audit and prune |

### TOKEN CONSUMPTION — WIRED UP

| Token Set | Component | Status |
|-----------|-----------|--------|
| `--button-height-sm/md/lg/xl` | Button.tsx | **Consumed** — inline styles via `sizeInlineStyles` |
| `--button-px-sm/md/lg/xl` | Button.tsx | **Consumed** — `paddingInline` via tokens |
| `--button-min-width-sm/md/lg` | Button.tsx | **Consumed** — `minWidth` via tokens |
| `--padding-mobile/tablet/desktop` | Container.tsx | **Consumed** — `.container-padding` CSS class |
| `--radius-element` / `--radius-inner` | 15+ files | **Consumed** — all 33+ hardcoded `5px`/`2.5px` migrated |

### REDUCED-MOTION COMPLIANCE

All custom CSS animations include `@media (prefers-reduced-motion: reduce)` overrides:
- `.card-reveal`: instant visibility, no transform
- `.skeleton-shimmer`: static background, no pulse
- `.glass-header`: solid background, no backdrop-filter
- Badge shimmer: disabled (was already in place)
- `FadeInSection.tsx`: JS-level check via `matchMedia` (was already in place)
- `CardReveal.tsx`: JS-level check via `matchMedia` (was already in place)

### TOKEN COVERAGE SUMMARY

| Token Category | Status |
|---------------|--------|
| Typography scale (Major Third 1.25) | Complete |
| Font families (DM Sans + Noto Serif) | Complete |
| Font weights (300/400/500/600) | Complete — 4-weight tokenized system |
| Color scales (10 families × 10 stops) | Complete — ~60 stops backfilled |
| Spacing scale (4px increments) | Complete |
| Container widths (5 presets) | Complete |
| Button size tokens | **Complete — consumed** via `sizeInlineStyles` in Button.tsx |
| Container responsive padding | **Complete — consumed** via `.container-padding` CSS class |
| ResourceCard mode tokens | Complete |
| Badge tokens (size, shape, color) | Complete |
| Border radius tokens | **Complete — consumed** — `--radius-element` / `--radius-inner` in all 15+ files |
| Animation keyframes | Complete — fadeUp, ripple, marquee, skeleton-pulse |
| CSS utility classes | Complete — glass-header, card-reveal, skeleton-shimmer, scrollbar-hide, container-padding |

---

*This report documents all DS compliance work completed for the Ken Research Report Store page. The codebase is ready for tech handover with all CRITICAL and HIGH items resolved.*