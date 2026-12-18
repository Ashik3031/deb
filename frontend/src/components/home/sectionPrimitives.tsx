import * as React from "react";

/* -------------------------------------------------------------------------- */
/*  Shared Homepage Section Tokens                                            */
/*  bg #020B1C / #051226 / #07162D · panel #0B1E38 · cyan #00D9FF / #78EEFF   */
/*  text #F7FAFF · muted #A7B8CC · hairline #64BEFF @ 15%                     */
/* -------------------------------------------------------------------------- */

export const HAIR = "border-[#64BEFF]/15";

/** Soft gradient + faint diamond texture used behind floating white cards. */
export const PANEL_BG: React.CSSProperties = {
  backgroundColor: "#0B2D5C",
  backgroundImage: [
    "radial-gradient(70% 90% at 15% 100%, rgba(0,217,255,0.30), transparent 60%)",
    "radial-gradient(60% 80% at 95% 0%, rgba(22,139,255,0.38), transparent 65%)",
    "repeating-linear-gradient(45deg, rgba(167,184,204,0.07) 0 1px, transparent 1px 44px)",
    "repeating-linear-gradient(-45deg, rgba(167,184,204,0.07) 0 1px, transparent 1px 44px)",
  ].join(","),
};

export const BTN_BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium tracking-[-0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C]";

export const BTN_PRIMARY = `${BTN_BASE} bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]`;

export const BTN_GHOST = `${BTN_BASE} bg-white/[0.08] text-[#F7FAFF] hover:bg-white/[0.14]`;

export const CONTAINER = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";

/* -------------------------------------------------------------------------- */
/*  Shared Editorial Building Blocks                                          */
/* -------------------------------------------------------------------------- */

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-[#A7B8CC]">
      {children}
    </p>
  );
}

/** Eyebrow, oversized headline, muted subline, optional right-hand action. */
export function SectionHead({
  eyebrow,
  title,
  body,
  action,
}: {
  eyebrow: string;
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#F7FAFF]">
          {title}
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#A7B8CC]">
          {body}
        </p>
      </div>
      {action ? (
        <div className="flex lg:col-span-4 lg:justify-end">{action}</div>
      ) : null}
    </div>
  );
}

/** White floating card used on gradient panels. */
export function FloatCard({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl bg-white text-[#07162D] shadow-[0_24px_60px_-20px_rgba(2,11,28,0.7)] ${className}`}
    >
      {children}
    </div>
  );
}
