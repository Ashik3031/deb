import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { BTN_GHOST, CONTAINER, HAIR, PANEL_BG } from "./sectionPrimitives";
import { Meter, Reveal } from "./ScrollFx";

const STANDARDS_POINTS = [
  "Clear written scope before you commit to any advisory step",
  "No judgmental language and no pressure-based tactics",
  "Real-time case milestone visibility on mobile or desktop",
];

/* Shared look for the white "UI" cards inside each tile */
const UI_CARD =
  "rounded-[20px] bg-[#F7FAFF] text-[#07162D] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]";
const SKELETON = "block h-2 rounded-full bg-[#07162D]/10";
const FADE_MASK =
  "linear-gradient(to bottom, black 0%, black 62%, transparent 100%)";

/* ---------- Bento tile ---------- */

function Tile({
  title,
  description,
  tint,
  className,
  heightClass,
  artTop,
  delay,
  children,
}: {
  title: string;
  description: string;
  tint: string;
  className: string;
  heightClass: string;
  artTop: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <Reveal delay={delay} className={`h-full ${className}`}>
      <article
        className={`group relative h-full overflow-hidden rounded-[28px] border ${HAIR} shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] ${heightClass}`}
        style={PANEL_BG}
      >
        {/* Per-tile corner glow, layered on top of the shared panel background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: tint }}
        />

        <div className="relative z-10 p-7 sm:p-8">
          <h3 className="font-display text-[clamp(1.35rem,1.8vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.035em] text-[#F7FAFF]">
            {title}
          </h3>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#A7B8CC]">
            {description}
          </p>
        </div>

        {/* Illustration: cropped by the tile edge and fading out */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 ${artTop}`}
          style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
        >
          <div className="relative h-full w-full transition-transform duration-700 ease-out group-hover:-translate-y-2 motion-reduce:transition-none">
            {children}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ---------- Illustrations ---------- */

function ConfidentialityArt() {
  return (
    <>
      <div className="absolute left-[6%] top-[34%] h-full w-[34%] rounded-[20px] border border-[#64BEFF]/15 bg-[#64BEFF]/[0.06]" />
      <div className="absolute left-[14%] top-[18%] h-full w-[40%] rounded-[20px] border border-[#64BEFF]/20 bg-[#64BEFF]/[0.10]" />
      <div className={`absolute left-[26%] right-[8%] top-[2%] h-full p-5 ${UI_CARD}`}>
        <div className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#07162D] text-[#78EEFF]">
            <span className="tz-ring absolute inset-0 rounded-xl border border-[#00D9FF]/60" />
            <Lock className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-medium">
              Encrypted portal session
            </span>
            <span className="block truncate text-sm text-[#5B6B80]">
              Strict data privacy boundaries
            </span>
          </span>
          <span className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full bg-[#34A56B]/15 px-2.5 py-1 text-xs font-medium text-[#1F7A4D] sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34A56B]" />
            Private
          </span>
        </div>
        <div className="mt-6 space-y-3">
          <span className={`${SKELETON} w-full`} />
          <span className={`${SKELETON} w-4/5`} />
          <span className={`${SKELETON} w-3/5`} />
        </div>
      </div>
    </>
  );
}

function AdvisoryArt() {
  const rows = [
    "Retail banking products",
    "Documentation standards",
    "Realistic pathways",
  ];
  return (
    <>
      <div className="absolute left-[4%] top-[16%] h-full w-[60%] rounded-[20px] border border-[#64BEFF]/15 bg-[#64BEFF]/[0.08]" />
      <div className={`absolute left-[12%] right-[8%] top-[4%] h-full px-5 pt-4 ${UI_CARD}`}>
        <p className="text-sm text-[#5B6B80]">Advisory review</p>
        <ul className="mt-1">
          {rows.map((row, i) => (
            <li
              key={row}
              className={`flex items-center justify-between py-3 ${i > 0 ? "border-t border-[#07162D]/10" : ""
                }`}
            >
              <span className="text-[15px] font-medium tracking-[-0.01em]">
                {row}
              </span>
              <CheckCircle2 className="h-6 w-6 shrink-0 fill-[#34A56B] text-white" />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function TransparencyArt() {
  const rows: [string, "Done" | "In progress" | "Next"][] = [
    ["Stage 01", "Done"],
    ["Stage 02", "Done"],
    ["Stage 03", "In progress"],
    ["Stage 04", "Next"],
  ];
  const pill = {
    Done: "bg-[#34A56B]/15 text-[#1F7A4D]",
    "In progress": "bg-[#168BFF]/15 text-[#0B5FBF]",
    Next: "bg-[#07162D]/[0.06] text-[#5B6B80]",
  } as const;
  return (
    <div className={`absolute left-[9%] right-[9%] top-[4%] h-full px-5 pt-4 ${UI_CARD}`}>
      <p className="text-sm text-[#5B6B80]">Case timeline</p>
      <ul className="mt-1">
        {rows.map(([label, status], i) => (
          <li
            key={label}
            className={`flex items-center justify-between py-2.5 ${i > 0 ? "border-t border-[#07162D]/10" : ""
              }`}
          >
            <span className="text-[15px] font-medium tracking-[-0.01em]">
              {label}
            </span>
            <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${pill[status]}`}>
              {status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SupportArt() {
  return (
    <>
      <div className="absolute left-[16%] right-[16%] top-[-2%] h-full rounded-[20px] border border-[#64BEFF]/15 bg-[#64BEFF]/[0.08]" />
      <div className={`absolute left-[9%] right-[9%] top-[8%] h-full p-5 ${UI_CARD}`}>
        <p className="text-sm text-[#5B6B80]">Your request</p>
        <p className="mt-0.5 font-display text-2xl font-medium tracking-[-0.03em]">
          Stage 3 of 5
        </p>
        <Meter
          pct={60}
          delay={300}
          trackClassName="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#07162D]/10"
          barClassName="h-full rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF]"
        />
        <div className="mt-5 space-y-3">
          <span className={`${SKELETON} w-full`} />
          <span className={`${SKELETON} w-2/3`} />
        </div>
      </div>
    </>
  );
}

function StandardsArt() {
  return (
    <div className={`absolute left-[8%] right-[8%] top-[4%] h-full px-5 pt-4 ${UI_CARD}`}>
      <p className="text-sm text-[#5B6B80]">Before you commit</p>
      <ul className="mt-1">
        {STANDARDS_POINTS.map((point, i) => (
          <li
            key={point}
            className={`flex items-start gap-3 py-3 ${i > 0 ? "border-t border-[#07162D]/10" : ""
              }`}
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 fill-[#34A56B] text-white" />
            <span className="text-[13px] leading-snug">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Section ---------- */

export function TrustSection() {
  return (
    <section className="bg-[#020B1C] py-20 lg:py-28">
      <style>{`
        @keyframes tz-ring {
          0%   { transform: scale(0.9); opacity: 0.7; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        .tz-ring { animation: tz-ring 3.6s cubic-bezier(.2,.6,.3,1) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .tz-ring { animation: none; opacity: 0.25; }
        }
      `}</style>

      <div className={CONTAINER}>
        {/* Minimal centered header */}
        <Reveal>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <p className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] text-[#78EEFF]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]"
              />
              Trust and professional guidance
            </p>

            <h2 className="mt-3 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF] md:whitespace-nowrap">
              Built on discretion, clarity, and respect.
            </h2>

            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#A7B8CC]">
              Financial challenges are deeply personal. DebZero delivers
              dignified, structured advisory in the UAE, anchored by
              transparent communication and secure self-service case tracking.
            </p>
          </div>
        </Reveal>

        {/* Bento grid: 2 + 3 */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <Tile
            title="Strict confidentiality"
            description="Your financial overview is handled discreetly through encrypted portal sessions with strict data privacy boundaries."
            tint="radial-gradient(70% 60% at 85% 100%, rgba(0,217,255,0.16), transparent 70%)"
            className="sm:col-span-2 lg:col-span-7"
            heightClass="min-h-[26rem] lg:h-[28rem]"
            artTop="top-[46%]"
            delay={0}
          >
            <ConfidentialityArt />
          </Tile>

          <Tile
            title="Professional advisory"
            description="Objective, calm specialists who understand UAE retail banking products, documentation standards, and realistic pathways."
            tint="radial-gradient(70% 60% at 15% 100%, rgba(22,139,255,0.20), transparent 70%)"
            className="sm:col-span-2 lg:col-span-5"
            heightClass="min-h-[26rem] lg:h-[28rem]"
            artTop="top-[46%]"
            delay={100}
          >
            <AdvisoryArt />
          </Tile>

          <Tile
            title="Transparent processes"
            description="Clear stage-by-stage visibility with honest expectations. No unrealistic guarantees, no hidden terms."
            tint="radial-gradient(70% 60% at 50% 100%, rgba(0,217,255,0.14), transparent 70%)"
            className="lg:col-span-4"
            heightClass="min-h-[27rem] lg:h-[30rem]"
            artTop="top-[52%]"
            delay={0}
          >
            <TransparencyArt />
          </Tile>

          <Tile
            title="Dedicated customer support"
            description="Ongoing guidance through your self-service portal so you always know what stage your request is in."
            tint="radial-gradient(70% 60% at 80% 100%, rgba(22,139,255,0.18), transparent 70%)"
            className="lg:col-span-4"
            heightClass="min-h-[27rem] lg:h-[30rem]"
            artTop="top-[52%]"
            delay={100}
          >
            <SupportArt />
          </Tile>

          <Tile
            title="Our advisory standards"
            description="Clear scope, respectful language, and real-time visibility from the very first step."
            tint="radial-gradient(70% 60% at 20% 100%, rgba(0,217,255,0.16), transparent 70%)"
            className="sm:col-span-2 lg:col-span-4"
            heightClass="min-h-[27rem] lg:h-[30rem]"
            artTop="top-[52%]"
            delay={200}
          >
            <StandardsArt />
          </Tile>
        </div>

        <Reveal className="mt-10 flex justify-center" delay={100}>
          <Link href="/about" className={BTN_GHOST}>
            Read our advisory standards
          </Link>
        </Reveal>
      </div>
    </section>
  );
}