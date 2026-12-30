"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroBackgroundVideo } from "./HeroBackgroundVideo";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const BTN =
"group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full text-sm font-medium tracking-[-0.01em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C]";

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
  const wrapRef = React.useRef<HTMLElement>(null);
  const sheenRef = React.useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();

  const handleMouseMove = React.useCallback(
    (ev: React.MouseEvent<HTMLElement>) => {
      const sheen = sheenRef.current;
      const section = wrapRef.current;
      if (!sheen || !section || reduce) return;
      const rect = section.getBoundingClientRect();
      sheen.style.setProperty(
        "--mx",
        `${(((ev.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`
      );
      sheen.style.setProperty(
        "--my",
        `${(((ev.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`
      );
    },
    [reduce]
  );

  return (
      <section
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      aria-label="DebZero Hero"
      className="relative bg-[#020B1C] px-3 pb-3 pt-[4.85rem] sm:px-4 sm:pt-[5.5rem] lg:px-5 lg:pb-4 lg:pt-[5.75rem]"
    >
            {/* Preserved rounded cinematic frame sized so primary CTA stays visible on short screens without scrolling */}
            <div className="relative isolate flex min-h-[30.5rem] flex-col justify-between overflow-hidden rounded-[28px] bg-[#020B1C] sm:min-h-[min(calc(100svh-6.4rem),42rem)] lg:rounded-[36px]">
              {/* Preserved staircase background video */}
              <div className="pointer-events-none absolute inset-0">
                <HeroBackgroundVideo
                  desktopSrc="/videos/IMG_6257.MP4"
                  mobileSrc="/videos/img-6257-mobile.mp4"
                  poster="/videos/img-6257-poster.jpg"
                  paused={false}
                  mediaClassName="object-[50%_55%]"
                />
              </div>

              {/* Preserved readability + blend layers with subtle purple depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[55%] lg:h-[62%]"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(2,11,28,0.84) 0%, rgba(2,11,28,0.46) 54%, transparent 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1]"
                style={{
                  background:
                    "radial-gradient(56% 58% at 10% 85%, rgba(2,11,28,0.82) 0%, rgba(2,11,28,0.34) 55%, transparent 100%), radial-gradient(42% 45% at 88% 12%, rgba(139,92,246,0.14), transparent 72%)",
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

              {/* Hero content */}
              <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-5 sm:p-8 lg:p-10">
                <div>
                  <h1 className="mt-1 font-display text-[clamp(2.15rem,9.2vw,3.3rem)] font-medium leading-[0.98] tracking-[-0.045em] text-[#F7FAFF] sm:mt-3 sm:text-[clamp(3.2rem,5.4vw,4.85rem)]">
                    <Line delay={0.1} reduce={reduce}>
                      Your debt doesn’t
                    </Line>
                    <Line delay={0.2} reduce={reduce}>
                      define your future.
                    </Line>
                  </h1>
                </div>

                <motion.div
                  initial={reduce ? false : { y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: reduce ? 0 : 0.7,
                    delay: reduce ? 0 : 0.35,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="max-lg:rounded-[24px] max-lg:border max-lg:border-white/15 max-lg:bg-[#04122B]/65 max-lg:p-4 max-lg:backdrop-blur-xl lg:max-w-[33rem]"
                >
                        <p className="text-[14.5px] leading-relaxed text-[#D2E2F5] sm:text-base">
                          From credit card settlements and loan restructuring to rebuilding
                          your financial health, DebZero helps you explore a realistic path
                          towards financial freedom in the UAE.
                        </p>
                        <div className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:items-center sm:gap-3">
                          <Link
                            href="/free-assessment"
                            className={`${BTN} bg-[#00D9FF] px-6 text-[#020B1C] hover:bg-[#78EEFF] max-sm:min-h-[50px] max-sm:justify-between max-sm:pl-5 max-sm:pr-2`}
                          >
                            <span>Get My Free Assessment</span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#020B1C] text-[#00D9FF] sm:h-auto sm:w-auto sm:bg-transparent sm:text-current">
                              <ArrowRight
                                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </span>
              </Link>
                    <Link
                      href="/services"
                      className={`${BTN} border border-white/18 bg-white/[0.08] px-6 text-[#F7FAFF] backdrop-blur-md hover:bg-white/[0.15] max-sm:min-h-[48px]`}
                    >
                  Explore Our Services
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
    </section >
  );
}
