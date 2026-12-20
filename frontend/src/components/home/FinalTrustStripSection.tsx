import Link from "next/link";
import {
  ArrowRight,
  Eye,
  FileText,
  HeartHandshake,
  Landmark,
  ListChecks,
  Lock,
  MessageCircle,
  Scale,
  Shield,
  Target,
  type LucideIcon,
} from "lucide-react";
import { CONTAINER, HAIR, PANEL_BG } from "./sectionPrimitives";
import { Reveal } from "./ScrollFx";

const PRINCIPLES: { icon: LucideIcon; title: string }[] = [
  { icon: Shield, title: "Confidentiality and security" },
  { icon: Scale, title: "Professional advisory" },
  { icon: Eye, title: "Transparent process" },
  { icon: HeartHandshake, title: "Customer wellbeing" },
  { icon: Lock, title: "Encrypted portal" },
  { icon: FileText, title: "Clear written scope" },
  { icon: ListChecks, title: "Stage-by-stage tracking" },
  { icon: Landmark, title: "UAE banking expertise" },
  { icon: MessageCircle, title: "No-pressure guidance" },
  { icon: Target, title: "Realistic expectations" },
];

export function FinalTrustStripSection() {
  return (
    <section
      aria-label="DebZero core trust principles"
      className={`relative overflow-hidden border-t ${HAIR} py-20 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] lg:py-28`}
      style={PANEL_BG}
    >
      {/* soft glow along the bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 55% at 80% 110%, rgba(0,217,255,0.18), transparent 70%)",
        }}
      />

      <div
        className={`${CONTAINER} relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16`}
      >
        {/* Left: copy + link */}
        <Reveal className="lg:col-span-4">
          <h2 className="max-w-sm font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
            Ten commitments behind every case.
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#D2E2F5]">
            Confidential, structured, and clear from the first step. These are
            the standards every DebZero advisory case is held to.
          </p>
          <Link
            href="/about"
            className="group mt-6 inline-flex items-center gap-2 text-[15px] text-[#D2E2F5] transition-colors hover:text-[#78EEFF]"
          >
            Read our advisory standards
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        {/* Right: flat tile grid */}
        <Reveal delay={120} className="lg:col-span-8">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {PRINCIPLES.map(({ icon: Icon, title }) => (
              <li
                key={title}
                className="flex aspect-[3/2] flex-col items-center justify-center gap-3 rounded-sm bg-[#020B1C]/55 px-3 text-center transition-colors duration-300 hover:bg-[#0B2D5C]/70 motion-reduce:transition-none"
              >
                <Icon className="h-7 w-7 text-[#78EEFF]" aria-hidden="true" />
                <span className="text-[12.5px] leading-tight text-[#A7B8CC]">
                  {title}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}