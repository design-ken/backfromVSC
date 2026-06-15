import { ThumbsUp, Star, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";
import { analystPicks } from "./data";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { iconColors } from "./iconColors";
import { SectionHeading } from "./SectionHeading";
import { Badge } from "./Badge";
import { CardButton } from "./CardButton";

/* ─── Analyst Picks ─── */
export function AnalystPicksSection({ onViewReport }: { onViewReport: (id: string) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', checkScroll); ro.disconnect(); };
  }, [checkScroll]);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>(':scope > div')?.offsetWidth ?? 340;
    el.scrollBy({ left: dir === 'left' ? -cardWidth - 16 : cardWidth + 16, behavior: 'smooth' });
  };

  return (
    <div>
      <SectionHeading label="Expert Curated" title="Analyst Picks" subtitle="Hand-picked by our senior research analysts" />

      {/* Scroll wrapper with fade masks + arrows */}
      <div className="relative" style={{ overflow: 'clip' }}>
        {/* Left fade + arrow */}
        {canScrollLeft && (
          <>
            <div
              className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to right, var(--warm-300), transparent)' }}
            />
            <button
              onClick={() => scroll('left')}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-white hover:bg-[var(--black-50)] transition-all cursor-pointer rounded-full border border-[var(--black-200)]"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" color={iconColors.utility} />
            </button>
          </>
        )}

        {/* Right fade + arrow */}
        {canScrollRight && (
          <>
            <div
              className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to left, var(--warm-300), transparent)' }}
            />
            <button
              onClick={() => scroll('right')}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-white hover:bg-[var(--black-50)] transition-all cursor-pointer rounded-full border border-[var(--black-200)]"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" color={iconColors.utility} />
            </button>
          </>
        )}

        {/* Scrollable row */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth -mx-4 px-4 py-4 -my-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {analystPicks.slice(0, 6).map((pick, i) => (
            <div
              key={i}
              className="bg-white p-4 hover:shadow-md hover:-translate-y-1 transition-all group cursor-pointer flex-shrink-0 border border-[var(--black-200)] rounded-[var(--rc-radius-card)] flex flex-col"
              style={{ width: '340px' }}
              onClick={() => onViewReport(pick.report.id)}
            >
              <div className="flex items-start gap-3 mb-2.5">
                <div className="w-8 h-8 rounded-full bg-[var(--black-100)] text-black/60 flex items-center justify-center flex-shrink-0" style={{ fontSize: 'var(--text-xs)' }}>{pick.analyst.initials}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-black/80" style={{ fontSize: 'var(--text-nav)' }}>{pick.analyst.name}</p>
                  <p className="text-black/40" style={{ fontSize: 'var(--text-xs)' }}>{pick.analyst.role}</p>
                </div>
                <Badge variant="rounded" size="xs" theme="coral" bordered>Expert Pick</Badge>
              </div>
              <blockquote className="text-black/50 italic mb-3 pl-3 leading-relaxed" style={{ fontSize: 'var(--text-nav)', borderLeft: '2px solid var(--black-300)' }}>&ldquo;{pick.quote}&rdquo;</blockquote>
              <div className="flex items-start gap-3 p-2.5 border border-[var(--black-200)] rounded-[5px]" style={{ background: 'var(--black-100)' }}>
                <div className="w-12 h-9 overflow-hidden flex-shrink-0" style={{ borderRadius: 'var(--rc-radius-image)' }}>
                  <ImageWithFallback src={pick.report.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-black/80 line-clamp-2 group-hover:text-black transition-colors leading-snug" style={{ fontSize: 'var(--text-xs)' }}>{pick.report.title}</h4>
                  <p className="text-black/40 mt-0.5" style={{ fontSize: 'var(--text-xs)' }}>{pick.report.industry} &middot; {pick.report.region}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between pt-3" style={{ borderTop: '1px solid var(--black-200)' }}>
                <div className="flex gap-3 text-black/40" style={{ fontSize: 'var(--text-xs)' }}>
                  <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" />Helpful</span>
                </div>
                <CardButton size="xs" variant="secondary" onClick={() => onViewReport(pick.report.id)}>View Report</CardButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}