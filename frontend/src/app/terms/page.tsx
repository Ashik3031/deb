import type { Metadata } from "next";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use and regulatory disclosures for the DebZero UAE platform.",
};

export default function TermsPage() {
  return (
    <MarketingShell>
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-22">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <Badge tone="cyan">Legal & Regulatory</Badge>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#F7FAFF]">
              Terms & Conditions
            </h1>
            <p className="mt-2 text-sm text-[#A7B8CC]">
              Scope of Advisory & Platform Disclosures — DebZero UAE
            </p>
          </div>

          <GlassPanel className="p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-[#A7B8CC]">
            <div>
              <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                1. Independent Advisory Scope
              </h2>
              <p className="mt-2">
                DebZero provides debt advisory, organizational planning, and
                financial wellness guidance. DebZero is not a licensed UAE bank,
                finance company, credit bureau, or law firm and does not extend
                credit or provide formal legal representation.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                2. No Guaranteed Financial Outcomes
              </h2>
              <p className="mt-2">
                Any restructuring, tenure adjustment, or settlement arrangement is
                determined solely by the relevant financial institution. DebZero
                does not guarantee specific savings, waivers, interest reductions,
                or lender approvals.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                3. Educational & Illustrative Content
              </h2>
              <p className="mt-2">
                All calculators, percentages, and sample visualizations displayed
                on public pages are illustrative educational tools and do not
                constitute individualized financial guarantees.
              </p>
            </div>
          </GlassPanel>
        </div>
      </section>
    </MarketingShell>
  );
}
