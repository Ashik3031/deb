"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { SERVICES, type ServiceDefinition } from "@/lib/content";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const CATEGORIES: Array<"All" | ServiceDefinition["category"]> = [
  "All",
  "Restructuring",
  "Settlement",
  "Advisory",
  "Wellness",
];

export function SolutionsExplorer() {
  const [selected, setSelected] =
    React.useState<"All" | ServiceDefinition["category"]>("All");

  const filtered =
    selected === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === selected);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter advisory services by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            aria-pressed={selected === cat}
            className={`min-h-[42px] rounded-xl border px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
              selected === cat
                ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#78EEFF] shadow-[0_0_16px_rgba(0,217,255,0.18)]"
                : "border-[#64BEFF]/20 bg-[#07162D]/80 text-[#A7B8CC] hover:border-[#64BEFF]/45 hover:text-[#F7FAFF]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((service) => (
          <GlassPanel
            key={service.slug}
            interactive
            className="flex flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <Badge tone="cyan">{service.category}</Badge>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A7B8CC]">
                  <Clock className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                  UAE Advisory
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#F7FAFF]">
                {service.title}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#78EEFF]">
                {service.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B8CC]">
                {service.summary}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#64BEFF]/15 pt-4 text-sm text-[#F7FAFF]">
                {service.deliverables.slice(0, 3).map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#00D9FF]"
                      aria-hidden="true"
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href={`/solutions/${service.slug}`} className="flex-1">
                <Button variant="primary" className="w-full">
                  Service Details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link
                href={`/register?service=${service.slug}`}
                className="flex-1"
              >
                <Button variant="secondary" className="w-full">
                  Request Advisory
                </Button>
              </Link>
            </div>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
