import { Award, Globe2, Layers, MapPin } from "lucide-react";
import { CONTAINER, HAIR } from "./sectionPrimitives";
import { CountUp, Reveal } from "./ScrollFx";

const STATS = [
  {
    icon: Award,
    numeric: 19,
    suffix: "+ Years",
    label: "Combined industry experience",
    iconStyle: "border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#78EEFF]",
  },
  {
    icon: Globe2,
    numeric: 4,
    suffix: " Languages",
    label: "Multilingual assistance",
    iconStyle: "border-[#A78BFA]/35 bg-[#8B5CF6]/12 text-[#C4B5FD]",
  },
  {
    icon: Layers,
    numeric: 5,
    suffix: " Core Services",
    label: "Personal and business support",
    iconStyle: "border-[#168BFF]/35 bg-[#168BFF]/12 text-[#78EEFF]",
  },
  {
    icon: MapPin,
    staticValue: "UAE Focused",
    label: "Local expertise",
    iconStyle: "border-[#A78BFA]/35 bg-[#8B5CF6]/12 text-[#C4B5FD]",
  },
] as const;

export function CredibilityStripSection() {
  return (
    <section
      aria-label="DebZero credentials"
      className={`border-y ${HAIR} bg-[#020B1C] py-7 sm:py-9`}
    >
      <div className={CONTAINER}>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {STATS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal as="li" key={item.label} delay={idx * 70}>
                <div
                  className={`flex h-full items-start gap-3 rounded-[22px] border ${HAIR} bg-[#64BEFF]/[0.035] p-4 shadow-[inset_0_1px_0_rgba(247,250,255,0.06)] sm:items-center sm:gap-4 sm:p-5`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${item.iconStyle}`}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-medium tracking-[-0.03em] text-[#F7FAFF] sm:text-xl">
                      {"numeric" in item ? (
                        <CountUp
                          to={item.numeric}
                          suffix={item.suffix}
                          duration={900}
                          delay={idx * 80}
                        />
                      ) : (
                        item.staticValue
                      )}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#A7B8CC] sm:text-[13px]">
                      {item.label}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
