# Responsive Implementation Log — Ken Research Report Store
## Status: COMPLETE (Phase 1 + Phase 2 + Mobile UX Deep Pass)
## Date: March 10, 2026
## Audit: Complete | Implementation: Done

---

## TASK OVERVIEW

Mobile-first responsive pass + large-screen guardrails + content-level mobile UX audit.
Two rounds: Round 1 = structural responsive, Round 2 = deep mobile UX content audit.

---

## ROUND 1 — STRUCTURAL RESPONSIVE (Completed)

### Task 1.1: CustomResearchCTA stats grid → [x] DONE
### Task 1.2: Hero globe responsive visibility → [x] DONE
### Task 1.3: Hero min-height landscape fix → [x] DONE
### Task 1.4: Mobile filter access → [x] DONE
### Task 2.1: Listing toolbar mobile layout → [x] DONE
### Task 2.3: Footer brand column at md → [x] DONE

---

## ROUND 2 — MOBILE UX DEEP PASS

### Fix R2-1: SectionHeading — All "View All" CTAs restored on mobile
- **File**: `SectionHeading.tsx`
- **Issue**: `action` prop was rendered inside `hidden md:flex` — ALL section CTAs (View All, View All Picks, View All Topics, View All Upcoming, View Full Archive) were invisible below 768px
- **Fix**: Removed `hidden md:flex` wrapper from action — CTAs now always visible. labelEndSlot still hidden on md+ inline, but now shown below heading on mobile via separate `flex md:hidden mt-3` block
- **Impact**: ~8 sections now have working "View All" navigation on mobile
- **Status**: [x] DONE

### Fix R2-2: "Notify Me" button on mobile (Upcoming Reports)
- **File**: `HomeSectionsC.tsx`
- **Issue**: `hidden sm:block` made the Notify Me button invisible on mobile. This is a primary CTA for upcoming reports — users couldn't pre-register.
- **Fix**: Added a separate mobile-only `flex sm:hidden mt-2.5` block with a smaller (xs size) Notify Me button below the meta row. Desktop version unchanged.
- **Status**: [x] DONE

### Fix R2-3: Sort dropdown accessible on mobile
- **Files**: `MobileFilterSheet.tsx`, `App.tsx`
- **Issue**: Sort dropdown was `hidden sm:block` with no mobile alternative. Mobile users had no way to sort reports.
- **Fix**: Added `sortBy` and `onSortChange` props to MobileFilterSheet. New "Sort By" filter section with chip toggles for all 5 sort options. Wired from App.tsx via `f.sortBy` and `f.setSortBy`.
- **Status**: [x] DONE

### Fix R2-4: IndustryReportSection controls visible on mobile
- **File**: `IndustryReportSection.tsx`
- **Issue**: Both meta variant switcher and view mode toggle were `hidden sm:flex` — mobile users were stuck in list view with no ability to switch.
- **Fix**: Meta variant switcher is now always visible (removed `hidden sm:` prefix), with text labels `hidden sm:inline` (icons always show). View mode toggle stays `hidden sm:flex` since mobile always shows list view (appropriate for narrow screens).
- **Status**: [x] DONE

### Fix R2-5: Listing toolbar context visible on mobile
- **File**: `App.tsx`
- **Issue**: Industry name in results summary was `hidden sm:inline` — mobile users saw "42 reports" with no context of which industry.
- **Fix**: Removed `hidden sm:inline` from industry name span. Only search query context stays `hidden sm:inline` (less critical + can overflow). Added `min-w-0 truncate` to the `<p>` to prevent overflow.
- **Status**: [x] DONE

### Fix R2-6: AnalystPick cards — better mobile peek
- **File**: `HomeSectionsA.tsx`
- **Issue**: Cards at fixed `320px` width on a 375px viewport left only 55px (minus padding), so no visible "peek" to indicate scrollability.
- **Fix**: Changed to `w-[280px] sm:w-[320px]` — mobile gets 280px cards, leaving ~63px peek + scroll indicator visible. Desktop unchanged at 320px.
- **Status**: [x] DONE

---

## FILES MODIFIED (All rounds)

| File | Changes |
|------|---------|
| `CustomResearchCTA.tsx` | Stats grid responsive |
| `HeroSection.tsx` | Globe hidden lg:block, min-height, max-w consistent |
| `MobileFilterSheet.tsx` | Full rewrite + sort section |
| `App.tsx` | Filter trigger, sheet render, toolbar layout, context info |
| `Footer.tsx` | Brand col-span-2 at md |
| `SectionHeading.tsx` | Actions always visible, labelEndSlot mobile fallback |
| `HomeSectionsC.tsx` | Mobile Notify Me button |
| `IndustryReportSection.tsx` | Meta variant switcher visible on mobile |
| `HomeSectionsA.tsx` | AnalystPick responsive card width |

## LARGE SCREEN GUARDRAILS — VERIFIED
All sections properly constrained by `--container-page: 75rem` via Container component.
