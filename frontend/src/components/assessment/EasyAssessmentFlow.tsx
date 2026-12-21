"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import {
  COMMITMENT_BANDS,
  PRICED_SERVICES,
  SERVICE_PROCESS_STEPS,
  UAE_EMIRATES,
  WHATSAPP_NUMBER,
  type PricedService,
} from "@/lib/content";
import { api, ApiError } from "@/lib/api";
import { useToast } from "@/components/ui/ToastProvider";

const CREDITOR_COUNTS = ["1 lender", "2–3 lenders", "4–5 lenders", "6+ lenders"] as const;

const SITUATION_OPTIONS = [
  {
    id: "deferment",
    label: "Still current — need early deferment",
    detail: "Temporary cash-flow squeeze and want breathing room before falling overdue.",
  },
  {
    id: "high-payments",
    label: "High monthly payments / multiple cards",
    detail: "Struggling to keep up with combined credit card and loan installments.",
  },
  {
    id: "overdue",
    label: "Overdue balances or collection calls",
    detail: "Missed payments and looking for a calm, structured settlement or restructuring path.",
  },
  {
    id: "legal",
    label: "Legal notice / urgent escalation",
    detail: "Received formal legal notices, bounced cheque issues, or need urgent coordination.",
  },
  {
    id: "credit-health",
    label: "Rebuilding credit health & AECB clarity",
    detail: "Want to understand credit score factors, utilization, and clearance verification.",
  },
] as const;

const CONTACT_CHANNELS = ["WhatsApp", "Phone Call", "Email"] as const;

function recommendService(
  selectedSlug: string,
  clientType: "Individual" | "SME Business",
  situation: string
): PricedService {
  const explicit = PRICED_SERVICES.find((s) => s.slug === selectedSlug);
  if (explicit) return explicit;

  if (clientType === "SME Business") {
    return (
      PRICED_SERVICES.find((s) => s.slug === "sme-settlement-and-restructuring") ||
      PRICED_SERVICES[2]
    );
  }
  if (situation === "legal") {
    return (
      PRICED_SERVICES.find((s) => s.slug === "legal-assisted-support") ||
      PRICED_SERVICES[4]
    );
  }
  if (situation === "deferment") {
    return (
      PRICED_SERVICES.find((s) => s.slug === "early-deferment") ||
      PRICED_SERVICES[0]
    );
  }
  if (situation === "credit-health") {
    return (
      PRICED_SERVICES.find((s) => s.slug === "credit-health-guidance") ||
      PRICED_SERVICES[3]
    );
  }
  return (
    PRICED_SERVICES.find((s) => s.slug === "settlement-and-restructuring") ||
    PRICED_SERVICES[1]
  );
}

function EasyAssessmentInner() {
  const searchParams = useSearchParams();
  const { pushToast } = useToast();

  const initialServiceParam = searchParams.get("service") || "unsure";
  const matchedInitial = PRICED_SERVICES.some((s) => s.slug === initialServiceParam)
    ? initialServiceParam
    : "unsure";

  const [step, setStep] = React.useState<1 | 2 | 3>(1);

  // Step 1
  const [serviceSlug, setServiceSlug] = React.useState<string>(matchedInitial);
  const [clientType, setClientType] = React.useState<"Individual" | "SME Business">(
    matchedInitial === "sme-settlement-and-restructuring"
      ? "SME Business"
      : "Individual"
  );
  const [emirate, setEmirate] = React.useState<string>("Dubai");

  // Step 2
  const [commitmentBand, setCommitmentBand] = React.useState<string>(
    COMMITMENT_BANDS[1]
  );
  const [creditorCount, setCreditorCount] = React.useState<string>(CREDITOR_COUNTS[1]);
  const [situation, setSituation] = React.useState<string>("high-payments");

  // Step 3
  const [fullName, setFullName] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [preferredChannel, setPreferredChannel] =
    React.useState<(typeof CONTACT_CHANNELS)[number]>("WhatsApp");
  const [notes, setNotes] = React.useState("");
  const [consent, setConsent] = React.useState(true);

  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<{
    enquiryId: string;
    recommended: PricedService;
  } | null>(null);

  React.useEffect(() => {
    const param = searchParams.get("service");
    if (param && PRICED_SERVICES.some((s) => s.slug === param)) {
      setServiceSlug(param);
      if (param === "sme-settlement-and-restructuring") {
        setClientType("SME Business");
      }
    }
  }, [searchParams]);

  const selectedServiceObj = PRICED_SERVICES.find((s) => s.slug === serviceSlug);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError("Please enter your full name so an advisor can address you properly.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (mobile.trim().length < 7) {
      setError("Please enter a valid UAE mobile or WhatsApp number.");
      return;
    }
    if (!consent) {
      setError("Please confirm confidential processing consent to submit.");
      return;
    }

    const recommended = recommendService(serviceSlug, clientType, situation);
    const situationLabel =
      SITUATION_OPTIONS.find((s) => s.id === situation)?.label || situation;

    const structuredMessage = [
      `Easy Free Assessment (No Login)`,
      `Client Type: ${clientType}`,
      `Emirate: ${emirate}`,
      `Selected Service: ${selectedServiceObj ? `${selectedServiceObj.title} (${selectedServiceObj.priceAed})` : "Not sure — recommend best option"}`,
      `Recommended Track: ${recommended.title} (${recommended.priceAed} excl. 5% VAT)`,
      `Commitment Band: ${commitmentBand}`,
      `Active Creditors: ${creditorCount}`,
      `Current Situation: ${situationLabel}`,
      `Preferred Contact: ${preferredChannel}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    setSubmitting(true);
    try {
      const res = await api.submitEnquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        mobile: mobile.trim(),
        topic: `Free Assessment — ${recommended.title}`,
        message: structuredMessage,
        consent: true,
      });

      setResult({
        enquiryId: res.enquiryId,
        recommended,
      });
      pushToast({
        tone: "success",
        title: "Free assessment received",
        description: `Reference ${res.enquiryId} — a UAE advisor will contact you via ${preferredChannel}.`,
      });
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : "Unable to submit assessment right now. Please try again.";
      setError(msg);
      pushToast({
        tone: "error",
        title: "Submission issue",
        description: msg,
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Hello DebZero UAE, I just completed my Free Assessment (Ref: ${result.enquiryId}). Name: ${fullName.trim()}, Recommended service: ${result.recommended.title} (${result.recommended.priceAed}). I would like to speak with an advisor.`
    )}`;

    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-[28px] border border-[#00D9FF]/35 bg-[#07162D]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/12 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Assessment Submitted — No Login Needed
            </span>
            <span className="rounded-full border border-[#64BEFF]/25 bg-[#020B1C] px-3 py-1 font-mono text-xs text-[#78EEFF]">
              Ref: {result.enquiryId}
            </span>
          </div>

          <h2 className="mt-5 font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
            Thank you, {fullName.trim().split(" ")[0]}. Here is your recommended path.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC] sm:text-base">
            A DebZero UAE specialist has received your confidential snapshot and will reach out via{" "}
            <strong className="text-[#F7FAFF]">{preferredChannel}</strong> within 1 working day.
          </p>

          {/* Recommended Service Card */}
          <div className="mt-6 rounded-2xl border border-[#00D9FF]/30 bg-gradient-to-br from-[#0B1E38] via-[#07162D] to-[#020B1C] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78EEFF]">
                  Recommended DebZero Solution
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F7FAFF] sm:text-2xl">
                  {result.recommended.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-sm text-[#A7B8CC]">
                  {result.recommended.tagline}
                </p>
              </div>
              <div className="rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-4 py-2.5 text-right">
                <span className="block font-display text-xl font-bold text-[#78EEFF]">
                  {result.recommended.priceAed}
                </span>
                <span className="block text-[11px] text-[#A7B8CC]">
                  One-time fee, excl. 5% VAT
                </span>
              </div>
            </div>

            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {result.recommended.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#D2E2F5] sm:text-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 border-t border-[#64BEFF]/15 pt-3 text-xs text-[#A7B8CC]">
              Your initial free assessment carries zero obligation and requires no upfront payment.
            </p>
          </div>

          {/* 5-step process mini strip */}
          <div className="mt-6 grid grid-cols-5 gap-2">
            {SERVICE_PROCESS_STEPS.map((s, idx) => (
              <div
                key={s.number}
                className={`rounded-xl border px-2 py-2.5 text-center ${
                  idx === 0
                    ? "border-[#00D9FF]/50 bg-[#00D9FF]/12 text-[#F7FAFF]"
                    : "border-[#64BEFF]/15 bg-[#020B1C]/70 text-[#A7B8CC]"
                }`}
              >
                <span className="block font-mono text-[10px] font-bold text-[#78EEFF]">
                  {s.number}
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold">
                  {s.title}
                </span>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-[#021208] transition-all hover:bg-[#32e074]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Fast-Track on WhatsApp
            </a>
            <Link
              href={`/services/${result.recommended.slug}`}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#64BEFF]/30 bg-white/[0.05] px-6 text-sm font-semibold text-[#F7FAFF] transition-colors hover:border-[#00D9FF]/60 hover:bg-white/[0.1]"
            >
              View Service Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#64BEFF]/15 pt-4 text-xs text-[#A7B8CC]">
            <span>Want live portal tracking for your case later?</span>
            <Link
              href="/register"
              className="font-semibold text-[#78EEFF] underline-offset-4 hover:underline"
            >
              Create optional portal account →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      {/* Progress bar & step indicator */}
      <div className="mb-6 rounded-2xl border border-[#64BEFF]/18 bg-[#07162D]/80 p-4 backdrop-blur-md sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          {[
            { num: 1 as const, label: "1. Service & Profile" },
            { num: 2 as const, label: "2. Quick Snapshot" },
            { num: 3 as const, label: "3. Contact Details" },
          ].map((item) => {
            const active = step === item.num;
            const done = step > item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => {
                  if (item.num < step) setStep(item.num);
                }}
                disabled={item.num > step}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-2.5 py-2 font-medium transition-colors ${
                  active
                    ? "bg-[#00D9FF]/15 text-[#78EEFF] ring-1 ring-[#00D9FF]/45"
                    : done
                    ? "cursor-pointer bg-white/[0.04] text-[#F7FAFF] hover:bg-white/[0.08]"
                    : "cursor-not-allowed text-[#A7B8CC]/60"
                }`}
              >
                {done ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <span className="font-mono text-[11px]">{`0${item.num}`}</span>
                )}
                <span className="hidden sm:inline">{item.label.slice(3)}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#020B1C]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#00D9FF] to-[#168BFF] transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-[28px] border border-[#64BEFF]/20 bg-[#07162D]/85 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8"
      >
        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#F7FAFF] sm:text-2xl">
                Which solution are you exploring?
              </h2>
              <p className="mt-1 text-sm text-[#A7B8CC]">
                Pick a service or let our UAE specialists recommend the best match. No account required.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {PRICED_SERVICES.map((svc) => {
                const selected = serviceSlug === svc.slug;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => {
                      setServiceSlug(svc.slug);
                      if (svc.slug === "sme-settlement-and-restructuring") {
                        setClientType("SME Business");
                      }
                    }}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                      selected
                        ? "border-[#00D9FF] bg-[#00D9FF]/12 shadow-[0_0_24px_rgba(0,217,255,0.16)]"
                        : "border-[#64BEFF]/18 bg-[#020B1C]/65 hover:border-[#64BEFF]/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#F7FAFF] sm:text-base">
                        {svc.title}
                      </span>
                      <span className="shrink-0 rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#78EEFF]">
                        {svc.priceAed}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A7B8CC]">
                      {svc.tagline}
                    </p>
                  </button>
                );
              })}

              {/* Not sure card */}
              <button
                type="button"
                onClick={() => setServiceSlug("unsure")}
                className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                  serviceSlug === "unsure"
                    ? "border-[#00D9FF] bg-[#00D9FF]/12 shadow-[0_0_24px_rgba(0,217,255,0.16)]"
                    : "border-[#64BEFF]/18 bg-[#020B1C]/65 hover:border-[#64BEFF]/40"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#F7FAFF] sm:text-base">
                    <Sparkles className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                    Not sure — recommend for me
                  </span>
                  <span className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-400/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    Free
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A7B8CC]">
                  Answer 2 quick questions and we will recommend the right DebZero track automatically.
                </p>
              </button>
            </div>

            <div className="grid gap-4 border-t border-[#64BEFF]/15 pt-5 sm:grid-cols-2">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]">
                  I am inquiring as
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: "Individual", icon: User },
                      { id: "SME Business", icon: Building2 },
                    ] as const
                  ).map(({ id, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setClientType(id)}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors ${
                        clientType === id
                          ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F7FAFF]"
                          : "border-[#64BEFF]/20 bg-[#020B1C]/70 text-[#A7B8CC] hover:border-[#64BEFF]/40"
                      }`}
                    >
                      <Icon className="h-4 w-4 text-[#78EEFF]" aria-hidden="true" />
                      {id}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="assess-emirate"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]"
                >
                  UAE Emirate
                </label>
                <select
                  id="assess-emirate"
                  value={emirate}
                  onChange={(e) => setEmirate(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] px-3.5 text-sm text-[#F7FAFF] focus:border-[#00D9FF] focus:outline-none focus:ring-2 focus:ring-[#00D9FF]/25"
                >
                  {UAE_EMIRATES.map((em) => (
                    <option key={em} value={em}>
                      {em}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-[#A7B8CC]">
                One-time service fees are exclusive of 5% VAT. Assessment is free.
              </p>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#168BFF] px-6 text-sm font-semibold text-[#020B1C] shadow-[0_0_24px_rgba(0,217,255,0.3)] transition-all hover:brightness-110"
              >
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#F7FAFF] sm:text-2xl">
                Quick financial snapshot
              </h2>
              <p className="mt-1 text-sm text-[#A7B8CC]">
                Rough estimates are completely fine — this helps our advisor prepare realistic options before calling you.
              </p>
            </div>

            {/* Commitment band */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]">
                Approximate total UAE commitments
              </span>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {COMMITMENT_BANDS.map((band) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => setCommitmentBand(band)}
                    className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors sm:text-sm ${
                      commitmentBand === band
                        ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F7FAFF]"
                        : "border-[#64BEFF]/20 bg-[#020B1C]/70 text-[#A7B8CC] hover:border-[#64BEFF]/40"
                    }`}
                  >
                    {band}
                  </button>
                ))}
              </div>
            </div>

            {/* Creditor count */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]">
                Number of active banks / financial institutions
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {CREDITOR_COUNTS.map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setCreditorCount(cnt)}
                    className={`min-h-[44px] cursor-pointer rounded-xl border px-3 text-sm font-medium transition-colors ${
                      creditorCount === cnt
                        ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F7FAFF]"
                        : "border-[#64BEFF]/20 bg-[#020B1C]/70 text-[#A7B8CC] hover:border-[#64BEFF]/40"
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>

            {/* Situation */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]">
                What best describes your current situation?
              </span>
              <div className="mt-2.5 space-y-2">
                {SITUATION_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSituation(opt.id)}
                    className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors ${
                      situation === opt.id
                        ? "border-[#00D9FF] bg-[#00D9FF]/12 text-[#F7FAFF]"
                        : "border-[#64BEFF]/18 bg-[#020B1C]/70 text-[#A7B8CC] hover:border-[#64BEFF]/40"
                    }`}
                  >
                    <span className="block text-sm font-semibold text-[#F7FAFF]">
                      {opt.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#A7B8CC]">
                      {opt.detail}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#64BEFF]/25 bg-white/[0.04] px-5 text-sm font-medium text-[#D2E2F5] transition-colors hover:bg-white/[0.08]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#168BFF] px-6 text-sm font-semibold text-[#020B1C] shadow-[0_0_24px_rgba(0,217,255,0.3)] transition-all hover:brightness-110"
              >
                Final Step
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-xl font-bold text-[#F7FAFF] sm:text-2xl">
                Where should we share your free assessment?
              </h2>
              <p className="mt-1 text-sm text-[#A7B8CC]">
                No login or password needed. Your information is strictly confidential and never shared with third parties.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-400/40 bg-rose-500/12 px-4 py-3 text-sm text-rose-200"
              >
                {error}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="assess-name"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]"
                >
                  Full Name *
                </label>
                <input
                  id="assess-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Tariq Al Mansoori"
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] px-3.5 text-sm text-[#F7FAFF] placeholder:text-[#A7B8CC]/50 focus:border-[#00D9FF] focus:outline-none focus:ring-2 focus:ring-[#00D9FF]/25"
                />
              </div>

              <div>
                <label
                  htmlFor="assess-mobile"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]"
                >
                  UAE Mobile / WhatsApp *
                </label>
                <input
                  id="assess-mobile"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+971 50 123 4567"
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] px-3.5 text-sm text-[#F7FAFF] placeholder:text-[#A7B8CC]/50 focus:border-[#00D9FF] focus:outline-none focus:ring-2 focus:ring-[#00D9FF]/25"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="assess-email"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]"
                >
                  Email Address *
                </label>
                <input
                  id="assess-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-2 min-h-[46px] w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] px-3.5 text-sm text-[#F7FAFF] placeholder:text-[#A7B8CC]/50 focus:border-[#00D9FF] focus:outline-none focus:ring-2 focus:ring-[#00D9FF]/25"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]">
                  Preferred Contact Channel
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {CONTACT_CHANNELS.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setPreferredChannel(ch)}
                      className={`min-h-[46px] cursor-pointer rounded-xl border px-2 text-xs font-semibold transition-colors ${
                        preferredChannel === ch
                          ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F7FAFF]"
                          : "border-[#64BEFF]/20 bg-[#020B1C] text-[#A7B8CC] hover:border-[#64BEFF]/40"
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="assess-notes"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]"
              >
                Anything else you would like us to know? (Optional)
              </label>
              <textarea
                id="assess-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="E.g., best time to call (GST), number of cards/loans, or urgent notice..."
                className="mt-2 w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] p-3.5 text-sm text-[#F7FAFF] placeholder:text-[#A7B8CC]/50 focus:border-[#00D9FF] focus:outline-none focus:ring-2 focus:ring-[#00D9FF]/25"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#64BEFF]/15 bg-[#020B1C]/60 p-3.5 text-xs leading-relaxed text-[#A7B8CC]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#64BEFF]/40 bg-[#020B1C] accent-[#00D9FF]"
              />
              <span>
                I consent to DebZero UAE reviewing my assessment details confidentially to contact me regarding advisory options. No obligation and no upfront fee.
              </span>
            </label>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#64BEFF]/25 bg-white/[0.04] px-5 text-sm font-medium text-[#D2E2F5] transition-colors hover:bg-white/[0.08]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#168BFF] px-7 text-sm font-semibold text-[#020B1C] shadow-[0_0_28px_rgba(0,217,255,0.35)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Submitting Assessment..." : "Get My Free Assessment"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </form>

      {/* Bottom trust strip */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: Lock,
            title: "No Login Required",
            text: "Takes under 90 seconds with zero account creation.",
          },
          {
            icon: ShieldCheck,
            title: "100% Confidential",
            text: "Never shared with banks or third parties without consent.",
          },
          {
            icon: Clock,
            title: "1 Working Day Review",
            text: "A UAE advisor responds on WhatsApp, phone, or email.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex items-start gap-3 rounded-2xl border border-[#64BEFF]/15 bg-[#07162D]/55 p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#78EEFF]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#F7FAFF]">{title}</p>
              <p className="mt-0.5 text-xs text-[#A7B8CC]">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EasyAssessmentFlow() {
  return (
    <React.Suspense
      fallback={
        <div className="mx-auto max-w-4xl rounded-[28px] border border-[#64BEFF]/18 bg-[#07162D]/80 p-8 text-center text-sm text-[#A7B8CC]">
          Loading your confidential assessment...
        </div>
      }
    >
      <EasyAssessmentInner />
    </React.Suspense>
  );
}
