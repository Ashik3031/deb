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
      className="relative scroll-mt-24 bg-[#020B1C] py-16 lg:py-24"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#64BEFF]/25 bg-[#64BEFF]/[0.06] px-3.5 py-1 text-xs font-medium text-[#78EEFF]">
                  Meet DebZero 360°
                </span>
                <span className="inline-flex items-center rounded-full border border-[#A78BFA]/35 bg-[#8B5CF6]/12 px-3.5 py-1 text-xs font-medium text-[#E9D5FF]">
                  Interactive demo • Sample data
                </span>
              </div>
              <h2
                id="debzero-360-heading"
                className="mt-4 font-display text-[clamp(1.75rem,2.8vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]"
              >
                Every payment. Every commitment. One place.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A7B8CC] sm:text-base">
                Stay on top of your financial commitments with smart payment
                tracking, timely reminders and a complete overview of your
                monthly obligations.
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[42px] w-fit cursor-pointer items-center gap-2 rounded-full border border-[#64BEFF]/25 bg-[#07162D]/80 px-4 text-xs font-medium text-[#D2E2F5] transition-colors hover:border-[#00D9FF] hover:text-[#78EEFF]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Demo
            </button>
          </div>
        </Reveal>

        {/* Styled in SolutionSection & TrustSection DNA: PANEL_BG + crisp white FloatCard dashboard */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Left 7 cols: PANEL_BG wrapping white FloatCard interactive preview */}
          <div
            className={`rounded-[32px] border ${HAIR} p-5 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:p-8 lg:col-span-7`}
            style={PANEL_BG}
          >
            <FloatCard className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#07162D]/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B5FBF]">
                    Interactive demo • Sample data
                  </p>
                  <p className="mt-0.5 text-xs text-[#5B6B80]">
                    Separate from real customer accounts, payments, and outbound messages.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setRemindersActive((v) => !v)}
                  aria-pressed={remindersActive}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    remindersActive
                      ? "bg-[#34A56B]/15 text-[#1F7A4D]"
                      : "bg-[#07162D]/10 text-[#5B6B80]"
                  }`}
                >
                  <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                  Payment reminders: {remindersActive ? "Active" : "Paused"}
                </button>
              </div>

              {/* 4 Key Sample Figures */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl bg-[#F2F6FC] p-3">
                  <p className="text-[11px] text-[#5B6B80]">
                    Total outstanding liabilities
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold tabular-nums text-[#07162D]">
                    {formatAed(remainingLiabilities)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F2F6FC] p-3">
                  <p className="text-[11px] text-[#5B6B80]">
                    Monthly commitments
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold tabular-nums text-[#07162D]">
                    {formatAed(MONTHLY_COMMITMENTS)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F2F6FC] p-3">
                  <p className="text-[11px] text-[#5B6B80]">
                    Payments completed
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold tabular-nums text-[#0B5FBF]">
                    {completedCount} of {TOTAL_PAYMENTS}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F2F6FC] p-3">
                  <p className="text-[11px] text-[#5B6B80]">
                    Upcoming payments
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold tabular-nums text-[#6D28D9]">
                    {upcomingCount}
                  </p>
                </div>
              </div>

              {/* Progress + Calendar */}
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#07162D]/10 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#07162D]">
                      Monthly Progress
                    </span>
                    <span className="font-mono font-semibold text-[#0B5FBF]">
                      {completedCount}/{TOTAL_PAYMENTS} ({progressPct}%)
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E3EAF3]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] transition-[width] duration-500 motion-reduce:transition-none"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <div className="mt-4 rounded-xl bg-[#F2F6FC] p-3.5">
                    <div className="flex items-center justify-between text-xs text-[#5B6B80]">
                      <span>Next payment</span>
                      <span className="font-medium text-[#07162D]">
                        Due: {nextPayment ? nextPayment.dateLabel : "05 February"}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-xl font-semibold text-[#07162D]">
                      {nextPayment ? formatAed(nextPayment.amount) : "AED 0"}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5B6B80]">
                      {nextPayment
                        ? nextPayment.title
                        : "All January sample commitments marked paid."}
                    </p>
                    <button
                      type="button"
                      onClick={handleMarkNextPaid}
                      disabled={!nextPayment}
                      className="mt-3 inline-flex min-h-[38px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#07162D] px-4 text-xs font-medium text-[#F7FAFF] transition-colors hover:bg-[#0B2D5C] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                      {nextPayment
                        ? `Mark ${nextPayment.dateLabel} Paid`
                        : "All January Payments Paid"}
                    </button>
                  </div>
                </div>

                {/* Interactive January Calendar */}
                <div className="rounded-xl border border-[#07162D]/10 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#07162D]">
                      <CalendarDays className="h-3.5 w-3.5 text-[#0B5FBF]" aria-hidden="true" />
                      January Schedule
                    </span>
                    <span className="text-[11px] text-[#5B6B80]">Sample</span>
                  </div>

                  <div className="mt-2.5 grid grid-cols-7 gap-1 text-center text-[11px]">
                    {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                      <span key={i} className="pb-1 font-mono text-[10px] text-[#5B6B80]">
                        {d}
                      </span>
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
                          aria-label={`January ${day}${
                            isNextDue
                              ? ", next payment due"
                              : isPaidSchedule || isPaidHistory
                              ? ", paid"
                              : ""
                          }`}
                          className={`flex h-7 cursor-pointer items-center justify-center rounded-lg text-[11px] font-medium transition-colors ${
                            isNextDue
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

              {/* Simulated Reminders */}
              <div className="mt-4 rounded-xl bg-[#F2F6FC] p-3.5">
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

          {/* Right 5 cols: Trial & Flexible Subscription Details */}
          <div
            className={`flex flex-col justify-between rounded-[32px] border ${HAIR} bg-[#07162D] p-7 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:p-8 lg:col-span-5`}
          >
            <div>
              <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-[#78EEFF]">
                Personal Plan
              </p>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-medium tracking-[-0.04em] text-[#F7FAFF]">
                  AED 19.99
                </span>
                <span className="text-sm text-[#A7B8CC]">/ month</span>
              </div>

              {/* Applicable benefit shown BEFORE activation */}
              <div className="mt-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#A7B8CC]">
                  Select your eligibility before activation
                </p>
                <div className="mt-2.5 grid gap-2">
                  <button
                    type="button"
                    aria-pressed={customerTier === "new"}
                    onClick={() => setCustomerTier("new")}
                    className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-colors ${
                      customerTier === "new"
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
                    className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-colors ${
                      customerTier === "existing"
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

              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                {INCLUDED_FEATURES.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm text-[#D2E2F5]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#00D9FF]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-2xl border border-[#64BEFF]/15 bg-[#020B1C]/60 p-4 text-xs leading-relaxed text-[#A7B8CC]">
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
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <Link href={trialHref} className={`${BTN_PRIMARY} w-full`}>
                Start My 30-Day Free Trial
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
          </div>
        </div>
      </div>
    </section>
  );
}
