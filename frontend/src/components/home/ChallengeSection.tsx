import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  Landmark,
  Car,
  Wallet,
} from "lucide-react";
import {
  BTN_PRIMARY,
  CONTAINER,
  FloatCard,
  HAIR,
  PANEL_BG,
} from "./sectionPrimitives";
import { CountUp, Meter, Reveal } from "./ScrollFx";

const CHALLENGE_CARDS = [
  {
    icon: CreditCard,
    type: "Revolving credit cards",
    detail:
      "Multiple billing cycles, varying minimum dues, and compounding charges.",
    metricValue: "38%",
    pct: 38,
  },
  {
    icon: Landmark,
    type: "Personal finance loans",
    detail: "Fixed monthly installments that tighten cash flow when income shifts.",
    metricValue: "41%",
    pct: 41,
  },
  {
    icon: Car,
    type: "Auto & asset finance",
    detail: "Committed monthly obligations tied to essential family mobility.",
    metricValue: "14%",
    pct: 14,
  },
  {
    icon: Wallet,
    type: "Overdraft & short-term lines",
    detail:
      "Fragmented buffers that obscure your true monthly net liquidity.",
    metricValue: "7%",
    pct: 7,
  },
];

/* Same palette as before, only used for lighting / depth */
const SPOTLIGHT =
  "conic-gradient(from 200deg at 22% -8%, transparent 0deg, rgba(120,238,255,0.20) 18deg, transparent 42deg)";
const TOP_WASH =
  "radial-gradient(60% 45% at 50% 0%, rgba(22,139,255,0.22), transparent 70%)";
const GRID_LINES =
  "linear-gradient(rgba(100,190,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(100,190,255,0.10) 1px, transparent 1px)";

export function ChallengeSection() {
  return (
    <section
      id="the-challenge"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#020B1C] via-[#051226] to-[#07162D] py-20 lg:py-28"
    >
      {/* Lighting: spotlight streak + top wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]"
        style={{ backgroundImage: `${SPOTLIGHT}, ${TOP_WASH}` }}
      />

      {/* Perspective grid floor fading out */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[180px] -z-10 h-[520px] [perspective:600px]"
      >
        <div
          className="h-full w-full origin-top [transform:rotateX(62deg)]"
          style={{
            backgroundImage: GRID_LINES,
            backgroundSize: "56px 56px",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)",
          }}
        />
      </div>

      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] text-[#78EEFF]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]"
                />
                The challenge
              </p>

              <h2 className="mt-3 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF] xl:whitespace-nowrap">
                Multiple commitments. One clear direction.
              </h2>

              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#A7B8CC]">
                Managing several cards, loans, and repayment schedules across
                different institutions makes it hard to see where you truly
                stand. DebZero turns scattered pressure into structured
                clarity.
              </p>
            </div>

            <Link href="/solutions" className={`${BTN_PRIMARY} w-fit shrink-0`}>
              See how it works
            </Link>
          </div>
        </Reveal>

        {/* Four separate glass cards */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHALLENGE_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal
                as="li"
                key={card.type}
                delay={i * 130}
                className="h-full"
              >
                <div
                  className={`group relative flex h-full min-h-[26rem] flex-col overflow-hidden rounded-[28px] border ${HAIR} bg-[#64BEFF]/[0.04] p-7 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-[#64BEFF]/30 sm:p-8`}
                  style={{
                    backgroundImage:
                      "radial-gradient(90% 60% at 0% 100%, rgba(0,217,255,0.14), transparent 70%)",
                  }}
                >
                  {/* top edge light */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#78EEFF]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#07162D]/60 text-[#78EEFF] shadow-[0_0_24px_rgba(0,217,255,0.18)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="mt-12">
                    <p className="bg-gradient-to-b from-[#F7FAFF] to-[#A7B8CC] bg-clip-text font-display text-[clamp(4rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.05em] text-transparent">
                      <CountUp to={card.pct} delay={i * 130 + 250} />
                    </p>

                    {/* mini meter, echoes the reference's bar widget */}
                    <Meter
                      pct={card.pct}
                      delay={i * 130 + 250}
                      trackClassName="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#F7FAFF]/10"
                      barClassName="h-full rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] shadow-[0_0_12px_rgba(0,217,255,0.6)]"
                    />
                    <p className="mt-3 text-sm text-[#A7B8CC]">
                      Illustrative share
                    </p>

                    <h3 className="mt-8 font-display text-xl font-medium tracking-[-0.03em] text-[#F7FAFF]">
                      {card.type}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#A7B8CC]">
                      {card.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>

        {/* Convergence feature panel (split card) */}
        <Reveal className="mt-5">
          <div
            className={`relative grid gap-10 overflow-hidden rounded-[32px] border ${HAIR} p-8 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:p-12 lg:grid-cols-12 lg:items-center lg:p-16`}
            style={PANEL_BG}
          >
            <Reveal from="left" delay={250} className="lg:col-span-5">
              <h3 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.04em] text-[#F7FAFF]">
                Clarity replaces guesswork.
              </h3>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-[#D2E2F5]">
                Instead of reacting to each bank notice separately, we help you
                consolidate visibility over your full position so every decision
                is intentional.
              </p>
              <p className="mt-8 max-w-md border-t border-white/15 pt-4 text-[13px] leading-relaxed text-[#A7B8CC]">
                Category percentages are illustrative examples for demonstration
                and do not represent customer data.
              </p>
            </Reveal>

            <Reveal from="right" delay={400} className="relative lg:col-span-7">
              {/* ghosted UI cards behind the diagram */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 top-2 hidden h-24 w-44 rotate-[-6deg] rounded-2xl border border-[#64BEFF]/15 bg-[#64BEFF]/[0.05] blur-[1.5px] sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 top-6 hidden h-28 w-40 rotate-[5deg] rounded-2xl border border-[#64BEFF]/15 bg-[#64BEFF]/[0.05] blur-[1.5px] sm:block"
              />

              {/* inset glass frame */}
              <div
                className={`relative rounded-[24px] border ${HAIR} bg-[#020B1C]/55 p-4 shadow-[inset_0_1px_0_rgba(247,250,255,0.06),0_30px_80px_-30px_rgba(0,217,255,0.25)] backdrop-blur-md sm:p-6`}
              >
                <svg
                  viewBox="0 0 320 200"
                  className="mx-auto w-full max-w-[560px]"
                  role="img"
                  aria-label="Diagram showing multiple financial commitments converging into one DebZero clarity overview"
                >
                  <defs>
                    <linearGradient id="flowCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#168BFF" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#00D9FF" stopOpacity="1" />
                    </linearGradient>
                    <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="238" cy="100" r="78" fill="url(#hubGlow)" />

                  {[30, 76, 124, 170].map((y) => (
                    <g key={y}>
                      <path
                        d={`M 26 ${y} C 105 ${y}, 130 100, 215 100`}
                        fill="none"
                        stroke="url(#flowCyan)"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        className="dz-animate-dash"
                      />
                      <circle
                        cx="26"
                        cy={y}
                        r="6"
                        fill="#0B1E38"
                        stroke="#00D9FF"
                        strokeWidth="2"
                      />
                    </g>
                  ))}
                  <circle
                    cx="238"
                    cy="100"
                    r="44"
                    fill="#07162D"
                    stroke="#00D9FF"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx="238"
                    cy="100"
                    r="54"
                    fill="none"
                    stroke="#168BFF"
                    strokeOpacity="0.35"
                    strokeDasharray="4 6"
                  />
                  <text
                    x="238"
                    y="95"
                    textAnchor="middle"
                    fill="#78EEFF"
                    fontSize="11"
                    fontWeight="700"
                  >
                    DEBZERO
                  </text>
                  <text
                    x="238"
                    y="112"
                    textAnchor="middle"
                    fill="#F7FAFF"
                    fontSize="10"
                  >
                    1 clear plan
                  </text>
                </svg>
              </div>

              {/* floating widget overlapping the frame edge */}
              <FloatCard className="absolute -bottom-6 -right-2 flex items-center gap-3 px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] sm:-right-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00D9FF]/20 text-[#007A94]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[15px] font-medium">
                    Position overview
                  </span>
                  <span className="block text-sm text-[#5B6B80]">
                    One confidential view
                  </span>
                </span>
              </FloatCard>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}