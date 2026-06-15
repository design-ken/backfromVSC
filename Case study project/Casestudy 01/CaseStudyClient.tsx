"use client";

import { useScrollInit } from "./hooks/useScrollInit";
import { ProgressBar } from "./components/ProgressBar";
import { SiteNav } from "./components/SiteNav";
import { Hero } from "./components/Hero";
import { Chapter1Challenge } from "./components/Chapter1Challenge";
import { Chapter2Objectives } from "./components/Chapter2Objectives";
import { Chapter3Transformation } from "./components/Chapter3Transformation";
import { Chapter4Impact } from "./components/Chapter4Impact";
import { Chapter5Voice } from "./components/Chapter5Voice";
import { ClosingScene } from "./components/ClosingScene";

export default function CaseStudyClient() {
  // Initialise Lenis smooth scroll + GSAP ScrollTrigger sync
  useScrollInit();

  return (
    <main id="main-content" className="relative">
      {/* Fixed UI chrome */}
      <ProgressBar />
      <SiteNav />

      {/* Cinematic scroll journey */}
      <Hero />
      <Chapter1Challenge />
      <Chapter2Objectives />
      <Chapter3Transformation />
      <Chapter4Impact />
      <Chapter5Voice />
      <ClosingScene />
    </main>
  );
}
