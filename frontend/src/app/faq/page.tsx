import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { FaqExplorer } from "@/components/faq/FaqExplorer";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Clear answers about DebZero’s UAE debt advisory process, confidentiality protections, customer portal, and PWA installation.",
};

export default function FaqPage() {
  return (
    <MarketingShell>
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-22">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge tone="cyan">FAQ</Badge>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#F7FAFF] sm:text-5xl">
              Clear Answers,{" "}
              <span className="dz-cyan-text">Zero Ambiguity.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#A7B8CC] sm:text-lg">
              Everything you should know about how DebZero works, how your data
              is protected, and what to expect during advisory.
            </p>
          </div>

          <div className="mt-10">
            <FaqExplorer />
          </div>

          <GlassPanel elevated className="mt-12 p-6 sm:p-8 text-center">
            <h2 className="font-display text-xl font-bold text-[#F7FAFF]">
              Still have a specific question?
            </h2>
            <p className="mt-2 text-sm text-[#A7B8CC]">
              Send a confidential enquiry to our UAE advisory desk or register
              to submit your case overview directly.
            </p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact">
                <Button variant="primary" className="w-full sm:w-auto">
                  Contact Advisory Desk
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Create Customer Account
                </Button>
              </Link>
            </div>
          </GlassPanel>
        </div>
      </section>
    </MarketingShell>
  );
}
