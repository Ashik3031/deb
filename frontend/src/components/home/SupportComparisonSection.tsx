"use client";

import * as React from "react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { CONTAINER } from "./sectionPrimitives";
import { Reveal } from "./ScrollFx";

const COMPARISON = {
  before: {
    label: "Before DebZero",
    items: [
      "Constant collection calls",
      "Overwhelming emails",
      "Multiple bank liabilities",
      "Confusing payment schedules",
      "Uncertainty about settlement",
      "Managing everything alone",
    ],
  },
  with: {
    label: "With DebZero",
    items: [
      "Communication support",
      "Organised correspondence",
      "One consolidated overview",
      "Structured repayment planning",
      "Clear next steps",
      "Dedicated human support",
    ],
  },
};

const COUNT = COMPARISON.before.items.length;

// Where each row starts before it settles: [x px, y px, rotate deg]
const SCATTER = [
  [-70, 6, -6],
  [64, 8, 5],
  [-36, 6, 4],
  [80, 10, -5],
  [-78, 22, 6],
  [40, 38, -4],
];

const PINNED_QUERY =
  "(min-width: 1024px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)";

// Scroll progress (0 to 1) at which row i turns into its "With DebZero" version
const resolveAt = (i: number) => 0.52 + i * 0.06;

const SPOTLIGHT =
  "conic-gradient(from 200deg at 22% -8%, transparent 0deg, rgba(120,238,255,0.16) 18deg, transparent 42deg)";
const TOP_WASH =
  "radial-gradient(60% 45% at 50% 0%, rgba(22,139,255,0.20), rgba(139,92,246,0.07) 55%, transparent 72%)";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function SupportComparisonSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const [pinned, setPinned] = React.useState(false);
  const [resolved, setResolved] = React.useState(0);

  React.useEffect(() => {
    const media = window.matchMedia(PINNED_QUERY);
    const sync = () => setPinned(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!pinned || !el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const progress = clamp(-top / (height - window.innerHeight));
      const settle = clamp((progress - 0.06) / 0.38);
      // 1 = fully scattered, 0 = neatly stacked
      el.style.setProperty("--chaos", String((1 - settle) ** 2));
      let count = 0;
      while (count < COUNT && progress >= resolveAt(count)) count++;
      setResolved(count);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.style.removeProperty("--chaos");
    };
  }, [pinned]);

  const isWith = pinned ? resolved >= COUNT / 2 : resolved === COUNT;

  const select = (withDebZero: boolean) => {
    const el = sectionRef.current;
    if (!pinned || !el) {
      setResolved(withDebZero ? COUNT : 0);
      return;
    }
    // When pinned, the toggle scrolls to that point in the story
    const { top, height } = el.getBoundingClientRect();
    const progress = withDebZero ? 0.9 : 0.47;
    window.scrollTo({
      top: window.scrollY + top + (height - window.innerHeight) * progress,
      behavior: "smooth",
    });
  };

  const message = (
    <div>
      <h2
        id="support-comparison-heading"
        className="font-display text-[clamp(2rem,min(4.2vw,7.5vh),3.75rem)] font-medium leading-[1.05] tracking-[-0.045em] text-[#F7FAFF]"
      >
        <span className="block">Too many calls.</span>
        <span className="block">Too many emails.</span>
        <span className="block">Too much stress.</span>
      </h2>
      <p
        className={`mt-4 font-display text-[clamp(1.25rem,3.4vh,1.75rem)] font-medium text-[#78EEFF] transition-opacity duration-500 ${!pinned || resolved > 0 ? "opacity-100" : "opacity-25"
          }`}
      >
        Let us take care of it.
      </p>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#D2E2F5]">
        Managing multiple bank liabilities, overdue payments and constant
        follow-ups can be overwhelming. Let DebZero help you manage
        communication with your banks, organise your financial commitments and
        explore realistic repayment solutions.
      </p>
      <p className="mt-5 text-[15px] font-medium text-[#78EEFF]">
        You focus on your life. We&apos;ll help you find a way forward.
      </p>
    </div>
  );

  const board = (
    <div>
      <div
        role="group"
        aria-label="Compare experience before and with DebZero"
        className="relative z-10 mx-auto grid w-full max-w-xs grid-cols-2 rounded-full bg-white/[0.07] p-1"
      >
        <span
          aria-hidden="true"
          className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#00D9FF] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isWith ? "translate-x-full" : "translate-x-0"
            }`}
        />
        {[COMPARISON.before.label, COMPARISON.with.label].map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={isWith === (i === 1)}
            onClick={() => select(i === 1)}
            className={`relative cursor-pointer rounded-full py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] ${isWith === (i === 1) ? "text-[#020B1C]" : "text-[#D2E2F5]"
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="mx-auto mt-[clamp(1rem,4vh,2rem)] max-w-md space-y-2">
        {COMPARISON.before.items.map((before, i) => {
          const done = i < resolved;
          const [x, y, r] = SCATTER[i % SCATTER.length];
          return (
            <li
              key={before}
              className="will-change-transform"
              style={{
                transform: `translate(calc(var(--chaos, 0) * ${x}px), calc(var(--chaos, 0) * ${y}px)) rotate(calc(var(--chaos, 0) * ${r}deg))`,
              }}
            >
              <div
                className={`flex min-h-[clamp(44px,7.5vh,58px)] items-center justify-between gap-4 rounded-2xl px-5 py-2 transition-colors duration-500 ${done
                    ? "bg-white text-[#07162D]"
                    : "border border-white/10 bg-[#0B2347] text-[#D2E2F5]"
                  }`}
              >
                {/* Both labels share one grid cell and cross-fade */}
                <span className="grid text-[15px] font-medium">
                  {[before, COMPARISON.with.items[i]].map((text, side) => {
                    const shown = done === (side === 1);
                    return (
                      <span
                        key={text}
                        aria-hidden={!shown}
                        className={`col-start-1 row-start-1 transition duration-500 motion-reduce:transition-none ${shown
                            ? "translate-y-0 opacity-100"
                            : side === 1
                              ? "translate-y-2 opacity-0"
                              : "-translate-y-2 opacity-0"
                          }`}
                      >
                        {text}
                      </span>
                    );
                  })}
                </span>
                {done ? (
                  <CheckCircle2 className="h-6 w-6 shrink-0 fill-[#34A56B] text-white" aria-hidden="true" />
                ) : (
                  <CircleAlert className="h-6 w-6 shrink-0 text-[#E0A030]" aria-hidden="true" />
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="support-comparison"
      aria-labelledby="support-comparison-heading"
      // overflow-clip (not overflow-hidden) keeps position: sticky working
      className="relative isolate overflow-clip bg-gradient-to-b from-[#020B1C] via-[#051226] to-[#07162D]"
      style={pinned ? { height: "320vh" } : undefined}
    >
      <div
        className={
          pinned ? "sticky top-0 flex h-screen items-center pt-20" : "py-16 lg:py-24"
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ backgroundImage: `${SPOTLIGHT}, ${TOP_WASH}` }}
        />
        <div className={CONTAINER}>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            {pinned ? message : <Reveal>{message}</Reveal>}
            {board}
          </div>
        </div>
      </div>
    </section>
  );
}