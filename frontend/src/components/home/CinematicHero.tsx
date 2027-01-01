"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Layers,
  PlayCircle,
  ShieldCheck,
  Zap,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    line1: "Debt Relief",
    line2: "Support",
  },
  {
    icon: Layers,
    line1: "Personalized",
    line2: "Solutions",
  },
  {
    icon: Zap,
    line1: "Faster",
    line2: "Resolution",
  },
] as const;

const HERO_STATS = [
  {
    value: "19+ Years",
    label: "Combined Team Experience",
  },
  {
    value: "4 Languages",
    label: "Multilingual Support",
  },
  {
    value: "100%",
    label: "Confidential Advisory",
  },
] as const;

/** One masked headline line that rises into place. */
function Line({
  children,
  delay,
  reduce,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  reduce: boolean;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={{
          duration: reduce ? 0 : 0.85,
          delay: reduce ? 0 : delay,
          ease: EASE_OUT_EXPO,
        }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function CinematicHero() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();

  const handleScrollExplore = React.useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    const nextTop = el.offsetTop + el.offsetHeight;
    window.scrollTo({
      top: nextTop,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      aria-label="DebZero Hero"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#020B1C] pt-24 pb-6 sm:pt-24 sm:pb-6 lg:pt-24 lg:pb-7"
    >
      {/* Desktop full-bleed architectural portal + Dubai skyline background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-12 -z-20 hidden overflow-hidden lg:block"
      >
        <img
          src="/images/hero-portal-bg.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full origin-bottom-right scale-[1.08] object-contain object-right-bottom"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 18%, black 38%, black 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 18%, black 38%, black 100%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#020B1C] via-[#020B1C]/65 to-transparent" />
      </div>

      {/* Desktop directional scrims preserving the right-side portal & skyline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(2,11,28,0.84) 0%, rgba(2,11,28,0.48) 42%, rgba(2,11,28,0.08) 68%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-28 bg-gradient-to-t from-[#020B1C]/80 via-[#020B1C]/35 to-transparent lg:block"
      />

      {/* Main container */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 sm:px-8 lg:px-8">
        {/* Left-aligned hero copy & actions */}
        <div className="max-w-[44rem] pt-2 lg:my-auto lg:py-6">
          <h1 className="font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F7FAFF] sm:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.65rem]">
            <Line delay={0.08} reduce={reduce} className="whitespace-nowrap">
              Your debt doesn’t
            </Line>
            <Line delay={0.18} reduce={reduce} className="whitespace-nowrap">
              define{" "}
              <span className="italic text-[#00D9FF]">your future.</span>
            </Line>
          </h1>

          <motion.div
            initial={reduce ? false : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: reduce ? 0 : 0.7,
              delay: reduce ? 0 : 0.28,
              ease: EASE_OUT_EXPO,
            }}
          >
            <p className="mt-3.5 max-w-[23rem] text-[14px] leading-relaxed text-[#D2E2F5] sm:mt-4 sm:max-w-[30rem] sm:text-[15.5px]">
              From credit card settlements and loan restructuring to rebuilding
              your financial health, DebZero helps you explore a realistic path
              towards financial freedom in the UAE.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-5 flex flex-col items-start gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-3.5">
              <Link
                href="/free-assessment"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full bg-[#00D9FF] px-6 text-[13.5px] font-semibold text-[#020B1C] shadow-[0_0_24px_rgba(0,217,255,0.28)] transition-colors duration-200 hover:bg-[#78EEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C]"
              >
                <span>Get My Free Assessment</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full border border-white/25 bg-[#04122B]/55 px-6 text-[13.5px] font-medium text-[#F7FAFF] backdrop-blur-md transition-colors duration-200 hover:border-white/40 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C]"
              >
                <PlayCircle
                  className="h-[17px] w-[17px] text-[#78EEFF]"
                  aria-hidden="true"
                />
                <span>Explore Our Services</span>
              </Link>
            </div>

            {/* Desktop highlights */}
            <ul className="mt-7 hidden items-center lg:flex">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <React.Fragment key={item.line1}>
                    {idx > 0 && (
                      <li
                        aria-hidden="true"
                        className="mx-5 h-7 w-px bg-white/15"
                      />
                    )}
                    <li className="flex items-center gap-2.5">
                      <Icon
                        className="h-[17px] w-[17px] shrink-0 text-[#00D9FF]"
                        aria-hidden="true"
                      />
                      <span className="text-[12.5px] font-medium leading-tight text-[#E2E8F0]">
                        {item.line1}
                        <br />
                        {item.line2}
                      </span>
                    </li>
                  </React.Fragment>
                );
              })}
            </ul>
          </motion.div>
        </div>

        {/* Mobile/tablet centered portal visual between CTAs and bottom highlights/stats */}
        <div
          aria-hidden="true"
          className="relative -mx-6 my-3 h-[20rem] overflow-hidden sm:-mx-8 sm:h-[25rem] lg:hidden"
        >
          <img
            src="/images/hero-portal-mobile.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[center_58%] sm:hidden"
          />
          <img
            src="/images/hero-portal-bg.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="hidden h-full w-full object-cover object-[72%_58%] sm:block"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#020B1C] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#020B1C] to-transparent" />
        </div>

        {/* Bottom bar: Mobile highlights + Stats on left + Scroll to Explore on right */}
        <motion.div
          initial={reduce ? false : { y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: reduce ? 0 : 0.7,
            delay: reduce ? 0 : 0.4,
            ease: EASE_OUT_EXPO,
          }}
          className="flex flex-col gap-5 lg:mt-5 lg:flex-row lg:items-end lg:justify-between"
        >
          {/* Mobile/tablet highlights row */}
          <ul className="grid grid-cols-3 divide-x divide-white/15 lg:hidden">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.line1}
                  className="flex items-center justify-center gap-1.5 px-1.5 first:pl-0 last:pr-0 sm:gap-2.5 sm:px-3"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#00D9FF] sm:h-[18px] sm:w-[18px]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-medium leading-tight text-[#E2E8F0] sm:text-[12.5px]">
                    {item.line1}
                    <br />
                    {item.line2}
                  </span>
                </li>
              );
            })}
          </ul>

          {/* Stats */}
          <dl className="grid grid-cols-3 divide-x divide-white/15 lg:flex lg:items-center lg:divide-x-0">
            {HERO_STATS.map((stat, idx) => (
              <React.Fragment key={stat.label}>
                {idx > 0 && (
                  <div
                    aria-hidden="true"
                    className="mx-6 hidden h-8 w-px bg-white/15 lg:mx-8 lg:block"
                  />
                )}
                <div className="pl-3 first:pl-0 sm:pl-5 lg:px-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-base font-semibold tracking-tight text-[#F7FAFF] sm:text-xl lg:text-2xl">
                    {stat.value}
                  </dd>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-[#A7B8CC] sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              </React.Fragment>
            ))}
          </dl>

          <button
            type="button"
            onClick={handleScrollExplore}
            className="group hidden cursor-pointer items-center gap-3 self-end text-[11px] font-medium uppercase tracking-[0.16em] text-[#E2E8F0] transition-colors hover:text-[#78EEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C] lg:inline-flex"
          >
            <span>Scroll to Explore</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#04122B]/40 backdrop-blur-sm transition-colors duration-200 group-hover:border-[#00D9FF] group-hover:bg-[#00D9FF]/10">
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
