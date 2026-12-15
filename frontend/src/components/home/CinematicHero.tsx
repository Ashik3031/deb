"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Play,
  Pause,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { HeroStaticBackdrop } from "./HeroStaticBackdrop";

const HeroScene3D = dynamic(() => import("./HeroScene3D"), {
  ssr: false,
  loading: () => null,
});

const FLOATING_CHALLENGES = [
  { label: "High Interest", pos: "left-[4%] top-[24%] xl:left-[7%]", delay: "0s" },
  { label: "Multiple Loans", pos: "right-[4%] top-[23%] xl:right-[7%]", delay: "0.8s" },
  { label: "Overdue Payments", pos: "left-[2%] top-[52%] xl:left-[5%]", delay: "1.5s" },
  { label: "Financial Stress", pos: "right-[2%] top-[50%] xl:right-[5%]", delay: "2.1s" },
  { label: "Collection Calls", pos: "left-[10%] bottom-[17%] hidden xl:flex", delay: "1.1s" },
];

const STORY_CHAPTERS = [
  {
    step: "01",
    title: "When Commitments Multiply",
    text: "Across the UAE, credit cards, personal loans, and installment plans can quickly overlap—turning manageable obligations into monthly stress.",
  },
  {
    step: "02",
    title: "A Calm, Confidential Reset",
    text: "DebZero replaces scattered balances and uncertainty with a single structured financial overview built around your real circumstances.",
  },
  {
    step: "03",
    title: "Guided Advisory & Action",
    text: "Our specialists map realistic restructuring, consolidation, or settlement readiness pathways—without judgment and without false promises.",
  },
  {
    step: "04",
    title: "Forward Towards Clarity",
    text: "Track every milestone inside your secure mobile-first customer portal as you move steadily toward lasting financial confidence.",
  },
];

export function CinematicHero() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const scrollProgressRef = React.useRef(0);
  const [scrollLight, setScrollLight] = React.useState(0);
  const [use3D, setUse3D] = React.useState(false);
  const [motionPaused, setMotionPaused] = React.useState(false);
  const [storyOpen, setStoryOpen] = React.useState(false);
  const [activeChapter, setActiveChapter] = React.useState(0);

  // Enable WebGL 3D scene on desktop viewports when reduced motion is not preferred
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wideEnough = window.innerWidth >= 1024;
    setUse3D(!reduced && wideEnough);

    const onResize = () => {
      const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setUse3D(!r && window.innerWidth >= 1024);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Subtle GSAP ScrollTrigger transition brightening the horizon on scroll (no scroll hijacking)
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          setScrollLight(Math.round(self.progress * 20) / 20);
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="DebZero Introduction"
      className={`relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-24 pb-16 ${
        motionPaused ? "dz-motion-paused" : ""
      }`}
    >
      {/* Layered visual environment: static/mobile backdrop + desktop 3D canvas */}
      <HeroStaticBackdrop brighten={scrollLight} />

      {use3D && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
        >
          <HeroScene3D
            scrollProgressRef={scrollProgressRef}
            paused={motionPaused}
          />
        </div>
      )}

      {/* Atmospheric vignette + gradual scroll brightening overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background: `linear-gradient(180deg, rgba(2,11,28,0.68) 0%, rgba(2,11,28,${
            0.34 - scrollLight * 0.14
          }) 46%, rgba(2,11,28,0.92) 100%)`,
        }}
      />

      {/* Floating debt-challenge pills (desktop periphery, fading gracefully on scroll) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] hidden lg:block"
        style={{ opacity: Math.max(0.15, 1 - scrollLight * 1.15) }}
      >
        {FLOATING_CHALLENGES.map((item) => (
          <div
            key={item.label}
            style={{ animationDelay: item.delay }}
            className={`dz-animate-float absolute ${item.pos} flex items-center gap-2 rounded-full border border-[#64BEFF]/22 bg-[#07162D]/72 px-4 py-2 text-xs font-medium text-[#A7B8CC] backdrop-blur-md shadow-[0_10px_30px_rgba(2,11,28,0.55)]`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
            {item.label}
          </div>
        ))}
      </div>

      {/* Main editorial hero content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/30 bg-[#07162D]/80 px-4 py-1.5 text-xs font-medium tracking-wide text-[#78EEFF] backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
          UAE Debt Advisory & Financial Wellness Platform
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: "easeOut" }}
          className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#F7FAFF] sm:text-6xl lg:text-7xl"
        >
          Your Debt Doesn&apos;t Define{" "}
          <span className="dz-cyan-text inline-block drop-shadow-[0_0_26px_rgba(0,217,255,0.28)]">
            Your Future.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A7B8CC] sm:text-lg lg:text-xl"
        >
          A smarter approach to understanding, managing and resolving your
          financial commitments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: "easeOut" }}
          className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
        >
          <Link href="/solutions" className="w-full sm:w-auto">
            <Button size="lg" variant="primary" className="w-full sm:w-auto">
              Explore Your Options
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => setStoryOpen(true)}
            className="w-full sm:w-auto"
          >
            <Play className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            Watch Our Story
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#A7B8CC]"
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            100% Confidential Assessment
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            Structured UAE Advisory Process
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            Secure Self-Service Customer Portal
          </span>
        </motion.div>
      </div>

      {/* WCAG 2.2.2 Pause/Play control for ambient hero motion */}
      <button
        type="button"
        onClick={() => setMotionPaused((p) => !p)}
        className="absolute bottom-6 left-4 sm:left-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#64BEFF]/25 bg-[#07162D]/80 px-3 py-1.5 text-xs font-medium text-[#A7B8CC] backdrop-blur-md hover:border-[#00D9FF]/50 hover:text-[#F7FAFF] transition-colors cursor-pointer"
      >
        {motionPaused ? (
          <>
            <Play className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
            Play motion
          </>
        ) : (
          <>
            <Pause className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
            Pause motion
          </>
        )}
      </button>

      {/* Premium scroll indicator */}
      <a
        href="#the-challenge"
        aria-label="Scroll to The Challenge section"
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A7B8CC] hover:text-[#78EEFF] transition-colors"
      >
        <span className="hidden sm:inline">Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#64BEFF]/40 p-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] dz-animate-float" />
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
      </a>

      {/* Interactive Story Modal (<dialog>) */}
      <ModalDialog
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
        title="The DebZero Story — Journey Towards Zero Debt"
        description="From financial complexity to a clear, structured path forward in the UAE."
      >
        <div className="space-y-5">
          <div className="relative overflow-hidden rounded-xl border border-[#64BEFF]/20 bg-[#020B1C] p-6">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#78EEFF]">
              <span>Chapter {STORY_CHAPTERS[activeChapter].step} / 04</span>
              <span>DebZero Advisory Philosophy</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#F7FAFF]">
              {STORY_CHAPTERS[activeChapter].title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A7B8CC]">
              {STORY_CHAPTERS[activeChapter].text}
            </p>
            <div className="mt-5 flex gap-2">
              {STORY_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.step}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className={`flex-1 rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    idx === activeChapter
                      ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F7FAFF]"
                      : "border-[#64BEFF]/18 bg-[#07162D]/80 text-[#A7B8CC] hover:border-[#64BEFF]/40"
                  }`}
                >
                  <span className="block font-semibold text-[#78EEFF]">{ch.step}</span>
                  <span className="hidden sm:block truncate">{ch.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={() => setStoryOpen(false)}>
              Close
            </Button>
            <Link href="/register" onClick={() => setStoryOpen(false)}>
              <Button variant="primary" className="w-full sm:w-auto">
                Start Confidential Assessment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </ModalDialog>
    </section>
  );
}
