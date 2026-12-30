import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  ShieldCheck,
} from "lucide-react";
import { CORE_SERVICES } from "@/lib/content";
import { MarketingShell } from "@/components/layout/MarketingShell";
import {
  BTN_GHOST,
  BTN_PRIMARY,
  HAIR,
  PANEL_BG,
} from "@/components/home/sectionPrimitives";
import { Reveal } from "@/components/home/ScrollFx";

export function generateStaticParams() {
  return CORE_SERVICES.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = CORE_SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return { title: service.title, description: service.summary };
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=75`;

const HERO_PHOTO = unsplash("1775163024488-e88e4a71179f");

const PHOTOS = [
  "1775163024488-e88e4a71179f",
  "1713461983836-de0a45009424",
  "1549923746-c502d488b3ea",
  "1758686254493-d73c9c2a3049",
  "1765648636199-5209ecbaf9a8",
].map(unsplash);

function PhotoCard({
  i,
  text,
  label,
  tall,
}: {
  i: number;
  text: string;
  label?: string;
  tall?: boolean;
}) {
  return (
    <div
      className={`group relative flex h-full flex-col justify-end overflow-clip rounded-[28px] p-6 ${
        tall ? "min-h-[22rem]" : "min-h-[18rem]"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={PHOTOS[i % PHOTOS.length]}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#020B1C] via-[#020B1C]/65 to-transparent"
      />
      {label ? (
        <span className="relative mb-2 font-display text-2xl text-[#78EEFF]">
          {label}
        </span>
      ) : null}
      <p className="relative text-lg leading-snug text-[#F7FAFF]">{text}</p>
    </div>
  );
}

const H2 =
  "font-display text-[clamp(1.6rem,2.4vw,2.25rem)] font-medium tracking-[-0.035em] text-[#F7FAFF]";
const BLOCK = "scroll-mt-28";

const SECTIONS = [
  { id: "for-you", label: "Is it for you?" },
  { id: "included", label: "What’s included" },
  { id: "consultation", label: "Consultation & scope" },
];

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = CORE_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = CORE_SERVICES.filter((s) => s.slug !== service.slug);
  const assessHref = `/free-assessment?service=${service.slug}`;

  return (
    <MarketingShell>
      <section className="relative isolate overflow-clip pb-28 pt-28 sm:pt-32 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]"
          style={{
            backgroundImage:
              "conic-gradient(from 160deg at 75% -8%, transparent 0deg, rgba(120,238,255,0.18) 18deg, transparent 42deg), radial-gradient(60% 45% at 30% 0%, rgba(139,92,246,0.20), rgba(22,139,255,0.18) 48%, transparent 72%)",
          }}
        />

        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-[#A7B8CC] hover:text-[#78EEFF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All core services
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 space-y-16 lg:col-span-8">
              <div>
                <p className="text-[15px] font-medium text-[#78EEFF]">
                  {service.badge} · {service.audience}
                </p>
                <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.045em] text-[#F7FAFF]">
                  {service.title}
                </h1>
                <p className="mt-4 text-xl text-[#D2E2F5]">{service.tagline}</p>
                <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-[#A7B8CC]">
                  {service.summary}
                </p>

                <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2">
                  {SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className={`rounded-full border ${HAIR} px-4 py-2 text-sm text-[#D2E2F5] hover:border-[#00D9FF]/60 hover:text-[#78EEFF]`}
                    >
                      {s.label}
                    </a>
                  ))}
                  <Link
                    href="/how-it-works"
                    className={`rounded-full border ${HAIR} px-4 py-2 text-sm text-[#C4B5FD] hover:border-[#A78BFA]/60 hover:text-[#F7FAFF]`}
                  >
                    See 5-stage workflow
                  </Link>
                </nav>

                <div
                  className={`relative mt-8 h-64 overflow-clip rounded-[32px] border ${HAIR} sm:h-[26rem]`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={HERO_PHOTO}
                    alt="Structured debt advisory review"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>

              <div id="for-you" className={BLOCK}>
                <h2 className={H2}>Who this service is for</h2>
                <ul className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {service.idealFor.map((item, i) => (
                    <Reveal as="li" key={item} delay={(i % 3) * 100} className="h-full">
                      <PhotoCard i={i + 1} text={item} tall />
                    </Reveal>
                  ))}
                </ul>
              </div>

              <div id="included" className={BLOCK}>
                <h2 className={H2}>What’s included</h2>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {service.whatsIncluded.map((item, i) => (
                    <Reveal key={item} delay={(i % 2) * 120} className="h-full">
                      <PhotoCard i={i + 3} label={`0${i + 1}`} text={item} />
                    </Reveal>
                  ))}
                </div>
              </div>

              <div id="consultation" className={BLOCK}>
                <h2 className={H2}>Consultation &amp; advisory standards</h2>
                <div className="mt-6 flex items-start gap-3 rounded-[20px] border border-[#A78BFA]/30 bg-[#8B5CF6]/10 p-5">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C4B5FD]"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-[#E9E4FF]">
                    <strong>Consultation &amp; transparency notice:</strong>{" "}
                    {service.disclaimer}
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Sidebar — no public advisory prices */}
            <aside className="lg:col-span-4">
              <div
                className={`rounded-[32px] border ${HAIR} p-7 shadow-[0_0_80px_-30px_rgba(139,92,246,0.45)] lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto`}
                style={PANEL_BG}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#78EEFF]">
                  Start With Clarity
                </p>
                <p className="mt-2 font-display text-2xl font-medium text-[#F7FAFF]">
                  Free Initial Assessment
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A7B8CC]">
                  All applicable advisory service charges are communicated
                  clearly in writing during your consultation before you
                  proceed.
                </p>

                <Link
                  href={assessHref}
                  className={`${BTN_PRIMARY} mt-5 w-full justify-center`}
                >
                  Get My Free Assessment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className={`${BTN_GHOST} mt-3 w-full justify-center`}
                >
                  Speak to an Advisor
                </Link>
                <p className="mt-3 text-center text-xs text-[#A7B8CC]">
                  No sign-in required · Zero obligation
                </p>

                <h2 className="mt-6 border-t border-[#64BEFF]/15 pt-5 font-medium text-[#F7FAFF]">
                  Key deliverables
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-[#D2E2F5]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                        aria-hidden="true"
                      />
                      {d}
                    </li>
                  ))}
                </ul>

                <p className="mt-5 flex items-start gap-2.5 text-sm text-[#A7B8CC]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#78EEFF]" aria-hidden="true" />
                  <span>Typical turnaround: {service.turnaround}</span>
                </p>
                <p className="mt-3 flex items-center gap-2.5 text-sm text-[#A7B8CC]">
                  <ShieldCheck className="h-4 w-4 text-[#78EEFF]" aria-hidden="true" />
                  Confidential · UAE specialists
                </p>
              </div>
            </aside>
          </div>

          <div className="mt-20">
            <h2 className={H2}>Other DebZero services</h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((item, i) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="block h-full"
                >
                  <PhotoCard
                    i={i + 2}
                    label={item.audience}
                    text={item.title}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile sticky CTA (kept clear of bottom-right Support Centre button) */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[#64BEFF]/20 bg-[#020B1C]/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <span className="truncate text-sm font-medium text-[#F7FAFF]">
          {service.title}
        </span>
        <Link href={assessHref} className={`${BTN_PRIMARY} shrink-0 py-2.5 px-4 text-xs`}>
          Free Assessment
        </Link>
      </div>
    </MarketingShell>
  );
}
