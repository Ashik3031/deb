import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import { SERVICE_PROCESS_STEPS } from "@/lib/content";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Explore the five structured stages of the DebZero UAE debt advisory workflow—Intake, Assess, Validate, Settle, and Rebuild—as clear expandable steps.",
};

const PREP_ITEMS = [
  "A rough list of active UAE credit cards, personal loans, or finance facilities",
  "Your approximate monthly net income and core household or business essentials",
  "Any recent correspondence or overdue notices you want reviewed",
  "Your preferred communication window (GST) and contact channel",
];

export default function HowItWorksPage() {
  return (
    <MarketingShell>
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-22">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge tone="cyan">How DebZero Works</Badge>
            <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.035em] text-[#F7FAFF] sm:text-5xl">
              Five Disciplined Stages From{" "}
              <span className="dz-cyan-text">Intake to Rebuild.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A7B8CC] sm:text-lg">
              You never have to guess what happens next. Expand each of the five
              stages below to see how DebZero guides your journey with complete
              clarity.
            </p>
          </div>

          {/* Vertical glowing journey — 5 expandable stage cards */}
          <ol className="relative mt-14 space-y-5 before:absolute before:left-6 before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-[#00D9FF] before:via-[#168BFF]/60 before:to-[#8B5CF6]/30 sm:before:left-8">
            {SERVICE_PROCESS_STEPS.map((stage, idx) => (
              <li key={stage.number} className="relative pl-16 sm:pl-20">
                <span className="absolute left-1 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D9FF]/60 bg-[#020B1C] font-display text-sm font-bold text-[#78EEFF] shadow-[0_0_20px_rgba(0,217,255,0.28)] sm:left-3">
                  {stage.number}
                </span>
                <GlassPanel interactive className="overflow-hidden p-0">
                  <details open={idx === 0} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h2 className="font-display text-xl font-medium text-[#F7FAFF] sm:text-2xl">
                            {stage.title}
                          </h2>
                          <Badge tone="slate">Stage {stage.number}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-[#A7B8CC]">
                          {stage.subtitle}
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#020B1C]/70 text-[#78EEFF] transition-transform duration-300 group-open:rotate-180 group-open:border-[#00D9FF]">
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </summary>

                    <div className="border-t border-[#64BEFF]/15 px-5 pb-6 pt-4 sm:px-6">
                      <p className="text-sm leading-relaxed text-[#D2E2F5] sm:text-base">
                        {stage.description}
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {stage.whatHappens.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-[#F7FAFF]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 rounded-xl border border-[#64BEFF]/15 bg-[#020B1C]/60 px-4 py-3 text-xs text-[#A7B8CC]">
                        <span className="font-semibold text-[#78EEFF]">
                          Helpful to prepare:{" "}
                        </span>
                        {stage.whatToPrepare}
                      </p>
                    </div>
                  </details>
                </GlassPanel>
              </li>
            ))}
          </ol>

          {/* Preparation & Assessment Synergy */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <GlassPanel className="p-6 sm:p-7">
              <h2 className="flex items-center gap-2 font-display text-lg font-medium text-[#F7FAFF]">
                <ShieldCheck className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
                Helpful to Prepare Before Starting
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#A7B8CC]">
                {PREP_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                      aria-hidden="true"
                    />
                    <span className="text-[#F7FAFF]">{item}</span>
                  </li>
                ))}
              </ul>
            </GlassPanel>

            <GlassPanel elevated className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-medium text-[#F7FAFF]">
                  <Smartphone className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
                  Start Free — Track Every Stage
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A7B8CC]">
                  Begin with a confidential Free Assessment without signing in,
                  or explore DebZero 360° for smart payment tracking and timely
                  reminders.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/free-assessment" className="flex-1">
                  <Button variant="primary" className="w-full rounded-full">
                    Get My Free Assessment
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link href="/debzero-360" className="flex-1">
                  <Button variant="secondary" className="w-full rounded-full">
                    Explore DebZero 360°
                  </Button>
                </Link>
              </div>
            </GlassPanel>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
