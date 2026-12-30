import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CORE_SERVICES, OFFICIAL_EMAIL, UAE_DESK_HOURS } from "@/lib/content";

const PLATFORM_LINKS = [
  { href: "/debzero-360", label: "DebZero 360°" },
  { href: "/about", label: "About DebZero" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/resources", label: "Financial Education" },
  { href: "/faq", label: "FAQ" },
  { href: "/login", label: "Sign In" },
];

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/contact", label: "Contact Support" },
];

const LINK =
  "text-[#A7B8CC] transition-colors duration-200 hover:text-[#78EEFF]";
const HEADING =
  "text-[13px] font-medium uppercase tracking-[0.18em] text-[#F7FAFF]";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[#64BEFF]/15 bg-[#020B1C] text-[#A7B8CC]">
      <div className="w-full px-5 pt-16 sm:px-8 lg:px-12 xl:px-16 lg:pt-20">
        {/* Top: brand + link columns */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" aria-label="DebZero Home" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed">
              Journey Towards Zero Debt. Confidential debt advisory and
              financial wellness guidance for individuals and businesses across
              the UAE.
            </p>
          </div>

          <nav aria-label="Advisory services" className="lg:col-span-3">
            <h2 className={HEADING}>Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {CORE_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={LINK}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Platform" className="lg:col-span-2">
            <h2 className={HEADING}>Platform</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {PLATFORM_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={HEADING}>UAE Advisory Desk</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>Dubai, United Arab Emirates</li>
              <li>
                <a href={`mailto:${OFFICIAL_EMAIL}`} className={LINK}>
                  {OFFICIAL_EMAIL}
                </a>
              </li>
              <li>{UAE_DESK_HOURS}</li>
            </ul>
          </div>
        </div>

        {/* Disclosure: plain text, no card */}
        <p className="mt-14 border-t border-[#64BEFF]/15 pt-6 text-xs leading-relaxed text-[#A7B8CC]/80">
          <span className="text-[#F7FAFF]">
            Important Regulatory &amp; Advisory Disclosure:
          </span>{" "}
          DebZero provides independent debt advisory, restructuring preparation,
          and financial wellness guidance. DebZero is not a licensed bank,
          lender, or legal firm, does not collect settlement funds, and does not
          issue credit or guarantee debt reductions, settlement discounts, or
          lender approvals. All applicable advisory service charges are
          communicated clearly before you proceed. Any illustrative financial
          figures presented on this platform are for demonstration only.
        </p>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col gap-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DebZero UAE. All rights reserved.</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={LINK}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the bottom edge and fading out */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-10 select-none overflow-hidden lg:mt-14"
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
          style={{
            backgroundImage:
              "radial-gradient(60% 70% at 50% 100%, rgba(0,217,255,0.14), rgba(139,92,246,0.08) 50%, transparent 72%)",
          }}
        />
        <p
          className="relative -mb-[0.12em] whitespace-nowrap text-center font-display text-[clamp(4.5rem,23vw,22rem)] font-medium leading-[0.85] tracking-[-0.06em] text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(247,250,255,0.28) 0%, rgba(120,238,255,0.08) 60%, transparent 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          DebZero
        </p>
      </div>
    </footer>
  );
}
