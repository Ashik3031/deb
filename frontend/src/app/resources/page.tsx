import type { Metadata } from "next";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { ResourcesHub } from "@/components/resources/ResourcesHub";

export const metadata: Metadata = {
  title: "Financial Education & Resources",
  description:
    "Explore UAE financial wellness guides, debt-to-burden ratio clarity tools, and structured repayment insights from DebZero.",
};

export default function ResourcesPage() {
  return (
    <MarketingShell>
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge tone="cyan">Resources & Education</Badge>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#F7FAFF] sm:text-5xl">
              Practical Knowledge for{" "}
              <span className="dz-cyan-text">Smarter Financial Decisions.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B8CC] sm:text-lg">
              Clear, objective education on UAE credit obligations, cash-flow
              planning, and preparing for constructive debt restructuring.
            </p>
          </div>

          <div className="mt-10">
            <ResourcesHub />
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
