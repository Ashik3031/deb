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
import { BTN_PRIMARY, CONTAINER, HAIR } from "./sectionPrimitives";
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
      className="relative bg-[#07162D] py-16 lg:py-24"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="situation-finder-heading"
              className="font-display text-[clamp(1.75rem,2.8vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]"
            >
              What brings you here today?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#A7B8CC] sm:text-base">
              Select the challenges you&apos;re facing, and let us help you
              explore your options.
            </p>
          </div>
        </Reveal>

        {/* 9 selectable cards matching ChallengeSection glass DNA + purple highlight when selected */}
        <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {SITUATION_CHOICES.map((choice) => {
            const Icon = ICONS[choice.iconKey];
            const isSelected = selected.includes(choice.id);

            return (
              <button
                key={choice.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleChoice(choice.id)}
                className={`group relative flex min-h-[82px] cursor-pointer items-center gap-3.5 rounded-[22px] border p-4.5 text-left backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                  isSelected
                    ? "border-[#A78BFA] bg-[#8B5CF6]/18 shadow-[0_0_28px_rgba(139,92,246,0.22),inset_0_1px_0_rgba(233,213,255,0.22)]"
                    : `${HAIR} bg-[#64BEFF]/[0.04] shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] hover:-translate-y-0.5 hover:border-[#A78BFA]/45`
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? "border-[#C4B5FD]/70 bg-[#8B5CF6]/25 text-[#E9D5FF]"
                      : "border-[#64BEFF]/25 bg-[#020B1C]/60 text-[#78EEFF]"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>

                <span className="flex-1 text-[14.5px] font-medium leading-snug text-[#F7FAFF]">
                  {choice.label}
                </span>

                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? "border-[#C4B5FD] bg-[#8B5CF6] text-white"
                      : "border-[#64BEFF]/25 bg-[#020B1C]/50 text-transparent"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleContinue}
            className={`${BTN_PRIMARY} cursor-pointer`}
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
              className="cursor-pointer rounded-full px-4 py-2 text-xs font-medium text-[#A7B8CC] hover:text-[#F7FAFF]"
            >
              Clear selection
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
