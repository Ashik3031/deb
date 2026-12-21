import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Scale, Wallet } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { ResourcesHub } from "@/components/resources/ResourcesHub";
import {
  BTN_GHOST,
  BTN_PRIMARY,
  FloatCard,
  HAIR,
  PANEL_BG,
} from "@/components/home/sectionPrimitives";
import { Reveal, RevealWords } from "@/components/home/ScrollFx";

export const metadata: Metadata = {
  title: "Financial Education & Resources",
  description:
    "Explore UAE financial wellness guides, debt-to-burden ratio clarity tools, and structured repayment insights from DebZero.",
};

// Free to use under the Unsplash License
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;

const HERO_PHOTO = unsplash("1713461983836-de0a45009424");

const GRID_LINES =
  "linear-gradient(rgba(100,190,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(100,190,255,0.12) 1px, transparent 1px)";

const TOPICS = [
  {
    icon: Scale,
    image: unsplash("1549923746-c502d488b3ea"),
    title: "UAE credit obligations",
    text: "Understand what you owe across cards and loans, and what each commitment asks of you.",
  },
  {
    icon: Wallet,
    image: unsplash("1765648636199-5209ecbaf9a8"),
    title: "Cash-flow planning",
    text: "See how monthly income and repayments fit together before pressure builds.",
  },
  {
    icon: BookOpen,
    image: unsplash("1775163024488-e88e4a71179f"),
    title: "Preparing to restructure",
    text: "Know what to gather and what to expect before a constructive conversation.",
  },
];

const FULL = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16";

export default function ResourcesPage() {
  return (
    <MarketingShell>
      {/* Scroll-linked motion. Browsers without support show a static page. */}
      <style>{`
        @keyframes rs-parallax {
          from { transform: translateY(-6%) scale(1.14); }
          to   { transform: translateY(6%) scale(1.14); }
        }
        @keyframes rs-open {
          from { clip-path: inset(0 8% round 32px); }
          to   { clip-path: inset(0 0% round 32px); }
        }
        @keyframes rs-line {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes rs-float { to { transform: translateY(-12px); } }
        @keyframes rs-sink { to { transform: scale(0.94); filter: brightness(0.55); } }
        @media (prefers-reduced-motion: no-preference) {
          .rs-float { animation: rs-float 4s ease-in-out infinite alternate; }
        }
        @supports (animation-timeline: view()) {
          @media (prefers-reduced-motion: no-preference) {
            .rs-parallax {
              animation: rs-parallax linear both;
              animation-timeline: view();
            }
            .rs-open {
              animation: rs-open linear both;
              animation-timeline: view();
              animation-range: entry 0% cover 40%;
            }
            .rs-progress {
              display: block;
              transform-origin: left;
              animation: rs-line linear both;
              animation-timeline: scroll(root);
            }
            .rs-sink {
              animation: rs-sink linear both;
              animation-timeline: view();
              animation-range: exit-crossing 0% exit-crossing 100%;
            }
            .rs-line {
              transform-origin: left;
              animation: rs-line linear both;
              animation-timeline: view();
              animation-range: entry 0% cover 35%;
            }
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="rs-progress fixed inset-x-0 top-0 z-[60] hidden h-[3px] bg-gradient-to-r from-[#168BFF] to-[#78EEFF]"
      />

      {/* Hero */}
      <section className="relative isolate overflow-clip pb-16 pt-28 lg:pb-24 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px]"
          style={{
            backgroundImage:
              "conic-gradient(from 160deg at 20% -8%, transparent 0deg, rgba(120,238,255,0.22) 18deg, transparent 42deg), radial-gradient(50% 50% at 75% 20%, rgba(22,139,255,0.30), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[240px] -z-10 h-[480px] [perspective:600px]"
        >
          <div
            className="h-full w-full origin-top [transform:rotateX(62deg)]"
            style={{
              backgroundImage: GRID_LINES,
              backgroundSize: "56px 56px",
              maskImage: "linear-gradient(to bottom, black, transparent 80%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black, transparent 80%)",
            }}
          />
        </div>

        <div className={`${FULL} grid items-center gap-14 lg:grid-cols-2`}>
          <div>
            <Reveal>
              <p className="text-[15px] font-medium text-[#78EEFF]">
                Resources and education
              </p>
            </Reveal>
            <RevealWords
              text="Practical knowledge for smarter financial decisions."
              delay={120}
              accentFrom={3}
              accentClassName="bg-gradient-to-r from-[#78EEFF] to-[#00D9FF] bg-clip-text text-transparent"
              className="mt-4 font-display text-[clamp(2.75rem,5.5vw,5rem)] font-medium leading-[1.02] tracking-[-0.05em] text-[#F7FAFF]"
            />
            <Reveal delay={500}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#A7B8CC]">
                Clear, objective education on UAE credit obligations, cash-flow
                planning, and preparing for constructive debt restructuring.
              </p>
              <a href="#library" className={`${BTN_PRIMARY} mt-8`}>
                Browse the resources
              </a>
            </Reveal>
          </div>

          <Reveal from="left" delay={250} className="relative">
            <div
              className={`relative h-[24rem] overflow-clip rounded-[40px] border ${HAIR} shadow-[0_0_90px_-20px_rgba(0,217,255,0.45)] lg:h-[34rem]`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={HERO_PHOTO}
                alt=""
                className="rs-parallax absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#020B1C]/80 to-transparent"
              />
            </div>
            {TOPICS.slice(0, 2).map(({ icon: Icon, title }, i) => (
              <div
                key={title}
                className={`rs-float absolute ${i ? "bottom-8 right-3 lg:-right-6" : "left-3 top-8 lg:-left-8"}`}
                style={{ animationDelay: `${i * -2}s` }}
              >
                <FloatCard className="flex items-center gap-3 px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]">
                  <Icon className="h-5 w-5 text-[#007A94]" aria-hidden="true" />
                  <span className="text-[15px] font-medium">{title}</span>
                </FloatCard>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Topics: cards stack as you scroll */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <h2 className="mb-10 text-center font-display text-[clamp(2rem,3.5vw,3.25rem)] font-medium tracking-[-0.045em] text-[#F7FAFF]">
            What you can learn here
          </h2>
          <ul>
            {TOPICS.map(({ icon: Icon, title, text, image }, i) => (
              <li
                key={title}
                className="sticky pb-8"
                style={{ top: `${7 + i * 1.5}rem` }}
              >
                <article
                  className={`${i < TOPICS.length - 1 ? "rs-sink" : ""} grid overflow-clip rounded-[32px] border ${HAIR} bg-[#07162D] shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.8)] md:min-h-[24rem] md:grid-cols-2`}
                >
                  <div
                    className="flex flex-col justify-center p-8 sm:p-14"
                    style={PANEL_BG}
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00D9FF]/15 text-[#78EEFF]">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-7 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                      {title}
                    </h3>
                    <p className="mt-3 max-w-md text-[17px] leading-relaxed text-[#D2E2F5]">
                      {text}
                    </p>
                  </div>
                  <div className="relative h-56 md:h-auto">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Library */}
      <section id="library" className="scroll-mt-28 py-12 lg:py-16">
        <div className={FULL}>
          <Reveal>
            <h2 className="text-center font-display text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium tracking-[-0.035em] text-[#F7FAFF]">
              Explore the library
            </h2>
          </Reveal>
          <Reveal className="mt-10" delay={100}>
            <ResourcesHub />
          </Reveal>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <div
            className={`rs-open rounded-[32px] border ${HAIR} px-6 py-14 text-center sm:px-12`}
            style={PANEL_BG}
          >
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,3rem)] font-medium leading-[1.05] tracking-[-0.045em] text-[#F7FAFF]">
              Ready to look at your own position?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[17px] leading-relaxed text-[#D2E2F5]">
              Start a confidential assessment, or talk to our team first.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/register?service=general-assessment"
                className={BTN_PRIMARY}
              >
                Start General Assessment
              </Link>
              <Link href="/contact" className={BTN_GHOST}>
                Speak with our UAE desk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}