import Link from "next/link";
import { ADVISORY_STAGES } from "@/lib/content";
import { BTN_GHOST, CONTAINER, FloatCard, HAIR } from "./sectionPrimitives";
import { Reveal } from "./ScrollFx";

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;

/**
 * Placeholder photos, one per card in order (card 1 uses the first, etc.).
 * All are free to use under the Unsplash License.
 * To swap one: replace the `src` (any URL or "/images/your-photo.jpg").
 */
const STAGE_PHOTOS: { src: string; credit: string; page: string }[] = [
  {
    src: unsplash("1758686254493-d73c9c2a3049"),
    credit: "Vitaly Gariev",
    page: "https://unsplash.com/photos/_nl1owGBorc",
  },
  {
    src: unsplash("1775163024488-e88e4a71179f"),
    credit: "Olena Kholina",
    page: "https://unsplash.com/photos/MhqUBTxQ3Hw",
  },
  {
    src: unsplash("1713461983836-de0a45009424"),
    credit: "Jakub Żerdzicki",
    page: "https://unsplash.com/photos/eGI0aGwuE-A",
  },
  {
    src: unsplash("1765648636199-5209ecbaf9a8"),
    credit: "FOTOGRAFÍA EDITORIAL",
    page: "https://unsplash.com/photos/qhJqu2zmotc",
  },
  {
    src: unsplash("1549923746-c502d488b3ea"),
    credit: "Sebastian Herrmann",
    page: "https://unsplash.com/photos/NbtIDoFKGO8",
  },
];

/**
 * Optional per-stage override, keyed by stage.key, e.g.
 * { discovery: "/images/strategy-1.jpg" }
 * Takes priority over STAGE_PHOTOS. Set a photo's src to "" in
 * STAGE_PHOTOS (and add no override) to show the gradient visual instead.
 */
const STAGE_IMAGES: Record<string, string> = {};

const GRID_LINES =
  "linear-gradient(rgba(100,190,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(100,190,255,0.10) 1px, transparent 1px)";

type Stage = {
  key: string;
  number: string;
  title: string;
  description: string;
};

/* ---------- Visual panel (right side of each card) ---------- */

function StageVisual({ stage, idx }: { stage: Stage; idx: number }) {
  const image =
    STAGE_IMAGES[stage.key] ||
    STAGE_PHOTOS[idx % STAGE_PHOTOS.length]?.src ||
    "";
  const glowX = idx % 2 === 0 ? "70%" : "30%";

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[20px] border ${HAIR}`}
      style={{
        backgroundImage: `radial-gradient(80% 70% at ${glowX} 15%, rgba(22,139,255,0.35), transparent 70%), radial-gradient(60% 50% at ${idx % 2 === 0 ? "10%" : "90%"
          } 100%, rgba(0,217,255,0.18), transparent 70%), linear-gradient(160deg, #0B2D5C 0%, #07162D 55%, #020B1C 100%)`,
      }}
    >
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* tint so photos sit inside the navy palette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#020B1C]/55 via-[#07162D]/10 to-transparent"
          />
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage: GRID_LINES,
              backgroundSize: "44px 44px",
              WebkitMaskImage:
                "radial-gradient(70% 70% at 60% 40%, black, transparent 80%)",
              maskImage:
                "radial-gradient(70% 70% at 60% 40%, black, transparent 80%)",
            }}
          />
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[125%] w-auto -translate-x-1/2 -translate-y-1/2"
          >
            {[40, 64, 88, 112].map((r) => (
              <circle
                key={r}
                cx="100"
                cy="100"
                r={r}
                fill="none"
                stroke="#64BEFF"
                strokeOpacity="0.14"
              />
            ))}
            <circle
              cx="100"
              cy="100"
              r="64"
              fill="none"
              stroke="#00D9FF"
              strokeOpacity="0.5"
              strokeDasharray="3 7"
            />
            <circle cx="100" cy="36" r="3.5" fill="#00D9FF" />
          </svg>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -right-2 select-none font-display text-[clamp(10rem,18vw,15rem)] font-medium leading-none tracking-[-0.06em] text-[#78EEFF]/10"
          >
            {stage.number}
          </span>
        </>
      )}
    </div>
  );
}

/* ---------- Floating widget (overlaps the visual's bottom-left) ---------- */

function Widget({
  stages,
  i,
}: {
  stages: Stage[];
  i: number;
}) {
  const n = stages.length;
  const stage = stages[i];
  const variant = i % 3;

  // 0: progress dots
  if (variant === 0) {
    return (
      <FloatCard className="px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]">
        <span className="block text-xs text-[#5B6B80]">
          Stage {stage.number} of {String(n).padStart(2, "0")}
        </span>
        <span className="mt-0.5 block truncate text-[15px] font-medium">
          {stage.title}
        </span>
        <span className="mt-3 flex items-center gap-1.5" aria-hidden="true">
          {stages.map((s, d) => (
            <span
              key={s.key}
              className={`h-1.5 rounded-full ${d <= i ? "w-5 bg-[#168BFF]" : "w-1.5 bg-[#07162D]/15"
                }`}
            />
          ))}
        </span>
      </FloatCard>
    );
  }

  // 1: progress ring
  if (variant === 1) {
    const pct = Math.round(((i + 1) / n) * 100);
    const r = 18;
    const c = 2 * Math.PI * r;
    return (
      <FloatCard className="flex items-center gap-4 px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]">
        <span className="relative block h-12 w-12 shrink-0">
          <svg viewBox="0 0 48 48" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="24" cy="24" r={r} fill="none" stroke="#E3EAF3" strokeWidth="5" />
            <circle
              cx="24"
              cy="24"
              r={r}
              fill="none"
              stroke="#168BFF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={c * (1 - pct / 100)}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[11px] font-medium">
            {pct}%
          </span>
        </span>
        <span className="min-w-0">
          <span className="block text-xs text-[#5B6B80]">Advisory progress</span>
          <span className="block truncate text-[15px] font-medium">
            {stage.title}
          </span>
        </span>
      </FloatCard>
    );
  }

  // 2: stacked rows (current stage + the next two behind it)
  return (
    <div className="relative h-[5.75rem]">
      {[2, 1, 0].map((k) => {
        const s = stages[(i + k) % n];
        return (
          <div
            key={k}
            className="absolute rounded-2xl bg-[#F7FAFF] px-4 py-2.5 text-[#07162D] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)]"
            style={{
              left: k * 12,
              right: k * 12,
              top: k * 20,
              opacity: 1 - k * 0.35,
              zIndex: 3 - k,
            }}
          >
            <span className="block text-[11px] text-[#5B6B80]">
              Stage {s.number}
            </span>
            <span className="block truncate text-[14px] font-medium">
              {s.title}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Section ---------- */

export function StrategySection() {
  const stages: Stage[] = ADVISORY_STAGES.map((s) => ({
    key: String(s.key),
    number: String(s.number),
    title: s.title,
    description: s.description,
  }));

  return (
    // No overflow-hidden on this section or any parent: it breaks `sticky`.
    <section className="bg-gradient-to-b from-[#07162D] to-[#020B1C] py-20 lg:py-28">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <p className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] text-[#78EEFF]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]"
              />
              Our strategy
            </p>

            <h2 className="mt-3 font-display text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF] md:whitespace-nowrap">
              A strategy built around your situation.
            </h2>

            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#A7B8CC]">
              Every financial journey is unique. Our five-stage advisory
              workflow keeps every milestone visible, structured, and
              trackable.
            </p>
          </div>
        </Reveal>

        {/*
          Stacked sticky cards: every card pins at the same top offset, so the
          next card scrolls up from below and covers the previous one.
        */}
        <ol className="mt-10 flex flex-col gap-12">
          {stages.map((stage, i) => (
            <li key={stage.key} className="sticky top-24 lg:top-28">
              <article className="flex flex-col overflow-hidden rounded-[32px] bg-[#0B1E38] lg:h-[30rem] lg:grid lg:grid-cols-[54fr_46fr]">
                {/* Left: text */}
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:pl-14 lg:pr-6">
                  <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-[#78EEFF]">
                    Stage {stage.number}
                  </p>
                  <h3 className="mt-3 max-w-sm font-display text-[clamp(1.5rem,2.4vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                    {stage.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#A7B8CC]">
                    {stage.description}
                  </p>
                  <Link href="/how-it-works" className={`${BTN_GHOST} mt-7 w-fit`}>
                    Learn more
                  </Link>
                </div>

                {/* Right: visual + overlapping widget */}
                <div className="p-4 pt-0 sm:p-5 sm:pt-0 lg:p-6">
                  <div className="relative h-64 lg:h-full">
                    <StageVisual stage={stage} idx={i} />
                    <div className="absolute -left-1 bottom-6 z-10 w-[15.5rem] lg:-left-20 lg:bottom-8">
                      <Widget stages={stages} i={i} />
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}