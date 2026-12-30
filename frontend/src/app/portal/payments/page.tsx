"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  CreditCard,
  Info,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  AppBadge,
  AppCard,
  usePortalTheme,
} from "@/components/portal/PortalThemeContext";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

type SubStatus =
  | "not_started"
  | "trial_active"
  | "active_subscribed"
  | "suspended_expired"
  | "cancelled";

type TierType = "new" | "existing";

interface SavedMethod {
  brand: string;
  last4: string;
  expiry: string;
}

interface SubState {
  status: SubStatus;
  tier: TierType;
  startedAt: string | null;
  trialEndsAt: string | null;
  savedMethod: SavedMethod | null;
  autoRenewOptIn: boolean;
  expiryReminderSent: boolean;
  chargesAuthorised: number;
}

const STORAGE_KEY = "debzero_360_subscription_test_state";

const DEFAULT_STATE: SubState = {
  status: "not_started",
  tier: "new",
  startedAt: null,
  trialEndsAt: null,
  savedMethod: null,
  autoRenewOptIn: false,
  expiryReminderSent: false,
  chargesAuthorised: 0,
};

function computeEndDate(tier: TierType): string {
  const days = tier === "existing" ? 90 : 30;
  const d = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function SubscriptionManagerInner() {
  const searchParams = useSearchParams();
  const { pushToast } = useToast();
  const { theme } = usePortalTheme();
  const isLight = theme === "light";

  const [state, setState] = React.useState<SubState>(DEFAULT_STATE);
  const [selectedTier, setSelectedTier] = React.useState<TierType>("new");
  const [cardLast4, setCardLast4] = React.useState("");
  const [cardExpiry, setCardExpiry] = React.useState("");
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SubState;
        setState(parsed);
        setSelectedTier(parsed.tier || "new");
      }
    } catch {
      // ignore
    }
    const tierParam = searchParams.get("tier");
    if (tierParam === "existing" || tierParam === "new") {
      setSelectedTier(tierParam);
    }
    setHydrated(true);
  }, [searchParams]);

  function updateState(next: SubState) {
    setState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function startTrialWithoutCard() {
    const endDate = computeEndDate(selectedTier);
    const next: SubState = {
      ...DEFAULT_STATE,
      status: "trial_active",
      tier: selectedTier,
      startedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      trialEndsAt: endDate,
    };
    updateState(next);
    pushToast({
      tone: "success",
      title:
        selectedTier === "existing"
          ? "3-month complimentary DebZero 360° activated"
          : "30-day DebZero 360° free trial activated",
      description: `Started without a card. Active through ${endDate}.`,
    });
  }

  function handleSavePaymentMethod(e: React.FormEvent) {
    e.preventDefault();
    const digits = cardLast4.replace(/\D/g, "");
    if (digits.length < 4) {
      pushToast({
        tone: "error",
        title: "Enter last 4 test digits",
        description: "Provide 4 digits (e.g., 4242) to save a test payment method.",
      });
      return;
    }
    const last4 = digits.slice(-4);
    const expiry = cardExpiry.trim() || "09/29";
    updateState({
      ...state,
      savedMethod: { brand: "Visa (Test)", last4, expiry },
      autoRenewOptIn: false,
    });
    setCardLast4("");
    setCardExpiry("");
    pushToast({
      tone: "info",
      title: "Payment method saved — no charge authorised",
      description:
        "Automatic renewal remains OFF until you explicitly opt in below.",
    });
  }

  function removePaymentMethod() {
    updateState({
      ...state,
      savedMethod: null,
      autoRenewOptIn: false,
    });
    pushToast({
      tone: "info",
      title: "Payment method removed",
      description: "Automatic renewal has also been disabled.",
    });
  }

  function toggleAutoRenew(checked: boolean) {
    if (checked && !state.savedMethod) {
      pushToast({
        tone: "error",
        title: "Add a payment method first",
        description: "Save a payment method before opting into automatic renewal.",
      });
      return;
    }
    updateState({
      ...state,
      autoRenewOptIn: checked,
    });
    pushToast({
      tone: "success",
      title: checked
        ? "Explicit opt-in recorded for AED 19.99/month"
        : "Automatic renewal turned off",
      description: checked
        ? "Your subscription will renew after the trial unless cancelled."
        : "Your account will not be charged at trial expiry.",
    });
  }

  function sendExpiryReminderTest() {
    updateState({ ...state, expiryReminderSent: true });
    pushToast({
      tone: "info",
      title: "Expiry reminder simulated",
      description:
        "In production, WhatsApp and email reminders notify you ahead of trial expiry.",
    });
  }

  function simulateTrialExpiry() {
    if (state.autoRenewOptIn && state.savedMethod) {
      updateState({
        ...state,
        status: "active_subscribed",
        chargesAuthorised: state.chargesAuthorised + 19.99,
      });
      pushToast({
        tone: "success",
        title: "Renewed with explicit consent (Test)",
        description: "Personal Plan renewed at AED 19.99/month.",
      });
    } else {
      updateState({
        ...state,
        status: "suspended_expired",
      });
      pushToast({
        tone: "info",
        title: "Trial expired — AED 0.00 charged",
        description:
          "Premium DebZero 360° access is suspended without charging because automatic renewal was not opted in.",
      });
    }
  }

  function cancelSubscription() {
    updateState({
      ...state,
      status: "cancelled",
      autoRenewOptIn: false,
    });
    pushToast({
      tone: "success",
      title: "Subscription cancelled",
      description: "Automatic renewal is OFF and no further charges will occur.",
    });
  }

  if (!hydrated) return null;

  const statusBadge =
    state.status === "trial_active"
      ? { tone: "accent" as const, label: "Free Trial Active" }
      : state.status === "active_subscribed"
      ? { tone: "emerald" as const, label: "Active — AED 19.99/mo" }
      : state.status === "suspended_expired"
      ? { tone: "amber" as const, label: "Expired — Suspended (AED 0 Charged)" }
      : state.status === "cancelled"
      ? { tone: "slate" as const, label: "Cancelled — Renewal Off" }
      : { tone: "purple" as const, label: "Not Started" };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-[var(--app-text)] sm:text-2xl">
            DebZero 360° &amp; Billing
          </h1>
          <p className="mt-0.5 text-xs text-[var(--app-text-muted)] sm:text-sm">
            Manage your flexible trial, payment method, renewal opt-in, and
            cancellation status.
          </p>
        </div>
        <AppBadge tone={statusBadge.tone}>{statusBadge.label}</AppBadge>
      </div>

      {/* Honest test notice */}
      <AppCard elevated className="p-5">
        <div className="flex items-start gap-3.5">
          <span
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl",
              isLight
                ? "bg-sky-50 text-sky-600"
                : "bg-[#00D9FF]/15 text-[#78EEFF]"
            )}
          >
            <Info className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-sm font-bold text-[var(--app-text)] sm:text-base">
              DebZero 360° Personal Plan — AED 19.99/month (Test Environment)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--app-text-muted)] sm:text-sm">
              Start without a card. Saving a payment method alone never
              authorises a charge—explicit opt-in is required for automatic
              renewal. Advisory service fees are separate and always agreed in
              writing during consultation.
            </p>
          </div>
        </div>
      </AppCard>

      {/* Summary KPIs */}
      <div className="grid gap-3 sm:grid-cols-3">
        <AppCard className="p-4 sm:p-5">
          <div className="flex items-center justify-between text-[var(--app-text-muted)]">
            <span className="text-xs font-medium">Renewal Status</span>
            <ShieldCheck className="h-4 w-4 text-[var(--app-accent)]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-base font-bold text-[var(--app-text)] sm:text-lg">
            {state.autoRenewOptIn ? "Auto-Renewal ON" : "Auto-Renewal OFF"}
          </p>
          <p className="mt-0.5 text-xs text-[var(--app-text-soft)]">
            {state.trialEndsAt
              ? `Trial ends: ${state.trialEndsAt}`
              : "No active trial yet"}
          </p>
        </AppCard>

        <AppCard className="p-4 sm:p-5">
          <div className="flex items-center justify-between text-[var(--app-text-muted)]">
            <span className="text-xs font-medium">Saved Payment Method</span>
            <CreditCard className="h-4 w-4 text-[var(--app-accent)]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-base font-bold text-[var(--app-text)] sm:text-lg">
            {state.savedMethod
              ? `${state.savedMethod.brand} •••• ${state.savedMethod.last4}`
              : "None (Not Required)"}
          </p>
          <p className="mt-0.5 text-xs text-[var(--app-text-soft)]">
            {state.savedMethod
              ? state.autoRenewOptIn
                ? "Explicitly authorised for monthly renewal"
                : "Saved without renewal authorisation"
              : "Start without a card"}
          </p>
        </AppCard>

        <AppCard className="p-4 sm:p-5">
          <div className="flex items-center justify-between text-[var(--app-text-muted)]">
            <span className="text-xs font-medium">Total Billed (Test)</span>
            <Sparkles className="h-4 w-4 text-[var(--app-accent)]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-base font-bold tabular-nums text-[var(--app-text)] sm:text-lg">
            AED {state.chargesAuthorised.toFixed(2)}
          </p>
          <p className="mt-0.5 text-xs text-[var(--app-text-soft)]">
            {state.expiryReminderSent
              ? "Expiry reminder logged"
              : "Expiry reminders enabled"}
          </p>
        </AppCard>
      </div>

      {/* Step 1: Trial Tier & No-Card Activation */}
      <AppCard className="p-5 sm:p-6">
        <h2 className="font-display text-base font-bold text-[var(--app-text)] sm:text-lg">
          1. Applicable Benefit &amp; Trial Activation
        </h2>
        <p className="mt-1 text-xs text-[var(--app-text-muted)] sm:text-sm">
          Review your benefit before activation. Both offers include payment
          tracking, WhatsApp reminders, email notifications, and a monthly
          overview.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setSelectedTier("new")}
            aria-pressed={selectedTier === "new"}
            className={cn(
              "cursor-pointer rounded-2xl border p-4 text-left transition-all",
              selectedTier === "new"
                ? "border-[var(--app-accent)] bg-[var(--app-accent-soft)]"
                : "border-[var(--app-border)] bg-[var(--app-surface-2)]/50"
            )}
          >
            <p className="text-xs font-semibold text-[var(--app-text-muted)]">
              New Customers
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[var(--app-accent)]">
              30-day free trial
            </p>
            <p className="mt-1 text-xs text-[var(--app-text-soft)]">
              Then AED 19.99/month only if you opt in.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedTier("existing")}
            aria-pressed={selectedTier === "existing"}
            className={cn(
              "cursor-pointer rounded-2xl border p-4 text-left transition-all",
              selectedTier === "existing"
                ? isLight
                  ? "border-violet-400 bg-violet-50"
                  : "border-[#A78BFA] bg-[#8B5CF6]/18"
                : "border-[var(--app-border)] bg-[var(--app-surface-2)]/50"
            )}
          >
            <p className="text-xs font-semibold text-[var(--app-text-muted)]">
              Existing DebZero Advisory Customers
            </p>
            <p
              className={cn(
                "mt-1 font-display text-lg font-bold",
                isLight ? "text-violet-700" : "text-[#E9D5FF]"
              )}
            >
              3 months complimentary
            </p>
            <p className="mt-1 text-xs text-[var(--app-text-soft)]">
              Then AED 19.99/month only if you opt in.
            </p>
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={startTrialWithoutCard}
            className={cn(
              "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all active:scale-95",
              isLight
                ? "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                : "bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]"
            )}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {selectedTier === "existing"
              ? "Activate 3 Months Complimentary (No Card)"
              : "Start My 30-Day Free Trial (No Card)"}
          </button>

          {(state.status === "trial_active" ||
            state.status === "active_subscribed") && (
            <button
              type="button"
              onClick={cancelSubscription}
              className={cn(
                "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-5 text-sm font-semibold",
                isLight
                  ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                  : "border-rose-400/40 bg-rose-500/12 text-rose-200 hover:bg-rose-500/20"
              )}
            >
              Cancel Subscription
            </button>
          )}
        </div>
      </AppCard>

      {/* Step 2 & 3 */}
      <div className="grid gap-5 lg:grid-cols-2">
        <AppCard className="p-5 sm:p-6">
          <h2 className="font-display text-base font-bold text-[var(--app-text)] sm:text-lg">
            2. Optional Payment Method (Test)
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--app-text-muted)]">
            You may add a payment method during your trial. Saving a card alone
            will NEVER authorise a charge.
          </p>

          {state.savedMethod ? (
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)] p-4">
              <div>
                <p className="text-sm font-semibold text-[var(--app-text)]">
                  {state.savedMethod.brand} ending in {state.savedMethod.last4}
                </p>
                <p className="text-xs text-[var(--app-text-soft)]">
                  Expires {state.savedMethod.expiry}
                </p>
              </div>
              <button
                type="button"
                onClick={removePaymentMethod}
                aria-label="Remove saved payment method"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300/60 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/10"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove
              </button>
            </div>
          ) : (
            <form onSubmit={handleSavePaymentMethod} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="test-card-last4"
                    className="block text-xs font-medium text-[var(--app-text-muted)]"
                  >
                    Test Card Last 4 Digits
                  </label>
                  <input
                    id="test-card-last4"
                    type="text"
                    maxLength={4}
                    value={cardLast4}
                    onChange={(e) => setCardLast4(e.target.value)}
                    placeholder="4242"
                    className="portal-input mt-1.5 min-h-[42px] w-full px-3 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="test-card-exp"
                    className="block text-xs font-medium text-[var(--app-text-muted)]"
                  >
                    Expiry (MM/YY)
                  </label>
                  <input
                    id="test-card-exp"
                    type="text"
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="09/29"
                    className="portal-input mt-1.5 min-h-[42px] w-full px-3 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[var(--app-border-strong)] bg-[var(--app-surface-2)] px-5 text-xs font-semibold text-[var(--app-text)] hover:border-[var(--app-accent)]"
              >
                Save Payment Method (No Charge)
              </button>
            </form>
          )}

          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] p-3.5 text-xs leading-relaxed text-[var(--app-text)]">
            <input
              type="checkbox"
              checked={state.autoRenewOptIn}
              onChange={(e) => toggleAutoRenew(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded accent-sky-600"
            />
            <span>
              <strong>Explicit opt-in for automatic renewal:</strong> I authorise
              DebZero to renew my DebZero 360° Personal Plan at AED 19.99/month
              after my trial ends. I can cancel anytime from this dashboard.
            </span>
          </label>
        </AppCard>

        <AppCard className="p-5 sm:p-6">
          <h2 className="font-display text-base font-bold text-[var(--app-text)] sm:text-lg">
            3. Expiry Reminder &amp; Non-Charge Safeguard Test
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--app-text-muted)]">
            Test how expiry reminders and trial expiration behave in this
            preview environment before live billing is enabled.
          </p>

          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={sendExpiryReminderTest}
              className="flex min-h-[46px] w-full cursor-pointer items-center justify-between rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)]/70 px-4 text-xs font-semibold text-[var(--app-text)] hover:border-[var(--app-accent-border)]"
            >
              <span className="inline-flex items-center gap-2">
                <Bell className="h-4 w-4 text-[var(--app-accent)]" aria-hidden="true" />
                Simulate Expiry Reminder Notification
              </span>
              <span className="text-[var(--app-accent)]">
                {state.expiryReminderSent ? "Sent" : "Run"}
              </span>
            </button>

            <button
              type="button"
              onClick={simulateTrialExpiry}
              className="flex min-h-[46px] w-full cursor-pointer items-center justify-between rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)]/70 px-4 text-xs font-semibold text-[var(--app-text)] hover:border-[var(--app-accent-border)]"
            >
              <span className="inline-flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-[var(--app-accent)]" aria-hidden="true" />
                Simulate Trial Expiry Now
              </span>
              <span className="text-[var(--app-accent)]">Test Outcome</span>
            </button>
          </div>

          <div className="mt-4 rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)]/55 p-3.5 text-xs leading-relaxed text-[var(--app-text-muted)]">
            {state.status === "suspended_expired" ? (
              <p className={isLight ? "text-amber-800" : "text-amber-200"}>
                <strong>Verified:</strong> Trial expired without explicit renewal
                opt-in. Premium access is suspended and{" "}
                <strong>AED 0.00</strong> was charged.
              </p>
            ) : state.status === "active_subscribed" ? (
              <p className={isLight ? "text-emerald-700" : "text-emerald-300"}>
                <strong>Verified:</strong> Explicit renewal opt-in was active,
                so the Personal Plan renewed at AED 19.99/month. You can cancel
                above at any time.
              </p>
            ) : state.status === "cancelled" ? (
              <p className="text-[var(--app-text)]">
                <strong>Verified:</strong> Subscription cancelled. Automatic
                renewal is OFF and updated status is shown above.
              </p>
            ) : (
              <p>
                Tip: Activate a trial with no card, optionally save a card
                WITHOUT checking opt-in, then click{" "}
                <strong className="text-[var(--app-text)]">
                  Simulate Trial Expiry Now
                </strong>{" "}
                to confirm zero charges occur.
              </p>
            )}
          </div>
        </AppCard>
      </div>
    </div>
  );
}

export default function PortalPaymentsPage() {
  return (
    <React.Suspense
      fallback={
        <div className="rounded-3xl border border-[var(--app-border)] bg-[var(--app-surface)] p-8 text-center text-sm text-[var(--app-text-muted)]">
          Loading DebZero 360° subscription settings...
        </div>
      }
    >
      <SubscriptionManagerInner />
    </React.Suspense>
  );
}
