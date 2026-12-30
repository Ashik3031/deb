"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Send, ShieldCheck } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { COMMITMENT_BANDS, CORE_SERVICES, UAE_EMIRATES } from "@/lib/content";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/ToastProvider";
import {
  AppCard,
  usePortalTheme,
} from "@/components/portal/PortalThemeContext";
import { cn } from "@/lib/utils";

const SERVICE_OPTIONS = [
  ...CORE_SERVICES.map((s) => ({ slug: s.slug, label: s.title })),
  { slug: "general-assessment", label: "Comprehensive Financial Assessment" },
];

function NewRequestFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { pushToast } = useToast();
  const { theme } = usePortalTheme();
  const isLight = theme === "light";

  const initialSlug = searchParams.get("service");
  const validInitialSlug = SERVICE_OPTIONS.some((o) => o.slug === initialSlug)
    ? initialSlug!
    : SERVICE_OPTIONS[0].slug;

  const [serviceSlug, setServiceSlug] = React.useState(validInitialSlug);
  const [emirate, setEmirate] = React.useState(user?.emirate || "Dubai");
  const [commitmentBand, setCommitmentBand] = React.useState(
    COMMITMENT_BANDS[1]
  );
  const [preferredContactMethod, setPreferredContactMethod] = React.useState<
    "Email" | "Phone" | "Secure Portal"
  >("Secure Portal");
  const [summary, setSummary] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.createCase({
        serviceSlug,
        emirate,
        commitmentBand,
        preferredContactMethod,
        summary,
      });
      pushToast({
        tone: "success",
        title: `Request ${res.case.caseReference} submitted`,
        description: "Your case is now active in Stage 1 (Assess Your Case).",
      });
      router.push(`/portal/requests/${res.case.id}`);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to submit advisory request right now."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-5">
      <Link
        href="/portal/requests"
        className="hidden items-center gap-1.5 text-sm font-medium text-[var(--app-text-muted)] hover:text-[var(--app-accent)] lg:inline-flex"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to My Cases
      </Link>

      <div>
        <h1 className="font-display text-xl font-bold tracking-tight text-[var(--app-text)] sm:text-2xl">
          Submit New Advisory Request
        </h1>
        <p className="mt-1 text-xs text-[var(--app-text-muted)] sm:text-sm">
          Share a concise overview of your UAE commitments to open a tracked
          5-stage case immediately.
        </p>
      </div>

      <AppCard elevated className="p-5 sm:p-7">
        <form onSubmit={handleSubmit} method="POST" className="space-y-5">
          {error && (
            <div
              role="alert"
              className={cn(
                "rounded-2xl border px-4 py-3 text-sm",
                isLight
                  ? "border-rose-200 bg-rose-50 text-rose-700"
                  : "border-rose-400/35 bg-rose-500/12 text-rose-200"
              )}
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="req-service"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--app-text-muted)]"
            >
              Advisory Service *
            </label>
            <select
              id="req-service"
              name="serviceSlug"
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
              required
              className="portal-input mt-2 w-full px-3.5 text-sm"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.slug} value={opt.slug}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="req-emirate"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--app-text-muted)]"
              >
                Emirate of Residence *
              </label>
              <select
                id="req-emirate"
                name="emirate"
                value={emirate}
                onChange={(e) => setEmirate(e.target.value)}
                required
                className="portal-input mt-2 w-full px-3.5 text-sm"
              >
                {UAE_EMIRATES.map((em) => (
                  <option key={em} value={em}>
                    {em}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="req-band"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--app-text-muted)]"
              >
                Approximate Total Commitments *
              </label>
              <select
                id="req-band"
                name="commitmentBand"
                value={commitmentBand}
                onChange={(e) => setCommitmentBand(e.target.value)}
                required
                className="portal-input mt-2 w-full px-3.5 text-sm"
              >
                {COMMITMENT_BANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--app-text-muted)]">
              Preferred Communication Channel
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {(["Secure Portal", "Email", "Phone"] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPreferredContactMethod(method)}
                  aria-pressed={preferredContactMethod === method}
                  className={cn(
                    "min-h-[44px] cursor-pointer rounded-2xl border px-3 text-xs font-semibold transition-all sm:text-sm",
                    preferredContactMethod === method
                      ? "border-[var(--app-accent)] bg-[var(--app-accent-soft)] text-[var(--app-accent)]"
                      : "border-[var(--app-border)] bg-[var(--app-surface-2)] text-[var(--app-text-muted)]"
                  )}
                >
                  {method}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="req-summary"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--app-text-muted)]"
            >
              Situation Summary *
            </label>
            <textarea
              id="req-summary"
              name="summary"
              rows={4}
              required
              minLength={15}
              maxLength={2000}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Example: Managing 3 UAE credit cards and 1 personal loan; looking for structured restructuring advice to stabilize monthly cash flow..."
              className="portal-input mt-2 w-full p-3.5 text-sm"
            />
            <p className="mt-1.5 text-xs text-[var(--app-text-soft)]">
              Do not enter banking passwords, PINs, card numbers, CVVs, or OTPs.
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)] p-3.5 text-xs text-[var(--app-text-muted)]">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--app-accent)]"
              aria-hidden="true"
            />
            <span>
              Submitting this request starts a confidential Stage 1 assessment
              with zero obligation.
            </span>
          </div>

          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <Link
              href="/portal/requests"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[var(--app-border-strong)] bg-[var(--app-surface-2)] px-6 text-sm font-semibold text-[var(--app-text)]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className={cn(
                "inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all active:scale-95 disabled:opacity-55",
                isLight
                  ? "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                  : "bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]"
              )}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {submitting ? "Submitting..." : "Submit Confidential Request"}
            </button>
          </div>
        </form>
      </AppCard>
    </div>
  );
}

export default function NewRequestPage() {
  return (
    <React.Suspense fallback={<div className="min-h-[300px]" />}>
      <NewRequestFormInner />
    </React.Suspense>
  );
}
