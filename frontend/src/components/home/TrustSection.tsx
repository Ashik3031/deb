import Link from "next/link";
import {
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  Lock,
} from "lucide-react";
import { BTN_GHOST, CONTAINER, Eyebrow, HAIR } from "./sectionPrimitives";

const TRUST_PILLARS = [
  {
    icon: Lock,
    title: "Strict confidentiality",
    description:
      "Your financial overview is handled discreetly through encrypted portal sessions with strict data privacy boundaries.",
  },
  {
    icon: Compass,
    title: "Professional advisory",
    description:
      "Objective, calm specialists who understand UAE retail banking products, documentation standards, and realistic pathways.",
  },
  {
    icon: Eye,
    title: "Transparent processes",
    description:
      "Clear stage-by-stage visibility with honest expectations. No unrealistic guarantees, no hidden terms.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated customer support",
    description:
      "Ongoing guidance through your self-service portal so you always know what stage your request is in.",
  },
];

const STANDARDS_POINTS = [
  "Clear written scope before you commit to any advisory step",
  "No judgmental language and no pressure-based tactics",
  "Real-time case milestone visibility on mobile or desktop",
];

export function TrustSection() {
  return (
    <section className="bg-[#020B1C] py-24 lg:py-36">
      <div className={CONTAINER}>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Trust and professional guidance</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#F7FAFF]">
              Built on discretion, clarity, and respect.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#A7B8CC]">
              Financial challenges are deeply personal. DebZero delivers
              dignified, structured advisory in the UAE, anchored by transparent
              communication and secure self-service case tracking.
            </p>

            <ul className="mt-8 space-y-4">
              {STANDARDS_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[15px] text-[#F7FAFF]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <Link href="/about" className={BTN_GHOST}>
                Read our advisory standards
              </Link>
            </div>
          </div>

          {/* Hairline pillar grid */}
          <ul
            className={`grid overflow-hidden rounded-[28px] border ${HAIR} bg-[#64BEFF]/15 gap-px sm:grid-cols-2 lg:col-span-7`}
          >
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li
                  key={pillar.title}
                  className="flex min-h-[18rem] flex-col justify-between bg-[#051226] p-8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#64BEFF]/25 text-[#78EEFF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#F7FAFF]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#A7B8CC]">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
