import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  Heart,
  Lock,
  ShieldCheck,
  Target,
} from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import {
  BTN_GHOST,
  BTN_PRIMARY,
  FloatCard,
  HAIR,
  PANEL_BG,
} from "@/components/home/sectionPrimitives";
import { Reveal, RevealWords } from "@/components/home/ScrollFx";
import { ScrollFillText } from "./AboutFx";

export const metadata: Metadata = {
  title: "About Us",
  description:
  "Built on experience. Driven by understanding. Learn about DebZero’s story, vision, mission, values, and philosophy for debt resolution in the UAE.",
};

/* Preserved architectural Dubai skyline photography (no portraits or personal profiles) */
const unsplash = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const HERO_PHOTO = unsplash("1661630804516-10393c1bb0a8", 1600);
const UAE_PHOTO = unsplash("1767041743706-fa96a08187a3", 1600);

const VALUES = [
  {
    icon: Heart,
    title: "Empathy",
    text: "We understand that every financial struggle has a story.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    text: "We provide honest guidance and realistic expectations.",
  },
  {
    icon: Eye,
    title: "Transparency",
    text: "We explain every step before you proceed.",
  },
  {
    icon: Lock,
    title: "Confidentiality",
    text: "We respect your privacy and financial information.",
  },
  {
    icon: CheckCircle2,
    title: "Accountability",
    text: "We take responsibility for the quality of our service.",
  },
];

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

export default function AboutPage() {
  return (
    <MarketingShell>
      <style>{`
        @keyframes ab-kenburns {
          from { transform: scale(1); }
          to   { transform: scale(1.07); }
        }
        .ab-kenburns { animation: ab-kenburns 22s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) {
          .ab-kenburns { animation: none; }
        }
      `}</style>

      {/* ───────────── Hero (preserved visual layout + exact Page 5 copy) ───────────── */}
      <section className="relative isolate overflow-hidden pb-12 pt-28 lg:pb-16 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]"
          style={{
            backgroundImage:
            "conic-gradient(from 200deg at 22% -8%, transparent 0deg, rgba(120,238,255,0.20) 18deg, transparent 42deg), radial-gradient(60% 45% at 50% 0%, rgba(22,139,255,0.22), rgba(139,92,246,0.10) 52%, transparent 72%)",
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
                <Eyebrow>About Us</Eyebrow>
              </Reveal>

              <RevealWords
                text="Built on experience. Driven by understanding."
                delay={120}
                accentFrom={3}
                accentClassName="bg-gradient-to-r from-[#78EEFF] to-[#00D9FF] bg-clip-text text-transparent"
                className="mt-5 font-display text-[clamp(2.4rem,5.5vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.05em] text-[#F7FAFF]"
              />

                  <Reveal delay={400}>
                    <p className="mt-5 font-display text-xl font-medium text-[#C4B5FD] sm:text-2xl">
                      We have seen both sides of the conversation.
                    </p>
                  </Reveal>

                        <Reveal delay={550}>
                          <div className="mt-6 max-w-xl space-y-4 text-[16.5px] leading-relaxed text-[#A7B8CC]">
                            <p>
                              With over 19 years of combined experience in banking,
                              collections and debt recovery, the team behind DebZero
                              understands the challenges faced by individuals and
                              businesses experiencing financial difficulties.
                            </p>
                            <p>
                              We created DebZero to bridge the gap between customers and
                              financial institutions, simplify debt resolution and help
                              people regain control of their financial future.
                            </p>
                            <p className="text-[#D2E2F5]">
                              Because behind every outstanding balance is a person, a
                              story and a future worth protecting.
                            </p>
                            <p className="font-display text-base font-medium text-[#78EEFF]">
                              DebZero — Journey Towards Zero Debt.
                            </p>
                          </div>
                        </Reveal>

                        <Reveal delay={700}>
                          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link href="/free-assessment" className={BTN_PRIMARY}>
                              Get My Free Assessment
                            </Link>
                              <Link href="/services" className={BTN_GHOST}>
                                Explore Our Services
                              </Link>
                          </div>
                        </Reveal>
                    </div>

                    <Reveal from="right" delay={250} className="relative lg:col-span-5">
                      <div
                        className={`relative h-[24rem] overflow-hidden rounded-[32px] border ${HAIR} lg:h-[34rem]`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={HERO_PHOTO}
                          alt="Dubai architectural skyline at night"
                          className="ab-kenburns absolute inset-0 h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#020B1C]/80 via-[#07162D]/20 to-[#020B1C]/30"
                        />
                        <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#64BEFF]/25 bg-[#07162D]/55 px-3.5 py-1.5 text-xs text-[#D2E2F5] backdrop-blur-md">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
                          United Arab Emirates
                        </span>
                      </div>

                      <FloatCard className="absolute -bottom-6 -left-3 max-w-[17rem] px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] lg:-left-12">
                        <span className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#007A94]">
                          <Building2 className="h-4 w-4" aria-hidden="true" />
                          UAE Focus
                        </span>
                        <span className="mt-2 block font-display text-lg font-medium leading-snug tracking-[-0.02em]">
                          &ldquo;Journey Towards Zero Debt.&rdquo;
                        </span>
                      </FloatCard>
                    </Reveal>
                  </div>
                </div>
              </section>

              {/* ───────────── Our Story / Why DebZero Exists (preserved ScrollFillText + Dubai Marina panel) ───────────── */}
              <section className="py-12 lg:py-16">
                <div className={FULL}>
                  <Reveal>
            <article
                      className={`overflow-hidden rounded-[32px] border ${HAIR} shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] lg:grid lg:min-h-[28rem] lg:grid-cols-[44fr_56fr]`}
                      style={PANEL_BG}
                    >
                          <div className="p-4 sm:p-5 lg:p-6">
                            <div className="relative h-64 lg:h-full">
                              <div
                                className={`absolute inset-0 overflow-hidden rounded-[20px] border ${HAIR}`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={UAE_PHOTO}
                                  alt="Dubai Marina architectural skyline at dusk"
                                  loading="lazy"
                                  className="absolute inset-0 h-full w-full object-cover"
                                />
                                <div
                                  aria-hidden="true"
                                  className="absolute inset-0 bg-gradient-to-t from-[#020B1C]/55 to-transparent"
                                />
                              </div>
                            </div>
                          </div>

                              <div className="flex flex-col justify-center p-7 sm:p-10 lg:px-14">
                                <Eyebrow>Our Story / Why DebZero Exists</Eyebrow>
                                <ScrollFillText
                                  text="Financial difficulties can happen to anyone. A job loss, an unexpected expense or a change in personal circumstances can quickly turn manageable commitments into overwhelming financial pressure."
                                  className="mt-5 font-display text-[clamp(1.45rem,2.4vw,2.2rem)] font-medium leading-[1.2] tracking-[-0.03em] text-[#F7FAFF]"
                                />
                                <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-[#D2E2F5]">
                                  DebZero was created to make professional debt resolution
                                  guidance more accessible, transparent and human.
                                </p>
                              </div>
                            </article>
                          </Reveal>
                        </div>
                      </section>

                      {/* ───────────── Our Vision & Our Mission — Side by side on desktop, stacked on mobile ───────────── */}
                      <section className="py-12 lg:py-16">
                        <div className={FULL}>
                          <div className="grid gap-5 md:grid-cols-2">
                            <Reveal className="h-full">
                              <article
                                className={`flex h-full flex-col rounded-[28px] border ${HAIR} p-8 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:p-10`}
                                style={PANEL_BG}
                              >
                                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#64BEFF]/30 bg-[#07162D]/60 text-[#78EEFF]">
                                  <Compass className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <h2 className="mt-6 font-display text-[clamp(1.6rem,2.2vw,2.15rem)] font-medium tracking-[-0.035em] text-[#F7FAFF]">
                                  Our Vision
                                </h2>
                                <p className="mt-4 text-[16px] leading-relaxed text-[#D2E2F5]">
                                  To become one of the UAE&apos;s most trusted debt advisory
                                  platforms, empowering individuals and businesses to overcome
                                  financial challenges and build a more secure financial future.
                                </p>
                              </article>
                            </Reveal>

                                  <Reveal className="h-full" delay={120}>
                                    <article
                                      className={`flex h-full flex-col rounded-[28px] border ${HAIR} bg-[#07162D] p-8 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:p-10`}
                                      style={{
                                        backgroundImage:
                                          "radial-gradient(60% 70% at 95% 0%, rgba(139,92,246,0.16), transparent 65%)",
                                      }}
                                    >
                                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A78BFA]/35 bg-[#8B5CF6]/14 text-[#E9D5FF]">
                                        <Target className="h-5 w-5" aria-hidden="true" />
                                      </span>
                                      <h2 className="mt-6 font-display text-[clamp(1.6rem,2.2vw,2.15rem)] font-medium tracking-[-0.035em] text-[#F7FAFF]">
                                        Our Mission
                                      </h2>
                                      <p className="mt-4 text-[16px] leading-relaxed text-[#D2E2F5]">
                                        To simplify debt resolution by combining industry expertise,
                                        personalised guidance and smart technology, helping customers
                                        make informed financial decisions at every stage of their
                                        journey.
                                      </p>
                                    </article>
                                  </Reveal>
                                </div>
        </div>
                      </section>

                      {/* ───────────── Our Values — Five minimalist value icons in preserved 5-col editorial grid ───────────── */}
                      <section className="py-12 lg:py-16">
                        <div className={FULL}>
                          <Reveal>
                            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                              <Eyebrow>Our Values</Eyebrow>
                              <h2 className="mt-3 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                                Five principles behind every conversation.
                              </h2>
                            </div>
                          </Reveal>

                          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
                            {VALUES.map(({ icon: Icon, title, text }, i) => (
                              <Reveal as="li" key={title} delay={i * 90}>
                                <div className="group">
                                  <span
                                    aria-hidden="true"
                                    className="relative block h-px w-full overflow-hidden bg-[#64BEFF]/15"
                                  >
                                    <span className="absolute inset-y-0 left-0 w-0 bg-[#00D9FF] transition-[width] duration-700 ease-out group-hover:w-full" />
                                  </span>
                                  <span className="mt-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#07162D]/70 text-[#78EEFF]">
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                  </span>
                                  <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.03em] text-[#F7FAFF]">
                                    {title}
                                  </h3>
                                  <p className="mt-2 text-[15px] leading-relaxed text-[#A7B8CC]">
                                    {text}
                                  </p>
                                </div>
                              </Reveal>
                            ))}
                        </ul>
                    </div>
                  </section>

                              {/* ───────────── Full-Width Closing Our Philosophy Section ───────────── */}
                              <section
                                className={`relative isolate overflow-hidden border-t ${HAIR} py-20 lg:py-28`}
                                style={PANEL_BG}
                              >
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0"
                                  style={{
                                    backgroundImage:
                                      "radial-gradient(60% 55% at 50% 100%, rgba(139,92,246,0.16), rgba(0,217,255,0.12) 45%, transparent 72%)",
                                  }}
                                />
                                <div className={`${FULL} relative`}>
                                  <Reveal>
                                    <div className="mx-auto max-w-4xl text-center">
                                      <Eyebrow>Our Philosophy</Eyebrow>
                                      <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.045em] text-[#F7FAFF]">
                                        A financial setback is not a personal failure.
                                      </h2>
                                      <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-[#D2E2F5]">
                                        We believe everyone deserves an opportunity to recover, rebuild
                                        and move forward with dignity. Whatever your financial
                                        circumstances, your future deserves a fresh start.
                                      </p>
                                      <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                                        <Link href="/free-assessment" className={BTN_PRIMARY}>
                                          Get My Free Assessment
                                        </Link>
                                        <Link href="/contact" className={BTN_GHOST}>
                                          Contact our UAE desk
                                        </Link>
                                      </div>
                              </div>
                            </Reveal>
                          </div>
                        </section>
                      </MarketingShell>
                      );
}
