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
  SectionHead,
} from "./sectionPrimitives";

const CHALLENGE_CARDS = [
  {
    icon: CreditCard,
    type: "Revolving credit cards",
    detail:
      "Multiple billing cycles, varying minimum dues, and compounding charges.",
    metricValue: "38%",
  },
  {
    icon: Landmark,
    type: "Personal finance loans",
    detail: "Fixed monthly installments that tighten cash flow when income shifts.",
    metricValue: "41%",
  },
  {
    icon: Car,
    type: "Auto & asset finance",
    detail: "Committed monthly obligations tied to essential family mobility.",
    metricValue: "14%",
  },
  {
    icon: Wallet,
    type: "Overdraft & short-term lines",
    detail:
      "Fragmented buffers that obscure your true monthly net liquidity.",
    metricValue: "7%",
  },
];

export function ChallengeSection() {
  return (
    <section
      id="the-challenge"
      className="bg-gradient-to-b from-[#020B1C] via-[#051226] to-[#07162D] py-24 lg:py-36"
    >
      <div className={CONTAINER}>
        <SectionHead
          eyebrow="The challenge"
          title="Multiple commitments. One clear direction."
          body="Managing several cards, loans, and repayment schedules across different institutions makes it hard to see where you truly stand. DebZero turns scattered pressure into structured clarity."
          action={
            <Link href="/solutions" className={BTN_PRIMARY}>
              See how it works
            </Link>
          }
        />

        {/* Four stat cards joined by hairlines */}
        <ul
          className={`mt-16 grid overflow-hidden rounded-[28px] border ${HAIR} bg-[#64BEFF]/15 sm:grid-cols-2 lg:grid-cols-4 gap-px`}
        >
          {CHALLENGE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <li
                key={card.type}
                className="relative flex min-h-[26rem] flex-col justify-between overflow-hidden bg-[#07162D] p-7 sm:p-8"
                style={{
                  backgroundImage:
                    "radial-gradient(90% 60% at 0% 100%, rgba(0,217,255,0.14), transparent 70%)",
                }}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#64BEFF]/25 text-[#78EEFF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <div>
                  <p className="font-display text-[clamp(4rem,7vw,6rem)] font-medium leading-none tracking-[-0.05em] text-[#F7FAFF]">
                    {card.metricValue}
                  </p>
                  <p className="mt-3 text-base text-[#A7B8CC]">
                    Illustrative share
                  </p>
                  <h3 className="mt-8 font-display text-xl font-medium tracking-[-0.02em] text-[#F7FAFF]">
                    {card.type}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#A7B8CC]">
                    {card.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Convergence feature panel */}
        <div
          className="relative mt-5 grid gap-10 overflow-hidden rounded-[28px] p-8 sm:p-12 lg:grid-cols-12 lg:items-center lg:p-16"
          style={PANEL_BG}
        >
          <div className="lg:col-span-5">
            <h3 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[#F7FAFF]">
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
          </div>

          <div className="relative lg:col-span-7">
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
              </defs>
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

            <FloatCard className="absolute -bottom-2 right-0 flex items-center gap-3 px-5 py-4 sm:right-4">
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
          </div>
        </div>
      </div>
    </section>
  );
}
