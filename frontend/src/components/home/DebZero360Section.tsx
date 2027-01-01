"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  Mail,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import {
  BTN_GHOST,
  BTN_PRIMARY,
  CONTAINER,
  FloatCard,
  HAIR,
  PANEL_BG,
} from "./sectionPrimitives";
import { Reveal } from "./ScrollFx";

interface DemoPayment {
  id: string;
  day: number;
  dateLabel: string;
  title: string;
  amount: number;
}

const INITIAL_LIABILITIES = 85450;
const MONTHLY_COMMITMENTS = 4850;
const TOTAL_PAYMENTS = 8;
const INITIAL_COMPLETED = 6;

const UPCOMING_SCHEDULE: DemoPayment[] = [
  {
    id: "jan-05",
    day: 5,
    dateLabel: "05 January",
    title: "Credit Card Installment Plan",
    amount: 1250,
  },
  {
    id: "jan-18",
    day: 18,
    dateLabel: "18 January",
    title: "Personal Finance EMI",
    amount: 1100,
  },
];

const HEADLINE = ["Every payment.", "Every commitment.", "One place."];
// 1 January 2027 is a Friday (0 = Sunday)
const FIRST_WEEKDAY = 5;
const CALENDAR_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const PAID_HISTORY_DAYS = [1, 2, 3, 4];

const INCLUDED_FEATURES = [
  "Smart payment tracking",
  "WhatsApp reminders",
  "Email notifications",
  "Complete monthly overview",
];

function formatAed(n: number): string {
  return `AED ${n.toLocaleString("en-US")}`;
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Writes scroll progress to CSS variables, so scrolling never re-renders React. */
function useScrollVars() {
  const headlineRef = React.useRef<HTMLHeadingElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const headline = headlineRef.current;
      const stage = stageRef.current;
      if (headline) {
        const { top } = headline.getBoundingClientRect();
        headline.style.setProperty("--read", String(clamp((vh * 0.9 - top) / (vh * 0.45))));
      }
      if (stage) {
        const { top } = stage.getBoundingClientRect();
        stage.style.setProperty("--enter", String(clamp((vh - top) / (vh * 0.7))));
      }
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

  return { headlineRef, stageRef };
}

/** Counts smoothly from the old figure to the new one. */
function useTween(target: number) {
  const [value, setValue] = React.useState(target);
  const current = React.useRef(target);

  React.useEffect(() => {
    const from = current.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const t = still ? 1 : clamp((now - start) / 600);
      current.current = Math.round(from + (target - from) * (1 - (1 - t) ** 3));
      setValue(current.current);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

export function DebZero360Section({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [paidExtraCount, setPaidExtraCount] = React.useState(0);
  const [remindersActive, setRemindersActive] = React.useState(true);
  const [selectedDay, setSelectedDay] = React.useState<number>(5);
  const [simulatedAlert, setSimulatedAlert] = React.useState<{
    channel: "WhatsApp" | "Email";
    text: string;
  } | null>(null);
  const [customerTier, setCustomerTier] = React.useState<"new" | "existing">(
    "new"
  );

  const completedCount = INITIAL_COMPLETED + paidExtraCount;
  const upcomingCount = Math.max(0, UPCOMING_SCHEDULE.length - paidExtraCount);
  const paidExtraAmount = UPCOMING_SCHEDULE.slice(0, paidExtraCount).reduce(
    (sum, item) => sum + item.amount,
    0
  );
  const remainingLiabilities = INITIAL_LIABILITIES - paidExtraAmount;
  const nextPayment = UPCOMING_SCHEDULE[paidExtraCount] || null;
  const progressPct = Math.round((completedCount / TOTAL_PAYMENTS) * 100);
  const shownLiabilities = useTween(remainingLiabilities);
  const { headlineRef, stageRef } = useScrollVars();

  const figures = [
    { label: "Total outstanding liabilities", value: formatAed(shownLiabilities), tone: "text-[#07162D]" },
    { label: "Monthly commitments", value: formatAed(MONTHLY_COMMITMENTS), tone: "text-[#07162D]" },
    { label: "Payments completed", value: `${completedCount} of ${TOTAL_PAYMENTS}`, tone: "text-[#0B5FBF]" },
    { label: "Upcoming payments", value: String(upcomingCount), tone: "text-[#6D28D9]" },
  ];

  function handleMarkNextPaid() {
    if (paidExtraCount >= UPCOMING_SCHEDULE.length) return;
    const nextIdx = paidExtraCount + 1;
    setPaidExtraCount(nextIdx);
    const following = UPCOMING_SCHEDULE[nextIdx];
    setSelectedDay(following ? following.day : 5);
  }

  function handleReset() {
    setPaidExtraCount(0);
    setRemindersActive(true);
    setSelectedDay(5);
    setSimulatedAlert(null);
  }

  function triggerSimulatedReminder(channel: "WhatsApp" | "Email") {
    if (!nextPayment) {
      setSimulatedAlert({
        channel,
        text: `DebZero 360° (${channel} preview): All 8 sample payments for January are marked complete. Next cycle opens 05 February.`,
      });
      return;
    }
    setSimulatedAlert({
      channel,
      text: `DebZero 360° (${channel} preview): Reminder — ${nextPayment.title} (${formatAed(
        nextPayment.amount
      )}) is due on ${nextPayment.dateLabel}.`,
    });
  }

  const trialHref =
    customerTier === "existing"
      ? "/portal/payments?startTrial=1&tier=existing"
      : "/portal/payments?startTrial=1&tier=new";

  return (
    <section
      id="debzero-360"
      aria-labelledby="debzero-360-heading"
      className="relative scroll-mt-24 bg-[#020B1C] py-20 lg:py-32"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-medium text-[#78EEFF]">Meet DebZero 360°</p>
          <h2
            ref={headlineRef}
            id="debzero-360-heading"
            className="mt-4 font-display text-[clamp(2.25rem,6vw,4.75rem)] font-medium leading-[1.05] tracking-[-0.045em] text-[#F7FAFF]"
          >
            {HEADLINE.map((line, i) => (
              <span
                key={line}
                className="block"
                style={{ opacity: `clamp(0.16, calc(var(--read, 1) * 3 - ${i}), 1)` }}
              >
                {line}
              </span>
            ))}
          </h2>
          <Reveal>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A7B8CC] sm:text-lg">
              Stay on top of your financial commitments with smart payment
              tracking, timely reminders and a complete overview of your monthly
              obligations.
            </p>
          </Reveal>
        </div>

        {/* Dashboard tilts up and settles flat as it scrolls into view */}
        <div ref={stageRef} className="mx-auto mt-14 max-w-5xl [perspective:1400px]">
          <div
            className={`origin-top rounded-[36px] border ${HAIR} p-3 sm:p-5`}
            style={{
              ...PANEL_BG,
              transform:
                "rotateX(calc((1 - var(--enter, 1)) * 18deg)) scale(calc(0.9 + 0.1 * var(--enter, 1)))",
            }}
          >
            <FloatCard className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#07162D]">
                    Interactive demo • Sample data
                  </p>
                  <p className="mt-0.5 text-xs text-[#5B6B80]">
                    Separate from real customer accounts, payments, and outbound messages.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setRemindersActive((v) => !v)}
                    aria-pressed={remindersActive}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${remindersActive
                        ? "bg-[#34A56B]/15 text-[#1F7A4D]"
                        : "bg-[#07162D]/10 text-[#5B6B80]"
                      }`}
                  >
                    <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                    Payment reminders: {remindersActive ? "Active" : "Paused"}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-[#5B6B80] transition-colors hover:bg-[#07162D]/5 hover:text-[#07162D]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset Demo
                  </button>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-y-5 border-y border-[#07162D]/10 py-6 md:grid-cols-4">
                {figures.map((f) => (
                  <div key={f.label} className="pr-3">
                    <dt className="text-xs text-[#5B6B80]">{f.label}</dt>
                    <dd className={`mt-1 font-display text-xl font-semibold tabular-nums tracking-[-0.03em] sm:text-[26px] ${f.tone}`}>
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 grid gap-8 md:grid-cols-2 md:gap-12">
                <div className="flex flex-col">
                  <p className="text-sm text-[#5B6B80]">
                    Next payment · Due: {nextPayment ? nextPayment.dateLabel : "05 February"}
                  </p>
                  <p className="mt-2 font-display text-5xl font-semibold tracking-[-0.045em] text-[#07162D]">
                    {nextPayment ? formatAed(nextPayment.amount) : "AED 0"}
                  </p>
                  <p className="mt-1.5 text-sm text-[#5B6B80]">
                    {nextPayment ? nextPayment.title : "All January sample commitments marked paid."}
                  </p>
                  <button
                    type="button"
                    onClick={handleMarkNextPaid}
                    disabled={!nextPayment}
                    className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#07162D] px-5 text-sm font-medium text-[#F7FAFF] transition hover:bg-[#0B2D5C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                    {nextPayment ? `Mark ${nextPayment.dateLabel} Paid` : "All January Payments Paid"}
                  </button>

                  <div className="mt-auto pt-7">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-[#07162D]">Monthly Progress</span>
                      <span className="font-semibold tabular-nums text-[#0B5FBF]">
                        {completedCount}/{TOTAL_PAYMENTS} ({progressPct}%)
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#E3EAF3]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] transition-[width] duration-700 motion-reduce:transition-none"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-[#07162D]">
                    <CalendarDays className="h-4 w-4 text-[#0B5FBF]" aria-hidden="true" />
                    January Schedule
                  </p>
                  <div className="mt-2.5 grid grid-cols-7 gap-1 text-center text-[11px]">
                    {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                      <span key={i} className="pb-1 font-mono text-[10px] text-[#5B6B80]">
                        {d}
                      </span>
                    ))}
                    {Array.from({ length: FIRST_WEEKDAY }, (_, i) => (
                      <span key={`blank-${i}`} aria-hidden="true" />
                    ))}
                    {CALENDAR_DAYS.map((day) => {
                      const scheduledIdx = UPCOMING_SCHEDULE.findIndex(
                        (s) => s.day === day
                      );
                      const isScheduled = scheduledIdx !== -1;
                      const isPaidSchedule =
                        isScheduled && scheduledIdx < paidExtraCount;
                      const isNextDue =
                        isScheduled && scheduledIdx === paidExtraCount;
                      const isPaidHistory = PAID_HISTORY_DAYS.includes(day);
                      const isSelected = selectedDay === day;

                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          aria-label={`January ${day}${isNextDue
                              ? ", next payment due"
                              : isPaidSchedule || isPaidHistory
                                ? ", paid"
                                : ""
                            }`}
                          className={`flex h-9 cursor-pointer items-center justify-center rounded-full text-[11px] font-medium transition-colors ${isNextDue
                              ? "bg-[#7C3AED] font-semibold text-white"
                              : isPaidSchedule || isPaidHistory
                                ? "bg-[#34A56B]/18 text-[#1F7A4D]"
                                : isScheduled
                                  ? "bg-[#168BFF]/18 text-[#0B5FBF]"
                                  : isSelected
                                    ? "bg-[#07162D] text-white"
                                    : "text-[#334155] hover:bg-[#E3EAF3]"
                            }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-2.5 text-[11px] text-[#5B6B80]">
                    {selectedDay === 5
                      ? paidExtraCount >= 1
                        ? "05 January: Credit Card Installment (AED 1,250) — Paid."
                        : "05 January: Credit Card Installment (AED 1,250) — Next due."
                      : selectedDay === 18
                        ? paidExtraCount >= 2
                          ? "18 January: Personal Finance EMI (AED 1,100) — Paid."
                          : "18 January: Personal Finance EMI (AED 1,100) — Upcoming."
                        : `January ${String(selectedDay).padStart(2, "0")}: No pending due date in sample schedule.`}
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-[#07162D]/10 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#07162D]">
                    Simulated Reminders
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => triggerSimulatedReminder("WhatsApp")}
                      className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full bg-[#34A56B]/15 px-3 text-xs font-medium text-[#1F7A4D] hover:bg-[#34A56B]/25"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerSimulatedReminder("Email")}
                      className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full bg-[#168BFF]/15 px-3 text-xs font-medium text-[#0B5FBF] hover:bg-[#168BFF]/25"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Email Preview
                    </button>
                  </div>
                </div>

                {simulatedAlert && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-2.5 rounded-lg border border-[#07162D]/10 bg-white px-3 py-2 text-xs text-[#07162D]"
                  >
                    <span className="font-semibold text-[#6D28D9]">
                      Simulated {simulatedAlert.channel} preview (no outbound message sent):{" "}
                    </span>
                    {simulatedAlert.text}
                  </div>
                )}
              </div>
            </FloatCard>
          </div>
        </div>

        {/* Plan and pricing */}
        <div className="mx-auto mt-20 grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-sm font-medium text-[#78EEFF]">Personal Plan</p>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="font-display text-[clamp(2.75rem,5vw,4rem)] font-medium tracking-[-0.045em] text-[#F7FAFF]">
                AED 19.99
              </span>
              <span className="text-base text-[#A7B8CC]">/ month</span>
            </p>
            <ul className="mt-7 space-y-3">
              {INCLUDED_FEATURES.map((feat) => (
                <li key={feat} className="flex items-center gap-3 text-base text-[#D2E2F5]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF]" aria-hidden="true" />
                  {feat}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            {/* Applicable benefit shown BEFORE activation */}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#A7B8CC]">
                Select your eligibility before activation
              </p>
              <div className="mt-2.5 grid gap-2">
                <button
                  type="button"
                  aria-pressed={customerTier === "new"}
                  onClick={() => setCustomerTier("new")}
                  className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-colors ${customerTier === "new"
                      ? "border-[#00D9FF] bg-[#00D9FF]/12"
                      : "border-[#64BEFF]/20 bg-[#020B1C]/60 hover:border-[#64BEFF]/40"
                    }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#F7FAFF]">
                      New customers
                    </span>
                    <span className="rounded-full bg-[#00D9FF]/18 px-2.5 py-0.5 text-xs font-medium text-[#78EEFF]">
                      30-day free trial
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  aria-pressed={customerTier === "existing"}
                  onClick={() => setCustomerTier("existing")}
                  className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-colors ${customerTier === "existing"
                      ? "border-[#A78BFA] bg-[#8B5CF6]/16"
                      : "border-[#64BEFF]/20 bg-[#020B1C]/60 hover:border-[#A78BFA]/45"
                    }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#F7FAFF]">
                      Existing DebZero advisory customers
                    </span>
                    <span className="rounded-full bg-[#8B5CF6]/20 px-2.5 py-0.5 text-xs font-medium text-[#E9D5FF]">
                      3 months complimentary
                    </span>
                  </div>
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <Link href={trialHref} className={`${BTN_PRIMARY} w-full`}>
                {customerTier === "existing"
                  ? "Start My 3 Months Complimentary"
                  : "Start My 30-Day Free Trial"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {!standalone ? (
                <Link href="/debzero-360" className={`${BTN_GHOST} w-full`}>
                  Explore DebZero 360°
                </Link>
              ) : (
                <Link href="/free-assessment" className={`${BTN_GHOST} w-full`}>
                  Get My Free Assessment
                </Link>
              )}
            </div>
            <div className="mt-6 text-xs leading-relaxed text-[#A7B8CC]">
              <p className="flex items-center gap-1.5 font-medium text-[#F7FAFF]">
                <ShieldCheck className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                Start without a card · Explicit opt-in required
              </p>
              <p className="mt-1.5">
                Saving a payment method alone never authorises a charge. We
                send expiry reminders, suspend premium access without charging
                if you haven&apos;t subscribed, and provide cancellation in
                your customer dashboard.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}