import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "VP Strategy",
    company: "Reliance Industries",
    logo: "Reliance",
    logoStyle: { fontSize: "17px", fontFamily: "var(--font-serif)", fontWeight: 600, letterSpacing: "0.5px" } as React.CSSProperties,
    text: "Ken Research's healthcare reports have been instrumental in our strategic planning. The depth of analysis and accuracy of projections are unmatched in the industry.",
    rating: 5,
  },
  {
    name: "Sarah Al-Mazrouei",
    role: "Head of Research",
    company: "ADNOC",
    logo: "ADNOC",
    logoStyle: { fontSize: "16px", fontFamily: "var(--font-sans)", fontWeight: 800, letterSpacing: "3.5px", textTransform: "uppercase" as const } as React.CSSProperties,
    text: "We rely on Ken Research for our energy sector intelligence. Their GCC coverage is the most comprehensive available in the market today.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Partner",
    company: "McKinsey & Company",
    logo: "McKinsey",
    logoStyle: { fontSize: "18px", fontFamily: "var(--font-serif)", fontWeight: 600, letterSpacing: "0.3px" } as React.CSSProperties,
    text: "The data quality and timeliness of Ken Research reports consistently exceed our expectations. A trusted resource for our consulting engagements.",
    rating: 5,
  },
];

const trustLogos: {
  name: string;
  size?: string;
  weight?: number;
  tracking?: string;
  serif?: boolean;
  uppercase?: boolean;
}[] = [
  { name: "FORTUNE 500", size: "14px", weight: 800, tracking: "3px", uppercase: true },
  { name: "McKinsey", size: "18px", weight: 600, serif: true, tracking: "0.3px" },
  { name: "Deloitte", size: "18px", weight: 700, tracking: "0px" },
  { name: "BCG", size: "15px", weight: 800, tracking: "4px", uppercase: true },
  { name: "KPMG", size: "16px", weight: 800, tracking: "3px", uppercase: true },
  { name: "Reliance", size: "18px", weight: 600, serif: true, tracking: "0.5px" },
  { name: "ADNOC", size: "15px", weight: 800, tracking: "3.5px", uppercase: true },
];

export function Testimonials() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div>
      {/* Section heading — light text for dark bg */}
      <div className="text-center mb-10 md:mb-12">
        <p
          className="tracking-[0.15em] uppercase mb-2"
          style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)" }}
        >
          Client Testimonials
        </p>
        <h2
          className="leading-[1.1] tracking-[-0.01em]"
          style={{
            fontFamily: "var(--font-serif)",
            fontWeight: 400,
            fontSize: "clamp(1.375rem, 3vw, 1.875rem)",
            color: "rgba(255,255,255,0.92)",
          }}
        >
          Trusted by Industry Leaders
        </h2>
        <p
          className="mt-2 leading-relaxed mx-auto max-w-lg"
          style={{ fontSize: "var(--text-nav)", color: "rgba(255,255,255,0.4)" }}
        >
          Join 50,000+ professionals who rely on our research for strategic decision-making
        </p>
      </div>

      {/* Testimonial cards */}
      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="relative flex flex-col overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.04)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              borderRight: "1px solid rgba(255,255,255,0.08)",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "10px",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              transition:
                "box-shadow 0.4s cubic-bezier(0.16,1,0.3,1), transform 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease, background 0.4s ease",
              boxShadow:
                hoveredCard === i
                  ? "0 8px 32px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.2)"
                  : "0 1px 3px rgba(0,0,0,0.1)",
              transform: hoveredCard === i ? "translateY(-3px)" : "translateY(0)",
              borderColor:
                hoveredCard === i
                  ? "rgba(255,255,255,0.14)"
                  : "rgba(255,255,255,0.08)",
            }}
            onMouseEnter={() => setHoveredCard(i)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Card top: Company logo + quote icon */}
            <div
              className="flex items-center justify-between px-5 pt-5 pb-4"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-center gap-3">
                {/* Logo mark */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.6)",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {t.company
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                </div>
                {/* Company text logo */}
                <span
                  className="select-none"
                  style={{
                    ...t.logoStyle,
                    color: "rgba(255,255,255,0.7)",
                  }}
                >
                  {t.logo}
                </span>
              </div>
              <Quote
                className="h-5 w-5 flex-shrink-0"
                style={{ color: "rgba(255,255,255,0.12)" }}
              />
            </div>

            {/* Card body: stars + quote */}
            <div className="px-5 pt-4 pb-5 flex flex-col flex-1">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--amber-500)", fill: "var(--amber-500)" }}
                  />
                ))}
              </div>
              <p
                className="leading-relaxed flex-1"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  fontSize: "var(--text-nav)",
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                &ldquo;{t.text}&rdquo;
              </p>
            </div>

            {/* Card footer: avatar + name */}
            <div
              className="flex items-center gap-3 px-5 py-4"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  fontSize: "var(--text-xs)",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                {t.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="min-w-0">
                <p
                  className="truncate"
                  style={{ fontSize: "var(--text-nav)", color: "rgba(255,255,255,0.8)" }}
                >
                  {t.name}
                </p>
                <p
                  className="truncate"
                  style={{ fontSize: "var(--text-xs)", color: "rgba(255,255,255,0.35)" }}
                >
                  {t.role}, {t.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trust logos bar */}
      <div
        className="mt-10 pt-8 flex flex-col items-center gap-5"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <span
          className="uppercase tracking-widest"
          style={{
            fontSize: "var(--badge-xs-font, 10px)",
            letterSpacing: "2.5px",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          Trusted by leading organizations worldwide
        </span>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {trustLogos.map((logo) => (
            <span
              key={logo.name}
              className="inline-flex items-center transition-colors duration-300 select-none"
              style={{
                fontSize: logo.size || "16px",
                fontFamily: logo.serif
                  ? "var(--font-serif)"
                  : "var(--font-sans)",
                fontWeight: logo.weight || 700,
                letterSpacing: logo.tracking || "0.5px",
                textTransform: logo.uppercase
                  ? ("uppercase" as const)
                  : ("none" as const),
                color: "rgba(255,255,255,0.2)",
              }}
            >
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
