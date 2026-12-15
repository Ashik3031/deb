import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Compass,
  Scale,
  Eye,
  HeartHandshake,
  Building2,
} from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about DebZero’s mission, UAE advisory philosophy, confidentiality principles, and transparent approach to debt resolution.",
};

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Confidentiality Without Compromise",
    text: "Every customer profile, message, and advisory assessment is handled discreetly through encrypted sessions and strict internal access boundaries.",
  },
  {
    icon: Eye,
    title: "Clarity Over Complexity",
    text: "Financial commitments become overwhelming when information is fragmented. We organize every obligation into a calm, legible structure.",
  },
  {
    icon: Scale,
    title: "Honest Expectations",
    text: "We never promise guaranteed discounts, instant bank approvals, or unrealistic shortcuts. Our advisory is grounded in transparent UAE realities.",
  },
  {
    icon: HeartHandshake,
    title: "Human-Centered Support",
    text: "Behind every balance is a person, a career, and a family. We replace shame and fear-based messaging with steady, respectful guidance.",
  },
];

export default function AboutPage() {
  return (
    <MarketingShell>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(0,217,255,0.14),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Badge tone="cyan">About DebZero</Badge>
              <h1 className="mt-4 font-display text-4xl font-extrabold text-[#F7FAFF] sm:text-5xl lg:text-6xl leading-tight">
                Reimagining Debt Advisory for the{" "}
                <span className="dz-cyan-text">Modern UAE.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#A7B8CC] sm:text-lg max-w-2xl">
                DebZero was built around a simple conviction: temporary financial
                difficulty should never define a person&apos;s long-term future.
                We combine structured human advisory with a transparent digital
                platform so UAE residents can move from stress to clarity.
              </p>
            </div>
            <div className="lg:col-span-5">
              <GlassPanel elevated className="p-6 sm:p-7">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#78EEFF]">
                  <Building2 className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                  UAE Focus
                </div>
                <p className="mt-3 font-display text-xl font-bold text-[#F7FAFF]">
                  &ldquo;Journey Towards Zero Debt.&rdquo;
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC]">
                  Designed specifically around UAE retail credit structures—multi-bank
                  credit cards, personal finance facilities, auto finance, and
                  long-term financial wellness planning.
                </p>
              </GlassPanel>
            </div>
          </div>
        </div>
      </section>

      {/* Principles Bento */}
      <section className="py-16 sm:py-20 bg-[#07162D]/55 border-y border-[#64BEFF]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge tone="blue">Our Operating Ethos</Badge>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F7FAFF] sm:text-4xl">
              Advisory Standards Built for Trust
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PRINCIPLES.map((p) => {
              const Icon = p.icon;
              return (
                <GlassPanel key={p.title} interactive className="p-6 sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#78EEFF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#F7FAFF]">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC]">
                    {p.text}
                  </p>
                </GlassPanel>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clear Scope Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GlassPanel elevated className="p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#78EEFF]">
                  <Compass className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                  Independent Role & Clarity
                </div>
                <h2 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
                  What DebZero Is — and What We Are Not
                </h2>
                <p className="text-sm leading-relaxed text-[#A7B8CC] sm:text-base">
                  DebZero is an independent debt advisory and financial wellness
                  platform. We help individuals map obligations, evaluate structured
                  restructuring or settlement readiness, organize documentation, and
                  track case milestones transparently. We are not a bank, direct
                  lender, or debt collection agency, and we never present unverified
                  endorsements or guaranteed outcomes.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <Link href="/solutions">
                  <Button variant="primary" className="w-full">
                    Explore Our Solutions
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="secondary" className="w-full">
                    Contact Advisory Desk
                  </Button>
                </Link>
              </div>
            </div>
          </GlassPanel>
        </div>
      </section>
    </MarketingShell>
  );
}
