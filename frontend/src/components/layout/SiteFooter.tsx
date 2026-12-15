import Link from "next/link";
import { Shield, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SERVICES } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-[#64BEFF]/18 bg-[#020B1C] text-[#A7B8CC]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="DebZero Home">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#A7B8CC] max-w-sm">
              Journey Towards Zero Debt. Confidential debt advisory and financial
              wellness guidance tailored for individuals across the United Arab Emirates.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#64BEFF]/20 bg-[#07162D] px-3.5 py-1.5 text-xs text-[#78EEFF]">
              <Shield className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
              Confidential Advisory Standards
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F7FAFF]">
              Advisory Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="hover:text-[#78EEFF] transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F7FAFF]">
              Platform
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#78EEFF] transition-colors">
                  About DebZero
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[#78EEFF] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[#78EEFF] transition-colors">
                  Financial Education
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#78EEFF] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#78EEFF] transition-colors">
                  Customer Portal
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F7FAFF]">
              UAE Advisory Desk
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" aria-hidden="true" />
                <span>Dubai, United Arab Emirates</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#00D9FF]" aria-hidden="true" />
                <Link href="/contact" className="hover:text-[#78EEFF] transition-colors">
                  advisory@debzero.ae
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#00D9FF]" aria-hidden="true" />
                <span>Sun – Fri, 9:00 AM – 6:00 PM GST</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-[#64BEFF]/15 bg-[#07162D]/70 p-4 sm:p-5 text-xs leading-relaxed text-[#A7B8CC]">
          <strong className="text-[#F7FAFF]">Important Regulatory & Advisory Disclosure:</strong>{" "}
          DebZero provides independent debt advisory, restructuring preparation, and
          financial wellness guidance. DebZero is not a licensed bank, lender, or legal
          firm and does not issue credit or guarantee debt reductions, settlement
          discounts, or lender approvals. Any illustrative financial figures presented on
          this platform are for educational demonstration only. Outcomes depend on
          individual circumstances and financial institution policies in the UAE.
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[#64BEFF]/12 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DebZero UAE. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-[#78EEFF] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#78EEFF] transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/contact" className="hover:text-[#78EEFF] transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
