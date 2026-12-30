"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FolderSearch,
  Headphones,
  HelpCircle,
  Lock,
  Mail,
  MessageCircle,
  PhoneCall,
  X,
} from "lucide-react";
import {
  OFFICIAL_EMAIL,
  UAE_DESK_HOURS,
  WHATSAPP_NUMBER,
} from "@/lib/content";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/ToastProvider";

const CALLBACK_CHANNELS = ["WhatsApp", "Phone Call", "Email"] as const;
const CALLBACK_TIMES = [
  "Morning (9:00 AM – 12:00 PM GST)",
  "Afternoon (12:00 PM – 3:00 PM GST)",
  "Late Afternoon (3:00 PM – 6:00 PM GST)",
] as const;

function getUaeDeskAvailability(): { isOpen: boolean; label: string } {
  try {
    const now = new Date();
    const uaeMs = now.getTime() + 4 * 60 * 60 * 1000;
    const uaeDate = new Date(uaeMs);
    const day = uaeDate.getUTCDay();
    const hour = uaeDate.getUTCHours();
    const isOpen = day !== 6 && hour >= 9 && hour < 18;
    return isOpen
      ? { isOpen: true, label: "Available now (UAE GST)" }
      : { isOpen: false, label: "Outside desk hours — leave a request" };
  } catch {
    return { isOpen: false, label: UAE_DESK_HOURS };
  }
}

export function FloatingChatWidgets() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { pushToast } = useToast();

  const [open, setOpen] = React.useState(false);
  const [view, setView] = React.useState<"menu" | "callback" | "done">("menu");
  const [availability, setAvailability] = React.useState<{
    isOpen: boolean;
    label: string;
  }>({ isOpen: false, label: UAE_DESK_HOURS });

  const [fullName, setFullName] = React.useState("");
  const [channel, setChannel] =
    React.useState<(typeof CALLBACK_CHANNELS)[number]>("WhatsApp");
  const [mobile, setMobile] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [suitableTime, setSuitableTime] = React.useState<string>(
    CALLBACK_TIMES[0]
  );
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [callbackRef, setCallbackRef] = React.useState<string | null>(null);

  React.useEffect(() => {
    setAvailability(getUaeDeskAvailability());
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname?.startsWith("/portal")) {
    return null;
  }

  const hasMobileStickyBar =
    pathname?.startsWith("/services/") && pathname !== "/services";

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello DebZero UAE, I would like confidential assistance from the advisory desk."
  )}`;

  const trackCaseHref = user ? "/portal/requests" : "/login";

  async function handleCallbackSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (mobile.trim().length < 7) {
      setError("Please enter a valid UAE mobile or WhatsApp number.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitEnquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        mobile: mobile.trim(),
        topic: `Callback Request (${channel})`,
        message: `DebZero Support Centre Callback Request | Recipient: ${OFFICIAL_EMAIL} | Preferred Channel: ${channel} | Suitable Time: ${suitableTime} | Mobile: ${mobile.trim()}`,
        consent: true,
      });
      setCallbackRef(res.enquiryId);
      setView("done");
      pushToast({
        tone: "success",
        title: "Callback request received",
        description: `Reference ${res.enquiryId} routed to ${OFFICIAL_EMAIL}.`,
      });
    } catch {
      setError("Could not send your callback request right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetAndClose() {
    setOpen(false);
    setView("menu");
    setError(null);
  }

  return (
    <div
      className={`pointer-events-none fixed right-4 z-40 flex flex-col items-end gap-3 sm:right-6 ${hasMobileStickyBar ? "bottom-20 lg:bottom-6" : "bottom-4 sm:bottom-6"
        }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {/* Single Expandable DebZero Support Centre Panel */}
      {open && (
        <section
          role="dialog"
          aria-label="DebZero Support Centre"
          className="pointer-events-auto flex max-h-[min(36rem,calc(100dvh-7rem))] w-[min(calc(100vw-2rem),23.5rem)] flex-col overflow-hidden rounded-[24px] border border-[#64BEFF]/30 bg-[#041226]/96 shadow-[0_24px_80px_rgba(0,0,0,0.72)] backdrop-blur-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-[#64BEFF]/18 bg-[#07162D] px-4 py-3.5">
            <div className="min-w-0">
              <p className="font-display text-sm font-medium text-[#F7FAFF]">
                DebZero Support Centre
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#78EEFF]">
                Hi, how can we help you today?
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#D2E2F5]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${availability.isOpen ? "bg-emerald-400" : "bg-amber-400"
                      }`}
                  />
                  {availability.label}
                </span>
              </div>
              <p className="mt-0.5 flex items-center gap-1 text-[10.5px] text-[#A7B8CC]">
                <Clock className="h-3 w-3 shrink-0 text-[#78EEFF]" aria-hidden="true" />
                {UAE_DESK_HOURS}
              </p>
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close DebZero Support Centre"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F7FAFF] transition-colors hover:bg-white/15"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-3.5">
            {view === "menu" && (
              <ul className="space-y-2">
                {/* 1. Chat with us on WhatsApp */}
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/15"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-[#021208]">
                      <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#F7FAFF] sm:text-[13px]">
                        Chat with us on WhatsApp
                      </p>
                      <p className="text-[11px] text-[#A7B8CC]">
                        Open our verified business chat
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  </a>
                </li>

                {/* 2. Speak to an advisor */}
                <li>
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-2xl border border-[#64BEFF]/20 bg-[#07162D]/85 p-3 transition-colors hover:border-[#00D9FF]/55 hover:bg-[#0B1E38]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00D9FF]/35 bg-[#00D9FF]/12 text-[#78EEFF]">
                      <Headphones className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#F7FAFF] sm:text-[13px]">
                        Speak to an advisor
                      </p>
                      <p className="text-[11px] text-[#A7B8CC]">
                        Open our staffed contact channel
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#78EEFF]" aria-hidden="true" />
                  </Link>
                </li>

                {/* 3. Request a callback */}
                <li>
                  <button
                    type="button"
                    onClick={() => setView("callback")}
                    className="group flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-[#A78BFA]/30 bg-[#8B5CF6]/12 p-3 text-left transition-colors hover:border-[#A78BFA]/65 hover:bg-[#8B5CF6]/20"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#A78BFA]/45 bg-[#8B5CF6]/20 text-[#E9D5FF]">
                      <PhoneCall className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#F7FAFF] sm:text-[13px]">
                        Request a callback
                      </p>
                      <p className="text-[11px] text-[#C5D5E8]">
                        Choose your contact preference &amp; time
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C4B5FD]" aria-hidden="true" />
                  </button>
                </li>

                {/* 4. Track my existing case (sign-in protected) */}
                <li>
                  <Link
                    href={trackCaseHref}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-2xl border border-[#64BEFF]/20 bg-[#07162D]/85 p-3 transition-colors hover:border-[#00D9FF]/55 hover:bg-[#0B1E38]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#64BEFF]/30 bg-[#020B1C] text-[#78EEFF]">
                      <FolderSearch className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#F7FAFF] sm:text-[13px]">
                        Track my existing case
                      </p>
                      <p className="flex items-center gap-1 text-[11px] text-[#A7B8CC]">
                        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {user
                          ? "Open your signed-in case portal"
                          : "Sign in required to view case details"}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#78EEFF]" aria-hidden="true" />
                  </Link>
                </li>

                {/* 5. Explore frequently asked questions */}
                <li>
                  <Link
                    href="/faq"
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-2xl border border-[#64BEFF]/20 bg-[#07162D]/85 p-3 transition-colors hover:border-[#00D9FF]/55 hover:bg-[#0B1E38]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#64BEFF]/30 bg-[#020B1C] text-[#78EEFF]">
                      <HelpCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#F7FAFF] sm:text-[13px]">
                        Explore frequently asked questions
                      </p>
                      <p className="text-[11px] text-[#A7B8CC]">
                        Answers on process, privacy &amp; DebZero 360°
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#78EEFF]" aria-hidden="true" />
                  </Link>
                </li>

                {/* 6. Email our support team */}
                <li>
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="group flex items-center gap-3 rounded-2xl border border-[#64BEFF]/20 bg-[#07162D]/85 p-3 transition-colors hover:border-[#00D9FF]/55 hover:bg-[#0B1E38]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#64BEFF]/30 bg-[#020B1C] text-[#78EEFF]">
                      <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#F7FAFF] sm:text-[13px]">
                        Email our support team
                      </p>
                      <p className="text-[11px] text-[#78EEFF]">
                        {OFFICIAL_EMAIL}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#78EEFF]" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            )}

            {view === "callback" && (
              <form onSubmit={handleCallbackSubmit} noValidate className="space-y-3 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setView("menu");
                    setError(null);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#78EEFF] hover:text-[#F7FAFF]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to Support Centre
                </button>

                <div>
                  <p className="font-display text-sm font-medium text-[#F7FAFF]">
                    Request a Callback
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#A7B8CC]">
                    Share your preferred channel and a suitable UAE time slot.
                  </p>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-400/40 bg-rose-500/12 px-3 py-2 text-xs text-rose-200"
                  >
                    {error}
                  </p>
                )}

                <div>
                  <label
                    htmlFor="cb-name"
                    className="block text-[11px] font-medium text-[#A7B8CC]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="cb-name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] px-3 text-xs text-[#F7FAFF] focus:border-[#00D9FF] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-[11px] font-medium text-[#A7B8CC]">
                    Contact Preference
                  </span>
                  <div className="mt-1 grid grid-cols-3 gap-1.5">
                    {CALLBACK_CHANNELS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setChannel(c)}
                        className={`min-h-[36px] cursor-pointer rounded-xl border text-[11px] font-semibold transition-colors ${channel === c
                            ? "border-[#00D9FF] bg-[#00D9FF]/18 text-[#F7FAFF]"
                            : "border-[#64BEFF]/20 bg-[#020B1C] text-[#A7B8CC]"
                          }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cb-mobile"
                      className="block text-[11px] font-medium text-[#A7B8CC]"
                    >
                      UAE Mobile / WhatsApp *
                    </label>
                    <input
                      id="cb-mobile"
                      type="tel"
                      autoComplete="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+971 50 123 4567"
                      className="mt-1 min-h-[40px] w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] px-3 text-xs text-[#F7FAFF] focus:border-[#00D9FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cb-email"
                      className="block text-[11px] font-medium text-[#A7B8CC]"
                    >
                      Email *
                    </label>
                    <input
                      id="cb-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1 min-h-[40px] w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] px-3 text-xs text-[#F7FAFF] focus:border-[#00D9FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cb-time"
                    className="block text-[11px] font-medium text-[#A7B8CC]"
                  >
                    Suitable Time (UAE GST)
                  </label>
                  <select
                    id="cb-time"
                    value={suitableTime}
                    onChange={(e) => setSuitableTime(e.target.value)}
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-[#64BEFF]/25 bg-[#020B1C] px-3 text-xs text-[#F7FAFF] focus:border-[#00D9FF] focus:outline-none"
                  >
                    {CALLBACK_TIMES.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-full bg-[#00D9FF] px-4 text-xs font-medium text-[#020B1C] transition-colors hover:bg-[#78EEFF] disabled:opacity-55"
                >
                  {submitting ? "Sending Request..." : "Confirm Callback Request"}
                </button>
              </form>
            )}

            {view === "done" && (
              <div className="space-y-3 p-2 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/18 text-emerald-300">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="font-display text-base font-medium text-[#F7FAFF]">
                  Callback Request Confirmed
                </p>
                {callbackRef && (
                  <p className="font-mono text-xs text-[#78EEFF]">
                    Reference: {callbackRef}
                  </p>
                )}
                <p className="text-xs leading-relaxed text-[#A7B8CC]">
                  Our UAE desk ({OFFICIAL_EMAIL}) will contact you via{" "}
                  <strong className="text-[#F7FAFF]">{channel}</strong> during{" "}
                  <strong className="text-[#F7FAFF]">{suitableTime}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setView("menu");
                    setFullName("");
                    setMobile("");
                    setEmail("");
                  }}
                  className="inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-full border border-[#64BEFF]/30 px-4 text-xs font-medium text-[#78EEFF] hover:border-[#00D9FF]"
                >
                  Back to Support Centre
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Single Floating Launcher Button in DebZero's signature cyan pill language */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={
          open ? "Close DebZero Support Centre" : "Open DebZero Support Centre"
        }
        className="pointer-events-auto group relative flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[#00D9FF] px-4 text-[#020B1C] shadow-[0_12px_36px_rgba(0,217,255,0.34)] transition-all hover:-translate-y-0.5 hover:bg-[#78EEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C]"
      >
        <span className="relative flex items-center justify-center">
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Headphones className="h-5 w-5" aria-hidden="true" />
          )}
          {!open && (
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-[#020B1C] bg-emerald-500"
            />
          )}
        </span>
        <span className="text-xs font-display font-semibold tracking-tight sm:text-[13px]">
          {open ? "Close" : "Support Centre"}
        </span>
      </button>
    </div>
  );
}
