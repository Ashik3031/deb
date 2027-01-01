"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Briefcase,
  Building2,
  CalendarClock,
  Check,
  Compass,
  CreditCard,
  PhoneIncoming,
  Scale,
} from "lucide-react";
import { SITUATION_CHOICES, type SituationChoice } from "@/lib/content";
import { BTN_PRIMARY, CONTAINER } from "./sectionPrimitives";
import { Reveal } from "./ScrollFx";

export const SITUATION_STORAGE_KEY = "debzero_selected_challenges";

const ICONS: Record<
  SituationChoice["iconKey"],
  React.ComponentType<{ className?: string }>
> = {
  "credit-card": CreditCard,
  "calendar-clock": CalendarClock,
  "briefcase-off": Briefcase,
  "alert-circle": AlertCircle,
  "phone-incoming": PhoneIncoming,
  scale: Scale,
  building: Building2,
  activity: Activity,
  compass: Compass,
};

export function SituationFinderSection() {
  const router = useRouter();
  const [selected, setSelected] = React.useState<string[]>([]);

  React.useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(SITUATION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (id): id is string =>
              typeof id === "string" &&
              SITUATION_CHOICES.some((c) => c.id === id)
          );
          setSelected(valid);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Scroll progress of the grid, used by CSS to bring the tiles in one by one
  const gridRef = React.useRef<HTMLUListElement>(null);
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = gridRef.current;
      if (!el) return;
      const vh = window.innerHeight;
      const progress = (vh - el.getBoundingClientRect().top) / (vh * 0.6);
      el.style.setProperty("--enter", String(Math.min(1, Math.max(0, progress))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function toggleChoice(id: string) {
    setSelected((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.sessionStorage.setItem(
          SITUATION_STORAGE_KEY,
          JSON.stringify(next)
        );
      } catch {
        // ignore
      }
      return next;
    });
  }

  function handleContinue() {
    try {
      window.sessionStorage.setItem(
        SITUATION_STORAGE_KEY,
        JSON.stringify(selected)
      );
    } catch {
      // ignore
    }
    const query =
      selected.length > 0
        ? `?challenges=${encodeURIComponent(selected.join(","))}`
        : "";
    router.push(`/free-assessment${query}`);
  }

  return (
    <section
      id="situation-finder"
      aria-labelledby="situation-finder-heading"
      className="relative bg-[#07162D] py-20 lg:py-32"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="situation-finder-heading"
              className="font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.045em] text-[#F7FAFF]"
            >
              What brings you here today?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#A7B8CC] sm:text-lg">
              Select the challenges you&apos;re facing, and let us help you
              explore your options.
            </p>
          </div>
        </Reveal>

        <ul
          ref={gridRef}
          className="mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SITUATION_CHOICES.map((choice, index) => {
            const Icon = ICONS[choice.iconKey];
            const isSelected = selected.includes(choice.id);
            // Tiles further down and to the right arrive slightly later
            const delay = Math.floor(index / 3) * 0.14 + (index % 3) * 0.07;
            const t = `clamp(0, calc((var(--enter, 1) - ${delay}) * 2.5), 1)`;

            return (
              <li
                key={choice.id}
                style={{
                  opacity: t,
                  transform: `translateY(calc((1 - ${t}) * 56px))`,
                }}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleChoice(choice.id)}
                  className={`group flex h-full min-h-[148px] w-full cursor-pointer flex-col justify-between gap-6 rounded-[28px] p-6 text-left transition duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${isSelected
                      ? "bg-[#8B5CF6]/20 ring-1 ring-inset ring-[#A78BFA]"
                      : "bg-white/[0.04] hover:bg-white/[0.08]"
                    }`}
                >
                  <span className="flex w-full items-start justify-between">
                    <span
                      className={`transition duration-300 group-hover:scale-110 ${isSelected ? "text-[#E9D5FF]" : "text-[#78EEFF]"
                        }`}
                    >
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-6 w-6 items-center justify-center rounded-full transition duration-300 ${isSelected
                          ? "scale-100 bg-[#8B5CF6] text-white"
                          : "scale-90 border border-white/20 text-transparent"
                        }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </span>
                  <span className="text-lg font-medium leading-snug tracking-[-0.02em] text-[#F7FAFF]">
                    {choice.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Stays within reach while the tiles are on screen */}
        <div className="pointer-events-none sticky bottom-5 z-10 mt-10 flex justify-center">
          <div className="pointer-events-auto flex flex-col items-center gap-2 rounded-full sm:flex-row">
            <button
              type="button"
              onClick={handleContinue}
              className={`${BTN_PRIMARY} cursor-pointer shadow-[0_8px_32px_rgba(2,11,28,0.6)]`}
            >
              <span>Explore My Solutions</span>
              {selected.length > 0 && (
                <span className="rounded-full bg-[#020B1C]/15 px-2.5 py-0.5 text-xs font-semibold text-[#020B1C]">
                  {selected.length}
                </span>
              )}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {selected.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelected([]);
                  try {
                    window.sessionStorage.removeItem(SITUATION_STORAGE_KEY);
                  } catch {
                    // ignore
                  }
                }}
                className="cursor-pointer rounded-full bg-[#020B1C]/90 px-4 py-2 text-xs font-medium text-[#A7B8CC] hover:text-[#F7FAFF]"
              >
                Clear selection
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}