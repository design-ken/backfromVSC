# Atomic Design Gap Analysis — Ken Research Report Store
## Status: PARKED (not yet implemented)
## Date: March 10, 2026
## Context: Pre-handover DS audit, all dead files deleted, Button + Container tokenized

---

## EXISTING INVENTORY (Well-structured)

### Atoms (11)
| Component | File | Status |
|-----------|------|--------|
| `Badge` (+9 wrappers) | `Badge.tsx` | Excellent — 11 themes, 3 variants, 4 sizes |
| `Button` | `Button.tsx` | Full — 4 variants, 5 sizes, shimmer/ripple |
| `CTALink` | `CTALink.tsx` | 3 sizes, light/dark |
| `InlineLink` | `InlineLink.tsx` | Light/dark |
| `AnimatedArrow` | `AnimatedArrow.tsx` | Controlled + internal hover |
| `Container` | `Container.tsx` | 5 width presets, responsive padding tokens |
| `Tooltip` | `Tooltip.tsx` | Portal-based, repositions on scroll |
| `iconColors` | `iconColors.ts` | Content (#806ce0) + Utility (#737373) |
| `IndustryBadge` | `molecules/IndustryBadge.tsx` | (mis-filed — it's an atom) |
| `RevealImage` | `molecules/RevealImage.tsx` | Blur-to-sharp load reveal |
| `Card` | `Card.tsx` | 3 variants, 4 padding, 4 shadow presets |

### Molecules (7)
| Component | File | Status |
|-----------|------|--------|
| `CardMetaRow` | `molecules/CardMetaRow.tsx` | 2 variants (A/B) |
| `CardFooterRow` | `molecules/CardFooterRow.tsx` | Date row |
| `ViewToggle` | `ViewToggle.tsx` | List/Grid |
| `ScrollFade` | `molecules/ScrollFade.tsx` | Fade masks + nav buttons |
| `HorizontalScroll` | `molecules/HorizontalScroll.tsx` | Full snap scroll |
| `EmptyState` | `molecules/EmptyState.tsx` | Zero-results placeholder |
| `BackToTop` | `molecules/BackToTop.tsx` | Floating FAB |

### Organisms (9)
| Component | File | Status |
|-----------|------|--------|
| `ResourceCard` (4 variants) | `ResourceCard.tsx` | grid/list/compact/featured |
| `ReportGridCard` | `molecules/ReportGridCard.tsx` | Section card |
| `AnalystPickCardB` | `molecules/AnalystPickCardB.tsx` | Analyst pick card |
| `StatCard` | `molecules/StatCard.tsx` | Key metric stat |
| `DataHighlightCard` | `molecules/DataHighlightCard.tsx` | Live data card |
| `SectionHeading` | `SectionHeading.tsx` | label/title/subtitle/actions/level |
| `SectionWrapper` | `SectionWrapper.tsx` | bg alternation + spacing |
| `FadeInSection` | `FadeInSection.tsx` | IO-based reveal |
| `SkeletonCard` | `molecules/SkeletonCard.tsx` | grid/list loading state |

---

## MISSING — Inline patterns to extract

### ATOMS (6)
| # | Component | Usages | Location |
|---|-----------|--------|----------|
| A1 | `AvatarInitials` | 3x | AnalystPickCardB:67, HomeSectionsC:110, Header (conceptual) |
| A2 | `Divider` | 5x | App.tsx:215,232, Header:131, HomeSectionsB:151, HomeSectionsC:107,144 |
| A3 | `IconBox` | 4x | HomeSectionsB:88, HomeSectionsC:240, HomeSectionsC:196, CustomResearchCTA |
| A4 | `ProgressBar` | 1x | App.tsx:383-392 |
| A5 | `StarRating` | 1x | HomeSectionsC:87-93 |
| A6 | `BackButton` | 1x | App.tsx:205-213 |

### MOLECULES (5)
| # | Component | Usages | Location |
|---|-----------|--------|----------|
| M1 | `SegmentedControl` | 4x | ViewToggle, HomeSectionsA:176-212, IndustryReportSection (2 instances) |
| M2 | `TabBar` | 2x | HomeSectionsA:226-260, IndustryReportSection:66-101 |
| M3 | `ChipGroup` | 3x | IndustryReportSection:108-140, MobileFilterSheet, HomeSectionsB:237-253 |
| M4 | `Pagination` | 1x | HomeSectionsA:289-329 (old file deleted, needs replacement) |
| M5 | `SortSelect` | 1x | App.tsx:233-251 |

### ORGANISMS (3)
| # | Component | Usages | Location |
|---|-----------|--------|----------|
| O1 | `TestimonialCard` | 1x | HomeSectionsC:76-138 |
| O2 | `LogoMarquee` | 1x | HomeSectionsC:142-172 |
| O3 | `SearchBar` | 1x | HeroSection:207-289 |

### TEMPLATES (1)
| # | Component | Description |
|---|-----------|-------------|
| T1 | `ReportStoreTemplate` | Header + Hero + [Sidebar+Content] + Sections + CTA + Footer + BackToTop |

---

## PRIORITY PHASES

**Phase 1 (highest reuse):** SegmentedControl, Divider, AvatarInitials, IconBox, TabBar
**Phase 2 (DS completeness):** ChipGroup, Pagination, ProgressBar, StarRating, SortSelect
**Phase 3 (full coverage):** TestimonialCard, LogoMarquee, SearchBar, BackButton, ReportStoreTemplate
