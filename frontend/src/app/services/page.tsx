import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { PRICED_SERVICES, SERVICE_PROCESS_STEPS } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services & Transparent Pricing",
  description:
    "Professional UAE debt advisory solutions with transparent one-time service fees (exclusive of 5% VAT): Early deferment, Settlement & restructuring, SME restructuring, Credit health guidance, and Legal-assisted support.",
};

export default function ServicesPage() {
  return (
    <MarketingShell>
      {/* Hero + Slide-Inspired Transparent Pricing Table */}
      <section className="relative isolate overflow-hidden pb-16 pt-28 lg:pb-24 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]"
          style={{
            backgroundImage:
              "conic-gradient(from 200deg at 22% -8%, transparent 0deg, rgba(120,238,255,0.20) 18deg, transparent 42deg), radial-gradient(60% 45% at 50% 0%, rgba(22,139,255,0.22), transparent 70%)",
          }}
        />

        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Badge tone="cyan">Products &amp; Services</Badge>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#F7FAFF] sm:text-5xl lg:text-6xl">
                Professional solutions.{" "}
                <span className="dz-cyan-text">Transparent pricing.</span>
              </h1>
              <p className="mt-4 text-base text-[#A7B8CC] sm:text-lg">
                One-time service fees, exclusive of 5% VAT. No hidden
                percentages, no confusing tiers—start with a free, no-login
                assessment to confirm the right track.
              </p>
            </div>
            <Link href="/free-assessment" className="shrink-0">
              <Button variant="primary" size="lg" className="w-full rounded-full sm:w-auto">
                Start Free Assessment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          {/* Transparent One-Time Fee Schedule (Direct visual echo of the DebZero pricing slide) */}
          <div className="mt-12 space-y-3">
            {PRICED_SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col gap-3 rounded-2xl border border-[#64BEFF]/20 bg-[#07162D]/82 px-6 py-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D9FF]/55 hover:bg-[#0B1E38]/90 hover:shadow-[0_18px_45px_rgba(2,11,28,0.6),0_0_24px_rgba(0,217,255,0.12)] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-lg font-semibold text-[#F7FAFF] group-hover:text-[#78EEFF] transition-colors sm:text-xl">
                      {service.title}
                    </h2>
                    <Badge
                      tone={
                        service.badge === "Most Popular"
                          ? "cyan"
                          : service.audience === "SME Business"
                          ? "blue"
                          : "slate"
                      }
                    >
                      {service.badge}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-[#A7B8CC]">{service.tagline}</p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end shrink-0">
                  <div className="text-left sm:text-right">
                    <p className="font-display text-2xl font-bold tracking-tight text-[#78EEFF] sm:text-3xl">
                      {service.priceAed}
                    </p>
                    <p className="text-[11px] text-[#A7B8CC]">
                      One-time fee · excl. 5% VAT
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#020B1C]/65 text-[#78EEFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:border-[#00D9FF]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* 5-Step Process Strip: 01 Intake -> 02 Assess -> 03 Validate -> 04 Settle -> 05 Rebuild */}
          <div className="mt-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#78EEFF]">
              Our 5-Stage Delivery Workflow
            </p>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {SERVICE_PROCESS_STEPS.map((step, idx) => (
                <li
                  key={step.number}
                  className="relative flex items-start gap-3 rounded-2xl border border-[#64BEFF]/18 bg-[#051226]/90 p-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-[#00D9FF]">
                        {step.number}{" "}
                        <span className="text-[#F7FAFF]">{step.title}</span>
                      </span>
                      {idx < SERVICE_PROCESS_STEPS.length - 1 && (
                        <ChevronRight
                          className="hidden h-4 w-4 text-[#00D9FF]/60 lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#A7B8CC]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="border-t border-[#64BEFF]/15 bg-[#051226]/65 py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#F7FAFF] sm:text-4xl">
              Compare What Each Service Includes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A7B8CC] sm:text-base">
              Select any service to view the full deliverables, eligibility
              notes, and start a free assessment in under 60 seconds.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRICED_SERVICES.map((service) => (
              <GlassPanel
                key={service.slug}
                interactive
                className="flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="cyan">{service.audience}</Badge>
                    <span className="font-display text-xl font-bold text-[#78EEFF]">
                      {service.priceAed}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#F7FAFF]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#64BEFF]/15 pt-4 text-sm text-[#F7FAFF]">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                          aria-hidden="true"
                        />
                        <span className="text-xs leading-relaxed text-[#D2E2F5]">
                          {d}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-2.5 pt-4 border-t border-[#64BEFF]/12">
                  <p className="flex items-center gap-1.5 text-xs text-[#A7B8CC]">
                    <Clock className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                    {service.turnaround}
                  </p>
                  <div className="flex gap-2.5 pt-1">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex-1"
                    >
                      <Button variant="secondary" size="sm" className="w-full rounded-full">
                        Details
                      </Button>
                    </Link>
                    <Link
                      href={`/free-assessment?service=${service.slug}`}
                      className="flex-1"
                    >
                      <Button variant="primary" size="sm" className="w-full rounded-full">
                        Free Assessment
                      </Button>
                    </Link>
                  </div>
                </div>
              </GlassPanel>
            ))}

            {/* Help Me Choose Card */}
            <GlassPanel
              elevated
              className="flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D9FF]/35 bg-[#00D9FF]/12 text-[#78EEFF]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#F7FAFF]">
                  Not sure which service fits?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC]">
                  Take our 60-second Easy Free Assessment—no login or account
                  required. We&apos;ll recommend the right option based on your
                  exact UAE commitments.
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs text-[#78EEFF]">
                  <ShieldCheck className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                  100% confidential · Zero upfront fee
                </div>
              </div>
              <div className="mt-6">
                <Link href="/free-assessment" className="block">
                  <Button variant="primary" className="w-full rounded-full">
                    Take Easy Free Assessment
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
