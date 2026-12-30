"use client";

import * as React from "react";
import {
  BellRing,
  FileCheck2,
  HeartHandshake,
  KeyRound,
  Lock,
  Plus,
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
  const [openId, setOpenId] = React.useState<string | null>(
    CUSTOMER_PROTECTION_COMMITMENTS[0].id
  );

  return (
    <section
      id="customer-protection"
      aria-labelledby="customer-protection-heading"
      className={`relative overflow-hidden border-t ${HAIR} py-16 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] lg:py-24`}
      style={PANEL_BG}
    >
      {/* Preserved bottom glow from FinalTrustStripSection with subtle purple blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 55% at 80% 110%, rgba(0,217,255,0.18), transparent 70%), radial-gradient(45% 45% at 12% 10%, rgba(139,92,246,0.12), transparent 68%)",
        }}
      />

      <div
        className={`${CONTAINER} relative grid gap-10 lg:grid-cols-12 lg:gap-14`}
      >
        {/* Left: Sticky intro + approved closing tagline */}
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2
              id="customer-protection-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#F7FAFF]"
            >
              Your trust is our responsibility.
            </h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-[#D2E2F5]">
              We understand that sharing your financial situation takes courage.
              That&apos;s why we are committed to protecting your privacy,
              respecting your choices and keeping you informed throughout your
              journey.
            </p>
            <p className="mt-7 border-l-2 border-[#00D9FF] pl-4 font-display text-lg font-medium text-[#F7FAFF]">
              Your finances. Your decisions. Our guidance.
            </p>
          </div>
        </Reveal>

        {/* Right: Single 8-item expandable accordion matching AboutPage accordion aesthetic */}
        <div className="lg:col-span-7">
          <div className="rounded-[28px] border border-white/12 bg-[#020B1C]/60 px-5 py-2 backdrop-blur-md sm:px-7">
            {CUSTOMER_PROTECTION_COMMITMENTS.map((item, idx) => {
              const Icon = COMMITMENT_ICONS[idx % COMMITMENT_ICONS.length];
              const isOpen = openId === item.id;
              const panelId = `protection-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={idx > 0 ? "border-t border-[#64BEFF]/15" : ""}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-4.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF]"
                    >
                      <span className="flex items-center gap-3.5 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#07162D]/80 text-[#78EEFF]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-display text-[17px] font-medium tracking-[-0.02em] text-[#F7FAFF]">
                          {item.title}
                        </span>
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[#78EEFF] transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-[#00D9FF]/60 bg-[#00D9FF]/12"
                            : "border-[#64BEFF]/25"
                        }`}
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="pb-5 pl-[3.25rem] pr-4 text-[15px] leading-relaxed text-[#D2E2F5]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
