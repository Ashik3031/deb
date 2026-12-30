"use client";

import * as React from "react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { CONTAINER, FloatCard, HAIR, PANEL_BG } from "./sectionPrimitives";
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

const SPOTLIGHT =
  "conic-gradient(from 200deg at 22% -8%, transparent 0deg, rgba(120,238,255,0.20) 18deg, transparent 42deg)";
const TOP_WASH =
  "radial-gradient(60% 45% at 50% 0%, rgba(22,139,255,0.22), rgba(139,92,246,0.08) 55%, transparent 72%)";
const GRID_LINES =
  "linear-gradient(rgba(100,190,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(100,190,255,0.10) 1px, transparent 1px)";

export function SupportComparisonSection() {
  const [mode, setMode] = React.useState<"before" | "with">("before");
  const isWith = mode === "with";
  const active = COMPARISON[mode];

  return (
    <section
      id="support-comparison"
      aria-labelledby="support-comparison-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#020B1C] via-[#051226] to-[#07162D] py-16 lg:py-24"
    >
      {/* Preserved lighting + perspective grid floor from ChallengeSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
        style={{ backgroundImage: `${SPOTLIGHT}, ${TOP_WASH}` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[140px] -z-10 h-[460px] [perspective:600px]"
      >
        <div
          className="h-full w-full origin-top [transform:rotateX(62deg)]"
          style={{
            backgroundImage: GRID_LINES,
            backgroundSize: "56px 56px",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.85), transparent 85%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.85), transparent 85%)",
          }}
        />
      </div>

      <div className={CONTAINER}>
        {/* Preserved PANEL_BG diamond-textured split panel + SolutionSection segmented toggle & white FloatCard */}
        <Reveal>
          <div
            className={`relative grid gap-10 overflow-hidden rounded-[32px] border ${HAIR} p-6 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14`}
            style={PANEL_BG}
          >
            {/* Left: Approved Stress Message */}
            <div className="lg:col-span-6">
              <h2
                id="support-comparison-heading"
                className="font-display text-[clamp(1.85rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.04em] text-[#F7FAFF]"
              >
                Too many calls. Too many emails. Too much stress.
              </h2>
              <p className="mt-3 font-display text-xl font-medium text-[#78EEFF] sm:text-2xl">
                Let us take care of it.
              </p>
              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#D2E2F5]">
                Managing multiple bank liabilities, overdue payments and
                constant follow-ups can be overwhelming. Let DebZero help you
                manage communication with your banks, organise your financial
                commitments and explore realistic repayment solutions.
              </p>
              <p className="mt-6 border-t border-white/15 pt-5 text-[15px] font-medium text-[#78EEFF]">
                You focus on your life. We&apos;ll help you find a way forward.
              </p>
            </div>

            {/* Right: Integrated Before DebZero / With DebZero Toggle + White FloatCard */}
            <div className="flex flex-col items-stretch lg:col-span-6">
              {/* Preserved sliding-thumb segmented toggle from SolutionSection */}
              <div
                role="tablist"
                aria-label="Compare experience before and with DebZero"
                className="relative mb-5 inline-grid w-full max-w-sm self-center grid-cols-2 rounded-full border border-[#64BEFF]/25 bg-[#020B1C]/65 p-1 shadow-[inset_0_1px_0_rgba(247,250,255,0.06)] backdrop-blur-sm lg:self-end"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#00D9FF] shadow-[0_0_24px_rgba(0,217,255,0.35)] transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    isWith ? "translate-x-full" : "translate-x-0"
                  }`}
                />
                {(
                  [
                    ["before", "Before DebZero"],
                    ["with", "With DebZero"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={mode === key}
                    onClick={() => setMode(key)}
                    className={`relative z-10 cursor-pointer rounded-full px-4 py-2.5 text-[13.5px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] ${
                      mode === key
                        ? "text-[#020B1C]"
                        : "text-[#D2E2F5] hover:text-[#F7FAFF]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Single active state inside the site's signature white FloatCard */}
              <FloatCard className="w-full p-2 sm:p-3">
                <p className="px-4 pb-2 pt-3 text-xs font-medium uppercase tracking-[0.14em] text-[#5B6B80]">
                  {active.label}
                </p>
                <ul role="tabpanel">
                  {active.items.map((line, i) => (
                    <li
                      key={line}
                      className={`flex items-center justify-between gap-4 px-4 py-3.5 ${
                        i > 0 ? "border-t border-[#07162D]/10" : ""
                      }`}
                    >
                      <span className="text-[15px] font-medium tracking-[-0.01em] text-[#07162D]">
                        {line}
                      </span>
                      {isWith ? (
                        <CheckCircle2
                          className="h-6 w-6 shrink-0 fill-[#34A56B] text-white"
                          aria-hidden="true"
                        />
                      ) : (
                        <CircleAlert
                          className="h-6 w-6 shrink-0 fill-[#E0A030] text-white"
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  ))}
                </ul>
              </FloatCard>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
