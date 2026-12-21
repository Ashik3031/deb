"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  cubicBezier,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from "framer-motion";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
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

/* Geometry of the small card (desktop) that grows into the About section */
const CARD_W = 360;
const CARD_H = 250;
const CARD_INSET = 40;

const BTN =
  "group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full text-sm font-medium tracking-[-0.01em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C]";

/** One masked headline line that rises into place. */
function Line({
  children,
  delay,
  reduce,
}: {
  children: React.ReactNode;
  delay: number;
  reduce: boolean;
}) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: reduce ? 0 : 0.85, delay: reduce ? 0 : delay, ease: EASE_OUT_EXPO }}
        className="block md:whitespace-nowrap"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function CinematicHero() {
  const wrapRef = React.useRef<HTMLElement>(null);
  const sheenRef = React.useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const [storyOpen, setStoryOpen] = React.useState(false);
  const [activeChapter, setActiveChapter] = React.useState(0);
  const [fits, setFits] = React.useState(true);

  // Very short windows (under 620px tall) fall back to the stacked layout,
  // because the About card can't fit inside the pinned frame there.
  React.useEffect(() => {
    const mq = window.matchMedia("(min-height: 620px)");
    const update = () => setFits(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const desktop = !reduce && fits;

  /* ───────────── Scroll timeline (desktop) ─────────────
     Raw scroll is passed through a spring so everything glides instead of
     tracking the wheel 1:1.
     0.04–0.20  small card face fades, hero starts to dim and lift
     0.05–0.58  card opens: width leads, height follows, radius relaxes
     0.42–0.78  About content arrives in two beats (header, then panel)
     0.78–1.00  hold, then the section scrolls on                          */
  const { scrollYProgress: raw } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const p = useSpring(raw, { stiffness: 80, damping: 24, mass: 0.7, restDelta: 0.0004 });
  const ease = cubicBezier(0.65, 0, 0.35, 1);
  const eW = useTransform(p, [0.05, 0.5], [0, 1], { ease });
  const eH = useTransform(p, [0.1, 0.58], [0, 1], { ease });
  const e = useTransform(p, [0.06, 0.58], [0, 1], { ease });
  const px = (v: number) => `${v.toFixed(2)}px`;

  const vW = useTransform(eW, (v) => `calc(${CARD_W}px + (100% - ${CARD_W}px) * ${v})`);
  const vH = useTransform(eH, (v) => `calc(${CARD_H}px + (100% - ${CARD_H}px) * ${v})`);
  const vR = useTransform(e, (v) => px(CARD_INSET * (1 - v)));
  const vB = useTransform(e, (v) => px(CARD_INSET * (1 - v)));
  const vRad = useTransform(e, (v) => px(28 + 8 * v));
  const vBg = useTransform(e, (v) => `rgba(5,16,38,${(0.58 + 0.4 * v).toFixed(3)})`);
  const vCardOpacity = useTransform(p, [0.04, 0.2], [1, 0]);
  const vAboutVis = useTransform(p, (v) => (v > 0.4 ? "visible" : "hidden"));
  const vA1 = useTransform(p, [0.42, 0.62], [0, 1]);
  const vA1y = useTransform(p, [0.42, 0.62], [28, 0], { ease });
  const vA1yPx = useTransform(vA1y, px);
  const vA2 = useTransform(p, [0.5, 0.74], [0, 1]);
  const vA2y = useTransform(p, [0.5, 0.74], [40, 0], { ease });
  const vA2yPx = useTransform(vA2y, px);
  // Interlude: a big "About us" title shown only while the card is opening
  const vTitle = useTransform(p, [0.2, 0.32, 0.4, 0.52], [0, 1, 1, 0]);
  const vTitleY = useTransform(p, [0.2, 0.32, 0.4, 0.52], [28, 0, 0, -28]);
  const vTitleYpx = useTransform(vTitleY, px);
  const vTitleScale = useTransform(p, [0.2, 0.52], [0.94, 1.05]);
  const vHeroOpacity = useTransform(p, [0.04, 0.32], [1, 0]);
  const vHeroY = useTransform(p, [0.04, 0.4], [0, -56], { ease });
  const vHeroYpx = useTransform(vHeroY, px);
  const vDim = useTransform(p, [0.05, 0.6], [0, 0.72]);
  const vVideoScale = useTransform(p, [0.05, 0.6], [1, 1.12]);

  const cssVars = {
    "--w": vW,
    "--h": vH,
    "--r": vR,
    "--b": vB,
    "--rad": vRad,
    "--bg": vBg,
    "--co": vCardOpacity,
    "--av": vAboutVis,
    "--a1": vA1,
    "--a1y": vA1yPx,
    "--a2": vA2,
    "--a2y": vA2yPx,
    "--t": vTitle,
    "--ty": vTitleYpx,
    "--ts": vTitleScale,
    "--ho": vHeroOpacity,
    "--hy": vHeroYpx,
    "--dim": vDim,
    "--vs": vVideoScale,
  } as unknown as MotionStyle;

  // With reduced motion the scene stays stacked (no pinning, no growing card)
  const D = (classes: string) => (desktop ? classes : "");

  // Cursor-following light (desktop)
  const handleMouseMove = React.useCallback((ev: React.MouseEvent<HTMLElement>) => {
    const sheen = sheenRef.current;
    const section = wrapRef.current;
    if (!sheen || !section || !desktop) return;
    const rect = section.getBoundingClientRect();
    sheen.style.setProperty("--mx", `${(((ev.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
    sheen.style.setProperty("--my", `${(((ev.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
  }, [desktop]);

  return (
    <motion.section
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      aria-label="DebZero Hero and About"
      style={desktop ? cssVars : undefined}
      className={`relative bg-[#020B1C] ${D("lg:h-[300vh]")}`}
    >
      {/* Pinned stage on desktop, normal flow on mobile */}
      <div
        className={`px-3 pb-3 pt-[5.75rem] sm:px-4 lg:px-5 lg:pb-4 lg:pt-28 ${D(
          "lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:max-h-[70rem] lg:flex-col"
        )}`}
      >
        <div className={`relative flex flex-col gap-3 ${D("lg:block lg:min-h-0 lg:flex-1")}`}>
          {/* ═════════════ HERO FRAME ═════════════ */}
          <div
            className={`relative isolate flex min-h-[40rem] flex-col overflow-hidden rounded-[28px] bg-[#020B1C] ${D(
              "lg:absolute lg:inset-0 lg:min-h-0 lg:rounded-[36px]"
            )}`}
          >
            {/* Video (kept) */}
            <div className={`pointer-events-none absolute inset-0 will-change-transform ${D("lg:scale-[var(--vs)]")}`}>
              <HeroBackgroundVideo
                desktopSrc="/videos/IMG_6257.MP4"
                mobileSrc="/videos/img-6257-mobile.mp4"
                poster="/videos/img-6257-poster.jpg"
                paused={false}
                mediaClassName="object-[50%_55%]"
              />
            </div>

            {/* Readability + blend layers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[45%] lg:h-[60%]"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(2,11,28,0.82) 0%, rgba(2,11,28,0.45) 50%, transparent 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
              style={{
                background:
                  "radial-gradient(48% 46% at 6% 100%, rgba(2,11,28,0.82) 0%, rgba(2,11,28,0.35) 55%, transparent 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[46%] bg-gradient-to-t from-[#020B1C]/85 via-[#020B1C]/40 to-transparent lg:hidden"
            />
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[2] hidden opacity-60 lg:block"
              style={{
                background:
                  "radial-gradient(520px circle at var(--mx, 52%) var(--my, 58%), rgba(0, 217, 255, 0.09), transparent 65%)",
              }}
            />

            {/* Dim layer: the hero settles back as the card opens */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-[3] bg-[#020B1C] opacity-0 ${D(
                "lg:opacity-[var(--dim)]"
              )}`}
            />

            {/* Hero content */}
            <div
              className={`relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-8 lg:p-10 ${D(
                "lg:opacity-[var(--ho)] lg:translate-y-[var(--hy)]"
              )}`}
            >
              <div>
                {/* <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#C5D5E8] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                  Confidential debt advisory · UAE
                </span> */}
                <h1 className="mt-5 font-display text-[clamp(2.2rem,10.4vw,3.4rem)] font-medium leading-[0.96] tracking-[-0.045em] text-[#F7FAFF] sm:text-[clamp(3.4rem,5.6vw,5rem)]">
                  <Line delay={0.12} reduce={reduce}>Your debt doesn’t</Line>
                  <Line delay={0.22} reduce={reduce}>define your future.</Line>
                </h1>
              </div>

              <motion.div
                initial={reduce ? false : { y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.5, ease: EASE_OUT_EXPO }}
                className="max-lg:rounded-[28px] max-lg:border max-lg:border-white/15 max-lg:bg-[#04122B]/60 max-lg:p-5 max-lg:backdrop-blur-xl lg:max-w-[28rem]"
              >
                <p className="text-[15px] leading-relaxed text-[#D2E2F5] sm:text-base">
                  A smarter approach to understanding, managing and resolving
                  your financial commitments.
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                  <Link
                    href="/solutions"
                    className={`${BTN} bg-[#00D9FF] px-6 text-[#020B1C] hover:bg-[#78EEFF] max-sm:min-h-[54px] max-sm:justify-between max-sm:pl-6 max-sm:pr-2`}
                  >
                    Explore your options
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#020B1C] text-[#00D9FF] sm:h-auto sm:w-auto sm:bg-transparent sm:text-current">
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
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
              </motion.div>
            </div>

            {/* Scroll cue */}
            <div
              aria-hidden="true"
              className={`absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex ${D(
                "lg:opacity-[var(--ho)]"
              )}`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#A7B8CC]">
                Scroll
              </span>
              <span className="relative h-10 w-px overflow-hidden bg-white/20">
                <span className="dz-animate-float absolute inset-x-0 top-0 h-4 bg-[#00D9FF]" />
              </span>
            </div>
          </div>

          {/* ═════════════ CARD → ABOUT US ═════════════
              Desktop: starts as the small card at the bottom-right and grows to fill the frame.
              Mobile: a normal panel under the hero. */}
          <motion.div
            id="about"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE_OUT_EXPO }}
            className={`relative overflow-hidden will-change-[width,height] rounded-[28px] border border-white/15 bg-[#04122B] ${D(
              "lg:absolute lg:bottom-[var(--b)] lg:right-[var(--r)] lg:z-20 lg:h-[var(--h)] lg:w-[var(--w)] lg:rounded-[var(--rad)] lg:bg-[color:var(--bg)] lg:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)] lg:backdrop-blur-xl"
            )}`}
          >
            {/* Small-card face (desktop only) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 top-0 hidden flex-col justify-between p-5 lg:flex ${D(
                "lg:opacity-[var(--co)]"
              )}`}
              style={{ width: CARD_W, height: CARD_H }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#C5D5E8]">
                  About us
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 text-[#78EEFF]">
                  <ArrowDown className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="font-display text-[1.2rem] font-medium leading-[1.2] tracking-[-0.025em] text-[#F7FAFF]">
                Debt doesn’t define you. Your next move does.
              </p>
              <div className="flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2.5 text-[#07162D]">
                <span className="font-display text-[1.7rem] font-medium leading-none tracking-[-0.04em]">
                  19
                </span>
                <span className="text-[11px] leading-snug text-[#5B6B80]">
                  years of combined experience in banking, debt consultancy and recovery
                </span>
              </div>
            </div>

            {/* Interlude title: fills the empty card while it opens, then hands over to the content */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 hidden flex-col items-center justify-center text-center ${D(
                "lg:flex lg:opacity-[var(--t)] lg:translate-y-[var(--ty)] lg:scale-[var(--ts)]"
              )}`}
            >
              <span className="font-mono text-[12px] uppercase tracking-[0.22em] text-[#78EEFF]">
                Who we are
              </span>
              <span className="mt-4 bg-gradient-to-b from-[#F7FAFF] to-[#78EEFF]/50 bg-clip-text font-display text-[clamp(4rem,11vw,10rem)] font-medium leading-[0.9] tracking-[-0.055em] text-transparent">
                About us
              </span>
              <span className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent" />
            </div>

            {/* About content: centred header, then a split panel with a visual */}
            <div
              className={`relative flex flex-col p-5 sm:p-8 ${D(
                "lg:absolute lg:inset-0 lg:p-8 lg:[visibility:var(--av)]"
              )}`}
            >
              {/* Beat 1: header */}
              <div className={`mx-auto max-w-3xl text-center lg:max-w-5xl ${D("lg:opacity-[var(--a1)] lg:translate-y-[var(--a1y)]")}`}>
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#78EEFF]">
                  About us
                </p>
                <h2 className="mt-4 font-display text-[clamp(2rem,min(4.2vw,6.4vh),3.5rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#F7FAFF]">
                  Debt doesn’t define you. Your next move does.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#A7B8CC] sm:text-base">
                  At DebZero, we believe everyone deserves a fair chance at
                  financial freedom.
                </p>
              </div>

              {/* Beat 2: split panel */}
              <div
                className={`mt-8 grid gap-4 rounded-[28px] border border-white/10 bg-white/[0.035] p-3 sm:p-4 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:gap-6 ${D(
                  "lg:mt-5 lg:opacity-[var(--a2)] lg:translate-y-[var(--a2y)]"
                )}`}
              >
                <div className="flex flex-col justify-center p-3 sm:p-5 lg:col-span-5 lg:pl-8 lg:pr-4">
                  <h3 className="font-display text-[1.65rem] font-medium leading-[1.12] tracking-[-0.03em] text-[#F7FAFF] sm:text-3xl lg:text-[clamp(1.4rem,min(2.3vw,3.8vh),2rem)]">
                    People come before profits, and trust before business.
                  </h3>
                  <div className="mt-5 space-y-3 text-[14px] leading-[1.65] text-[#A7B8CC]">
                    <p>
                      With 19 years of combined experience in banking, debt
                      consultancy and recovery, we help individuals and SMEs
                      overcome financial challenges through ethical,
                      transparent and personalised guidance.
                    </p>
                    <p>
                      From debt assessment and repayment planning to creditor
                      negotiation and settlement assistance, we simplify the
                      path to financial recovery.
                    </p>
                    <p className="[@media(max-height:820px)]:lg:hidden">
                      Our pricing is clear, fair and fixed — because helping
                      people should never add to their financial burden.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href="/free-assessment"
                      className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-white px-6 text-sm font-medium text-[#020B1C] transition-colors hover:bg-[#78EEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C]"
                    >
                      Start your assessment
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Visual with floating plan card (card overlaps the panel edge) */}
                <div className="relative lg:col-span-7">
                  <div className="relative h-full min-h-[16rem] overflow-hidden rounded-[20px] lg:min-h-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/videos/img-6257-poster.jpg"
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover object-[55%_50%]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#020B1C]/70 via-transparent to-[#020B1C]/20"
                    />
                    <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-[#020B1C]/55 px-3.5 py-1.5 text-xs font-medium text-[#F7FAFF] backdrop-blur-md">
                      19 years combined experience
                    </span>
                  </div>

                  <div className="absolute -bottom-3 left-3 w-[15.5rem] rounded-2xl border border-white/12 bg-[#07162D]/92 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:left-5 lg:-left-10 lg:bottom-6">
                    <div className="flex items-center justify-between text-[11px] text-[#A7B8CC]">
                      <span>Your repayment plan</span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px]">Illustrative</span>
                    </div>
                    <p className="mt-1 font-display text-2xl font-medium tracking-[-0.03em] text-[#F7FAFF]">
                      Month 4 of 12
                    </p>
                    <div className="mt-3 flex h-16 items-end gap-1.5" aria-hidden="true">
                      {[92, 80, 66, 54, 42, 30, 20].map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}%` }}
                          className={`flex-1 rounded-[4px] ${i === 3 ? "bg-[#00D9FF]" : "bg-white/14"}`}
                        />
                      ))}
                    </div>
                    <div className="mt-1.5 flex justify-between text-[9px] text-[#A7B8CC]/80" aria-hidden="true">
                      {["M1", "M2", "M3", "M4", "M5", "M6", "M7"].map((m) => (
                        <span key={m} className="flex-1 text-center">{m}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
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
            <Link href="/free-assessment" onClick={() => setStoryOpen(false)}>
              <Button variant="primary" className="w-full sm:w-auto">
                Start Confidential Assessment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </ModalDialog>
    </motion.section>
  );
}