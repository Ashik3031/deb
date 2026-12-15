import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { SolutionsExplorer } from "@/components/solutions/SolutionsExplorer";

export const metadata: Metadata = {
  title: "Our Solutions",
  description:
    "Explore DebZero’s UAE debt restructuring advisory, debt settlement guidance, credit consolidation planning, and financial wellness programs.",
};

export default function SolutionsPage() {
  return (
    <MarketingShell>
      <section className="relative py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge tone="cyan">Our Solutions</Badge>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#F7FAFF] sm:text-5xl">
              Structured Advisory Tailored to{" "}
              <span className="dz-cyan-text">Your Financial Reality.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B8CC] sm:text-lg">
              Whether you are proactively reorganizing monthly credit card and
              loan obligations or navigating overdue balances, choose the advisory
              track that aligns with your stage.
            </p>
          </div>

          <div className="mt-10">
            <SolutionsExplorer />
          </div>

          <GlassPanel className="mt-12 p-6 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5 max-w-2xl">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                    Not sure which advisory path fits your case?
                  </h2>
                  <p className="mt-1 text-sm text-[#A7B8CC]">
                    Start with a Comprehensive Financial Assessment inside the
                    DebZero Customer Portal. Our team helps determine the most
                    suitable direction after reviewing your full position.
                  </p>
                </div>
              </div>
              <Link href="/register?service=general-assessment" className="shrink-0">
                <Button variant="primary" className="w-full sm:w-auto">
                  Start General Assessment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </GlassPanel>
        </div>
      </section>
    </MarketingShell>
  );
}
