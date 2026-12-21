import type { Metadata } from "next";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How DebZero collects, safeguards, and protects customer information in the UAE.",
};

export default function PrivacyPage() {
  return (
    <MarketingShell>
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-22">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <Badge tone="cyan">Legal & Privacy</Badge>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#F7FAFF]">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-[#A7B8CC]">
              Confidentiality and Security Standards — DebZero UAE
            </p>
          </div>

          <GlassPanel className="p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-[#A7B8CC]">
            <div>
              <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you register for a DebZero Customer Portal account or submit
                an enquiry, we collect only the contact details, Emirate, and
                advisory overview you intentionally provide to assess and track
                your request.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                2. Security & Offline Cache Boundaries
              </h2>
              <p className="mt-2">
                Authentication uses hashed credentials and HTTP-only session
                cookies. Although DebZero supports Progressive Web App
                installation, our service worker explicitly excludes API
                responses, authentication routes, and customer portal records from
                offline browser caches.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                3. No Unauthorized Third-Party Sharing
              </h2>
              <p className="mt-2">
                We do not sell personal data or disclose customer enquiries to
                lenders, collection agencies, or marketing networks without your
                explicit written consent.
              </p>
            </div>
          </GlassPanel>
        </div>
      </section>
    </MarketingShell>
  );
}
