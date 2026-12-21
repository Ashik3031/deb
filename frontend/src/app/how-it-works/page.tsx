import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Smartphone, ShieldCheck } from "lucide-react";
import { ADVISORY_STAGES } from "@/lib/content";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Discover the five structured stages of the DebZero UAE debt advisory process and how you track every milestone in your portal.",
};

const PREP_ITEMS = [
  "A rough list of active UAE credit cards, personal loans, or finance facilities",
  "Your approximate monthly net income and core household essentials",
  "Any recent correspondence or overdue notices you want reviewed",
  "Your preferred communication window (GST) inside the customer portal",
];

export default function HowItWorksPage() {
  return (
    <MarketingShell>
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-22">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge tone="cyan">How DebZero Works</Badge>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#F7FAFF] sm:text-5xl">
              Five Disciplined Stages From{" "}
              <span className="dz-cyan-text">Complexity to Clarity.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A7B8CC] sm:text-lg">
              You never have to guess what happens next. Every advisory request
              follows a transparent five-stage lifecycle reflected live inside
              your DebZero Customer Portal.
            </p>
          </div>

          {/* Vertical glowing journey */}
          <ol className="relative mt-14 space-y-6 before:absolute before:left-6 before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-[#00D9FF] before:via-[#168BFF]/60 before:to-[#78EEFF]/20 sm:before:left-8">
            {ADVISORY_STAGES.map((stage) => (
              <li key={stage.key} className="relative pl-16 sm:pl-20">
                <span className="absolute left-1 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D9FF]/60 bg-[#020B1C] font-display text-sm font-bold text-[#78EEFF] shadow-[0_0_20px_rgba(0,217,255,0.3)] sm:left-3">
                  {stage.number}
                </span>
                <GlassPanel interactive className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-[#F7FAFF] sm:text-2xl">
                      {stage.title}
                    </h2>
                    <Badge tone="slate">Stage {stage.number}</Badge>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC] sm:text-base">
                    {stage.description}
                  </p>
                </GlassPanel>
              </li>
            ))}
          </ol>

          {/* Preparation & Portal Synergy */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <GlassPanel className="p-6 sm:p-7">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F7FAFF]">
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
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F7FAFF]">
                  <Smartphone className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
                  Track Everything in Your Portal
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A7B8CC]">
                  Once registered, you can submit advisory requests, check off
                  preparation items, exchange secure case messages, and install
                  DebZero on your phone for instant app-like access.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/register" className="flex-1">
                  <Button variant="primary" className="w-full">
                    Create Customer Account
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
