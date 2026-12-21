import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  FileText,
  Lock,
  Scale,
} from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { SolutionsExplorer } from "@/components/solutions/SolutionsExplorer";
// NOTE: adjust these two paths to wherever your section files live
import {
  BTN_GHOST,
  BTN_PRIMARY,
  FloatCard,
  HAIR,
  PANEL_BG,
} from "@/components/home/sectionPrimitives";
import { Reveal, RevealWords } from "@/components/home/ScrollFx";

export const metadata: Metadata = {
  title: "Our Solutions",
  description:
    "Explore DebZero’s UAE debt restructuring advisory, debt settlement guidance, credit consolidation planning, and financial wellness programs.",
};

/* All photos are free to use under the Unsplash License.
   Swap any URL for your own image or a local path like "/images/x.jpg". */
const unsplash = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const HERO_PHOTO = unsplash("1765648636199-5209ecbaf9a8", 1400); // FOTOGRAFÍA EDITORIAL
const CTA_PHOTO = unsplash("1775163024488-e88e4a71179f", 1400); // Olena Kholina

const STARTING_POINTS = [
  {
    icon: Compass,
    label: "Starting point 01",
    title: "Planning ahead",
    text: "You are proactively reorganizing monthly credit card and loan obligations, and want a clear structure before pressure builds.",
  },
  {
    icon: Clock,
    label: "Starting point 02",
    title: "Facing overdue balances",
    text: "You are navigating overdue balances and want a calm, structured way forward, without judgment or pressure.",
  },
];

const INCLUDED = [
  {
    icon: FileText,
    title: "Written scope first",
    text: "A clear written scope before you commit to any advisory step.",
  },
  {
    icon: Lock,
    title: "Strict confidentiality",
    text: "Encrypted portal sessions and strict internal access boundaries.",
  },
  {
    icon: Eye,
    title: "Milestone visibility",
    text: "Real-time case milestones on mobile or desktop, stage by stage.",
  },
  {
    icon: Scale,
    title: "Honest expectations",
    text: "No guaranteed discounts, instant approvals, or unrealistic shortcuts.",
  },
];

const GRID_LINES =
  "linear-gradient(rgba(100,190,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(100,190,255,0.10) 1px, transparent 1px)";

/* Full-width wrapper: edge to edge with comfortable side padding */
const FULL = "w-full px-4 sm:px-8 lg:px-12 xl:px-16";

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

export default function SolutionsPage() {
  return (
    <MarketingShell>
      <style>{`
        @keyframes so-kenburns {
          from { transform: scale(1); }
          to   { transform: scale(1.07); }
        }
        .so-kenburns { animation: so-kenburns 22s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) {
          .so-kenburns { animation: none; }
        }
      `}</style>

      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate overflow-hidden pb-12 pt-28 lg:pb-16 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px]"
          style={{
            backgroundImage:
              "conic-gradient(from 160deg at 78% -8%, transparent 0deg, rgba(120,238,255,0.20) 18deg, transparent 42deg), radial-gradient(60% 45% at 50% 0%, rgba(22,139,255,0.22), transparent 70%)",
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
            <div className="lg:order-2 lg:col-span-7 lg:pl-6">
              <Reveal>
                <Eyebrow>Our solutions</Eyebrow>
              </Reveal>

              <RevealWords
                text="Structured advisory tailored to your financial reality."
                delay={120}
                accentFrom={4}
                accentClassName="bg-gradient-to-r from-[#78EEFF] to-[#00D9FF] bg-clip-text text-transparent"
                className="mt-5 font-display text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[1.0] tracking-[-0.05em] text-[#F7FAFF]"
              />

              <Reveal delay={600}>
                <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-[#A7B8CC]">
                  Whether you are proactively reorganizing monthly credit card
                  and loan obligations or navigating overdue balances, choose
                  the advisory track that aligns with your stage.
                </p>
              </Reveal>

              <Reveal delay={750}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/free-assessment"
                    className={BTN_PRIMARY}
                  >
                    Start Free Assessment
                  </Link>
                  <a href="#tracks" className={BTN_GHOST}>
                    Explore the tracks
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal from="left" delay={250} className="relative lg:order-1 lg:col-span-5">
              <div
                className={`relative h-[24rem] overflow-hidden rounded-[32px] border ${HAIR} lg:h-[34rem]`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={HERO_PHOTO}
                  alt="Person planning with a notebook at a table"
                  className="so-kenburns absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#020B1C]/75 via-[#07162D]/15 to-[#020B1C]/25"
                />
              </div>

              <FloatCard className="absolute -bottom-6 -right-3 flex max-w-[17rem] items-center gap-3 px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] lg:-right-12">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00D9FF]/20 text-[#007A94]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[15px] font-medium">
                    Your stage, your track
                  </span>
                  <span className="block text-sm text-[#5B6B80]">
                    Choose the path that fits
                  </span>
                </span>
              </FloatCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── Starting points ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <SectionIntro
            eyebrow="Where are you right now?"
            title="Two common starting points."
            body="Most people begin from one of these. Either way, the next step is the same: a clear view of your full position."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {STARTING_POINTS.map(({ icon: Icon, label, title, text }, i) => (
              <Reveal key={title} className="h-full" delay={i * 120}>
                <article
                  className={`group relative h-full overflow-hidden rounded-[28px] border ${HAIR} p-8 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:p-10`}
                  style={PANEL_BG}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#64BEFF]/30 bg-[#07162D]/60 text-[#78EEFF] transition-shadow duration-500 group-hover:shadow-[0_0_28px_rgba(0,217,255,0.35)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-[13px] uppercase tracking-[0.18em] text-[#D2E2F5]">
                      {label}
                    </span>
                  </div>
                  <h3 className="mt-10 font-display text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#D2E2F5]">
                    {text}
                  </p>
                  <a
                    href="#tracks"
                    className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-[#F7FAFF] transition-colors hover:text-[#78EEFF]"
                  >
                    See the tracks
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Explorer ───────────── */}
      <section id="tracks" className="scroll-mt-28 py-12 lg:py-16">
        <div className={FULL}>
          <SectionIntro
            eyebrow="Advisory tracks"
            title="Explore the track that aligns with your stage."
            body="Debt restructuring, settlement guidance, consolidation planning, and financial wellness, each explained clearly."
          />
          <Reveal className="mt-10" delay={100}>
            <SolutionsExplorer />
          </Reveal>
        </div>
      </section>

      {/* ───────────── Included in every track ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <SectionIntro
            eyebrow="Included in every track"
            title="The same standards, whichever path you take."
          />

          <ul className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 100}>
                <div className="group">
                  <span
                    aria-hidden="true"
                    className="relative block h-px w-full overflow-hidden bg-[#64BEFF]/15"
                  >
                    <span className="absolute inset-y-0 left-0 w-0 bg-[#00D9FF] transition-[width] duration-700 ease-out group-hover:w-full" />
                  </span>
                  <span className="mt-7 flex h-11 w-11 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#07162D]/60 text-[#78EEFF] transition-shadow duration-500 group-hover:shadow-[0_0_24px_rgba(0,217,255,0.3)]">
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

      {/* ───────────── Assessment CTA ───────────── */}
      <section className="py-12 lg:py-16">
        <div className={FULL}>
          <Reveal>
            <article
              className={`overflow-hidden rounded-[32px] border ${HAIR} shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] lg:grid lg:min-h-[30rem] lg:grid-cols-[56fr_44fr]`}
              style={PANEL_BG}
            >
              <div className="flex flex-col justify-center p-8 sm:p-12 lg:pl-16 lg:pr-10">
                <Eyebrow>Not sure where to start?</Eyebrow>
                <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,3rem)] font-medium leading-[1.05] tracking-[-0.045em] text-[#F7FAFF]">
                  Not sure which advisory path fits your case?
                </h2>
                <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-[#D2E2F5]">
                  Start with a Comprehensive Financial Assessment inside the
                  DebZero Customer Portal. Our team helps determine the most
                  suitable direction after reviewing your full position.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "One confidential view of your full position",
                    "A suggested direction, with honest expectations",
                  ].map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-3 text-[15px] text-[#F7FAFF]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]"
                        aria-hidden="true"
                      />
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/free-assessment"
                    className={BTN_PRIMARY}
                  >
                    Start Free Assessment
                  </Link>
                  <Link href="/contact" className={BTN_GHOST}>
                    Speak with our UAE desk
                  </Link>
                </div>
              </div>

              <div className="p-4 pt-0 sm:p-5 sm:pt-0 lg:p-6">
                <div className="relative h-72 lg:h-full">
                  <div
                    className={`absolute inset-0 overflow-hidden rounded-[20px] border ${HAIR}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={CTA_PHOTO}
                      alt="Two professionals reviewing paperwork at a table"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#020B1C]/60 to-transparent"
                    />
                  </div>
                  <FloatCard className="absolute -left-1 bottom-6 z-10 flex w-[16.5rem] items-center gap-3 px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] lg:-left-16 lg:bottom-8">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00D9FF]/20 text-[#007A94]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-medium">
                        Financial Assessment
                      </span>
                      <span className="block text-sm text-[#5B6B80]">
                        Inside the Customer Portal
                      </span>
                    </span>
                  </FloatCard>
                </div>
              </div>
            </article>
          </Reveal>

          <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] leading-relaxed text-[#A7B8CC]">
            Advisory outcomes depend on individual circumstances. DebZero does
            not promise guaranteed discounts, instant bank approvals, or
            settlement outcomes.
          </p>
        </div>
      </section>
    </MarketingShell>
  );
}