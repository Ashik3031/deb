"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  COMMITMENT_BANDS,
  CORE_SERVICES,
  OFFICIAL_EMAIL,
  SERVICE_PROCESS_STEPS,
  SITUATION_CHOICES,
  UAE_EMIRATES,
  WHATSAPP_NUMBER,
  type CoreService,
} from "@/lib/content";
import { SITUATION_STORAGE_KEY } from "@/components/home/SituationFinderSection";
import { api, ApiError } from "@/lib/api";
import { useToast } from "@/components/ui/ToastProvider";

const CREDITOR_COUNTS = [
  "1 lender",
  "2–3 lenders",
  "4–5 lenders",
  "6+ lenders",
] as const;

const CONTACT_CHANNELS = ["WhatsApp", "Phone Call", "Email"] as const;

function parseValidChallenges(raw: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter((id) => SITUATION_CHOICES.some((c) => c.id === id));
}

function recommendServices(
  selectedChallengeIds: string[],
  preferredServiceSlug: string,
  clientType: "Individual" | "SME Business"
): CoreService[] {
  const recommendedSlugs = new Set<string>();

  if (
    preferredServiceSlug &&
    preferredServiceSlug !== "unsure" &&
    CORE_SERVICES.some((s) => s.slug === preferredServiceSlug)
  ) {
    recommendedSlugs.add(preferredServiceSlug);
  }

  for (const id of selectedChallengeIds) {
    const match = SITUATION_CHOICES.find((c) => c.id === id);
    if (match?.mappedServiceSlug) {
      recommendedSlugs.add(match.mappedServiceSlug);
    }
  }

  if (clientType === "SME Business") {
    recommendedSlugs.add("sme-settlement-and-restructuring");
  }

  if (recommendedSlugs.size === 0) {
    recommendedSlugs.add("settlement-and-restructuring");
  }

  return CORE_SERVICES.filter((s) => recommendedSlugs.has(s.slug));
}

function EasyAssessmentInner() {
  const searchParams = useSearchParams();
  const { pushToast } = useToast();

  const serviceParam = searchParams.get("service") || "unsure";
  const challengesParam = searchParams.get("challenges");

  const [step, setStep] = React.useState<1 | 2 | 3>(1);

  const [selectedChallenges, setSelectedChallenges] = React.useState<string[]>(
    () => parseValidChallenges(challengesParam)
  );
  const [serviceSlug, setServiceSlug] = React.useState<string>(
    CORE_SERVICES.some((s) => s.slug === serviceParam) ? serviceParam : "unsure"
  );
  const [clientType, setClientType] = React.useState<
    "Individual" | "SME Business"
  >(
    serviceParam === "sme-settlement-and-restructuring"
      ? "SME Business"
      : "Individual"
  );
  const [emirate, setEmirate] = React.useState<string>("Dubai");

  const [commitmentBand, setCommitmentBand] = React.useState<string>(
    COMMITMENT_BANDS[1]
  );
  const [creditorCount, setCreditorCount] = React.useState<string>(
    CREDITOR_COUNTS[1]
  );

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
    recommended: CoreService[];
    topics: string[];
  } | null>(null);

  React.useEffect(() => {
    const fromUrl = parseValidChallenges(challengesParam);
    if (fromUrl.length > 0) {
      setSelectedChallenges(fromUrl);
      if (fromUrl.includes("business-struggling")) {
        setClientType("SME Business");
      }
      try {
        window.sessionStorage.setItem(
          SITUATION_STORAGE_KEY,
          JSON.stringify(fromUrl)
        );
      } catch {
        // ignore
      }
      return;
    }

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
          if (valid.length > 0) {
            setSelectedChallenges(valid);
            if (valid.includes("business-struggling")) {
              setClientType("SME Business");
            }
          }
        }
      }
    } catch {
      // ignore
    }
  }, [challengesParam]);

  function persistChallenges(next: string[]) {
    setSelectedChallenges(next);
    try {
      window.sessionStorage.setItem(
        SITUATION_STORAGE_KEY,
        JSON.stringify(next)
      );
      const url = new URL(window.location.href);
      if (next.length > 0) {
        url.searchParams.set("challenges", next.join(","));
      } else {
        url.searchParams.delete("challenges");
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore
    }
  }

  function toggleChallenge(id: string) {
    const next = selectedChallenges.includes(id)
      ? selectedChallenges.filter((c) => c !== id)
      : [...selectedChallenges, id];
    if (id === "business-struggling" && next.includes("business-struggling")) {
      setClientType("SME Business");
    }
    persistChallenges(next);
  }

  function removeChallenge(id: string) {
    persistChallenges(selectedChallenges.filter((c) => c !== id));
  }

  const selectedChallengeObjects = SITUATION_CHOICES.filter((c) =>
    selectedChallenges.includes(c.id)
  );
  const selectedTopics = Array.from(
    new Set(selectedChallengeObjects.map((c) => c.pathway))
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError("Please enter your full name so an advisor can address you properly.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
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

    const recommended = recommendServices(
      selectedChallenges,
      serviceSlug,
      clientType
    );
    const topics =
      selectedTopics.length > 0 ? selectedTopics : ["Free Assessment"];

    const structuredMessage = [
      "Free Assessment (No Sign-In)",
      `Recipient: ${OFFICIAL_EMAIL}`,
      `Client Type: ${clientType}`,
      `Emirate: ${emirate}`,
      `Selected Challenges: ${selectedChallengeObjects.length > 0
        ? selectedChallengeObjects.map((c) => c.label).join("; ")
        : "General assessment"
      }`,
      `Assessment Pathways: ${topics.join(", ")}`,
      `Recommended Services: ${recommended.map((r) => r.title).join(", ")}`,
      `Commitment Band: ${commitmentBand}`,
      `Active Creditors: ${creditorCount}`,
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
        topic: `Free Assessment — ${topics[0]}`,
        message: structuredMessage,
        consent: true,
      });

      setResult({
        enquiryId: res.enquiryId,
        recommended,
        topics,
      });
      pushToast({
        tone: "success",
        title: "Free assessment received",
        description: `Reference ${res.enquiryId} — our UAE desk will contact you via ${preferredChannel}.`,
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
    const primaryService = result.recommended[0];
    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Hello DebZero UAE, I just completed my Free Assessment (Ref: ${result.enquiryId}). Name: ${fullName.trim()}, Pathways: ${result.topics.join(", ")}. I would like to speak with an advisor.`
    )}`;

    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-[24px] border border-[#00D9FF]/30 bg-[#07162D]/92 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/12 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Free Assessment Submitted — No Sign-In Required
            </span>
            <span className="rounded-full border border-[#64BEFF]/25 bg-[#020B1C] px-3 py-1 font-mono text-xs text-[#78EEFF]">
              Ref: {result.enquiryId}
            </span>
          </div>

          <h2 className="mt-5 font-display text-2xl font-medium text-[#F7FAFF] sm:text-3xl">
            Thank you, {fullName.trim().split(" ")[0]}. Here are your recommended pathways.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC] sm:text-base">
            Your confidential assessment has been routed to{" "}
            <span className="font-medium text-[#78EEFF]">{OFFICIAL_EMAIL}</span>. A
            DebZero UAE specialist will reach out via{" "}
            <strong className="text-[#F7FAFF]">{preferredChannel}</strong>{" "}
            during UAE business hours.
          </p>

          {selectedChallengeObjects.length > 0 && (
            <div className="mt-5 rounded-2xl border border-[#A78BFA]/30 bg-[#020B1C]/65 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D5FF]">
                Challenges Included in Your Assessment
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedChallengeObjects.map((c) => (
                  <span
                    key={c.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#A78BFA]/45 bg-[#8B5CF6]/18 px-3 py-1 text-xs font-medium text-[#F7FAFF]"
                  >
                    <Check className="h-3 w-3 text-[#C4B5FD]" aria-hidden="true" />
                    {c.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Services — NO public advisory prices */}
          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#78EEFF]">
              Recommended DebZero Services
            </p>
            {result.recommended.map((svc) => (
              <div
                key={svc.slug}
                className="rounded-2xl border border-[#00D9FF]/25 bg-[#020B1C]/75 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#78EEFF]">
                      {svc.audience} · {svc.badge}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-medium text-[#F7FAFF]">
                      {svc.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#A7B8CC]">{svc.tagline}</p>
                  </div>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#64BEFF]/30 bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#78EEFF] hover:border-[#00D9FF]"
                  >
                    View Scope
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {svc.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[#D2E2F5]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00D9FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="rounded-xl border border-[#64BEFF]/15 bg-[#020B1C]/70 px-4 py-3 text-xs leading-relaxed text-[#A7B8CC]">
              Your initial assessment is free with zero obligation. All
              applicable advisory service charges are communicated clearly in
              writing during your consultation before you proceed.
            </p>
          </div>

          {/* 5-step process mini strip */}
          <div className="mt-6 grid grid-cols-5 gap-2">
            {SERVICE_PROCESS_STEPS.map((s, idx) => (
              <div
                key={s.number}
                className={`rounded-xl border px-2 py-2.5 text-center ${idx === 0
                    ? "border-[#00D9FF]/50 bg-[#00D9FF]/12 text-[#F7FAFF]"
                    : "border-[#64BEFF]/15 bg-[#020B1C]/70 text-[#A7B8CC]"
                  }`}
              >
                <span className="block font-mono text-[10px] font-bold text-[#78EEFF]">
                  {s.number}
                </span>
                <span className="mt-0.5 block text-[11px] font-medium">
                  {s.title}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-[#021208] transition-all hover:bg-[#32e074]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat with Us on WhatsApp
            </a>
            <Link
              href={
                primaryService ? `/services/${primaryService.slug}` : "/services"
              }
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#64BEFF]/30 bg-white/[0.05] px-6 text-sm font-medium text-[#F7FAFF] transition-colors hover:border-[#00D9FF]/60 hover:bg-white/[0.1]"
            >
              Explore Core Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      {/* Editable Selected Challenges Banner */}
      {selectedChallengeObjects.length > 0 && (
        <div className="mb-5 rounded-2xl border border-[#A78BFA]/45 bg-[#07162D]/90 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9D5FF]">
              Selected Challenges ({selectedChallengeObjects.length}) — click × to remove any
            </p>
            <span className="text-[11px] text-[#A7B8CC]">
              Saved automatically without sign-in
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedChallengeObjects.map((choice) => (
              <span
                key={choice.id}
                className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/60 bg-[#8B5CF6]/22 py-1.5 pl-3 pr-2 text-xs font-medium text-[#F7FAFF]"
              >
                <span>{choice.label}</span>
                <button
                  type="button"
                  onClick={() => removeChallenge(choice.id)}
                  aria-label={`Remove ${choice.label}`}
                  className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-[#020B1C]/60 text-[#E9D5FF] transition-colors hover:bg-[#020B1C] hover:text-white"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Step progress bar */}
      <div className="mb-5 rounded-2xl border border-[#64BEFF]/18 bg-[#07162D]/85 p-4 backdrop-blur-md sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          {[
            { num: 1 as const, label: "1. Challenges & Profile" },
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
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-2.5 py-2 font-medium transition-colors ${active
                    ? "bg-[#00D9FF]/15 text-[#78EEFF] ring-1 ring-[#00D9FF]/45"
                    : done
                      ? "cursor-pointer bg-white/[0.04] text-[#F7FAFF] hover:bg-white/[0.08]"
                      : "cursor-not-allowed text-[#A7B8CC]/60"
                  }`}
              >
                {done ? (
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-emerald-400"
                    aria-hidden="true"
                  />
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
            className="h-full rounded-full bg-gradient-to-r from-[#00D9FF] to-[#168BFF] transition-all duration-300 motion-reduce:transition-none"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-[24px] border border-[#64BEFF]/20 bg-[#07162D]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8"
      >
        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-medium text-[#F7FAFF] sm:text-2xl">
                What brings you here today?
              </h2>
              <p className="mt-1 text-sm text-[#A7B8CC]">
                Select or edit all challenges that apply. You can also leave
                this open for a general assessment—no sign-in required.
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {SITUATION_CHOICES.map((choice) => {
                const isSelected = selectedChallenges.includes(choice.id);
                return (
                  <button
                    key={choice.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleChallenge(choice.id)}
                    className={`flex min-h-[64px] cursor-pointer items-center justify-between gap-2.5 rounded-2xl border p-3.5 text-left text-xs font-medium transition-all sm:text-[13px] ${isSelected
                        ? "border-[#A78BFA] bg-[#8B5CF6]/20 text-[#F7FAFF] shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                        : "border-[#64BEFF]/18 bg-[#020B1C]/65 text-[#D2E2F5] hover:border-[#A78BFA]/45"
                      }`}
                  >
                    <span className="leading-snug">{choice.label}</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${isSelected
                          ? "border-[#C4B5FD] bg-[#8B5CF6] text-white"
                          : "border-[#64BEFF]/25 bg-[#07162D] text-transparent"
                        }`}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Optional Core Service Preference (NO advisory prices) */}
            <div className="border-t border-[#64BEFF]/15 pt-5">
              <label
                htmlFor="assess-service"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]"
              >
                Preferred Core Service (Optional)
              </label>
              <select
                id="assess-service"
                value={serviceSlug}
                onChange={(e) => {
                  const val = e.target.value;
                  setServiceSlug(val);
                  if (val === "sme-settlement-and-restructuring") {
                    setClientType("SME Business");
                  }
                }}
                className="mt-2 min-h-[46px] w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] px-3.5 text-sm text-[#F7FAFF] focus:border-[#00D9FF] focus:outline-none focus:ring-2 focus:ring-[#00D9FF]/25"
              >
                <option value="unsure">
                  Not sure — recommend based on my selected challenges (Free Assessment)
                </option>
                {CORE_SERVICES.map((svc) => (
                  <option key={svc.slug} value={svc.slug}>
                    {svc.title} ({svc.audience})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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
                      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors ${clientType === id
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

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#A7B8CC]">
                <Sparkles className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                Free assessment · Applicable service fees are shared during consultation.
              </p>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#00D9FF] px-6 text-sm font-medium text-[#020B1C] transition-colors hover:bg-[#78EEFF]"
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
              <h2 className="font-display text-xl font-medium text-[#F7FAFF] sm:text-2xl">
                Quick financial snapshot
              </h2>
              <p className="mt-1 text-sm text-[#A7B8CC]">
                Rough estimates are completely fine — this helps our advisor
                prepare realistic options before speaking with you.
              </p>
            </div>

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
                    className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors sm:text-sm ${commitmentBand === band
                        ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F7FAFF]"
                        : "border-[#64BEFF]/20 bg-[#020B1C]/70 text-[#A7B8CC] hover:border-[#64BEFF]/40"
                      }`}
                  >
                    {band}
                  </button>
                ))}
              </div>
            </div>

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
                    className={`min-h-[44px] cursor-pointer rounded-xl border px-3 text-sm font-medium transition-colors ${creditorCount === cnt
                        ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#F7FAFF]"
                        : "border-[#64BEFF]/20 bg-[#020B1C]/70 text-[#A7B8CC] hover:border-[#64BEFF]/40"
                      }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#64BEFF]/25 bg-white/[0.05] px-5 text-sm font-medium text-[#D2E2F5] transition-colors hover:bg-white/[0.1]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#00D9FF] px-6 text-sm font-medium text-[#020B1C] transition-colors hover:bg-[#78EEFF]"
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
              <h2 className="font-display text-xl font-medium text-[#F7FAFF] sm:text-2xl">
                Where should we share your free assessment?
              </h2>
              <p className="mt-1 text-sm text-[#A7B8CC]">
                No sign-in or password required. We will never ask for your
                banking passwords, PINs, CVVs, or OTPs.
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
                      className={`min-h-[46px] cursor-pointer rounded-xl border px-2 text-xs font-semibold transition-colors ${preferredChannel === ch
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
                I consent to DebZero UAE ({OFFICIAL_EMAIL}) reviewing my
                assessment details confidentially to contact me regarding
                advisory options. No obligation and no upfront commitment.
              </span>
            </label>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#64BEFF]/25 bg-white/[0.05] px-5 text-sm font-medium text-[#D2E2F5] transition-colors hover:bg-white/[0.1]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#00D9FF] px-7 text-sm font-medium text-[#020B1C] transition-colors hover:bg-[#78EEFF] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Submitting Assessment..." : "Get My Free Assessment"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </form>

      {/* Bottom trust strip */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: Lock,
            title: "No Sign-In Required",
            text: "Takes under 90 seconds with zero account creation.",
          },
          {
            icon: ShieldCheck,
            title: "100% Confidential",
            text: "Never shared with creditors without your written authorisation.",
          },
          {
            icon: Clock,
            title: "UAE Advisory Desk",
            text: "Reviewed promptly during Sun–Fri, 9:00 AM – 6:00 PM GST.",
          },
        ].map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex items-start gap-3 rounded-2xl border border-[#64BEFF]/15 bg-[#020B1C]/65 p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#78EEFF]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-medium text-[#F7FAFF]">{title}</p>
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
        <div className="mx-auto max-w-4xl rounded-[24px] border border-[#64BEFF]/18 bg-[#07162D]/80 p-8 text-center text-sm text-[#A7B8CC]">
          Loading your confidential assessment...
        </div>
      }
    >
      <EasyAssessmentInner />
    </React.Suspense>
  );
}
