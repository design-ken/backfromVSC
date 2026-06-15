// ─────────────────────────────────────────────────────────────────────────────
// COMPONENTS — Ken Research Workforce Case Study
// Design System: Project K v4.3
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import { useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

// ─── Shared ───────────────────────────────────────────────────────────────────

function ChapterLabel({ text, light }: { text: string; light?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 mb-3 text-[10px] font-semibold tracking-[.18em] uppercase ${
        light ? "text-[var(--periwinkle-500)]" : "text-[var(--purple-600)]"
      }`}
    >
      <span
        className={`inline-block w-6 h-px ${
          light ? "bg-[var(--periwinkle-500)]" : "bg-[var(--purple-600)]"
        }`}
      />
      {text}
    </div>
  );
}

// ─── ProgressBar ─────────────────────────────────────────────────────────────

export function ProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      if (!barRef.current) return;
      const p = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      barRef.current.style.width = `${p * 100}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div
      ref={barRef}
      style={{ width: 0 }}
      className="fixed top-0 left-0 h-[2px] bg-[var(--purple-600)] z-[1000] transition-[width_.1s_linear]"
      aria-hidden
    />
  );
}

// ─── SiteNav ─────────────────────────────────────────────────────────────────

export function SiteNav() {
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => {
      if (!navRef.current) return;
      if (window.scrollY > 60) navRef.current.classList.add("scrolled");
      else navRef.current.classList.remove("scrolled");
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <nav
      ref={navRef}
      className="
        fixed top-0 left-0 right-0 z-[999]
        flex justify-between items-center
        px-10 py-4 transition-all duration-500
        [&.scrolled]:bg-[rgba(12,12,24,0.88)] [&.scrolled]:backdrop-blur-xl
      "
      aria-label="Site navigation"
    >
      <span className="font-serif text-white text-lg font-semibold tracking-tight opacity-0 transition-opacity duration-500 [nav.scrolled_&]:opacity-100">
        Ken Research
      </span>
      <span className="font-sans text-[11px] font-medium text-white/60 border border-white/15 px-4 py-1.5 rounded-full tracking-widest uppercase">
        Case Study
      </span>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useGSAP(() => {
    if (reduce) return;
    // Slow parallax on hero content as page scrolls away
    gsap.to(".hero-content", {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, { scope: heroRef });

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative h-screen min-h-[680px] bg-[var(--dark-900)] flex flex-col justify-end px-10 pb-20 overflow-hidden"
      aria-labelledby="hero-headline"
    >
      {/* Aurora mesh */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 50%, rgba(128,108,224,.18) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 80% 30%, rgba(176,31,36,.07) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 60% 80%, rgba(195,198,249,.06) 0%, transparent 50%)
          `,
        }}
        aria-hidden
      />

      {/* Network SVG */}
      <HeroNetworkSVG />

      {/* Content */}
      <div className="hero-content relative z-10 max-w-[1100px]">
        <motion.p
          className="font-sans text-[11px] font-medium tracking-[.16em] uppercase text-[var(--periwinkle-500)] mb-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Manufacturing · India · Workforce Transformation
        </motion.p>

        <motion.h1
          id="hero-headline"
          className="font-serif text-[clamp(2.8rem,5.5vw,5.2rem)] font-bold text-[#f9f7f6] leading-[1.05] tracking-tight max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          From Disengaged Workforce to{" "}
          <em className="italic text-[var(--purple-400)]">High-Performance Culture</em>
        </motion.h1>

        <motion.div
          className="flex flex-wrap gap-3 mt-9"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {["60,000+ Employees", "Manufacturing Group", "India", "HR Consulting"].map((chip) => (
            <span
              key={chip}
              className="font-sans text-[12px] text-white/70 bg-white/[0.07] border border-white/[0.12] px-4 py-2 rounded-full backdrop-blur-sm"
            >
              {chip}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 right-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        aria-hidden
      >
        <span className="font-sans text-[10px] font-medium tracking-[.14em] uppercase text-white/40 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[var(--purple-600)]/70 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}

function HeroNetworkSVG() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#806ce0" stopOpacity=".8" />
          <stop offset="100%" stopColor="#806ce0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="rgba(128,108,224,.1)" strokeWidth="1" fill="none">
        {[
          [320,180,560,320],[560,320,820,200],[820,200,1040,380],
          [560,320,680,500],[820,200,680,500],[200,400,320,180],
          [200,400,560,320],[1040,380,900,560],
        ].map(([x1,y1,x2,y2],i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      {[
        {cx:320,cy:180,r:5,fill:"rgba(128,108,224,.5)"},
        {cx:560,cy:320,r:8,fill:"rgba(181,169,237,.7)"},
        {cx:820,cy:200,r:6,fill:"rgba(128,108,224,.5)"},
        {cx:1040,cy:380,r:5,fill:"rgba(195,198,249,.5)"},
        {cx:680,cy:500,r:7,fill:"rgba(128,108,224,.4)"},
        {cx:200,cy:400,r:4,fill:"rgba(181,169,237,.4)"},
        {cx:900,cy:560,r:5,fill:"rgba(128,108,224,.3)"},
      ].map(({cx,cy,r,fill},i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={fill} style={{animationDelay:`${i*.5}s`}} className="animate-[nodeFloat_6s_ease-in-out_infinite]" />
      ))}
      <circle cx="560" cy="320" r="60" fill="url(#nodeGlow)" opacity=".15" />
    </svg>
  );
}

// ─── Chapter 1: Challenge ─────────────────────────────────────────────────────

export function Chapter1Challenge() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".ch1-block",
      { opacity: 0, y: 32 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: "power2.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%", toggleActions: "play none none reverse" },
      }
    );
  }, { scope: ref });

  return (
    <section
      ref={ref}
      id="ch1"
      className="relative bg-[var(--dark-800)] px-10 py-[clamp(80px,10vw,130px)] overflow-hidden"
      aria-labelledby="ch1-heading"
    >
      {/* Grain */}
      <div className="absolute inset-0 opacity-30 mix-blend-multiply pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%22.06%22/%3E%3C/svg%3E')] bg-[length:200px]" aria-hidden />

      <div className="relative max-w-[1100px] mx-auto">
        <div className="ch1-block">
          <ChapterLabel text="Chapter 01" light />
          <h2 id="ch1-heading" className="font-serif text-[clamp(2rem,3.5vw,3rem)] font-semibold text-[#f9f7f6] mb-12 leading-tight">
            The Challenge
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 ch1-block">
          {[
            "A large diversified manufacturing group with over 60,000 employees across multiple production plants and corporate offices in India was facing declining engagement levels among frontline workers.",
            "Leadership observed rising grievance volumes, low participation in engagement initiatives, and limited employee voice at plant locations. Frontline managers lacked structured tools to drive communication and engagement.",
          ].map((text, i) => (
            <div key={i} className="border-l border-[var(--periwinkle-500)]/20 pl-7">
              <p className="font-sans text-[15px] leading-[1.8] text-white/65 font-light">{text}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14 ch1-block">
          {[
            { val: "60K+", lbl: "Employees across plants & offices" },
            { val: "↑", lbl: "Rising grievance volumes" },
            { val: "Low", lbl: "Survey participation rate" },
            { val: "Gap", lbl: "Frontline manager tools" },
          ].map(({ val, lbl }) => (
            <div key={lbl} className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-6 py-6">
              <span className="font-serif text-[2.2rem] font-bold text-[var(--purple-400)] block leading-none">{val}</span>
              <span className="font-sans text-[12px] text-white/45 mt-2 block leading-snug">{lbl}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Chapter 2: Objectives ────────────────────────────────────────────────────

const OBJECTIVES = [
  {
    num: "01",
    title: "Strengthen Communication & Employee Voice",
    body: "Establish structured mechanisms to enhance communication flow and ensure frontline employees have accessible channels to express feedback and concerns.",
  },
  {
    num: "02",
    title: "Increase Participation in Engagement Initiatives",
    body: "Improve accessibility and relevance of engagement programs to drive higher participation across plant-level workforce segments.",
  },
  {
    num: "03",
    title: "Enhance Frontline Manager Effectiveness",
    body: "Equip frontline managers with tools and frameworks to improve team communication, engagement, and day-to-day people management practices.",
  },
  {
    num: "04",
    title: "Reduce Grievances & Improve Workplace Climate",
    body: "Address root causes of employee dissatisfaction to reduce unresolved grievances and foster a more positive and productive work environment.",
  },
];

export function Chapter2Objectives() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useGSAP(() => {
    if (reduce) return;
    // Draw SVG threads when section enters
    gsap.to([".thread-h", ".thread-v"], {
      strokeDashoffset: 0,
      duration: 1.2,
      ease: "power2.inOut",
      stagger: 0.2,
      scrollTrigger: { trigger: ref.current, start: "top 55%", toggleActions: "play none none reverse" },
    });
  }, { scope: ref });

  return (
    <section
      ref={ref}
      id="ch2"
      className="relative bg-[var(--warm-200)] px-10 py-[clamp(80px,10vw,130px)] overflow-hidden"
      aria-labelledby="ch2-heading"
    >
      <div className="relative max-w-[1100px] mx-auto">
        <ChapterLabel text="Chapter 02" />
        <h2 id="ch2-heading" className="font-serif text-[clamp(1.8rem,3vw,2.8rem)] font-semibold text-[var(--black-900)] mb-3">
          Engagement Objectives
        </h2>
        <p className="font-sans text-[15px] text-[var(--black-500)] max-w-lg mb-14 leading-[1.7]">
          Four strategic pillars designed to transform frontline workforce dynamics
        </p>

        {/* Thread SVG overlay */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" aria-hidden>
          <defs>
            <linearGradient id="tg" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#806ce0" stopOpacity=".4" />
              <stop offset="100%" stopColor="#c3c6f9" stopOpacity=".2" />
            </linearGradient>
          </defs>
          <line className="thread-h" x1="28%" y1="38%" x2="72%" y2="38%" stroke="url(#tg)" strokeWidth="1.5" fill="none" strokeDasharray="600" strokeDashoffset="600" />
          <line className="thread-h" x1="28%" y1="72%" x2="72%" y2="72%" stroke="url(#tg)" strokeWidth="1.5" fill="none" strokeDasharray="600" strokeDashoffset="600" />
          <line className="thread-v" x1="50%" y1="38%" x2="50%" y2="72%" stroke="url(#tg)" strokeWidth="1.5" fill="none" strokeDasharray="400" strokeDashoffset="400" />
        </svg>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[820px]">
          {OBJECTIVES.map((obj, i) => (
            <motion.div
              key={obj.num}
              className="bg-[rgba(223,234,250,.2)] border border-[rgba(195,198,249,.4)] rounded-[20px] p-7 cursor-default"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6, scale: 1.02 }}
              style={{ transition: "box-shadow .35s" }}
            >
              <div className="font-serif text-[2.2rem] font-bold text-[rgba(128,108,224,.18)] leading-none mb-3">{obj.num}</div>
              <h3 className="font-sans text-[14px] font-semibold text-[var(--black-900)] mb-2 leading-snug">{obj.title}</h3>
              <p className="font-sans text-[13px] text-[var(--black-600)] leading-[1.7]">{obj.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Chapter 3: Transformation ───────────────────────────────────────────────

const PHASES = [
  {
    step: "Phase A",
    title: "Plant-Level Engagement Model Design",
    body: "Designed a customized engagement framework tailored specifically for blue-collar employees, considering plant dynamics, shift structures, and workforce accessibility.",
  },
  {
    step: "Phase B",
    title: "Employee Voice & Feedback Mechanisms",
    body: "Launched structured employee voice forums and anonymous feedback channels across plant locations, enabling consistent capture of workforce sentiment.",
  },
  {
    step: "Phase C",
    title: "Frontline Manager Capability Building",
    body: "Developed and deployed a frontline manager toolkit covering daily huddles, recognition practices, and wellbeing check-ins to strengthen team-level engagement.",
  },
  {
    step: "Phase D",
    title: "Accessibility-Driven Survey Design",
    body: "Introduced offline and simplified survey mechanisms to improve participation rates, ensuring inclusivity for employees with limited digital access.",
  },
];

export function Chapter3Transformation() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    PHASES.forEach((_, i) => {
      // Each timeline item animates on entry
      gsap.fromTo(
        `.ti-${i}`,
        { opacity: 0, x: -24 },
        {
          opacity: 1, x: 0, duration: 0.6, ease: "power2.out",
          scrollTrigger: { trigger: `.ti-${i}`, start: "top 78%", toggleActions: "play none none reverse" },
        }
      );
      // Progress bar fills on entry
      gsap.fromTo(
        `.tf-${i}`,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1, duration: 1, ease: "power2.inOut", delay: 0.3,
          scrollTrigger: { trigger: `.ti-${i}`, start: "top 78%", toggleActions: "play none none reverse" },
        }
      );
    });
  }, { scope: ref });

  return (
    <section
      ref={ref}
      id="ch3"
      className="relative bg-[var(--dark-700)] px-10 py-[clamp(80px,10vw,130px)] overflow-hidden"
      aria-labelledby="ch3-heading"
    >
      <div className="relative max-w-[1100px] mx-auto">
        <ChapterLabel text="Chapter 03" light />
        <h2 id="ch3-heading" className="font-serif text-[clamp(1.8rem,3vw,2.8rem)] font-semibold text-[#f9f7f6] mb-14 leading-tight">
          The Transformation
        </h2>

        <div className="flex flex-col max-w-[800px]">
          {PHASES.map(({ step, title, body }, i) => (
            <div key={step} className={`ti-${i} flex gap-8 pb-12 last:pb-0`}>
              {/* Left rail */}
              <div className="flex flex-col items-center min-w-[12px]">
                <div className="w-3 h-3 rounded-full bg-[var(--purple-600)] border-2 border-[rgba(128,108,224,.3)] shadow-[0_0_0_6px_rgba(128,108,224,.08)] flex-shrink-0" />
                {i < PHASES.length - 1 && (
                  <div className="w-px flex-1 mt-2 bg-gradient-to-b from-[rgba(128,108,224,.4)] to-[rgba(128,108,224,.03)]" />
                )}
              </div>
              {/* Content */}
              <div className="flex-1 pb-2">
                <div className="font-sans text-[10px] font-bold tracking-[.14em] uppercase text-[var(--purple-400)] mb-2">{step}</div>
                <h3 className="font-sans text-[17px] font-semibold text-[#f9f7f6] mb-2">{title}</h3>
                <p className="font-sans text-[14px] text-white/55 leading-[1.75]">{body}</p>
                {/* Animated fill bar */}
                <div className="mt-4 h-[2px] w-full bg-white/[0.05] rounded-full overflow-hidden">
                  <div className={`tf-${i} h-full rounded-full bg-gradient-to-r from-[var(--purple-600)] to-[var(--periwinkle-500)]`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Chapter 4: Impact ───────────────────────────────────────────────────────

const METRICS = [
  {
    target: 34,
    label: "Reduction in Unresolved Employee Grievances",
    desc: "Improved feedback mechanisms and structured escalation processes led to faster resolution and reduced grievance backlog.",
  },
  {
    target: 27,
    label: "Increase in Engagement Survey Participation",
    desc: "Enhanced accessibility and relevance of engagement initiatives significantly improved workforce participation across plants.",
  },
  {
    target: 9,
    label: "Improvement in Productivity Indicators",
    desc: "Strengthened frontline manager practices and improved workplace climate contributed to measurable gains in pilot plants.",
  },
];

const CIRCUMFERENCE = 2 * Math.PI * 26; // r=26

export function Chapter4Impact() {
  const ref = useRef<HTMLElement>(null);

  // Count-up + ring animation via GSAP on scroll entry
  useGSAP(() => {
    METRICS.forEach(({ target }, i) => {
      const el = document.getElementById(`cn-${i}`);
      const ring = document.getElementById(`ring-${i}`);
      if (!el || !ring) return;

      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2.2,
        ease: "power2.out",
        snap: { val: 1 },
        onUpdate: () => {
          el.textContent = `${Math.round(obj.val)}%`;
          ring.style.strokeDashoffset = String(CIRCUMFERENCE - (CIRCUMFERENCE * obj.val) / target);
        },
        scrollTrigger: {
          trigger: `#ic-${i}`,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    });
  }, { scope: ref });

  return (
    <section
      ref={ref}
      id="ch4"
      className="relative bg-[var(--warm-300)] px-10 py-[clamp(80px,10vw,130px)] overflow-hidden"
      aria-labelledby="ch4-heading"
    >
      <div className="relative max-w-[1100px] mx-auto">
        <ChapterLabel text="Chapter 04" />
        <h2 id="ch4-heading" className="font-serif text-[clamp(1.8rem,3vw,2.8rem)] font-semibold text-[var(--black-900)] mb-14">
          Measurable Impact
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-[1000px]">
          {METRICS.map(({ target, label, desc }, i) => (
            <motion.div
              key={label}
              id={`ic-${i}`}
              className="bg-white border border-[rgba(195,198,249,.3)] rounded-[20px] p-10 relative overflow-hidden"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -4 }}
            >
              {/* Growth ring */}
              <div className="relative w-16 h-16 mb-5">
                <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
                  <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(128,108,224,.08)" strokeWidth="4" />
                  <circle
                    id={`ring-${i}`}
                    cx="32" cy="32" r="26"
                    fill="none"
                    stroke="var(--purple-600)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={CIRCUMFERENCE}
                    style={{ transform: "rotate(-90deg)", transformOrigin: "32px 32px" }}
                  />
                </svg>
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[11px] font-bold text-[var(--purple-600)]">
                  {target}%
                </span>
              </div>

              {/* Count-up number */}
              <div className="font-serif text-[3.6rem] font-bold text-[var(--purple-600)] leading-none mb-1">
                <span id={`cn-${i}`} aria-live="polite">0%</span>
              </div>
              <p className="font-sans text-[13px] font-semibold text-[var(--black-800)] mt-3 mb-2 leading-snug">{label}</p>
              <p className="font-sans text-[12px] text-[var(--black-500)] leading-[1.7]">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Chapter 5: Voice ────────────────────────────────────────────────────────

export function Chapter5Voice() {
  const starsRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useGSAP(() => {
    if (reduce || !starsRef.current) return;
    const stars = starsRef.current.querySelectorAll(".star");
    gsap.fromTo(
      stars,
      { scale: 0, opacity: 0 },
      {
        scale: 1, opacity: 1, stagger: 0.12, ease: "back.out(1.7)", duration: 0.5,
        scrollTrigger: { trigger: starsRef.current, start: "top 75%", toggleActions: "play none none reverse" },
      }
    );
  });

  return (
    <section
      id="ch5"
      className="relative bg-[var(--dark-900)] px-10 py-[clamp(80px,10vw,130px)] overflow-hidden"
      aria-labelledby="ch5-quote"
    >
      <div className="relative max-w-[1100px] mx-auto">
        <ChapterLabel text="Chapter 05 — Client Voice" light />

        <motion.div
          className="max-w-[800px] mt-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Decorative quote mark */}
          <div className="font-serif text-[120px] leading-[.7] text-[rgba(128,108,224,.12)] select-none mb-2" aria-hidden>
            "
          </div>
          <blockquote>
            <p
              id="ch5-quote"
              className="font-serif text-[clamp(1.3rem,2.5vw,2rem)] text-white/90 italic leading-[1.55] pl-5"
            >
              Ken Research's approach gave us the structured framework we needed. The shift in our
              plant-level engagement culture — from passive compliance to active participation — has
              been remarkable. Our frontline teams now have a voice, and our managers have the tools
              to listen.
            </p>
          </blockquote>

          <div className="flex flex-wrap items-center gap-5 mt-10 pl-5">
            {/* Avatar */}
            <div
              className="w-13 h-13 rounded-full flex items-center justify-center font-sans font-semibold text-[14px] text-white"
              style={{ width: 52, height: 52, background: "linear-gradient(135deg, var(--purple-600), var(--periwinkle-500))" }}
              aria-hidden
            >
              VP
            </div>
            <div>
              <p className="font-sans text-[14px] font-semibold text-white">VP – People &amp; Culture</p>
              <p className="font-sans text-[12px] text-white/45">Confidential Manufacturing Group · India</p>
            </div>
            {/* Stars */}
            <div ref={starsRef} className="ml-auto flex items-center gap-1" aria-label="Rating: 4.4 out of 5">
              {[1,2,3,4,5].map((n) => (
                <span
                  key={n}
                  className="star text-[18px]"
                  style={{ color: n <= 4 ? "#f0a500" : "rgba(240,165,0,.4)", opacity: 0 }}
                  aria-hidden
                >
                  ★
                </span>
              ))}
              <span className="font-sans text-[13px] font-semibold text-white/55 ml-2">4.4 / 5</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Closing Scene ────────────────────────────────────────────────────────────

const RELATED = [
  { tag: "Retail", title: "Workforce Optimization in India Retail Sector" },
  { tag: "FMCG", title: "Post-Merger Culture Integration Strategy" },
  { tag: "Logistics", title: "Supply Chain Talent Strategy & Planning" },
  { tag: "Healthcare", title: "Frontline Healthcare Worker Engagement Program" },
];

export function ClosingScene() {
  return (
    <section
      id="closing"
      className="relative bg-[var(--warm-200)] px-10 py-[clamp(80px,10vw,120px)] overflow-hidden"
    >
      {/* CTA */}
      <div className="text-center mb-20">
        <motion.h2
          className="font-serif text-[clamp(2rem,3.5vw,3.2rem)] font-bold text-[var(--black-900)] mb-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Ready to Transform Your Workforce?
        </motion.h2>
        <motion.p
          className="font-sans text-[15px] text-[var(--black-500)] mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Partner with Ken Research for data-driven market intelligence and consulting
        </motion.p>
        <motion.a
          href="https://www.kenresearch.com/case-studies/evaluate-your-next-strategic-move"
          className="inline-flex items-center gap-3 bg-[var(--red-600)] text-white font-sans font-medium text-[15px] px-9 py-4 rounded-full transition-shadow duration-300"
          whileHover={{ scale: 1.04, y: -3 }}
          transition={{ type: "spring", stiffness: 280, damping: 20 }}
        >
          Evaluate Your Next Strategic Move
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
          </svg>
        </motion.a>
      </div>

      {/* Related */}
      <div className="max-w-[1100px] mx-auto">
        <p className="font-sans text-[11px] font-semibold tracking-[.14em] uppercase text-[var(--black-500)] mb-6">
          Related Case Studies
        </p>
        <div className="flex gap-5 overflow-x-auto pb-3" style={{ scrollbarWidth: "none" }}>
          {RELATED.map(({ tag, title }, i) => (
            <motion.div
              key={tag}
              className="flex-shrink-0 w-[280px] bg-white border border-[rgba(195,198,249,.35)] rounded-[16px] p-6 cursor-pointer"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, boxShadow: "0 12px 36px rgba(128,108,224,.1)" }}
            >
              <span className="font-sans text-[10px] font-semibold tracking-[.12em] uppercase text-[var(--purple-600)] mb-2 block">{tag}</span>
              <p className="font-serif text-[14px] font-semibold text-[var(--black-900)] leading-snug">{title}</p>
              <span className="font-sans text-[12px] text-[var(--black-500)] mt-3 block">Read more →</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
