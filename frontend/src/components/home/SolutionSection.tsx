"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, CircleAlert } from "lucide-react";
import {
  CONTAINER,
  FloatCard,
  PANEL_BG,
  SectionHead,
} from "./sectionPrimitives";

const SOLUTION_VIEWS = {
  fragmented: {
    label: "Fragmented obligations",
    clarityScore: 34,
    statusText: "Scattered visibility",
    summary:
      "Multiple due dates, separate statements, and unclear payoff priorities.",
    metrics: [
      { label: "Active facilities mapped", value: "5 separate accounts" },
      { label: "Monthly due dates", value: "4 different dates" },
      { label: "Documentation readiness", value: "Unorganized" },
      { label: "Action plan status", value: "Reactive payments" },
    ],
  },
  structured: {
    label: "DebZero clarity view",
    clarityScore: 92,
    statusText: "Structured roadmap",
    summary:
      "Every commitment in one confidential overview with prioritized next steps.",
    metrics: [
      { label: "Active facilities mapped", value: "One unified overview" },
      { label: "Prioritization sequence", value: "Cost and cash-flow ranked" },
      { label: "Documentation readiness", value: "Advisory checklist ready" },
      { label: "Action plan status", value: "5-stage tracked portal" },
    ],
  },
};

export function SolutionSection() {
  const [solutionMode, setSolutionMode] = React.useState<
    "fragmented" | "structured"
  >("structured");

  const activeView = SOLUTION_VIEWS[solutionMode];
  const isStructured = solutionMode === "structured";

  const gaugeRadius = 58;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset =
    gaugeCircumference - (activeView.clarityScore / 100) * gaugeCircumference;

  return (
    <section className="bg-[#07162D] py-24 lg:py-36">
      <div className={CONTAINER}>
        <SectionHead
          eyebrow="Our solution"
          title="Understand your complete financial position."
          body="DebZero combines confidential human advisory with a clean digital overview, giving you structured insight into every obligation and milestone."
          action={
            <div
              role="group"
              aria-label="Illustrative financial overview mode"
              className="inline-flex rounded-full bg-white/[0.07] p-1.5"
            >
              {(
                [
                  ["fragmented", "Before DebZero"],
                  ["structured", "With DebZero"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSolutionMode(mode)}
                  aria-pressed={solutionMode === mode}
                  className={`cursor-pointer rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] ${
                    solutionMode === mode
                      ? "bg-[#00D9FF] text-[#020B1C]"
                      : "text-[#A7B8CC] hover:text-[#F7FAFF]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          }
        />

        {/* Wide card + narrow gauge card */}
        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          <div
            className="relative flex min-h-[30rem] items-center justify-center rounded-[28px] p-6 sm:p-12 lg:col-span-8"
            style={PANEL_BG}
          >
            <FloatCard className="w-full max-w-xl p-2">
              <p className="px-5 pb-2 pt-4 text-sm text-[#5B6B80]">
                {activeView.label}
              </p>
              <ul>
                {activeView.metrics.map((m, i) => (
                  <li
                    key={m.label}
                    className={`flex items-center justify-between gap-4 px-5 py-4 ${
                      i > 0 ? "border-t border-[#07162D]/10" : ""
                    }`}
                  >
                    <span>
                      <span className="block text-[15px] font-medium tracking-[-0.01em]">
                        {m.value}
                      </span>
                      <span className="block text-sm text-[#5B6B80]">
                        {m.label}
                      </span>
                    </span>
                    {isStructured ? (
                      <CheckCircle2
                        className="h-7 w-7 shrink-0 fill-[#34A56B] text-white"
                        aria-label="Organized"
                      />
                    ) : (
                      <CircleAlert
                        className="h-7 w-7 shrink-0 fill-[#E0A030] text-white"
                        aria-label="Needs attention"
                      />
                    )}
                  </li>
                ))}
              </ul>
            </FloatCard>
          </div>

          <div
            className="relative flex min-h-[30rem] items-center justify-center rounded-[28px] p-6 sm:p-10 lg:col-span-4"
            style={PANEL_BG}
          >
            <FloatCard className="flex w-full max-w-xs flex-col items-center px-6 py-8 text-center">
              <div className="relative h-44 w-44">
                <svg
                  viewBox="0 0 140 140"
                  className="h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="70"
                    cy="70"
                    r={gaugeRadius}
                    fill="none"
                    stroke="#E3EAF3"
                    strokeWidth="12"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={gaugeRadius}
                    fill="none"
                    stroke={isStructured ? "#0B2D5C" : "#168BFF"}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={gaugeCircumference}
                    strokeDashoffset={gaugeOffset}
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-5xl font-medium tracking-[-0.04em]">
                    {activeView.clarityScore}
                    <span className="text-2xl">%</span>
                  </span>
                  <span className="text-xs text-[#5B6B80]">Clarity index</span>
                </div>
              </div>
              <p className="mt-5 font-display text-lg font-medium tracking-[-0.02em]">
                {activeView.statusText}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5B6B80]">
                {activeView.summary}
              </p>
            </FloatCard>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-[#A7B8CC]">
            This clarity index demonstrates how DebZero organizes case
            visibility. It does not imply guaranteed savings, fee waivers, or
            settlement approval.
          </p>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-[#F7FAFF] underline decoration-[#64BEFF]/40 underline-offset-4 transition-colors hover:text-[#78EEFF]"
          >
            View services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
