"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Send, ShieldCheck } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { COMMITMENT_BANDS, SERVICES, UAE_EMIRATES } from "@/lib/content";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { Field, Select, Textarea } from "@/components/ui/FormControls";

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => ({ slug: s.slug, label: s.title })),
  { slug: "general-assessment", label: "Comprehensive Financial Assessment" },
];

function NewRequestFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { pushToast } = useToast();

  const initialSlug = searchParams.get("service");
  const validInitialSlug = SERVICE_OPTIONS.some((o) => o.slug === initialSlug)
    ? initialSlug!
    : SERVICE_OPTIONS[0].slug;

  const [serviceSlug, setServiceSlug] = React.useState(validInitialSlug);
  const [emirate, setEmirate] = React.useState(user?.emirate || "Dubai");
  const [commitmentBand, setCommitmentBand] = React.useState(COMMITMENT_BANDS[1]);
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
    <div className="space-y-6 max-w-3xl">
      <Link
        href="/portal/requests"
        className="inline-flex items-center gap-1.5 text-sm text-[#A7B8CC] hover:text-[#78EEFF]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to My Cases
      </Link>

      <div>
        <h1 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
          Submit New Advisory Request
        </h1>
        <p className="mt-1 text-sm text-[#A7B8CC]">
          Share a concise overview of your financial priorities. You will receive
          a tracked case reference immediately.
        </p>
      </div>

      <GlassPanel elevated className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} method="POST" className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-400/35 bg-rose-500/12 px-4 py-3 text-sm text-rose-200"
            >
              {error}
            </div>
          )}

          <Field id="req-service" label="Advisory service" required>
            <Select
              id="req-service"
              name="serviceSlug"
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
              required
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.slug} value={opt.slug}>
                  {opt.label}
                </option>
              ))}
            </Select>
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="req-emirate" label="Emirate of residence" required>
              <Select
                id="req-emirate"
                name="emirate"
                value={emirate}
                onChange={(e) => setEmirate(e.target.value)}
                required
              >
                {UAE_EMIRATES.map((em) => (
                  <option key={em} value={em}>
                    {em}
                  </option>
                ))}
              </Select>
            </Field>

            <Field id="req-band" label="Approximate total commitments" required>
              <Select
                id="req-band"
                name="commitmentBand"
                value={commitmentBand}
                onChange={(e) => setCommitmentBand(e.target.value)}
                required
              >
                {COMMITMENT_BANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-[#F7FAFF]">
              Preferred communication channel
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {(["Secure Portal", "Email", "Phone"] as const).map((method) => (
                <label
                  key={method}
                  className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                    preferredContactMethod === method
                      ? "border-[#00D9FF] bg-[#00D9FF]/14 text-[#F7FAFF]"
                      : "border-[#64BEFF]/20 bg-[#07162D]/80 text-[#A7B8CC]"
                  }`}
                >
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value={method}
                    checked={preferredContactMethod === method}
                    onChange={() => setPreferredContactMethod(method)}
                    className="accent-[#00D9FF]"
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field
            id="req-summary"
            label="Situation summary"
            required
            hint="Briefly describe the types of commitments (e.g., credit cards, personal loan) and what outcome you are hoping to explore. Do not enter card numbers."
          >
            <Textarea
              id="req-summary"
              name="summary"
              required
              minLength={15}
              maxLength={2000}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Example: Managing 3 UAE credit cards and 1 personal loan; looking for structured restructuring advice to stabilize monthly cash flow..."
            />
          </Field>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#64BEFF]/16 bg-[#020B1C]/65 p-3.5 text-xs text-[#A7B8CC]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" aria-hidden="true" />
            <span>
              Submitting this request starts a confidential Stage 1 assessment.
              There is no obligation and no credit check triggered by DebZero.
            </span>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link href="/portal/requests">
              <Button variant="secondary" className="w-full sm:w-auto">
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
              className="w-full sm:w-auto"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Confidential Request
            </Button>
          </div>
        </form>
      </GlassPanel>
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
