"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollInit() {
  useEffect(() => {
    // ── Lenis: ultra-smooth scroll ──────────────────────────────────────────
    const lenis = new Lenis({
      lerp: 0.07,              // Cinematic smoothness
      wheelMultiplier: 1.2,
      touchMultiplier: 1.5,
      infinite: false,
      orientation: "vertical",
      gestureOrientation: "vertical",
      normalizeWheel: true,
      smoothWheel: true,
    });

    // ── CRITICAL: pipe Lenis scroll events into ScrollTrigger ───────────────
    lenis.on("scroll", ScrollTrigger.update);

    const ticker = gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0); // Prevent jump on hidden-tab resume

    // ── Refresh after fonts + images load ───────────────────────────────────
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(ticker);
      ScrollTrigger.getAll().forEach((t) => t.kill());
      window.removeEventListener("load", refresh);
    };
  }, []);
}
