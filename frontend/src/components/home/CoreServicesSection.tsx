import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CORE_SERVICES } from "@/lib/content";
import { CONTAINER, HAIR, PANEL_BG } from "./sectionPrimitives";
import { Reveal } from "./ScrollFx";

export function CoreServicesSection() {
  return (
    <section
      aria-labelledby="core-services-heading"
      className="bg-gradient-to-b from-[#07162D] to-[#020B1C] py-16 lg:py-24"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="core-services-heading"
                className="font-display text-[clamp(1.75rem,2.8vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]"
              >
                Five core advisory services.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A7B8CC] sm:text-base">
                Structured UAE debt advisory for individuals and SMEs. All
                applicable service charges are communicated clearly during your
                consultation before you proceed.
              </p>
            </div>

            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-[#F7FAFF] underline decoration-[#64BEFF]/40 underline-offset-4 transition-colors hover:text-[#78EEFF]"
            >
              See our 5-stage workflow on How It Works
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 70} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border ${HAIR} bg-[#64BEFF]/[0.04] p-7 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#64BEFF]/35`}
                style={{
                  backgroundImage:
                    "radial-gradient(90% 60% at 0% 100%, rgba(0,217,255,0.10), transparent 70%)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#78EEFF]">
                      0{idx + 1}
                    </span>
                    <span className="rounded-full border border-[#64BEFF]/20 bg-[#07162D]/65 px-3 py-1 text-[11px] font-medium text-[#D2E2F5]">
                      {service.audience}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-medium tracking-[-0.03em] text-[#F7FAFF] transition-colors group-hover:text-[#78EEFF]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#A7B8CC]">
                    {service.tagline}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-medium text-[#D2E2F5] group-hover:text-[#78EEFF]">
                  <span>View service details</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </Reveal>
          ))}

          {/* 6th card linking to the full 5-stage workflow on /how-it-works */}
          <Reveal delay={350} className="h-full">
            <Link
              href="/how-it-works"
              className={`group flex h-full flex-col justify-between overflow-hidden rounded-[28px] border ${HAIR} p-7 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] transition duration-300 hover:-translate-y-1`}
              style={PANEL_BG}
            >
              <div>
                <span className="inline-flex rounded-full border border-white/20 bg-[#020B1C]/45 px-3 py-1 font-mono text-[11px] text-[#78EEFF]">
                  01 Intake → 05 Rebuild
                </span>
                <h3 className="mt-6 font-display text-xl font-medium tracking-[-0.03em] text-[#F7FAFF]">
                  How the 5-stage workflow works
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#D2E2F5]">
                  Explore all five advisory stages as expandable cards on our
                  dedicated How It Works page.
                </p>
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-white/15 pt-4 text-sm font-medium text-[#F7FAFF] group-hover:text-[#78EEFF]">
                <span>Open How It Works</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
