"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Play, ChevronDown, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { HeroBackgroundVideo } from "./HeroBackgroundVideo";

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

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Shared button recipe: flat pills, one cyan primary, one glass secondary. */
const BTN =
  "group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full text-sm font-medium tracking-[-0.01em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C]";

export function CinematicHero() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const desktopVideoWrapRef = React.useRef<HTMLDivElement>(null);
  const sheenRef = React.useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [storyOpen, setStoryOpen] = React.useState(false);
  const [activeChapter, setActiveChapter] = React.useState(0);

  // Gentle scroll depth on the desktop video layer
  React.useEffect(() => {
    const section = sectionRef.current;
    const videoLayer = desktopVideoWrapRef.current;
    if (!section || !videoLayer || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(videoLayer, {
        yPercent: 5,
        scale: 1.035,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Mouse-following cyan light (desktop only)
  const handleMouseMove = React.useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const sheen = sheenRef.current;
      const section = sectionRef.current;
      if (!sheen || !section) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      sheen.style.setProperty("--mx", `${x.toFixed(1)}%`);
      sheen.style.setProperty("--my", `${y.toFixed(1)}%`);
    },
    []
  );

  const t = (delay: number) => ({
    duration: prefersReducedMotion ? 0 : 0.8,
    delay: prefersReducedMotion ? 0 : delay,
    ease: EASE_OUT_EXPO,
  });

  /** One masked headline line that rises into place. */
  const Line = ({
    children,
    delay,
    nowrap = true,
  }: {
    children: React.ReactNode;
    delay: number;
    nowrap?: boolean;
  }) => (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        initial={prefersReducedMotion ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={t(delay)}
        className={`block ${nowrap ? "md:whitespace-nowrap" : ""}`}
      >
        {children}
      </motion.span>
    </span>
  );

  const FloatingCard = (
    <div className="rounded-3xl border border-white/20 bg-white/[0.07] p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-5">
      <div className="flex items-center justify-between text-xs text-[#C5D5E8]">
        <span>Your case, tracked</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px]">
          Illustrative view
        </span>
      </div>
      <p className="mt-2.5 font-display text-2xl font-medium leading-none tracking-[-0.04em] text-[#F7FAFF] sm:text-[1.75rem]">
        Stage 2 of 5
      </p>
      <div className="mt-3.5 grid grid-cols-5 gap-1.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-1 rounded-full ${i < 2 ? "bg-[#00D9FF]" : "bg-white/20"}`}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2.5 text-[#07162D]">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#00D9FF]/20 text-[#007A94]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium">
            Documentation checklist
          </span>
          <span className="block text-[11px] text-[#5B6B80]">Ready for review</span>
        </span>
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      aria-label="DebZero Hero"
      className="relative flex min-h-[min(100svh,52rem)] flex-col overflow-hidden bg-[#020B1C]"
    >
      {/* DESKTOP: full-bleed video. Focal object (coin + stairs) is held in the middle. */}
      <div
        ref={desktopVideoWrapRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <HeroBackgroundVideo
          desktopSrc="/videos/IMG_6257.MP4"
          mobileSrc="/videos/img-6257-mobile.mp4"
          poster="/videos/img-6257-poster.jpg"
          paused={false}
          mediaClassName="object-[50%_55%]"
        />
      </div>

      {/* Top fade: keeps the giant headline legible without covering the middle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[36%] lg:h-[62%]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(2,11,28,0.82) 0%, rgba(2,11,28,0.5) 45%, transparent 100%)",
        }}
      />
      {/* Bottom-left fade for paragraph + CTAs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
        style={{
          background:
            "radial-gradient(48% 46% at 8% 100%, rgba(2,11,28,0.8) 0%, rgba(2,11,28,0.35) 55%, transparent 100%)",
        }}
      />
      {/* Mobile scrim behind the copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[42%] bg-gradient-to-t from-[#020B1C]/80 via-[#020B1C]/40 to-transparent lg:hidden"
      />
      {/* Bottom blend into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 bg-gradient-to-t from-[#020B1C] via-[#020B1C]/45 to-transparent"
      />
      {/* Cursor-following light */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] hidden opacity-60 lg:block"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 52%) var(--my, 58%), rgba(0, 217, 255, 0.09), transparent 65%)",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-5 pb-5 pt-28 sm:px-8 sm:pb-6 sm:pt-32 lg:px-10 lg:pb-8 lg:pt-36">
        {/* TOP: oversized headline spanning the full width */}
        <h1 className="lg:-ml-6 xl:-ml-10 font-display text-[clamp(2.1rem,10.4vw,3.5rem)] sm:text-[clamp(3.5rem,6vw,5.75rem)] font-medium leading-[0.96] tracking-[-0.045em] text-[#F7FAFF]">
          <Line delay={0.12}>Your debt doesn&apos;t</Line>
          <Line delay={0.22}>define your future.</Line>
        </h1>

        {/* MIDDLE: open space so the coin and stairs stay visible */}
        <div aria-hidden="true" className="min-h-[8rem] flex-1 lg:min-h-[10rem]" />

        {/* BOTTOM: copy and actions on the left, live-looking card on the right */}
        <motion.div
          initial={prefersReducedMotion ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={t(0.5)}
          className="relative grid w-full gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="max-lg:rounded-[28px] max-lg:border max-lg:border-white/15 max-lg:bg-[#04122B]/60 max-lg:p-5 max-lg:shadow-[0_-20px_60px_-30px_rgba(0,217,255,0.35)] max-lg:backdrop-blur-xl lg:col-span-5 lg:mb-12">
            <p className="text-[15px] leading-relaxed text-[#D2E2F5] sm:max-w-md sm:text-base">
              A smarter approach to understanding, managing and resolving your
              financial commitments.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
              <Link
                href="/solutions"
                className={`${BTN} bg-[#00D9FF] px-6 text-[#020B1C] hover:bg-[#78EEFF] max-sm:min-h-[54px] max-sm:justify-between max-sm:pl-6 max-sm:pr-2`}
              >
                Explore your options
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#020B1C] text-[#00D9FF] sm:h-auto sm:w-auto sm:bg-transparent sm:text-current">
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setStoryOpen(true)}
                className={`${BTN} border border-white/15 bg-white/[0.06] text-[#F7FAFF] max-sm:min-h-[54px] sm:border-0 sm:bg-white/[0.09] sm:pl-2 sm:pr-5 sm:backdrop-blur-md sm:hover:bg-white/[0.16]`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#020B1C]">
                  <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" aria-hidden="true" />
                </span>
                Watch our story
              </button>
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:col-start-9 lg:mb-56 lg:block lg:max-w-sm lg:justify-self-end">
            {FloatingCard}
          </div>

          {/* Scroll cue, centered between the two columns */}
          <a
            href="#the-challenge"
            aria-label="Scroll to The Challenge section"
            className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#A7B8CC] transition-colors hover:text-[#78EEFF] lg:flex"
          >
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#78EEFF]/35 p-1.5">
              <span className="dz-animate-float h-1.5 w-1 rounded-full bg-[#00D9FF]" />
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Brand story modal (unchanged behaviour) */}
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
                  className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-left text-xs transition-colors ${idx === activeChapter
                      ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F7FAFF]"
                      : "border-[#64BEFF]/18 bg-[#07162D]/80 text-[#A7B8CC] hover:border-[#64BEFF]/40"
                    }`}
                >
                  <span className="block font-semibold text-[#78EEFF]">{ch.step}</span>
                  <span className="hidden truncate sm:block">{ch.title}</span>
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