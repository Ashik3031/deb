"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CreditCard,
  Landmark,
  Car,
  Wallet,
  Shield,
  Scale,
  Eye,
  HeartHandshake,
  CheckCircle2,
  Lock,
  Sparkles,
  Layers,
  Compass,
} from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ADVISORY_STAGES } from "@/lib/content";

const CHALLENGE_CARDS = [
  {
    icon: CreditCard,
    type: "Revolving Credit Cards",
    detail: "Multiple monthly billing cycles, varying minimum dues, and compounding charges.",
    metricLabel: "Illustrative Share",
    metricValue: "38%",
  },
  {
    icon: Landmark,
    type: "Personal Finance Loans",
    detail: "Fixed monthly installments that tighten cash flow when income shifts.",
    metricLabel: "Illustrative Share",
    metricValue: "41%",
  },
  {
    icon: Car,
    type: "Auto & Asset Finance",
    detail: "Committed monthly obligations tied to essential family mobility.",
    metricLabel: "Illustrative Share",
    metricValue: "14%",
  },
  {
    icon: Wallet,
    type: "Overdraft & Short-Term Lines",
    detail: "Fragmented short-term buffers that obscure true monthly net liquidity.",
    metricLabel: "Illustrative Share",
    metricValue: "7%",
  },
];

const SOLUTION_VIEWS = {
  fragmented: {
    label: "Fragmented Obligations",
    clarityScore: 34,
    statusText: "Scattered Visibility",
    summary:
      "Multiple due dates, separate bank statements, and unclear payoff priorities create unnecessary monthly friction.",
    metrics: [
      { label: "Active Facilities Mapped", value: "5 Separate Accounts" },
      { label: "Monthly Due Dates", value: "4 Different Dates" },
      { label: "Documentation Readiness", value: "Unorganized" },
      { label: "Action Plan Status", value: "Reactive Payments" },
    ],
  },
  structured: {
    label: "DebZero Clarity View",
    clarityScore: 92,
    statusText: "Structured Roadmap",
    summary:
      "Every commitment consolidated into one confidential financial position overview with prioritized stages and clear next steps.",
    metrics: [
      { label: "Active Facilities Mapped", value: "Unified Single Overview" },
      { label: "Prioritization Sequence", value: "Cost & Cash-Flow Ranked" },
      { label: "Documentation Readiness", value: "Advisory Checklist Ready" },
      { label: "Action Plan Status", value: "5-Stage Tracked Portal" },
    ],
  },
};

const TRUST_PILLARS = [
  {
    icon: Lock,
    title: "Strict Confidentiality",
    description:
      "Your financial overview is handled discreetly through encrypted portal sessions with strict data privacy boundaries.",
  },
  {
    icon: Compass,
    title: "Professional Advisory",
    description:
      "Objective, calm specialists who understand UAE retail banking products, documentation standards, and realistic pathways.",
  },
  {
    icon: Eye,
    title: "Transparent Processes",
    description:
      "Clear stage-by-stage visibility with honest expectations—never making unrealistic guarantees or hiding terms.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Customer Support",
    description:
      "Ongoing guidance through your self-service customer portal so you always know what stage your request is in.",
  },
];

const FINAL_TRUST_STRIP = [
  { icon: Shield, title: "Confidentiality and Security" },
  { icon: Scale, title: "Professional Advisory" },
  { icon: Eye, title: "Transparent Process" },
  { icon: HeartHandshake, title: "Customer Wellbeing" },
];

export function HomeSections() {
  const [solutionMode, setSolutionMode] = React.useState<"fragmented" | "structured">(
    "structured"
  );
  const activeView = SOLUTION_VIEWS[solutionMode];
  const gaugeRadius = 58;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset =
    gaugeCircumference - (activeView.clarityScore / 100) * gaugeCircumference;

  return (
    <>
      {/* SECTION 02 — THE CHALLENGE */}
      <section
        id="the-challenge"
        className="relative py-20 sm:py-28 bg-gradient-to-b from-[#020B1C] via-[#051226] to-[#07162D]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="cyan">02 — The Challenge</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold text-[#F7FAFF] sm:text-4xl lg:text-5xl">
              Multiple Commitments.{" "}
              <span className="dz-cyan-text">One Clear Direction.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A7B8CC] sm:text-lg">
              Managing several cards, loans, and repayment schedules across
              different institutions makes it hard to see where you truly stand.
              DebZero turns scattered pressure into structured clarity.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Left obligation archetype cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {CHALLENGE_CARDS.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.type}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                  >
                    <GlassPanel interactive className="h-full p-5 sm:p-6">
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#78EEFF]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-right">
                          <span className="block text-[10px] uppercase tracking-wider text-[#A7B8CC]">
                            {card.metricLabel}
                          </span>
                          <span className="font-display text-lg font-bold text-[#78EEFF]">
                            {card.metricValue}
                          </span>
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-[#F7FAFF]">
                        {card.type}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A7B8CC]">
                        {card.detail}
                      </p>
                    </GlassPanel>
                  </motion.div>
                );
              })}
            </div>

            {/* Right convergence visualization */}
            <div className="lg:col-span-5">
              <GlassPanel elevated className="relative overflow-hidden p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#78EEFF]">
                    Illustrative Convergence Model
                  </span>
                  <Badge tone="slate">Educational View</Badge>
                </div>

                {/* Animated SVG convergence diagram */}
                <div className="my-6 flex justify-center">
                  <svg
                    viewBox="0 0 320 200"
                    className="w-full max-w-[320px]"
                    role="img"
                    aria-label="Diagram showing multiple financial commitments converging into one DebZero clarity overview"
                  >
                    <defs>
                      <linearGradient id="flowCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#168BFF" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#00D9FF" stopOpacity="1" />
                      </linearGradient>
                    </defs>
                    {/* Animated convergence lines */}
                    {[30, 76, 124, 170].map((y, i) => (
                      <g key={i}>
                        <path
                          d={`M 26 ${y} C 105 ${y}, 130 100, 215 100`}
                          fill="none"
                          stroke="url(#flowCyan)"
                          strokeWidth="2"
                          strokeDasharray="6 6"
                          className="dz-animate-dash"
                        />
                        <circle cx="26" cy={y} r="6" fill="#0B1E38" stroke="#00D9FF" strokeWidth="2" />
                      </g>
                    ))}
                    {/* Central unified clarity node */}
                    <circle cx="238" cy="100" r="44" fill="#07162D" stroke="#00D9FF" strokeWidth="2.2" />
                    <circle cx="238" cy="100" r="54" fill="none" stroke="#168BFF" strokeOpacity="0.35" strokeDasharray="4 6" />
                    <text x="238" y="95" textAnchor="middle" fill="#78EEFF" fontSize="11" fontWeight="700">
                      DEBZERO
                    </text>
                    <text x="238" y="112" textAnchor="middle" fill="#F7FAFF" fontSize="10">
                      1 Clear Plan
                    </text>
                  </svg>
                </div>

                <h3 className="font-display text-xl font-bold text-[#F7FAFF]">
                  Clarity Replaces Guesswork
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B8CC]">
                  Instead of reacting to each bank notice separately, we help you
                  consolidate visibility over your full position so every decision
                  is intentional.
                </p>
                <p className="mt-4 text-[11px] text-[#A7B8CC]/80 border-t border-[#64BEFF]/15 pt-3">
                  Note: Category percentages shown are illustrative examples for
                  demonstration and do not represent customer data.
                </p>
              </GlassPanel>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — OUR SOLUTION */}
      <section className="relative py-20 sm:py-28 bg-[#07162D] dz-grid-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Badge tone="blue">03 — Our Solution</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold text-[#F7FAFF] sm:text-4xl lg:text-5xl">
                Understand Your Complete{" "}
                <span className="dz-cyan-text">Financial Position.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A7B8CC] sm:text-lg">
                DebZero combines confidential human advisory with a clean digital
                overview—giving you structured insight into every obligation and
                milestone.
              </p>
            </div>

            {/* Interactive mode toggle */}
            <div
              role="group"
              aria-label="Illustrative financial overview mode"
              className="inline-flex rounded-xl border border-[#64BEFF]/22 bg-[#020B1C]/80 p-1.5 self-start"
            >
              <button
                type="button"
                onClick={() => setSolutionMode("fragmented")}
                aria-pressed={solutionMode === "fragmented"}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  solutionMode === "fragmented"
                    ? "bg-[#168BFF]/25 text-[#F7FAFF] border border-[#168BFF]/40"
                    : "text-[#A7B8CC] hover:text-[#F7FAFF]"
                }`}
              >
                Before DebZero
              </button>
              <button
                type="button"
                onClick={() => setSolutionMode("structured")}
                aria-pressed={solutionMode === "structured"}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  solutionMode === "structured"
                    ? "bg-[#00D9FF]/20 text-[#78EEFF] border border-[#00D9FF]/45"
                    : "text-[#A7B8CC] hover:text-[#F7FAFF]"
                }`}
              >
                With DebZero Clarity
              </button>
            </div>
          </div>

          <GlassPanel elevated className="mt-10 p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              {/* Circular SVG clarity indicator */}
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#64BEFF]/18 bg-[#020B1C]/65 p-6 text-center lg:col-span-4">
                <div className="relative h-40 w-40">
                  <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
                    <circle
                      cx="70"
                      cy="70"
                      r={gaugeRadius}
                      fill="none"
                      stroke="rgba(100,190,255,0.16)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r={gaugeRadius}
                      fill="none"
                      stroke={solutionMode === "structured" ? "#00D9FF" : "#168BFF"}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={gaugeCircumference}
                      strokeDashoffset={gaugeOffset}
                      className="transition-all duration-700 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-3xl font-extrabold text-[#F7FAFF]">
                      {activeView.clarityScore}%
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-[#78EEFF]">
                      Clarity Index
                    </span>
                  </div>
                </div>
                <p className="mt-4 font-display text-lg font-semibold text-[#F7FAFF]">
                  {activeView.statusText}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A7B8CC]">
                  {activeView.summary}
                </p>
              </div>

              {/* Financial information cards */}
              <div className="lg:col-span-8 space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {activeView.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#64BEFF]/18 bg-[#0B1E38]/65 p-4 sm:p-5"
                    >
                      <span className="text-xs font-medium uppercase tracking-wider text-[#A7B8CC]">
                        {m.label}
                      </span>
                      <p className="mt-2 font-display text-lg font-bold text-[#F7FAFF]">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-4 rounded-xl border border-[#00D9FF]/22 bg-[#00D9FF]/6 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" aria-hidden="true" />
                    <p className="text-xs leading-relaxed text-[#A7B8CC]">
                      <strong className="text-[#F7FAFF]">Illustrative Demonstration:</strong>{" "}
                      This clarity index demonstrates how DebZero organizes case
                      visibility. It does not imply guaranteed savings, fee waivers,
                      or settlement approval.
                    </p>
                  </div>
                  <Link href="/solutions" className="shrink-0">
                    <Button size="sm" variant="outline" className="w-full sm:w-auto">
                      View Services
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </GlassPanel>
        </div>
      </section>

      {/* SECTION 04 — OUR STRATEGY */}
      <section className="relative py-20 sm:py-28 bg-gradient-to-b from-[#07162D] to-[#020B1C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="cyan">04 — Our Strategy</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold text-[#F7FAFF] sm:text-4xl lg:text-5xl">
              A Strategy Built Around{" "}
              <span className="dz-cyan-text">Your Situation.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A7B8CC] sm:text-lg">
              Every financial journey is unique. Our five-stage advisory workflow
              keeps every milestone visible, structured, and trackable.
            </p>
          </div>

          <div className="relative mt-14">
            {/* Glowing horizontal connector line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-9 left-8 right-8 hidden h-[2px] bg-gradient-to-r from-[#168BFF]/25 via-[#00D9FF]/80 to-[#78EEFF]/35 lg:block"
            />

            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {ADVISORY_STAGES.map((stage, idx) => (
                <motion.li
                  key={stage.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative"
                >
                  <GlassPanel interactive className="flex h-full flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D9FF]/50 bg-[#020B1C] font-display text-sm font-bold text-[#78EEFF] shadow-[0_0_20px_rgba(0,217,255,0.28)]">
                        {stage.number}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-widest text-[#A7B8CC]">
                        Stage {idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#F7FAFF]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC]">
                      {stage.description}
                    </p>
                  </GlassPanel>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="mt-10 text-center">
            <Link href="/how-it-works">
              <Button variant="secondary">
                Explore the Full 5-Stage Process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 05 — TRUST & PROFESSIONAL GUIDANCE */}
      <section className="relative py-20 sm:py-28 bg-[#020B1C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-5">
              <Badge tone="cyan">05 — Trust & Professional Guidance</Badge>
              <h2 className="font-display text-3xl font-bold text-[#F7FAFF] sm:text-4xl">
                Built on Discretion, Clarity, and Respect.
              </h2>
              <p className="text-base leading-relaxed text-[#A7B8CC]">
                Financial challenges are deeply personal. DebZero was engineered
                from day one to deliver dignified, structured advisory in the UAE—
                anchored by transparent communication and secure self-service
                case tracking.
              </p>
              <ul className="space-y-3 pt-2 text-sm text-[#F7FAFF]">
                {[
                  "Clear written scope before you commit to any advisory step",
                  "Zero judgmental language or pressure-based tactics",
                  "Real-time case milestone visibility from mobile or desktop",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link href="/about">
                  <Button variant="outline">
                    Read Our Advisory Standards
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {TRUST_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                  >
                    <GlassPanel interactive className="h-full p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#78EEFF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-bold text-[#F7FAFF]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A7B8CC]">
                        {pillar.description}
                      </p>
                    </GlassPanel>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — YOUR FUTURE */}
      <section className="relative overflow-hidden py-24 sm:py-32 bg-gradient-to-b from-[#020B1C] via-[#072145] to-[#0B2D5C]">
        {/* Optimistic brighter horizon glow & Dubai skyline silhouette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 55% at 50% 65%, rgba(0,217,255,0.26) 0%, rgba(22,139,255,0.16) 45%, transparent 78%)",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full opacity-55 sm:h-72"
        >
          <path
            d="M0 340V250H110V215H155V250H235V185H285V250H360V210H415V155H465V250H575V195H625V120H655V250H705V200H716V90L720 18L724 90V200H735V250H790V140H835V250H920V180H975V250H1070V165H1120V250H1210V200H1265V250H1340V220H1440V340Z"
            fill="#020B1C"
            fillOpacity="0.88"
          />
          <line
            x1="0"
            y1="252"
            x2="1440"
            y2="252"
            stroke="#78EEFF"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#78EEFF]/40 bg-[#020B1C]/55 px-4 py-1.5 text-xs font-medium text-[#78EEFF] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
            06 — Your Future
          </div>
          <h2 className="mt-5 font-display text-3xl font-extrabold text-[#F7FAFF] sm:text-5xl lg:text-6xl leading-tight">
            Take Your Next Financial Step{" "}
            <span className="dz-cyan-text">with Confidence.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#D2E2F5] sm:text-lg">
            Create your private DebZero account to submit a confidential
            advisory request, follow every stage of your case, and move steadily
            toward a calmer financial horizon.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link href="/register" className="w-full sm:w-auto">
              <Button size="lg" variant="primary" className="w-full sm:w-auto">
                Start Your Journey
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Speak With Our UAE Desk
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 07 — FINAL TRUST STRIP */}
      <section
        aria-label="DebZero Core Trust Principles"
        className="border-t border-[#64BEFF]/18 bg-[#051226] py-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FINAL_TRUST_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5 rounded-xl border border-[#64BEFF]/16 bg-[#07162D]/70 px-5 py-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#78EEFF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-semibold text-[#F7FAFF]">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
