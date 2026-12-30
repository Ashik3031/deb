import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { CORE_SERVICES } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Core Advisory Services",
  description:
    "Explore DebZero’s five core UAE debt advisory services: Early Deferment, Settlement & Restructuring, SME Settlement & Restructuring, Credit Health Guidance, and Legal-Assisted Support.",
};

export default function ServicesPage() {
  return (
    <MarketingShell>
      {/* Hero + Five Core Services Overview (preserving exact layout, without public advisory prices) */}
      <section className="relative isolate overflow-hidden pb-16 pt-28 lg:pb-24 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]"
          style={{
            backgroundImage:
              "conic-gradient(from 200deg at 22% -8%, transparent 0deg, rgba(120,238,255,0.20) 18deg, transparent 42deg), radial-gradient(60% 45% at 50% 0%, rgba(22,139,255,0.22), rgba(139,92,246,0.10) 52%, transparent 72%)",
          }}
        />

        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Badge tone="cyan">Core Advisory Services</Badge>
              <h1 className="mt-4 font-display text-4xl font-medium leading-[1.06] tracking-[-0.035em] text-[#F7FAFF] sm:text-5xl lg:text-6xl">
                Professional solutions.{" "}
                <span className="dz-cyan-text">Structured around you.</span>
              </h1>
              <p className="mt-4 text-base text-[#A7B8CC] sm:text-lg">
                Start with a free, confidential assessment—no sign-in required.
                All applicable service charges are communicated clearly during
                your consultation before you proceed.
              </p>
            </div>
            <Link href="/free-assessment" className="shrink-0">
              <Button variant="primary" size="lg" className="w-full rounded-full sm:w-auto">
                Get My Free Assessment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          {/* 5 Core Services Summary Rows (no advisory prices) */}
          <div className="mt-12 space-y-3">
            {CORE_SERVICES.map((service, idx) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col gap-3 rounded-2xl border border-[#64BEFF]/20 bg-[#07162D]/82 px-6 py-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D9FF]/55 hover:bg-[#0B1E38]/90 hover:shadow-[0_18px_45px_rgba(2,11,28,0.6),0_0_24px_rgba(0,217,255,0.12)] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#78EEFF]">
                      0{idx + 1}
                    </span>
                    <h2 className="font-display text-lg font-medium text-[#F7FAFF] transition-colors group-hover:text-[#78EEFF] sm:text-xl">
                      {service.title}
                    </h2>
                    <Badge
                      tone={
                        service.audience === "SME Business" ? "blue" : "cyan"
                      }
                    >
                      {service.audience}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-[#A7B8CC]">{service.tagline}</p>
                </div>

                <div className="flex items-center justify-between gap-4 shrink-0 sm:justify-end">
                  <span className="text-xs font-medium text-[#A7B8CC]">
                    Service scope &amp; consultation
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#020B1C]/65 text-[#78EEFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:border-[#00D9FF]">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#64BEFF]/18 bg-[#051226]/90 px-6 py-4">
            <p className="text-sm text-[#D2E2F5]">
              Want to see how every stage works from Intake to Rebuild?
            </p>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#78EEFF] hover:text-[#F7FAFF]"
            >
              View all 5 stages on How It Works
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="border-t border-[#64BEFF]/15 bg-[#051226]/65 py-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#F7FAFF] sm:text-4xl">
              Compare What Each Service Includes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A7B8CC] sm:text-base">
              Select any service to view the full deliverables, eligibility
              notes, and start a free assessment without signing in.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service) => (
              <GlassPanel
                key={service.slug}
                interactive
                className="flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="cyan">{service.audience}</Badge>
                    <span className="text-xs font-medium text-[#A7B8CC]">
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#F7FAFF]">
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

                <div className="mt-6 space-y-2.5 border-t border-[#64BEFF]/12 pt-4">
                  <p className="flex items-center gap-1.5 text-xs text-[#A7B8CC]">
                    <Clock className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                    {service.turnaround}
                  </p>
                  <div className="flex gap-2.5 pt-1">
                    <Link href={`/services/${service.slug}`} className="flex-1">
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
                <h3 className="mt-4 font-display text-2xl font-medium text-[#F7FAFF]">
                  Not sure which service fits?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC]">
                  Complete our Free Assessment—no sign-in required. We&apos;ll
                  recommend the right option based on your UAE commitments and
                  explain applicable fees during consultation.
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs text-[#78EEFF]">
                  <ShieldCheck className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                  100% confidential · Zero obligation
                </div>
              </div>
              <div className="mt-6">
                <Link href="/free-assessment" className="block">
                  <Button variant="primary" className="w-full rounded-full">
                    Get My Free Assessment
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
