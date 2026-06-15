# DS AUDIT PROTOCOL — Mandatory Pre-Flight for Every Change

**Version:** 1.0
**Created:** 2026-03-01
**Purpose:** Prevent AI hallucination and DS deviation. This file MUST be read before ANY UI change.

---

## RULE ZERO: READ BEFORE YOU TOUCH

Before making ANY visual, layout, or component change to this codebase:

1. **READ the GitHub DS docs** — NOT from memory, NOT from the user's summary, NOT from prior context
2. **USE the GitHub MCP tool** to fetch the actual files
3. **NEVER assume** a DS rule — verify it from source

### How to Fetch DS Docs

```
Repository: vsoffice001-cloud / Design-System-vs-26
Tool: mcp__GitHub_tool__get_file_contents
Owner: vsoffice001-cloud
Repo: Design-System-vs-26
```

### Required Reading Order (per task)

| Step | File | When |
|------|------|------|
| 1 | `ai-context/CORE.md` | **ALWAYS** — rules, checklist, common mistakes |
| 2 | `ai-context/COLORS.md` | Any color decision |
| 3 | `ai-context/TYPOGRAPHY.md` | Any text/font decision |
| 4 | `ai-context/COMPONENTS.md` | Any button, link, badge, animation |
| 5 | `ai-context/LAYOUT.md` | Any spacing, container, responsive, section |
| 6 | `COMPONENT_GUIDELINES_4WH.md` | When building/modifying specific components |
| 7 | `RESOURCE_CARD_DOCUMENTATION.md` | When touching ResourceCard |
| 8 | `BADGES_DOCUMENTATION.md` | When touching Badge system |

---

## QUICK-REFERENCE: VERIFIED DS RULES

These rules have been verified against the actual GitHub docs (2026-03-01). If in doubt, re-fetch the source file.

### Colors — 92-5-3 Hierarchy (source: ai-context/COLORS.md)

| Tier | Usage | Colors | Purpose |
|------|-------|--------|---------|
| Foundation (92%) | Black, White, Warm #f5f2f1 | Page structure, backgrounds, text |
| Brand (5%) | Ken Bold Red #b01f24 | CTAs ONLY — buttons, conversion actions |
| Accent (3%) | Purple, Periwinkle, Coral, Perano | Data viz, badges, card differentiation |

**Critical prohibitions:**
- NEVER use `--brand-red` for anything except CTA buttons
- NEVER use purple for text — purple is for content icons and badge themes only
- NEVER use gray — use black tints (black/70, black/50, etc.)
- NEVER use accent colors for section backgrounds

### Icon Color System (source: COMPONENT_GUIDELINES_4WH.md)

Two constants, no exceptions:
- `iconColors.content` = `#806ce0` — Feature/metric/data icons
- `iconColors.utility` = `#737373` — Navigation/control/action icons

**Explicit icon classifications from DS docs:**
- Content icons: Sparkles, TrendingUp, Target, BarChart3, ChevronRight (as decorative bullet)
- Utility icons: ChevronDown, X, Search, Filter, FileText, Download, Eye

**On dark backgrounds:** Icons that would use `iconColors.utility` (#737373) may need white/opacity adaptation since gray is invisible on dark. This is a contextual override, not a violation.

### Typography (source: ai-context/TYPOGRAPHY.md)

**Font families:**
- Serif (`var(--font-serif)` = Noto Serif): h1-h3 headings, display text, hero titles, testimonial quotes
- Sans (`var(--font-sans)` = DM Sans): Body, buttons, badges, labels, nav, forms, card descriptions
- NEVER use Serif for body/buttons. NEVER use Sans for headings.

**Scale (Major Third 1.25):**

| Token | Size | Use |
|-------|------|-----|
| `--text-xs` | 12.8px | Labels, metadata, eyebrows, badge text |
| `--text-nav` | 14px | Navigation, TOC items |
| `--text-compact` | 14px | Compact body in 4+ card grids |
| `--text-sm` | 16px | ALL body text (90% of text) |
| `--text-base` | 20px | Card titles (4+ cards), large body |
| `--text-lg` | 25px | Card titles (2-3 cards) |
| `--text-xl` | 31.25px | Subsection h3 |
| `--text-2xl` | 39px | ALL section h2 |
| `--text-3xl` | 48.8px | Hero h1 ONLY |

### Button System (source: ai-context/COMPONENTS.md)

**DS `<Button>` component:**
- `variant="brand"` — Red, CTAs ONLY (max 1-2 per screen)
- `variant="primary"` — Black, main actions
- `variant="secondary"` — Two-state (neutral rest, brand-red hover)
- `variant="ghost"` — Transparent, tertiary on dark backgrounds
- `size="md"` — DEFAULT (42px). Use sm for navbar, lg for hero ONLY
- `showArrow` — ONLY for urgency/forms. Uses AnimatedArrow (ArrowUpRight)
- Shimmer — ALWAYS active, never disable

**`<CardButton>` (separate atom, NOT the DS Button):**
- Compact CTA for card footers
- Uses ArrowRight (horizontal →) — NOT ArrowUpRight
- `variant="brand"` (red) default, `variant="light"` (white) for dark overlays
- Sizes: sm/md/lg — smaller than Button's smallest size

**The `showArrow` rule ("NEVER use ArrowRight — always ArrowUpRight") applies to the DS Button component. CardButton is a separate atom with its own ArrowRight for card-level directional navigation.**

### Layout (source: ai-context/LAYOUT.md)

**Container widths:**
- `page` = 1200px — Page shell, hero, navbar
- `content` = 1000px — Standard sections, card grids
- `narrow` = 900px — CTAs, testimonials
- `prose` = 700px — Long-form paragraphs
- `compact` = 600px — Short descriptions

**Canonical section padding:** `py-12 sm:py-16 md:py-20`

**Responsive padding:** `px-4 sm:px-6 md:px-8`

**Content stacking:** 1-col below 640px, 2-col at 768px, 3-col at 1024px+

**Border radius tiers:**
- Images: 2.5px (`--radius-image`)
- Buttons, small cards, badges: 5px (`--radius-button`)
- Large cards, modals: 10px (`--radius-card`)

### Link Hierarchy (source: ai-context/COMPONENTS.md)

| Component | When |
|-----------|------|
| `<Button>` | Primary actions, form submits, conversions |
| `<CTALink>` | Text + arrow, exploratory navigation |
| `<InlineLink>` | Within paragraph text |
| `<CardButton>` | Compact card footer CTAs |

---

## AUDIT CHECKLIST — Run Per Section

When auditing a section, check every item:

### Icons
- [ ] Every Lucide icon has explicit `color={iconColors.content}` or `color={iconColors.utility}`
- [ ] No icons inherit parent text color (exception: dark overlay context)
- [ ] TrendingUp, Sparkles, Target, BarChart3 → `iconColors.content` (purple)
- [ ] FileText, Download, Eye, Search, Filter, X, ChevronDown → `iconColors.utility` (gray)
- [ ] No icons use `--brand-red`

### Colors
- [ ] No purple used as text color
- [ ] `--brand-red` only on CTA buttons
- [ ] Industry/category labels use warm-300 bg + black tint text (NOT purple text)
- [ ] Section backgrounds only use black/white/warm
- [ ] No hardcoded hex values — use CSS variables

### Typography
- [ ] Headings use `var(--font-serif)`
- [ ] Body/UI text uses `var(--font-sans)` (default, no override needed)
- [ ] Font sizes use DS tokens, not Tailwind classes
- [ ] `--text-3xl` not used outside hero

### Buttons
- [ ] All card CTAs use `<CardButton>`, not raw `<button>`
- [ ] All page-level CTAs use DS `<Button>`, not raw `<button>`
- [ ] `showArrow` only on urgency/form buttons
- [ ] Shimmer not disabled

### Layout
- [ ] Responsive grid follows 1-col / 2-col at md / 3-col at lg
- [ ] **SIDEBAR CONTEXT**: When inside sidebar layout (w-60 + gap-8), content area is only ~688px at lg. Use `xl:` for side-by-side grids, NOT `md:` or `lg:`
- [ ] Section padding uses `py-12 sm:py-16 md:py-20` (unless inside sidebar layout)
- [ ] Container widths use DS tokens
- [ ] Border radius uses correct tier (2.5/5/10)
- [ ] `flex-wrap` on metadata rows that may overflow on mobile

### Responsive
- [ ] No fixed heights without responsive variants
- [ ] Padding scales: `p-4/p-5` mobile → `p-6/p-7` tablet → `p-8` desktop
- [ ] Touch targets min 44px on mobile
- [ ] Content readable at 320px viewport

---

## KNOWN CROSS-CUTTING ISSUES (Track Here)

These are systemic issues found across the codebase. Check for them in every file:

| Issue | Where Found | Status | DS Rule |
|-------|-------------|--------|---------|
| `color: var(--purple-600)` on industry name text | ResourceCard, ReportCard, HomeSectionsA eyebrows | OPEN | Purple NEVER for text |
| Raw `<button>` elements bypassing DS Button | Listing mode (clear filters, back button), various sections | OPEN | Use DS Button or CardButton |
| Icons inheriting parent color instead of explicit iconColors | Multiple sections | OPEN | Every icon needs explicit color |

---

## MISTAKES LOG — What Went Wrong & Why

Track every wrong fix so the pattern is never repeated:

| Date | What Was Done Wrong | Why It Was Wrong | Correct Rule |
|------|-------------------|------------------|--------------|
| 2026-03-01 | Changed CardButton ArrowRight → ArrowUpRight | CardButton is a separate atom from DS Button. The "always ArrowUpRight" rule applies to Button's showArrow/AnimatedArrow system, not CardButton's directional → | CardButton uses ArrowRight for card-level navigation |
| 2026-03-01 | Changed CardButton variant="brand" → variant="light" on featured card | Brand-red on dark overlay is the correct CTA treatment for conversion action | Default variant="brand" is correct for featured card |
| 2026-03-01 | Changed TrendingUp from iconColors.content (purple) to green | DS COMPONENT_GUIDELINES_4WH explicitly lists TrendingUp as a content icon (#806ce0). Purple icon + green text value is the correct pattern | TrendingUp always uses iconColors.content |
| 2026-03-01 | Made changes without reading GitHub DS docs | No DS rules were verified from source. Changes were based on assumptions and user summaries | ALWAYS fetch and read actual DS docs before any change |
| 2026-03-01 | Used `md:grid-cols-5` for FeaturedResearch grid | At md (768px) content area is full width but at lg the sidebar appears, leaving only ~688px. A 5-col grid in 688px crushes the side cards to ~220px text area | Inside sidebar layout, use `xl:` breakpoint for side-by-side grids — sidebar + gap consumes ~272px |

---

## SECTION AUDIT TRACKER

| Section | Component File | Audit Status | Fixes Applied | Date |
|---------|---------------|-------------|---------------|------|
| Hero | HeroSection.tsx | COMPLETE (prior session) | — | — |
| Featured Research | FeaturedResearch.tsx | COMPLETE | Converted to listing format, DS-compliant icons/colors/typography | 2026-03-02 |
| Industry Sectors Grid | IndustrySectorsGrid.tsx | COMPLETE | Converted to 2-col listing, removed card grid, DS icons | 2026-03-02 |
| Industry Report Section | IndustryReportSection.tsx | COMPLETE | Removed ResourceCard/grid-list toggle, pure listing with tabs/subcats | 2026-03-02 |
| HomeSectionsA (6 sections) | HomeSectionsA.tsx | COMPLETE | All 6 sections → listing format, fixed purple text violation, explicit icon colors, removed images | 2026-03-02 |
| HomeSectionsB (5 sections) | HomeSectionsB.tsx | COMPLETE | All 5 sections → listing format, removed carousel/cards/images, DS icons | 2026-03-02 |
| HomeSectionsC (5 sections) | HomeSectionsC.tsx | COMPLETE | All 5 sections → listing format, kept Newsletter dark section as-is | 2026-03-02 |
| Custom Research CTA | CustomResearchCTA.tsx | COMPLETE | Fixed canonical padding (py-12 sm:py-16 md:py-20), removed unused ArrowRight import | 2026-03-02 |
| FilterBar | FilterBar.tsx | COMPLETE | Removed brand-red from selected filter states → black, added explicit iconColors.utility on ChevronDown | 2026-03-02 |
| FiltersPanel | FiltersPanel.tsx | COMPLETE | Changed checkbox checked state from brand-red → black (#000000) | 2026-03-02 |
| ReportCard | ReportCard.tsx | COMPLETE | Fixed purple-600 text violation on industry name → var(--text-primary) | 2026-03-02 |
| Pagination | Pagination.tsx | COMPLETE | Added explicit color={iconColors.utility} on ChevronLeft/ChevronRight | 2026-03-02 |
| MobileFilterSheet | MobileFilterSheet.tsx | COMPLETE | Removed brand-red from selected filter chips → black | 2026-03-02 |
| Header | Header.tsx | COMPLETE | Added explicit color on Phone icon (dark bg context), verified all icons/typography/buttons | 2026-03-02 |
| Footer | Footer.tsx | COMPLETE | Verified — all icons have explicit color, DS components used, typography correct | 2026-03-02 |
| IndustrySidebar | IndustrySidebar.tsx | COMPLETE | Removed brand-red from selected state/clear/show-all/subcategory-hover → black foundation colors | 2026-03-02 |

---

**This document is the AI's contract with the codebase. No excuses. Read the DS. Verify from source. Then code.**