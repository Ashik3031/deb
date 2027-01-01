"use client";

import * as React from "react";
import {
  BellRing,
  FileCheck2,
  HeartHandshake,
  KeyRound,
  Lock,
  ReceiptText,
  Scale,
  Wallet,
} from "lucide-react";
import { CUSTOMER_PROTECTION_COMMITMENTS } from "@/lib/content";
import { CONTAINER, HAIR, PANEL_BG } from "./sectionPrimitives";
import { Reveal } from "./ScrollFx";

const COMMITMENT_ICONS = [
  Wallet,
  Lock,
  FileCheck2,
  Scale,
  ReceiptText,
  KeyRound,
  HeartHandshake,
  BellRing,
];

export function CustomerProtectionSection() {
  const [active, setActive] = React.useState(0);
  const itemRefs = React.useRef<(HTMLLIElement | null)[]>([]);

  // The commitment closest to the middle of the screen is the active one
  React.useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      let best = 0;
      let bestDistance = Infinity;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const { top, height } = el.getBoundingClientRect();
        const distance = Math.abs(top + height / 2 - middle);
        if (distance < bestDistance) {
          best = i;
          bestDistance = distance;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const total = CUSTOMER_PROTECTION_COMMITMENTS.length;

  return (
    <section
      id="customer-protection"
      aria-labelledby="customer-protection-heading"
      // overflow-clip (not overflow-hidden) keeps position: sticky working
      className={`relative overflow-clip border-t ${HAIR} py-20 lg:py-28`}
      style={PANEL_BG}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 40% at 80% 105%, rgba(0,217,255,0.16), transparent 70%), radial-gradient(45% 30% at 12% 5%, rgba(139,92,246,0.12), transparent 68%)",
        }}
      />

      <div className={`${CONTAINER} relative grid gap-12 lg:grid-cols-12 lg:gap-16`}>
        {/* Left: stays in place while the commitments scroll past */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2
                id="customer-protection-heading"
                className="font-display text-[clamp(2rem,min(4vw,7vh),3.5rem)] font-medium leading-[1.06] tracking-[-0.04em] text-[#F7FAFF]"
              >
                Your trust is our responsibility.
              </h2>
              <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-[#D2E2F5]">
                We understand that sharing your financial situation takes courage.
                That&apos;s why we are committed to protecting your privacy,
                respecting your choices and keeping you informed throughout your
                journey.
              </p>
            </Reveal>

            {/* Large icon that changes with the active commitment */}
            <div
              aria-hidden="true"
              className="mt-8 hidden items-center gap-6 lg:flex [@media(max-height:660px)]:!hidden"
            >
              <div className="relative h-24 w-24 shrink-0 rounded-[28px] border border-[#64BEFF]/20 bg-[#020B1C]/50 text-[#00D9FF]">
                {CUSTOMER_PROTECTION_COMMITMENTS.map((item, i) => {
                  const Icon = COMMITMENT_ICONS[i % COMMITMENT_ICONS.length];
                  return (
                    <Icon
                      key={item.id}
                      strokeWidth={1.25}
                      className={`absolute inset-0 m-auto h-11 w-11 transition duration-500 motion-reduce:transition-none ${i === active
                          ? "scale-100 rotate-0 opacity-100"
                          : "scale-50 -rotate-12 opacity-0"
                        }`}
                    />
                  );
                })}
              </div>
              <div className="flex-1">
                <p className="text-sm tabular-nums text-[#A7B8CC]">
                  <span className="text-[#F7FAFF]">{active + 1}</span> of {total}
                </p>
                <div className="mt-3 h-px bg-white/15">
                  <div
                    className="h-px origin-left bg-[#00D9FF] transition-transform duration-500 motion-reduce:transition-none"
                    style={{ transform: `scaleX(${(active + 1) / total})` }}
                  />
                </div>
              </div>
            </div>

            <p className="mt-8 border-l-2 border-[#00D9FF] pl-4 font-display text-lg font-medium text-[#F7FAFF]">
              Your finances. Your decisions. Our guidance.
            </p>
          </div>
        </div>

        {/* Right: every commitment is open, and lights up as you reach it */}
        <ol className="lg:col-span-7">
          {CUSTOMER_PROTECTION_COMMITMENTS.map((item, i) => {
            const Icon = COMMITMENT_ICONS[i % COMMITMENT_ICONS.length];
            return (
              <li
                key={item.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={`border-t border-white/10 py-9 transition-opacity duration-500 first:border-t-0 motion-reduce:!opacity-100 lg:flex lg:min-h-[34vh] lg:flex-col lg:justify-center ${i === active ? "lg:opacity-100" : "lg:opacity-40"
                  }`}
              >
                <Icon className="mb-4 h-6 w-6 text-[#78EEFF] lg:hidden" aria-hidden="true" />
                <h3 className="font-display text-[clamp(1.4rem,2.4vw,2.125rem)] font-medium leading-[1.15] tracking-[-0.03em] text-[#F7FAFF]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#D2E2F5] lg:text-lg">
                  {item.answer}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}