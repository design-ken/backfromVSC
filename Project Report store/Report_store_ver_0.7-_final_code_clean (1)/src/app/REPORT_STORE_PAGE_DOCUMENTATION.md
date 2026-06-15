# Ken Research Report Store — Final Page Documentation

**Page:** Ken Research Report Store (B2B Market Research Platform)
**Version:** Final Audit-Clean Build (March 10, 2026)
**Design System:** Ken Bold DS v4.0
**Architecture:** Atomic Design (Atoms > Molecules > Organisms > Templates > Pages)
**Typography:** DM Sans (UI) + Noto Serif (Display) | Major Third Scale (1.25)
**Color Hierarchy:** 92-5-3 (92% Warm Neutrals, 5% Brand Red, 3% Accent)
**Palette:** Amber/Coral-Terracotta with Warm Neutral base
**Responsive Breakpoints:** XS 320-375 | SM 390-428 | MD 768 | LG 1024 | XL 1280 | 2XL 1440+

---

## Table of Contents

1. [Design System Foundation](#1-design-system-foundation)
2. [Atomic Design Hierarchy](#2-atomic-design-hierarchy)
3. [Atoms](#3-atoms)
4. [Molecules](#4-molecules)
5. [Organisms](#5-organisms)
6. [Templates & Page Layout](#6-templates--page-layout)
7. [Design Tokens Reference](#7-design-tokens-reference)
8. [Custom Hook](#8-custom-hook)
9. [Data Layer](#9-data-layer)
10. [Responsive & Mobile UX Decisions](#10-responsive--mobile-ux-decisions)
11. [Animation System](#11-animation-system)
12. [Accessibility](#12-accessibility)
13. [Dead Code Registry](#13-dead-code-registry)
14. [Backlog](#14-backlog)
15. [File Map](#15-file-map)

---

## 1. Design System Foundation

### 1.1 Font System

| Font | Role | Weights | Token |
|------|------|---------|-------|
| DM Sans | Body, UI, labels, buttons, navigation | 300 (light), 400 (body), 500 (medium), 600 (heading) | `--font-sans` |
| Noto Serif | Section headings, display text, stat values | 300 (hero/display), 400 (section headings) | `--font-serif` |

**Font imports** live exclusively in `/src/styles/fonts.css`. Never add `@import` for fonts elsewhere.

### 1.2 Typography Scale (Major Third 1.25)

| Token | Size | Usage |
|-------|------|-------|
| `--text-2xs` | 0.75rem (12px) | Badges, meta labels, dates, icon-paired data |
| `--text-xs` | 0.8rem (12.8px) | Small body, filter counts, growth metrics |
| `--text-compact` | 0.875rem (14px) | Compact body text |
| `--text-nav` | 0.875rem (14px) | Navigation, card titles, button xs/sm labels |
| `--text-sm` | 1rem (16px) | Body text, button md labels |
| `--text-base` | 1.25rem (20px) | H4, emphasis text, stat values |
| `--text-lg` | 1.563rem (25px) | H3 headings |
| `--text-xl` | 1.953rem (31.25px) | H2, stat card values |
| `--text-2xl` | 2.441rem (39px) | H1, hero headings |
| `--text-3xl` | 3.052rem (48.8px) | Display text |
| `--text-4xl` | 3.815rem (61px) | Large display |
| `--text-5xl` | 4.768rem (76.3px) | Extra large display |

### 1.3 Three-Tier Font Weight System

| Token | Weight | Use Case |
|-------|--------|----------|
| `--font-weight-light` | 300 | Hero/display text, stat values (serif) |
| `--font-weight-medium` | 500 | Content emphasis, H3/H4, card analyst names |
| `--font-weight-heading` | 600 | Structural headings H1/H2, badge labels, section labels |
| `--font-weight-normal` | 400 | Body text, tooltips, descriptions |

### 1.4 92-5-3 Color Hierarchy

| Allocation | Colors | Usage |
|------------|--------|-------|
| **92% Neutrals** | Warm palette (`--warm-50` to `--warm-900`), Black tints (`--black-50` to `--black-900`) | Backgrounds, borders, text, cards, containers |
| **5% Brand** | `--brand-red` (#b01f24), `-hover` (#8f181d), `-active` (#771419) | CTAs, hover states, focus rings, active indicators |
| **3% Accent** | Coral, Purple, Periwinkle, Perano, Green | Badges, growth indicators, icon colors, status states |

### 1.5 Icon Color System

Defined in `/src/app/components/iconColors.ts`:

| Token | Color | Role |
|-------|-------|------|
| `iconColors.content` | `#806ce0` (Periwinkle) | Feature icons, metric icons, data visualization |
| `iconColors.utility` | `#737373` (Gray) | Navigation, controls, action icons, date/region meta |

```tsx
import { iconColors } from './iconColors';
<Calendar className="h-3 w-3" color={iconColors.utility} />
<BarChart3 className="h-4 w-4" color={iconColors.content} />
```

---

## 2. Atomic Design Hierarchy

```
Page (App.tsx)
  Template (Page layout: Header + Hero + Sections + Listing + Footer)
    Organisms
      Header, HeroSection, Footer, FiltersPanel, MobileFilterSheet
      MobileFilterBar, FeaturedResearch, IndustryReportSection
      IndustrySectorsGrid, IndustrySidebar, CustomResearchCTA
      ListingContextBanner, HomeSectionsA/B/C
    Molecules
      ResourceCard, ReportGridCard, AnalystPickCardB, StatCard
      DataHighlightCard, CardMetaRow, CardFooterRow, IndustryBadge
      HorizontalScroll, ScrollFade, SkeletonCard, CardReveal
      RevealImage, EmptyState, BackToTop
    Atoms
      Badge, Button, Card, CTALink, InlineLink, AnimatedArrow
      Container, SectionHeading, SectionWrapper, FadeInSection
      Tooltip, ViewToggle, iconColors
```

---

## 3. Atoms

### 3.1 Badge (`/src/app/components/Badge.tsx`)

**Role:** Universal labeling system across all contexts (cards, headers, filters, overlays).

**Architecture:** CSS Custom Property driven. JS selects theme/mode color tokens, sets them as inline `--badge-*` custom properties. CSS in `theme.css` consumes all properties for base + hover + shimmer states. This avoids a 22-selector CSS explosion (11 themes x 2 modes).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'minimal' \| 'rounded' \| 'pill'` | `'minimal'` | Shape: no bg, 5px radius, or fully rounded |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'sm'` | Controls font size, padding, letter-spacing |
| `theme` | 11 themes | `'neutral'` | neutral, warm, brand, coral, purple, periwinkle, success, warning, error, info, muted |
| `mode` | `'light' \| 'dark'` | `'light'` | Light or dark background context |
| `bordered` | boolean | `false` | Show border |
| `shimmer` | boolean | `false` | Hover shimmer sweep effect |
| `interactive` | boolean | `false` | Scale on hover/active |
| `uppercase` | boolean | `true` | Uppercase text transform |
| `fontWeight` | `400 \| 600` | auto | Override weight (auto: 400 for minimal, 600 for others) |

**Size tokens** (from `theme.css`):

| Size | Font | Padding | Tracking |
|------|------|---------|----------|
| xs | `--badge-xs-font` (clamp 9-10px) | 4px 12px | 1.2px |
| sm | `--badge-sm-font` (--text-xs) | 6px 14px | 1.8px |
| md | `--badge-md-font` (13px) | 8px 18px | 2px |
| lg | `--badge-lg-font` (15px) | 10px 22px | 2.2px |

**Convenience wrappers** (all exported from Badge.tsx):

| Component | Preset | Use Case |
|-----------|--------|----------|
| `SectionLabel` | minimal/sm, mb 12px | Section eyebrow labels |
| `StepPill` | pill/sm/warm, bordered + shimmer | Step indicators |
| `ObjectivePill` | pill/sm/neutral, bordered | Objective indicators |
| `InfoCardLabel` | minimal/xs, opacity 0.7 | Info card section labels |
| `CategoryBadge` | rounded/sm, bordered | Category tags |
| `StatusBadge` | rounded/sm, bordered | Success/warning/error states |
| `InfoBadge` | rounded/sm/info, bordered | Informational badges |
| `MutedBadge` | rounded/sm/muted, opacity 0.7 | Subdued labels |
| `ClickableBadge` | pill/sm, interactive + shimmer | Clickable filter-style badges |

```tsx
// On-image badge with opacity override
<Badge variant="rounded" size="xs" theme="brand" mode="dark" bordered
  style={getImageBadgeStyle('brand')}>
  High Demand
</Badge>

// Section label
<SectionLabel theme="neutral">Personalized</SectionLabel>

// Interactive filter pill
<ClickableBadge theme="warm" onClick={handleClick}>Healthcare</ClickableBadge>
```

### 3.2 Button (`/src/app/components/Button.tsx`)

**Role:** Primary interactive element across the entire page.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'brand'` | `'primary'` | Visual style |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Height + padding + font size |
| `background` | `'light' \| 'dark'` | `'light'` | Surface context (affects secondary/ghost) |
| `showArrow` | boolean | `false` | Animated arrow icon (AnimatedArrow) |
| `icon` | ReactNode | - | Custom icon in left/right position |
| `iconOnly` | boolean | `false` | Icon-only button (square) |
| `ripple` | boolean | `true` | Click ripple effect |
| `loading` | boolean | `false` | Spinner state |
| `fullWidth` | boolean | `false` | Expand to container width |

**Size tokens** (from `theme.css`):

| Size | Height | Padding-X | Min-Width | Font |
|------|--------|-----------|-----------|------|
| xs | 28px (h-7) | 0.75rem | 56px | `--text-2xs` |
| sm | `--button-height-sm` (40px) | `--button-px-sm` (20px) | 80px | `--text-nav` |
| md | `--button-height-md` (48px) | `--button-px-md` (28px) | 112px | `--text-sm` |
| lg | `--button-height-lg` (56px) | `--button-px-lg` (36px) | 144px | 1.125rem |
| xl | `--button-height-xl` (64px) | `--button-px-xl` (40px) | - | 1.25rem |

**Variant behavior:**

| Variant | Light BG | Dark BG | Hover |
|---------|----------|---------|-------|
| `primary` | Black gradient shimmer | - | Shadow intensify + shimmer slide |
| `brand` | Red gradient shimmer | - | Shadow intensify + shimmer slide |
| `secondary` | White, subtle border | Glass bg, white/30 border | Border + text turn brand-red, shadow bloom |
| `ghost` | Transparent, subtle border | Transparent, white/20 border | Border darkens, bg tints |

```tsx
// Card CTA
<Button variant="secondary" size="xs" showArrow onClick={onView}>
  View Report
</Button>

// Hero CTA
<Button variant="brand" size="md" showArrow>
  Explore All Reports
</Button>

// Dark background
<Button variant="secondary" size="xs" background="dark" showArrow>
  Read Report
</Button>
```

### 3.3 Card (`/src/app/components/Card.tsx`)

**Role:** Universal content container encoding the approved card pattern.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'white' \| 'warm' \| 'outlined'` | `'white'` | Background style |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'none'` | Internal padding (none, 16px, 20px, 24px) |
| `shadow` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Shadow depth |
| `hover` | boolean | `false` | Enable lift + shadow intensification |
| `as` | `'div' \| 'article' \| 'section'` | `'div'` | Semantic HTML tag |

**Visual behavior:**
- Border radius: `var(--rc-radius-card)` = 10px
- Rest shadow (md): `0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)`
- Hover shadow (md): `0 8px 30px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)`
- Hover lift: `translateY(-2px)`
- Border: `1px solid rgba(0,0,0,0.06)` -> hover `rgba(0,0,0,0.10)`
- Transition: `0.4s cubic-bezier(0.16, 1, 0.3, 1)`

```tsx
<Card hover padding="sm" className="group cursor-pointer">
  {/* card content */}
</Card>
```

### 3.4 AnimatedArrow (`/src/app/components/AnimatedArrow.tsx`)

**Role:** Dual-arrow animation atom for Button and CTALink.

On hover: arrow 1 exits top-right at `translate(20px, -20px)` while arrow 2 enters from bottom-left at `translate(-20px, 20px)`. Creates a continuous diagonal exit/enter loop.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | number | 20 | Icon dimensions |
| `color` | string | 'currentColor' | Arrow stroke color |
| `isHovered` | boolean | false | External hover control (from parent Button) |
| `duration` | number | 300 | Animation duration (ms) |

### 3.5 CTALink (`/src/app/components/CTALink.tsx`)

**Role:** Middle tier of link hierarchy (Button > CTALink > InlineLink). Used for "View All", "Explore", "See More" actions.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Controls font size and arrow size |
| `onDark` | boolean | false | Dark background mode |
| `onClick` | function | - | Click handler |
| `href` | string | - | Renders as `<a>` instead of `<button>` |

**Hover behavior:** Text transitions to brand-red (light) or white (dark), underline reveals, animated arrow triggers.

```tsx
<CTALink size="md" onClick={handleClick}>View All Reports</CTALink>
```

### 3.6 InlineLink (`/src/app/components/InlineLink.tsx`)

**Role:** Lowest tier of link hierarchy. For links within paragraph text.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onDark` | boolean | false | Dark background mode |
| `href` | string | - | Renders as `<a>` |
| `onClick` | function | - | Renders as `<button>` |

```tsx
<p>Read the <InlineLink href="/methodology">full methodology</InlineLink> for details.</p>
```

### 3.7 Container (`/src/app/components/Container.tsx`)

**Role:** Semantic width wrapper with 5 presets and responsive padding.

| Preset | Width | Token | Use Case |
|--------|-------|-------|----------|
| `page` | 75rem (1200px) | `--container-page` | Full-width sections |
| `content` | 62.5rem (1000px) | `--container-content` | Default content width |
| `narrow` | 56.25rem (900px) | `--container-narrow` | Slightly constrained |
| `prose` | 43.75rem (700px) | `--container-prose` | Text-heavy content |
| `compact` | 37.5rem (600px) | `--container-compact` | Forms, single-column |

**Responsive padding** (via `.container-padding` CSS class):
- Mobile: `--padding-mobile` (16px)
- Tablet (640px): `--padding-tablet` (24px)
- Desktop (768px): `--padding-desktop` (32px)

```tsx
<Container maxWidth="content">
  {/* section content */}
</Container>
```

### 3.8 SectionHeading (`/src/app/components/SectionHeading.tsx`)

**Role:** Clean section header with editorial feel, supporting semantic heading levels.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | string | required | Heading text |
| `subtitle` | string | - | Description below heading |
| `label` | string | - | Uppercase eyebrow label above heading |
| `action` | `{ text, onClick }` | - | Right-aligned CTALink |
| `level` | `1 \| 2 \| 3` | `2` | Semantic heading tag (h1/h2/h3) |
| `spacing` | `'default' \| 'compact'` | `'default'` | Bottom margin |
| `align` | `'left' \| 'center'` | `'left'` | Text alignment |
| `labelPulse` | boolean | - | Animated green dot before label |
| `endSlot` | ReactNode | - | Right-aligned custom content (hidden on mobile) |
| `labelEndSlot` | ReactNode | - | Content beside label (collapses below heading on mobile) |

**Heading style:** Font family `--font-serif`, weight `--font-weight-normal`, responsive size `clamp(1.375rem, 3vw, 1.875rem)`, color `rgba(0,0,0,0.88)`.

```tsx
<SectionHeading
  label="What's Hot"
  title="Trending Topics"
  subtitle="Research areas gaining the most traction this quarter"
  action={{ text: "View All Topics", onClick: handleClick }}
  labelPulse
/>
```

### 3.9 SectionWrapper (`/src/app/components/SectionWrapper.tsx`)

**Role:** Enforces canonical section spacing and background alternation.

**Background pattern:** BLACK (Hero) > WHITE > NEUTRAL-50 > WHITE > NEUTRAL-50 > ... > BLACK (CTA/Footer)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `bg` | `'white' \| 'neutral50' \| 'black' \| 'transparent'` | `'white'` | Background preset |
| `compact` | boolean | `false` | Reduced vertical padding |
| `noPadding` | boolean | `false` | No padding at all |
| `id` | string | - | Anchor ID |

**Padding:**
- Default: `py-12 sm:py-16 md:py-20`
- Compact: `py-8 sm:py-10 md:py-12`

### 3.10 Tooltip (`/src/app/components/Tooltip.tsx`)

**Role:** Portal-based tooltip that renders at `document.body` level, avoiding overflow:hidden clipping.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | string | required | Tooltip content |
| `position` | `'top' \| 'bottom'` | `'top'` | Position relative to trigger |

**Visual:** `rgba(0,0,0,0.88)` background, `var(--badge-xs-font)` size, 4px radius, arrow indicator. Repositions on scroll while visible.

```tsx
<Tooltip text="Projected growth rate">
  <span>$133.4B by 2030</span>
</Tooltip>
```

### 3.11 ViewToggle (`/src/app/components/ViewToggle.tsx`)

**Role:** Compact list/grid toggle pill with Tooltip labels.

| Prop | Type | Description |
|------|------|-------------|
| `viewMode` | `'list' \| 'grid'` | Current active view |
| `onViewModeChange` | function | Callback |
| `count` | number | Optional item count display |

**Touch target pattern:** `w-9 h-9 sm:w-7 sm:h-7` (44px mobile, 28px desktop).

**Visual:** Warm-300 pill container with white-active + shadow for selected state.

### 3.12 FadeInSection (`/src/app/components/FadeInSection.tsx`)

**Role:** IntersectionObserver wrapper for section-level entrance animations.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `delay` | number | 0 | Animation delay (ms) |
| `direction` | `'up' \| 'none'` | `'up'` | Animate from direction |
| `threshold` | number | 0.1 | IO threshold |

Respects `prefers-reduced-motion`. Uses cubic-bezier(0.16, 1, 0.3, 1) easing.

---

## 4. Molecules

### 4.1 IndustryBadge (`/src/app/components/molecules/IndustryBadge.tsx`)

**Role:** Text-only industry/subcategory eyebrow label. No chip, no background.

**Visual:** Uppercase, `--text-2xs`, `rgba(0,0,0,0.4)`, `0.06em` letter-spacing, block truncate.

```tsx
<IndustryBadge>Healthcare</IndustryBadge>
<IndustryBadge>{report.subcat || report.industry}</IndustryBadge>
```

### 4.2 CardMetaRow (`/src/app/components/molecules/CardMetaRow.tsx`)

**Role:** Inline metadata row with two layout variants.

| Variant | Layout | Use Case |
|---------|--------|----------|
| **A** (default) | TrendingUp (green) projection + MapPin region | Cards with forecast data |
| **B** (compact) | MapPin region + Calendar date | Cards without projection |

**Visual:** `--text-2xs`, middot separator between items, projection in `--green-600`.

```tsx
// Variant A: projection + region
<CardMetaRow projection="$133.4B by 2030" region="Global" variant="A" />

// Variant B: region + date
<CardMetaRow region="Global" date="Dec 2024" variant="B" />
```

### 4.3 CardFooterRow (`/src/app/components/molecules/CardFooterRow.tsx`)

**Role:** Bottom row with Calendar icon + date. Pinned to bottom via `mt-auto`.

```tsx
<CardFooterRow date="Dec 2024" />
```

### 4.4 ResourceCard (`/src/app/components/ResourceCard.tsx`)

**Role:** Multi-variant card component with 4 layout modes.

**Interface `ResourceCardData`:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier |
| `title` | string | Report title |
| `industry` | string | Industry name |
| `subcat` | string? | Subcategory (used in eyebrow if present) |
| `region` | string | Geographic region |
| `date` | string | Publication date |
| `pages` | number | Page count |
| `tables` | number? | Table count (not displayed in grid) |
| `figures` | number? | Figure count (not displayed in grid) |
| `projection` | string | Market forecast value |
| `badge` | string \| null | Overlay badge text (e.g., "High Demand", "Hot") |
| `image` | string | Cover image URL |

**Variant: Grid**

Card anatomy: 16:9 image (with zoom + gradient overlay + optional badge) > industry eyebrow > title (2-line clamp) > CardMetaRow (projection + region) > date row (calendar icon + date).

No "View Report" button. No spacer. No footer divider.

```tsx
<ResourceCard
  variant="grid"
  report={reportData}
  onView={() => handleView(id)}
  showProjection={true}
  showMeta={true}
  showEyebrow={true}
/>
```

**Variant: List**

Horizontal layout: portrait 2:3 image (left) > content column (eyebrow, title, CardMetaRow) > right column (desktop: date + "View Report" button; mobile: badge + date + "View" button).

```tsx
<ResourceCard variant="list" report={reportData} onView={handleView} />
```

**Variant: Compact**

Ranked list item: rank badge (1-3 dark bg, 4+ light bg) > 2:3 thumbnail > title + IndustryBadge > region + projection meta > arrow indicator.

```tsx
<ResourceCard variant="compact" report={reportData} rank={1} onView={handleView} />
```

**Variant: Featured**

Full-bleed hero overlay: full-cover image > gradient overlay > featured + badge indicators (top-left) > region (top-right) > industry badge + projection > title > "Read Report" dark-bg button.

```tsx
<ResourceCard variant="featured" report={reportData} onView={handleView} />
```

**Props controlling visibility:**

| Prop | Default | Controls |
|------|---------|----------|
| `showProjection` | true | Projection in CardMetaRow |
| `showMeta` | true | Date row display |
| `showSave` | true | Save/bookmark (not currently rendered) |
| `showViewButton` | true | CTA button (grid variant: removed) |
| `showEyebrow` | true | Industry badge row |
| `metaVariant` | `'A'` | CardMetaRow layout variant |

### 4.5 ReportGridCard (`/src/app/components/molecules/ReportGridCard.tsx`)

**Role:** Standalone grid card used in HomeSections carousels and grids. Simpler API than ResourceCard.

Card anatomy: 16:9 image (with gradient + optional overlay badge) > IndustryBadge eyebrow > title (2-line clamp) > CardMetaRow > CardFooterRow (variant A only).

| Prop | Type | Description |
|------|------|-------------|
| `id` | string | Report ID |
| `image` | string | Cover image URL |
| `title` | string | Report title |
| `industry` | string | Industry name |
| `subcat` | string? | Subcategory for eyebrow |
| `projection` | string? | Market forecast |
| `region` | string | Geographic region |
| `date` | string | Publication date |
| `aspectRatio` | string | Image aspect ratio (default: "16/9") |
| `metaVariant` | `'A' \| 'B'` | Meta row layout |

```tsx
<ReportGridCard
  id={report.id}
  image={report.image}
  title={report.title}
  industry={report.industry}
  subcat={report.subcat}
  projection={report.projection}
  region={report.region}
  date={report.date}
  onClick={handleClick}
  metaVariant="A"
/>
```

### 4.6 AnalystPickCardB (`/src/app/components/molecules/AnalystPickCardB.tsx`)

**Role:** Analyst-curated card with blockquote and embedded report mini-card.

**Anatomy:** Analyst header (initials avatar + name/role + "Expert Pick" coral badge) > blockquote (coral left-border) > embedded mini-card (portrait image + IndustryBadge + title + CardMetaRow variant B) > footer (LikeCounter toggle + "Explore Resources" button).

CTA button text: **"Explore Resources"** (changed from "View Report").

```tsx
<AnalystPickCardB
  id="1"
  image={report.image}
  title={report.title}
  industry="Healthcare"
  region="Global"
  date="Dec 2024"
  quote="This report provides exceptional insights..."
  analystName="Dr. Sarah Chen"
  analystRole="Senior Analyst"
  analystInitials="SC"
  onClick={handleClick}
/>
```

### 4.7 StatCard (`/src/app/components/molecules/StatCard.tsx`)

**Role:** Key Market Indicators / Trending Statistics card.

**Anatomy:** Category badge (coral/rounded) + content icon > serif value > label > growth metric (green chip with CAGR tooltip) > description (2-line clamp) > footer CTA ("View Reports" secondary xs button).

### 4.8 DataHighlightCard (`/src/app/components/molecules/DataHighlightCard.tsx`)

**Role:** Daily Data Highlights card with compact data-first layout.

**Anatomy:** Time label + Zap icon > serif value > title > growth badge (green chip) > footer (source + arrow).

### 4.9 SkeletonCard (`/src/app/components/molecules/SkeletonCard.tsx`)

**Role:** Shimmer loading placeholders matching grid and list card anatomy.

Variants: `grid` (vertical, with image placeholder + text shims) and `list` (horizontal, matching ListCard layout).

Uses `.skeleton-shimmer` CSS class (defined in `theme.css`): animated gradient sweep from `--warm-300` to `--warm-400`.

```tsx
<SkeletonCard variant="grid" aspectRatio="16/9" />
<SkeletonCard variant="list" />
```

### 4.10 CardReveal (`/src/app/components/molecules/CardReveal.tsx`)

**Role:** Viewport-aware card entrance animation using IntersectionObserver.

Uses `.card-reveal` / `.card-reveal.is-visible` CSS classes. Supports stagger via `delay` prop. Once visible, stays visible (no re-hide). Respects `prefers-reduced-motion`.

```tsx
<CardReveal delay={idx * 50}>
  <ResourceCard {...props} />
</CardReveal>
```

### 4.11 RevealImage (`/src/app/components/molecules/RevealImage.tsx`)

**Role:** Image wrapper with blur-to-sharp reveal on load. Shows neutral placeholder bg, then fades image in at `opacity 0 -> 1` over `0.4s`.

```tsx
<RevealImage src={url} alt="Report cover" className="w-full h-full object-cover img-zoom" />
```

### 4.12 HorizontalScroll (`/src/app/components/molecules/HorizontalScroll.tsx`)

**Role:** Transform-based horizontal scroll container for card carousels.

**Why transform instead of native scroll:** Uses `overflow-x: clip; overflow-y: visible` so card shadows and hover-lift transforms are never clipped vertically. Native `overflow: auto/hidden/scroll` forces both axes.

**Features:** Button navigation (chevrons), trackpad/wheel, touch drag with momentum, mouse drag, gradient edge fades, auto-appearing navigation arrows on hover.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fadeBg` | string | `'white'` | Background color for fade edges |
| `gap` | string | `'gap-4'` | Gap between children (Tailwind class) |

```tsx
<HorizontalScroll fadeBg="white">
  {cards.map(card => <div className="flex-shrink-0 w-64">{card}</div>)}
</HorizontalScroll>
```

### 4.13 ScrollFade (`/src/app/components/molecules/ScrollFade.tsx`)

**Role:** Lightweight horizontal scroll wrapper with edge fade masks for tabs, tags, and filter pills.

Uses native `overflow-x: auto` with hidden scrollbar. Unlike HorizontalScroll, does NOT need `overflow-y: visible`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fadeBg` | string | `'white'` | Fade edge color |
| `fadeWidth` | number | 32 | Fade width in px |
| `showButtons` | boolean | false | Hover-revealed chevron buttons |

```tsx
<ScrollFade fadeBg="var(--warm-200)" showButtons>
  <div className="flex gap-2">{pills}</div>
</ScrollFade>
```

### 4.14 EmptyState (`/src/app/components/molecules/EmptyState.tsx`)

**Role:** No-results state with icon, message, and optional action button.

**Visual:** Dashed border (`--warm-500`), warm-300 bg, fadeUp entrance animation.

```tsx
<EmptyState
  message="No results found matching your criteria."
  actionLabel="Clear all filters"
  onAction={handleClear}
/>
```

### 4.15 BackToTop (`/src/app/components/molecules/BackToTop.tsx`)

**Role:** Floating button that appears after scrolling past threshold (default: 600px).

**Positioning:** Mobile `bottom-16 right-4` (clears MobileFilterBar), Desktop `bottom-6 right-6`.

**Animation:** Fade + scale entrance (`opacity 0, scale(0.85), translateY(8px)` -> visible state).

---

## 5. Organisms

### 5.1 Header (`/src/app/components/Header.tsx`)

**Structure:**
1. **Top utility bar** (lg+ only): Trust message + contact info
2. **Main navigation**: Logo + nav links (Report Store active) + Industry dropdown + Contact CTA
3. **Mobile menu**: Hamburger toggle with full nav + search

**Dropdown pattern:** `onBlur` uses `relatedTarget`-based container check (not `setTimeout`) for reliable close behavior.

**Glass header:** `.glass-header` CSS class — `rgba(255,255,255,0.82)` with `blur(12px) saturate(1.4)`.

### 5.2 HeroSection (`/src/app/components/HeroSection.tsx`)

**Structure:**
1. **Dark hero banner** with animated globe (lazy-loaded WebGL)
2. **Search bar** with dropdown suggestions
3. **Search tag buttons** (no "Popular:" label prefix — removed)
4. **Stats row** with animated counters

**Search dropdown:** `relatedTarget`-based `onBlur` container check (same pattern as Header).

### 5.3 Footer (`/src/app/components/Footer.tsx`)

**Structure:** Multi-column footer with industry links, service links, company links, certifications, social links, and copyright.

### 5.4 FiltersPanel (`/src/app/components/FiltersPanel.tsx`)

**Role:** Desktop sidebar filter panel (lg+ only).

**Filter groups:** Industries, Geographies, Tags, Years. Each with checkbox list, counts, and show more/less toggle.

### 5.5 MobileFilterBar (`/src/app/components/MobileFilterBar.tsx`)

**Role:** Sticky floating dark pill centered at bottom of viewport (below lg breakpoint).

**Visual:** `rgba(10,10,10,0.88)` bg, `blur(20px)`, 9999px radius, centered via flexbox. Active filter count shown as brand-red counter badge.

**Safe area:** Uses `max(1rem, env(safe-area-inset-bottom, 1rem))` padding.

### 5.6 MobileFilterSheet (`/src/app/components/MobileFilterSheet.tsx`)

**Role:** Full-screen filter drawer for mobile.

**Features:**
- Collapsible accordion sections with smooth animation
- Active filter count per section
- Scrollable inner content with sticky header/footer
- Sort integrated as top-level toggle
- Focus trap for accessibility

### 5.7 FeaturedResearch (`/src/app/components/FeaturedResearch.tsx`)

**Layout:** Hero featured card (full-width) + 4 side report grid cards.

### 5.8 IndustryReportSection (`/src/app/components/IndustryReportSection.tsx`)

**Role:** Industry-scoped report browser with tabbed industry selection, subcategory pills, view mode toggle (list/grid), and meta variant toggle (A/B).

### 5.9 IndustrySectorsGrid (`/src/app/components/IndustrySectorsGrid.tsx`)

**Role:** Grid of industry sector cards with icons, report counts, and top subcategory preview.

### 5.10 IndustrySidebar (`/src/app/components/IndustrySidebar.tsx`)

**Role:** Desktop sidebar with industry tree navigation, subcategory expansion, tag filtering, region/year selectors.

### 5.11 ListingContextBanner (`/src/app/components/ListingContextBanner.tsx`)

**Role:** Context-aware banner with two zones:
- **Zone A:** Industry hero banner (dark, prominent, with subcategory pills)
- **Zone B:** Compact filter chips strip (light)

**States:** Empty (renders nothing), Industry only, Filters only, Industry + Filters.

### 5.12 CustomResearchCTA (`/src/app/components/CustomResearchCTA.tsx`)

**Role:** Dark-bg call-to-action section for custom research services. Features stat cards, service icons, and contact button.

### 5.13 HomeSections

Split across three files for code-splitting and organization:

| File | Sections |
|------|----------|
| `HomeSectionsA.tsx` | RecommendedForYou, AnalystPicksSection, TrendingStatistics, DailyDataHighlights, QuickAccess |
| `HomeSectionsB.tsx` | TrendingTopicsSection, ExploreByRegion |
| `HomeSectionsC.tsx` | Testimonials, UpcomingReportsSection |

---

## 6. Templates & Page Layout

### 6.1 Page Template (App.tsx)

The page has **two modes:**

**Mode 1 — Home (Discovery)**
When no industry/filters are active. Renders a curated editorial experience:

```
Header (sticky)
HeroSection (dark, globe, search)
SectionWrapper(white)  > FeaturedResearch
SectionWrapper(neutral50) > IndustrySectorsGrid
SectionWrapper(white)  > RecommendedForYou
SectionWrapper(neutral50) > AnalystPicksSection
SectionWrapper(white)  > IndustryReportSection
SectionWrapper(neutral50) > TrendingStatistics
SectionWrapper(white)  > DailyDataHighlights
SectionWrapper(neutral50) > QuickAccess
SectionWrapper(white)  > TrendingTopicsSection
SectionWrapper(neutral50) > ExploreByRegion
SectionWrapper(white)  > Testimonials
SectionWrapper(neutral50) > UpcomingReportsSection
CustomResearchCTA (dark)
Footer (dark)
MobileFilterBar (floating, < lg)
BackToTop (floating)
```

**Mode 2 — Listing (Filtered Results)**
When industry selected or search/filters applied:

```
Header (sticky)
ListingContextBanner (industry hero + filter chips)
Container(page)
  2-column grid (lg):
    Left: IndustrySidebar (desktop filters)
    Right:
      Sort bar + ViewToggle + count
      ResourceCard grid/list (with CardReveal + SkeletonCard loading)
      Pagination
      Load More button
Footer
MobileFilterBar (floating)
MobileFilterSheet (drawer overlay)
BackToTop (floating)
```

### 6.2 Animation Constants

| Constant | Value | Purpose |
|----------|-------|---------|
| `STAGGER_DELAY` | 50ms | Between each card reveal |
| `MAX_STAGGER_CARDS` | 8 | Cap stagger to first N cards |
| `CROSSFADE_OUT` | 100ms | Old content fade-out on filter change |
| `CROSSFADE_IN` | 280ms | New content fade-in |

### 6.3 Progressive Loading

| Constant | Value | Purpose |
|----------|-------|---------|
| `INITIAL_COUNT` | 12 | Cards shown on initial load |
| `LOAD_MORE_COUNT` | 20 | Cards added per "Load More" click |

### 6.4 Crossfade System

On filter/sort/view-mode change, content opacity dips to 0 briefly (`CROSSFADE_OUT`), then restores (`CROSSFADE_IN`). Prevents the jarring flash where old cards vanish and new cards pop in from opacity 0.

---

## 7. Design Tokens Reference

### 7.1 Color Palettes

**Warm Palette** (Primary surface system):

| Token | Hex | Usage |
|-------|-----|-------|
| `--warm-50` | `#fefdfd` | Lightest bg |
| `--warm-100` | `#fcfbfa` | Subtle bg |
| `--warm-200` | `#f9f7f6` | Section alternate bg (neutral50), card warm variant |
| `--warm-300` | `#f5f2f1` | Toggle pill container, skeleton shimmer base |
| `--warm-400` | `#f0ebe9` | Skeleton shimmer peak |
| `--warm-500` | `#eae5e3` | Borders, dividers, empty state border |
| `--warm-600` | `#d9d1ce` | Stronger borders |
| `--warm-700` | `#c8bcb8` | Warm badge border |
| `--warm-800` | `#b7a9a3` | Warm badge text (dark mode) |
| `--warm-900` | `#a6968e` | Warm badge bg (dark mode), IndustryBadge approx |

**Brand Red:**

| Token | Hex | Usage |
|-------|-----|-------|
| `--brand-red` | `#b01f24` | CTA buttons, focus rings, active nav |
| `--brand-red-hover` | `#8f181d` | Button hover |
| `--brand-red-active` | `#771419` | Button active |

**Full Red Scale:** `--red-50` through `--red-900` (maps closely to brand red)

**Accent Palettes:** Each has a full 50-900 scale:
- **Coral/Terracotta** (`--coral-*`): Expert badges, blockquote borders
- **Purple** (`--purple-*`): Premium/innovation badges
- **Periwinkle** (`--periwinkle-*`): Trust/reliability badges, content icon color
- **Perano** (`--perano-*`): Informational blue
- **Green** (`--green-*`): Growth metrics, success states, CAGR indicators
- **Amber** (`--amber-*`): Warning states
- **Rose** (`--rose-*`): Error states

### 7.2 Semantic Text Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--text-primary` | `#000000` | Primary headings |
| `--text-secondary` | `rgba(0,0,0,0.60)` | Secondary text |
| `--label-on-black` | `rgba(255,255,255,0.40)` | Labels on dark backgrounds |
| `--label-on-white` | `rgba(0,0,0,0.40)` | Labels on light backgrounds |

### 7.3 Spacing Scale (Base-10, 4px increments)

| Token | Value | Px |
|-------|-------|----|
| `--space-1` | 0.25rem | 4 |
| `--space-2` | 0.5rem | 8 |
| `--space-3` | 0.75rem | 12 |
| `--space-4` | 1rem | 16 |
| `--space-6` | 1.5rem | 24 |
| `--space-8` | 2rem | 32 |
| `--space-12` | 3rem | 48 |
| `--space-16` | 4rem | 64 |
| `--space-20` | 5rem | 80 |
| `--space-24` | 6rem | 96 |

### 7.4 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--rc-radius-image` | 2.5px | Image corners inside cards |
| `--rc-radius-card` | 10px | Card outer radius |
| `--rc-radius-card-inner` | 9px | Nested card radius (mini-cards) |
| `--radius-element` | 5px | Buttons, inputs, pills, tags, icon containers |
| `--radius-inner` | 2.5px | Skeleton shims, checkbox marks, inner details |

### 7.5 ResourceCard Mode Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--rc-content-px` | 1rem | Content horizontal padding |
| `--rc-content-pt` | 1rem | Content top padding |
| `--rc-content-pb` | 1.25rem | Content bottom padding |
| `--rc-image-mb` | 1rem | Image bottom margin |
| `--rc-meta-mb` | 0.75rem | Meta row bottom margin |
| `--rc-title-mb` | 0.5rem | Title bottom margin |
| `--rc-aspect-ratio` | 4/3 | Default card image aspect (overridden to 16/9 in all current usage) |

---

## 8. Custom Hook

### useReportFilters (`/src/app/components/hooks/useReportFilters.ts`)

**Role:** Encapsulates all filter, search, sort, and pagination state for listing mode.

**State managed:**
- `sidebarIndustry`: Selected industry (drives listing mode)
- `selectedSubIndustries`: Active subcategory filters
- `selectedTags`: Active tag filters
- `selectedRegions`: Active region filters
- `selectedYears`: Active year filters
- `searchQuery`: Search input text
- `sortBy`: Sort order selection

**Cross-industry consistency rules:**
1. When a sub-industry is toggled ON that doesn't belong to the current `sidebarIndustry` -> clear `sidebarIndustry` (switch to cross-industry mode)
2. When an industry is selected -> clear any sub-industries that don't belong to the newly selected industry
3. Banner pill clicks only show subs from the current industry, so no conflict is possible

**Uses `sonner` toast** for user feedback on filter actions.

---

## 9. Data Layer

### data.ts (`/src/app/components/data.ts`)

All data is static mock data. No API calls.

**Exported data:**

| Export | Type | Records | Description |
|--------|------|---------|-------------|
| `industries` | array | 14 | Industry objects with name, count, subcategories, tags, image |
| `reports` | array | 30+ | Report objects with full metadata |
| `analystPicks` | array | 4 | Analyst pick data for AnalystPickCardB |
| `stats` | array | 4 | StatCard data (market indicators) |
| `dailyHighlights` | array | 6 | DataHighlightCard data |
| `trendingTopics` | array | 10 | Trending topic data |
| `regions` | array | 8 | Region data for ExploreByRegion |
| `upcomingReports` | array | 5 | Upcoming report data |
| `subcategoryTagMap` | Map | - | Subcategory-to-tags mapping |

**Report data shape:**

```ts
{
  id: string,
  title: string,
  industry: string,
  subcat: string,           // Subcategory
  region: string,           // e.g., "Global", "India"
  date: string,             // e.g., "Dec 2024"
  pages: number,
  tables: number,           // Not displayed in grid cards
  figures: number,          // Not displayed in grid cards
  downloads: string,        // e.g., "15,420"
  projection: string,       // e.g., "$133.4B by 2030"
  formats: string[],        // e.g., ["PDF", "Excel", "PPT"]
  badge: string | null,     // e.g., "High Demand", "Hot", null
  image: string,            // Unsplash URL
}
```

---

## 10. Responsive & Mobile UX Decisions

### 10.1 Breakpoint Strategy

| Breakpoint | Width | Target Devices |
|------------|-------|----------------|
| XS | 320-375px | iPhone SE, small Android |
| SM | 390-428px | iPhone 14/15, modern phones |
| MD | 768px | iPad portrait |
| LG | 1024px | iPad landscape, small laptops |
| XL | 1280px | Laptops, desktops |
| 2XL | 1440px+ | Large monitors |

### 10.2 Touch Target Pattern

Consistent pattern for all interactive elements: **responsive padding** to meet 44px minimum on mobile while staying compact on desktop.

| Element | Mobile | Desktop |
|---------|--------|---------|
| Toggle buttons | `w-9 h-9` (36px) | `sm:w-7 sm:h-7` (28px) |
| Filter checkboxes | `py-2.5` | `sm:py-1.5` |
| Pagination buttons | `w-10 h-10` (40px) | `sm:w-8 sm:h-8` (32px) |
| Tag pills | `py-2` | `sm:py-1` |

### 10.3 Mobile-Specific Components

- **MobileFilterBar:** Floating dark pill at bottom center (< lg). Positioned with safe-area-inset awareness.
- **MobileFilterSheet:** Full-screen drawer with accordion sections, focus trap, sticky header/footer.
- **BackToTop:** Positioned at `bottom-16` on mobile (clears MobileFilterBar), `bottom-6` on desktop.

### 10.4 Responsive Grid Patterns

| Section | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| Report listing | 1 col | 2 col (`sm:grid-cols-2`) | 3 col (`xl:grid-cols-3`) |
| Industry sectors | 2 col | 3 col | 5 col |
| Trending topics | 2 col | 3 col | 5 col |
| Stats | 1 col | 2 col | 4 col |
| Data highlights | 2 col | 3 col | 6 col |
| Quick Access | 2 col | 3 col | 4-5 col |

### 10.5 Dropdown onBlur Pattern

Both `Header.tsx` and `HeroSection.tsx` use a `relatedTarget`-based container check instead of `setTimeout` for closing dropdowns:

```tsx
onBlur={(e) => {
  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
    setDropdownOpen(false);
  }
}}
```

**Reasoning:** `setTimeout` introduces race conditions and flickering. `relatedTarget` checks whether focus moved to another element within the same container, which is synchronous and reliable.

---

## 11. Animation System

### 11.1 Keyframe Animations (theme.css)

| Animation | Duration | Easing | Usage |
|-----------|----------|--------|-------|
| `fadeUp` | 0.35s | ease-out | Card entrances, skeleton load-more |
| `ripple` | 600ms | ease-out | Button click ripple |
| `marquee` | infinite | linear | Trust logo infinite scroll |
| `skeleton-pulse` | 1.5s | ease-in-out infinite | Skeleton shimmer |

### 11.2 CSS Class-Based Animations

| Class | Behavior | Trigger |
|-------|----------|---------|
| `.card-reveal` | Opacity 0 + translateY(12px), transition 0.45s | IO visibility |
| `.card-reveal.is-visible` | Opacity 1 + translateY(0) | IO intersection |
| `.img-zoom` | `transform: scale(1.05)` on 500ms cubic-bezier | `.group:hover` or `.group:focus-visible` |
| `.skeleton-shimmer` | Gradient sweep from warm-300 to warm-400 | Continuous |
| `.glass-header` | 82% white bg + blur(12px) + saturate(1.4) | Always on |

### 11.3 Reduced Motion

All animations respect `prefers-reduced-motion: reduce`:
- `.img-zoom`: transition + transform disabled
- `.card-reveal`: immediate visibility, no transition
- `.skeleton-shimmer`: static warm-300 background
- `.glass-header`: no backdrop-filter, 96% white fallback
- `CardReveal`, `FadeInSection`: immediate visibility via JS check

---

## 12. Accessibility

### 12.1 Focus Management

- **Focus ring:** 2px solid `--brand-red`, 2px offset (`:focus-visible`)
- **Mouse clicks:** Ring suppressed via `:focus:not(:focus-visible)`
- **Dark backgrounds:** White focus ring via `[data-dark] :focus-visible`

### 12.2 Semantic HTML

- Cards use `<article>` tags
- Sections use `<section>` tags with IDs for anchor linking
- Heading hierarchy: h1 (hero) > h2 (sections) > h3 (subsections) > h4 (card titles)
- Buttons have `aria-label` attributes
- Tooltips use `role="tooltip"`

### 12.3 Keyboard Navigation

- All interactive elements are focusable
- ViewToggle buttons have `aria-label` for screen readers
- BackToTop uses `tabIndex={visible ? 0 : -1}` to remove from tab order when hidden
- Dropdown menus close on blur with `relatedTarget` check

### 12.4 MobileFilterSheet Focus Trap

The mobile filter sheet implements a focus trap to prevent keyboard navigation from escaping the modal overlay.

---

## 13. Dead Code Registry

| Component | File | Status | Reason |
|-----------|------|--------|--------|
| `NewsletterSignup` | (exported but never rendered) | Intentionally retained | Future feature placeholder |
| `TopDownloads` | (exported but never rendered) | Intentionally retained | Future feature placeholder |

These components are catalogued as dead code but intentionally retained for future iteration.

---

## 14. Backlog

Two optional cosmetic items remain:

1. **Mobile menu open/close animation** — The hamburger menu in `Header.tsx` currently toggles visibility without entrance/exit animation.
2. **Footer accordion behavior on mobile** — Footer link groups could collapse into accordion sections on mobile for space efficiency.

---

## 15. File Map

```
/src
  /styles
    fonts.css              Font imports (DM Sans + Noto Serif)
    theme.css              All design tokens + CSS classes + keyframes
    index.css              CSS entry point
    tailwind.css           Tailwind v4 config

  /app
    App.tsx                Page component (default export) — routing, state, layout

    /components
      # ── ATOMS ──
      AnimatedArrow.tsx    Dual-arrow hover animation
      Badge.tsx            Universal badge system (11 themes, 3 variants, 4 sizes)
      Button.tsx           Primary interactive element (4 variants, 5 sizes)
      Card.tsx             Content container (3 variants, hover lift)
      Container.tsx        Width wrapper (5 presets)
      CTALink.tsx          Mid-tier link with animated arrow
      FadeInSection.tsx    IO-based section entrance animation
      InlineLink.tsx       Inline paragraph link
      SectionHeading.tsx   Section header (serif title, label, action)
      SectionWrapper.tsx   Section spacing + background alternation
      Tooltip.tsx          Portal-based tooltip
      ViewToggle.tsx       List/Grid toggle pill

      # ── MOLECULES ──
      ResourceCard.tsx     Multi-variant card (grid, list, compact, featured)
      /molecules
        index.ts           Barrel export
        AnalystPickCardB.tsx  Analyst pick card with blockquote
        BackToTop.tsx      Floating scroll-to-top button
        CardFooterRow.tsx  Date footer row
        CardMetaRow.tsx    Projection + region / region + date meta row
        CardReveal.tsx     IO-based card entrance animation
        DataHighlightCard.tsx  Daily data stat card
        EmptyState.tsx     No-results state
        HorizontalScroll.tsx  Transform-based card carousel
        IndustryBadge.tsx  Text-only industry label
        ReportGridCard.tsx Standalone grid card
        RevealImage.tsx    Fade-in image wrapper
        ScrollFade.tsx     Native-scroll with edge fades
        SkeletonCard.tsx   Loading placeholder (grid + list)
        StatCard.tsx       Key market indicator card

      # ── ORGANISMS ──
      Header.tsx           Sticky navigation with glass effect
      HeroSection.tsx      Hero banner with globe + search
      Footer.tsx           Multi-column footer
      FiltersPanel.tsx     Desktop sidebar filters
      MobileFilterBar.tsx  Floating bottom filter pill (mobile)
      MobileFilterSheet.tsx  Full-screen filter drawer (mobile)
      FeaturedResearch.tsx Hero + side grid layout
      IndustryReportSection.tsx  Tabbed industry browser
      IndustrySectorsGrid.tsx  Industry card grid
      IndustrySidebar.tsx  Desktop filter sidebar
      ListingContextBanner.tsx  Industry hero + filter chips
      CustomResearchCTA.tsx  Dark CTA section
      HomeSectionsA.tsx    Recommended, Analyst Picks, Stats, Data, Quick Access
      HomeSectionsB.tsx    Trending Topics, Explore by Region
      HomeSectionsC.tsx    Testimonials, Upcoming Reports

      # ── UTILITIES ──
      iconColors.ts        Icon color constants
      data.ts              Static mock data (industries, reports, etc.)
      /hooks
        useReportFilters.ts  Filter/search/sort/pagination hook
      /ui
        (shadcn primitives — accordion, dialog, sheet, etc.)
      /figma
        ImageWithFallback.tsx  Protected — img tag with fallback
```

---

*Document generated: March 10, 2026*
*Design System: Ken Bold DS v4.0*
*Audit Status: Clean (6-phase, 26-sub-task UI/UX audit complete)*
