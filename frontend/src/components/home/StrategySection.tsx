import Link from "next/link";
import { ADVISORY_STAGES } from "@/lib/content";
import {
  BTN_GHOST,
  CONTAINER,
  HAIR,
  SectionHead,
} from "./sectionPrimitives";

export function StrategySection() {
  return (
    <section className="bg-gradient-to-b from-[#07162D] to-[#020B1C] py-24 lg:py-36">
      <div className={CONTAINER}>
        <SectionHead
          eyebrow="Our strategy"
          title="A strategy built around your situation."
          body="Every financial journey is unique. Our five-stage advisory workflow keeps every milestone visible, structured, and trackable."
          action={
            <Link href="/how-it-works" className={BTN_GHOST}>
              View the full process
            </Link>
          }
        />

        <ol
          className={`mt-16 grid overflow-hidden rounded-[28px] border ${HAIR} bg-[#64BEFF]/15 gap-px sm:grid-cols-2 lg:grid-cols-5`}
        >
          {ADVISORY_STAGES.map((stage, idx) => (
            <li
              key={stage.key}
              className="relative flex min-h-[22rem] flex-col justify-between bg-[#051226] p-7 sm:p-8"
            >
              {/* Progress bar: lengthens with each stage */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-[#00D9FF]/15"
              >
                <span
                  className="block h-full bg-[#00D9FF]"
                  style={{
                    width: `${((idx + 1) / ADVISORY_STAGES.length) * 100}%`,
                  }}
                />
              </span>

              <p className="font-display text-[clamp(3.5rem,6vw,5rem)] font-medium leading-none tracking-[-0.05em] text-[#78EEFF]">
                {stage.number}
              </p>

              <div>
                <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#F7FAFF]">
                  {stage.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A7B8CC]">
                  {stage.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
