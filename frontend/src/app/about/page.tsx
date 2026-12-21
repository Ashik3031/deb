import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
  CreditCard,
  Landmark,
  Plus,
  Wallet,
  X,
} from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
// NOTE: adjust these three paths to wherever your section files live
import {
  BTN_GHOST,
  BTN_PRIMARY,
  FloatCard,
  HAIR,
  PANEL_BG,
} from "@/components/home/sectionPrimitives";
import { CountUp, Reveal, RevealWords } from "@/components/home/ScrollFx";
import { FutureSection } from "@/components/home/FutureSection";
import { ADVISORY_STAGES } from "@/lib/content";
import { PrinciplesAccordion, ScrollFillText } from "./AboutFx";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about DebZero’s mission, UAE advisory philosophy, confidentiality principles, and transparent approach to debt resolution.",
};

/* All photos are free to use under the Unsplash License.
   Swap any URL for your own image or a local path like "/images/x.jpg". */
const unsplash = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const HERO_PHOTO = unsplash("1661630804516-10393c1bb0a8", 1600); // Leon Macapagal, Dubai
const UAE_PHOTO = unsplash("1767041743706-fa96a08187a3", 1600); // Hatem Ramadan, Dubai Marina

const FACTS = [
  {
    value: 5,
    label: "Advisory stages",
    text: "A five-stage workflow keeps every milestone visible, structured, and trackable.",
  },
  {
    value: 4,
    label: "Facility types mapped",
    text: "Credit cards, personal finance, auto and asset finance, and overdraft lines in one place.",
  },
  {
    value: 1,
    label: "Confidential overview",
    text: "One private view of your full position, so every decision is intentional.",
  },
];

const WHAT_WE_DO = [
  "Map every obligation across banks and facilities",
  "Evaluate structured restructuring or settlement readiness",
  "Organize your documentation",
  "Track case milestones transparently",
];

const WHAT_WE_ARE_NOT = [
  "A bank",
  "A direct lender",
  "A debt collection agency",
];

const FACILITIES = [
  { icon: CreditCard, label: "Multi-bank credit cards" },
  { icon: Landmark, label: "Personal finance facilities" },
  { icon: Car, label: "Auto finance" },
  { icon: Wallet, label: "Long-term financial wellness planning" },
];

const FAQS = [
  {
    q: "Is DebZero a bank or a lender?",
    a: "No. DebZero is an independent debt advisory and financial wellness platform. We are not a bank, a direct lender, or a debt collection agency.",
  },
  {
    q: "Can you guarantee a discount or a settlement?",
    a: "No, and we never will. We do not promise guaranteed discounts, instant bank approvals, or unrealistic shortcuts. Our advisory is grounded in transparent UAE realities.",
  },
  {
    q: "How is my information handled?",
    a: "Every customer profile, message, and advisory assessment is handled discreetly through encrypted sessions and strict internal access boundaries.",
  },
  {
    q: "What do you actually help with?",
    a: "We help you map your obligations, evaluate structured restructuring or settlement readiness, organize documentation, and track case milestones transparently.",
  },
];

/* Full-width wrapper: edge to edge with comfortable side padding */
const FULL = "w-full px-4 sm:px-8 lg:px-12 xl:px-16";

const GRID_LINES =
  "linear-gradient(rgba(100,190,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(100,190,255,0.10) 1px, transparent 1px)";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] text-[#78EEFF]">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]"
      />
      {children}
    </p>
  );
}

function SectionIntro({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <Reveal>
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
          {title}
        </h2>
        {body ? (
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#A7B8CC]">
            {body}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

export default function AboutPage() {
  return (
    <MarketingShell>
      <style>{`
        @keyframes ab-kenburns {
          from { transform: scale(1); }
          to   { transform: scale(1.07); }
        }
        .ab-kenburns { animation: ab-kenburns 22s ease-in-out infinite alternate; }
        @keyframes ab-fade {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        details[open] .ab-ans { animation: ab-fade .45s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .ab-kenburns { animation: none; }
          details[open] .ab-ans { animation: none; }
        }
      `}</style>

      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate overflow-hidden pb-12 pt-28 lg:pb-16 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]"
          style={{
            backgroundImage:
              "conic-gradient(from 200deg at 22% -8%, transparent 0deg, rgba(120,238,255,0.20) 18deg, transparent 42deg), radial-gradient(60% 45% at 50% 0%, rgba(22,139,255,0.22), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[200px] -z-10 h-[460px] [perspective:600px]"
        >
          <div
            className="h-full w-full origin-top [transform:rotateX(62deg)]"
            style={{
              backgroundImage: GRID_LINES,
              backgroundSize: "56px 56px",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 80%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent 80%)",
            }}
          />
        </div>

        <div className={FULL}>
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>About DebZero</Eyebrow>
              </Reveal>

              <RevealWords
                text="Reimagining debt advisory for the modern UAE."
                delay={120}
                accentFrom={5}
                accentClassName="bg-gradient-to-r from-[#78EEFF] to-[#00D9FF] bg-clip-text text-transparent"
                className="mt-5 font-display text-[clamp(2.5rem,6vw,5.25rem)] font-medium leading-[1.0] tracking-[-0.05em] text-[#F7FAFF]"
              />

              <Reveal delay={600}>
                <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-[#A7B8CC]">
                  DebZero was built around a simple conviction: temporary
                  financial difficulty should never define a person&apos;s
                  long-term future. We combine structured human advisory with a
                  transparent digital platform so UAE residents can move from
                  stress to clarity.
                </p>
              </Reveal>

              <Reveal delay={750}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link href="/solutions" className={BTN_PRIMARY}>
                    Explore our solutions
                  </Link>
                  <Link href="/contact" className={BTN_GHOST}>
                    Contact the advisory desk
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={900}>
                <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#A7B8CC]">
                  {["Confidential", "Independent", "UAE-focused"].map((t) => (
                    <li key={t} className="inline-flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 text-[#00D9FF]"
                        aria-hidden="true"
                      />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal from="right" delay={250} className="relative lg:col-span-5">
              <div
                className={`relative h-[26rem] overflow-hidden rounded-[32px] border ${HAIR} lg:h-[36rem]`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={HERO_PHOTO}
                  alt="Dubai skyline at night"
                  className="ab-kenburns absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#020B1C]/80 via-[#07162D]/20 to-[#020B1C]/30"
                />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#64BEFF]/25 bg-[#07162D]/55 px-3.5 py-1.5 text-xs text-[#D2E2F5] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                  Dubai, UAE
                </span>
              </div>

              <FloatCard className="absolute -bottom-6 -left-3 max-w-[17rem] px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] lg:-left-12">
                <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#007A94]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  UAE focus
                </span>
                <span className="mt-2 block font-display text-lg font-medium leading-snug tracking-[-0.02em]">
                  &ldquo;Journey Towards Zero Debt.&rdquo;
                </span>
              </FloatCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── Conviction (fills in as you scroll) ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow>Our conviction</Eyebrow>
            </Reveal>
            <ScrollFillText
              text="Temporary financial difficulty should never define a person's long-term future. Behind every balance is a person, a career, and a family."
              className="mt-6 font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-[1.15] tracking-[-0.035em] text-[#F7FAFF]"
            />
          </div>
        </div>
      </section>

      {/* ───────────── Facts ───────────── */}
      <section className="pb-12 lg:pb-16">
        <div className={FULL}>
          <div className="grid divide-y divide-[#64BEFF]/15 border-y border-[#64BEFF]/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {FACTS.map((f, i) => (
              <Reveal key={f.label} delay={i * 120}>
                <div className="px-2 py-10 sm:px-8 lg:px-10">
                  <p className="bg-gradient-to-b from-[#F7FAFF] to-[#A7B8CC] bg-clip-text font-display text-[clamp(3.5rem,6vw,5rem)] font-medium leading-none tracking-[-0.05em] text-transparent">
                    <CountUp to={f.value} suffix="" delay={i * 150} />
                  </p>
                  <p className="mt-4 font-display text-lg font-medium tracking-[-0.02em] text-[#F7FAFF]">
                    {f.label}
                  </p>
                  <p className="mt-1.5 max-w-xs text-[15px] leading-relaxed text-[#A7B8CC]">
                    {f.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Vision ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <Reveal>
            <div
              className={`relative overflow-hidden rounded-[32px] border ${HAIR} shadow-[inset_0_1px_0_rgba(247,250,255,0.08)]`}
              style={PANEL_BG}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(55% 60% at 0% 0%, rgba(0,217,255,0.14), transparent 70%)",
                }}
              />

              <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:gap-16 lg:p-16">
                <div className="lg:col-span-7">
                  <Eyebrow>Our vision</Eyebrow>
                  <RevealWords
                    text="To redefine debt resolution through humanity, honesty and fairness."
                    accentFrom={5}
                    accentClassName="bg-gradient-to-r from-[#78EEFF] to-[#00D9FF] bg-clip-text text-transparent"
                    className="mt-5 font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.045em] text-[#F7FAFF]"
                  />
                </div>

                <div className="flex flex-col justify-end gap-7 lg:col-span-5">
                  <p className="text-[17px] leading-relaxed text-[#D2E2F5]">
                    We envision a world where financial difficulties never
                    become a barrier to opportunity, where transparency
                    replaces exploitation, and where every individual and
                    business gets a fair chance to rebuild, recover and move
                    forward.
                  </p>
                  <p className="border-l-2 border-[#00D9FF] pl-5 font-display text-xl font-medium leading-snug tracking-[-0.02em] text-[#F7FAFF]">
                    We aspire to make ethical debt consultancy the standard,
                    not the exception.
                  </p>
                </div>
              </div>

              <div className="relative grid border-t border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-white/10">
                {[
                  {
                    word: "Humanity",
                    text: "Steady, respectful guidance in place of shame and fear-based messaging.",
                  },
                  {
                    word: "Honesty",
                    text: "Clear scope and honest expectations, with no guaranteed outcomes.",
                  },
                  {
                    word: "Fairness",
                    text: "A fair chance for everyone to rebuild, recover and move forward.",
                  },
                ].map((v) => (
                  <div
                    key={v.word}
                    className="border-b border-white/10 px-8 py-8 last:border-b-0 sm:border-b-0 sm:px-12 lg:px-16"
                  >
                    <p className="font-display text-2xl font-medium tracking-[-0.03em] text-[#F7FAFF]">
                      {v.word}
                    </p>
                    <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-[#A7B8CC]">
                      {v.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Principles ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <SectionIntro
            eyebrow="Our operating ethos"
            title="Advisory standards built for trust"
            body="Four principles shape every conversation, every document, and every milestone."
          />
          <Reveal className="mt-10" delay={100}>
            <PrinciplesAccordion />
          </Reveal>
        </div>
      </section>

      {/* ───────────── UAE focus ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <Reveal>
            <article
              className={`overflow-hidden rounded-[32px] border ${HAIR} shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] lg:grid lg:min-h-[32rem] lg:grid-cols-[46fr_54fr]`}
              style={PANEL_BG}
            >
              <div className="p-4 sm:p-5 lg:p-6">
                <div className="relative h-72 lg:h-full">
                  <div className={`absolute inset-0 overflow-hidden rounded-[20px] border ${HAIR}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={UAE_PHOTO}
                      alt="Dubai Marina skyline at twilight"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#020B1C]/55 to-transparent"
                    />
                  </div>
                  <FloatCard className="absolute -right-1 bottom-6 z-10 flex w-[15.5rem] items-center gap-3 px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] lg:-right-16 lg:bottom-8">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00D9FF]/20 text-[#007A94]">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-medium">
                        Multi-bank overview
                      </span>
                      <span className="block text-sm text-[#5B6B80]">
                        Every facility in one view
                      </span>
                    </span>
                  </FloatCard>
                </div>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:pl-20 lg:pr-12">
                <Eyebrow>UAE focus</Eyebrow>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                  Designed around UAE retail credit.
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#D2E2F5]">
                  DebZero is designed specifically around UAE retail credit
                  structures, so your advisory starts from how credit actually
                  works here.
                </p>

                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {FACILITIES.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className={`flex items-center gap-3 rounded-2xl border ${HAIR} bg-[#07162D]/40 px-4 py-3.5 text-[14px] text-[#F7FAFF] backdrop-blur-sm`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#64BEFF]/25 text-[#78EEFF]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ───────────── How a case moves ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <SectionIntro
            eyebrow="How we work with you"
            title="A clear path, stage by stage."
            body="Our advisory workflow keeps every milestone visible, structured, and trackable."
          />

          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {ADVISORY_STAGES.map((stage, i) => (
              <Reveal as="li" key={String(stage.key)} delay={i * 100}>
                <div className="group">
                  <span
                    aria-hidden="true"
                    className="relative block h-px w-full overflow-hidden bg-[#64BEFF]/15"
                  >
                    <span className="absolute inset-y-0 left-0 w-0 bg-[#00D9FF] transition-[width] duration-700 ease-out group-hover:w-full" />
                  </span>
                  <p className="mt-6 font-display text-[clamp(2.75rem,4vw,3.75rem)] font-medium leading-none tracking-[-0.05em] text-[#78EEFF]/80">
                    {String(stage.number)}
                  </p>
                  <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.03em] text-[#F7FAFF]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#A7B8CC]">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── What we are / are not ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <SectionIntro
            eyebrow="Independent role and clarity"
            title="What DebZero is, and what we are not"
            body="An independent debt advisory and financial wellness platform, with clear limits."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <Reveal className="h-full">
              <div
                className={`h-full rounded-[28px] border ${HAIR} p-8 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:p-10`}
                style={PANEL_BG}
              >
                <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-[#78EEFF]">
                  What we do
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                  Structure, not shortcuts.
                </h3>
                <ul className="mt-7 space-y-4">
                  {WHAT_WE_DO.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#D2E2F5]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="h-full" delay={120}>
              <div
                className={`h-full rounded-[28px] border ${HAIR} bg-[#07162D] p-8 sm:p-10`}
              >
                <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-[#A7B8CC]">
                  What we are not
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                  Clear limits, by design.
                </h3>
                <ul className="mt-7 space-y-4">
                  {WHAT_WE_ARE_NOT.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#A7B8CC]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#64BEFF]/25 text-[#A7B8CC]">
                        <X className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 border-t border-white/10 pt-5 text-[14px] leading-relaxed text-[#A7B8CC]">
                  We never present unverified endorsements or guaranteed
                  outcomes.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <Eyebrow>Straight answers</Eyebrow>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                  Clear answers about our role.
                </h2>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#A7B8CC]">
                  What DebZero does, what it does not, and how your information
                  is handled.
                </p>
                <Link href="/contact" className={`${BTN_GHOST} mt-8 w-fit`}>
                  Contact the advisory desk
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={100}>
              <div className="border-t border-[#64BEFF]/15">
                {FAQS.map((item) => (
                  <details
                    key={item.q}
                    className="group border-b border-[#64BEFF]/15 py-6"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] [&::-webkit-details-marker]:hidden">
                      <span className="font-display text-lg font-medium tracking-[-0.02em] text-[#F7FAFF]">
                        {item.q}
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#64BEFF]/25 text-[#78EEFF] transition-all duration-300 group-open:rotate-45 group-open:border-[#00D9FF]/60 group-open:shadow-[0_0_20px_rgba(0,217,255,0.25)]">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </summary>
                    <p className="ab-ans mt-4 max-w-xl text-[15px] leading-relaxed text-[#A7B8CC]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── Closing CTA ───────────── */}
      <FutureSection />
    </MarketingShell>
  );
}