import { Eye, HeartHandshake, Scale, Shield } from "lucide-react";
import { CONTAINER, HAIR } from "./sectionPrimitives";

const FINAL_TRUST_STRIP = [
  { icon: Shield, title: "Confidentiality and security" },
  { icon: Scale, title: "Professional advisory" },
  { icon: Eye, title: "Transparent process" },
  { icon: HeartHandshake, title: "Customer wellbeing" },
];

export function FinalTrustStripSection() {
  return (
    <section
      aria-label="DebZero core trust principles"
      className={`border-t ${HAIR} bg-[#051226]`}
    >
      <div className={CONTAINER}>
        <ul className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-[#64BEFF]/15">
          {FINAL_TRUST_STRIP.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="flex items-center gap-3.5 px-2 py-8 lg:px-8 lg:first:pl-0"
              >
                <Icon
                  className="h-5 w-5 shrink-0 text-[#78EEFF]"
                  aria-hidden="true"
                />
                <span className="font-display text-[15px] font-medium tracking-[-0.01em] text-[#F7FAFF]">
                  {item.title}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
