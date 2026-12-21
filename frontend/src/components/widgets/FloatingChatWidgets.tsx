"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PRICED_SERVICES, WHATSAPP_NUMBER } from "@/lib/content";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/ToastProvider";

type WidgetMode = "none" | "chat" | "whatsapp";

type LeadStage = "idle" | "service" | "band" | "name" | "mobile" | "email" | "submitted";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
  quickReplies?: string[];
  link?: { href: string; label: string; external?: boolean };
  leadRef?: string;
}

interface LeadDraft {
  service: string;
  band: string;
  fullName: string;
  mobile: string;
  email: string;
}

const WHATSAPP_TOPICS = [
  "Early deferment (AED 299)",
  "Settlement & restructuring (AED 2,999)",
  "SME settlement & restructuring (AED 5,999)",
  "Credit health guidance (AED 499)",
  "Legal-assisted support (AED 4,999)",
  "Free Debt Assessment (No login)",
];

const LEAD_SERVICE_CHIPS = [
  "Early deferment (AED 299)",
  "Settlement & restructuring (AED 2,999)",
  "SME settlement (AED 5,999)",
  "Credit health guidance (AED 499)",
  "Legal-assisted support (AED 4,999)",
  "Not sure — advise me",
];

const LEAD_BAND_CHIPS = [
  "Under AED 50,000",
  "AED 50,000 – 150,000",
  "AED 150,000 – 350,000",
  "Above AED 350,000",
  "Prefer to discuss",
];

const INITIAL_QUICK_REPLIES = [
  "Get Free Callback / Assessment",
  "View Services & Pricing",
  "How does the 5-step process work?",
  "SME or Legal support",
];

function nowLabel(): string {
  try {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "Just now";
  }
}

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;
}

function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: "welcome-1",
      sender: "bot",
      text: "Hello! Welcome to DebZero UAE. I can share our transparent one-time fees, explain our 5-step process, or connect you with a specialist right here—no login required.",
      time: nowLabel(),
      quickReplies: INITIAL_QUICK_REPLIES,
    },
  ];
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2C8.944 3.2 3.2 8.942 3.2 16c0 2.256.592 4.46 1.716 6.4L3.1 29.05l6.824-1.788A12.74 12.74 0 0 0 16.004 28.8C23.06 28.8 28.8 23.058 28.8 16c0-7.058-5.74-12.8-12.796-12.8Zm0 23.432a10.6 10.6 0 0 1-5.408-1.48l-.388-.23-4.05 1.062 1.082-3.948-.252-.404a10.58 10.58 0 0 1-1.622-5.632c0-5.864 4.772-10.634 10.642-10.634 5.864 0 10.632 4.77 10.632 10.634 0 5.864-4.768 10.632-10.636 10.632Zm5.834-7.964c-.32-.16-1.89-.932-2.182-1.038-.294-.108-.506-.16-.72.16-.214.32-.826 1.038-1.012 1.252-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55h-.614c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.214 2.256 3.444 5.466 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.386.186-1.518-.08-.134-.294-.214-.614-.374Z" />
    </svg>
  );
}

export function FloatingChatWidgets() {
  const pathname = usePathname();
  const { pushToast } = useToast();

  const [mode, setMode] = React.useState<WidgetMode>("none");

  // WhatsApp state
  const [waTopic, setWaTopic] = React.useState<string>(WHATSAPP_TOPICS[1]);
  const [waCustomMessage, setWaCustomMessage] = React.useState<string>("");

  // Chatbot state
  const [messages, setMessages] = React.useState<ChatMessage[]>(() =>
    createInitialMessages()
  );
  const [input, setInput] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [leadStage, setLeadStage] = React.useState<LeadStage>("idle");
  const [leadDraft, setLeadDraft] = React.useState<LeadDraft>({
    service: "",
    band: "",
    fullName: "",
    mobile: "",
    email: "",
  });

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Close with Escape
  React.useEffect(() => {
    if (mode === "none") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMode("none");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode]);

  // Auto-scroll chat feed
  React.useEffect(() => {
    if (mode === "chat" && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, mode]);

  // Focus input when chat opens
  React.useEffect(() => {
    if (mode === "chat") {
      const id = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(id);
    }
  }, [mode]);

  // Hide inside customer portal so we never overlap the mobile bottom nav bar
  if (pathname?.startsWith("/portal")) {
    return null;
  }

  function appendBotReply(msg: Omit<ChatMessage, "id" | "sender" | "time">) {
    setTyping(true);
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          sender: "bot",
          time: nowLabel(),
          ...msg,
        },
      ]);
      setTyping(false);
    }, 320);
  }

  function resetChat() {
    setMessages(createInitialMessages());
    setLeadStage("idle");
    setLeadDraft({ service: "", band: "", fullName: "", mobile: "", email: "" });
    setInput("");
    setTyping(false);
  }

  function startLeadCapture() {
    setLeadStage("service");
    appendBotReply({
      text: "I can arrange a confidential free assessment callback for you right now—no login needed. Step 1 of 5: Which service are you interested in?",
      quickReplies: LEAD_SERVICE_CHIPS,
    });
  }

  async function finalizeLead(finalDraft: LeadDraft) {
    setTyping(true);
    try {
      const summary = [
        "Live Chatbot Lead Capture",
        `Service Interest: ${finalDraft.service}`,
        `Commitment Band: ${finalDraft.band}`,
        `Name: ${finalDraft.fullName}`,
        `Mobile/WhatsApp: ${finalDraft.mobile}`,
        `Email: ${finalDraft.email}`,
      ].join(" | ");

      const res = await api.submitEnquiry({
        fullName: finalDraft.fullName,
        email: finalDraft.email,
        mobile: finalDraft.mobile,
        topic: `Live Chat Lead — ${finalDraft.service}`,
        message: summary,
        consent: true,
      });

      setLeadStage("submitted");
      const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello DebZero UAE, I just submitted a chat enquiry (Ref: ${res.enquiryId}) for ${finalDraft.service}. My name is ${finalDraft.fullName}.`
      )}`;

      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          sender: "bot",
          time: nowLabel(),
          leadRef: res.enquiryId,
          text: `Thank you, ${finalDraft.fullName.split(" ")[0]}! Your confidential request is logged with our UAE advisory desk. A specialist will contact you shortly on ${finalDraft.mobile}.`,
          link: {
            href: waHref,
            label: "Continue instantly on WhatsApp",
            external: true,
          },
          quickReplies: ["View Services & Pricing", "Start another enquiry"],
        },
      ]);

      pushToast({
        tone: "success",
        title: "Lead submitted via live chat",
        description: `Reference ${res.enquiryId} received by our UAE advisory desk.`,
      });
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          sender: "bot",
          time: nowLabel(),
          text: "I ran into a brief connection snag saving your request. You can complete our 90-second Easy Free Assessment page or message us directly on WhatsApp.",
          link: { href: "/free-assessment", label: "Open Easy Free Assessment" },
          quickReplies: ["Try submitting again"],
        },
      ]);
    } finally {
      setTyping(false);
    }
  }

  function handleUserMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || typing) return;

    setMessages((prev) => [
      ...prev,
      { id: makeId(), sender: "user", text, time: nowLabel() },
    ]);
    setInput("");

    const lower = text.toLowerCase();

    if (lower === "start another enquiry" || lower === "try submitting again") {
      setLeadDraft({ service: "", band: "", fullName: "", mobile: "", email: "" });
      startLeadCapture();
      return;
    }

    // Active lead-capture flow
    if (leadStage === "service") {
      setLeadDraft((d) => ({ ...d, service: text }));
      setLeadStage("band");
      appendBotReply({
        text: `Got it — ${text}. Step 2 of 5: What is your approximate total UAE debt / commitment range?`,
        quickReplies: LEAD_BAND_CHIPS,
      });
      return;
    }

    if (leadStage === "band") {
      setLeadDraft((d) => ({ ...d, band: text }));
      setLeadStage("name");
      appendBotReply({
        text: "Step 3 of 5: What is your full name?",
      });
      return;
    }

    if (leadStage === "name") {
      if (text.length < 2) {
        appendBotReply({
          text: "Please enter your full name (at least 2 characters) so our advisor knows how to address you.",
        });
        return;
      }
      setLeadDraft((d) => ({ ...d, fullName: text }));
      setLeadStage("mobile");
      appendBotReply({
        text: `Nice to meet you, ${text.split(" ")[0]}. Step 4 of 5: What is your UAE mobile or WhatsApp number? (e.g., +971 50 123 4567)`,
      });
      return;
    }

    if (leadStage === "mobile") {
      const digits = text.replace(/\D/g, "");
      if (digits.length < 7) {
        appendBotReply({
          text: "Please share a valid mobile or WhatsApp number with at least 7 digits so our advisor can reach you.",
        });
        return;
      }
      setLeadDraft((d) => ({ ...d, mobile: text }));
      setLeadStage("email");
      appendBotReply({
        text: "Final step (5 of 5): What email address should we send your confidential reference and summary to?",
      });
      return;
    }

    if (leadStage === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
        appendBotReply({
          text: "That does not look like a valid email address—could you please double-check and type it again?",
        });
        return;
      }
      const completed: LeadDraft = { ...leadDraft, email: text };
      setLeadDraft(completed);
      void finalizeLead(completed);
      return;
    }

    // Idle / Q&A intent routing
    if (
      lower.includes("callback") ||
      lower.includes("call me") ||
      lower.includes("free assessment") ||
      lower.includes("get started") ||
      lower.includes("apply") ||
      lower.includes("help me") ||
      lower.includes("talk to") ||
      lower.includes("advisor") ||
      lower.includes("start")
    ) {
      startLeadCapture();
      return;
    }

    if (
      lower.includes("price") ||
      lower.includes("pricing") ||
      lower.includes("fee") ||
      lower.includes("cost") ||
      lower.includes("aed") ||
      lower.includes("vat") ||
      lower.includes("services")
    ) {
      const priceLines = PRICED_SERVICES.map(
        (s) => `• ${s.title}: ${s.priceAed}`
      ).join("\n");
      appendBotReply({
        text: `Our transparent one-time service fees (exclusive of 5% VAT):\n${priceLines}\n\nInitial assessment is completely free with no login required.`,
        link: { href: "/services", label: "Explore All Services & Pricing" },
        quickReplies: [
          "Get Free Callback / Assessment",
          "How does the 5-step process work?",
        ],
      });
      return;
    }

    if (
      lower.includes("process") ||
      lower.includes("how it works") ||
      lower.includes("step") ||
      lower.includes("intake") ||
      lower.includes("rebuild")
    ) {
      appendBotReply({
        text: "Every DebZero engagement follows 5 clear stages:\n01 Intake → 02 Assess → 03 Validate → 04 Settle → 05 Rebuild.\n\nYou always know your exact milestone and next action.",
        link: { href: "/free-assessment", label: "Start 90-Second Free Assessment" },
        quickReplies: [
          "Get Free Callback / Assessment",
          "View Services & Pricing",
        ],
      });
      return;
    }

    if (lower.includes("deferment") || lower.includes("early")) {
      appendBotReply({
        text: "Early deferment is AED 299 (one-time, excl. 5% VAT). It helps UAE residents proactively request short-term payment relief before accounts fall overdue.",
        link: {
          href: "/services/early-deferment",
          label: "View Early Deferment Details",
        },
        quickReplies: [
          "Get Free Callback / Assessment",
          "View Services & Pricing",
        ],
      });
      return;
    }

    if (lower.includes("sme") || lower.includes("business") || lower.includes("company")) {
      appendBotReply({
        text: "SME settlement & restructuring is AED 5,999 (one-time, excl. 5% VAT), designed for UAE businesses managing commercial loans, working capital, and trade credit.",
        link: {
          href: "/services/sme-settlement-and-restructuring",
          label: "View SME Advisory Details",
        },
        quickReplies: [
          "Get Free Callback / Assessment",
          "View Services & Pricing",
        ],
      });
      return;
    }

    if (
      lower.includes("legal") ||
      lower.includes("court") ||
      lower.includes("cheque") ||
      lower.includes("notice") ||
      lower.includes("travel")
    ) {
      appendBotReply({
        text: "Legal-assisted support is AED 4,999 (one-time, excl. 5% VAT). We organize your financial settlement dossier and coordinate alongside licensed UAE legal professionals. Priority triage within 24–48 working hours.",
        link: {
          href: "/services/legal-assisted-support",
          label: "View Legal-Assisted Support",
        },
        quickReplies: [
          "Get Free Callback / Assessment",
          "View Services & Pricing",
        ],
      });
      return;
    }

    if (lower.includes("credit") || lower.includes("aecb") || lower.includes("score")) {
      appendBotReply({
        text: "Credit health guidance is AED 499 (one-time, excl. 5% VAT). It covers AECB profile factors, utilization optimization, clearance verification, and a 90-day rebuild plan.",
        link: {
          href: "/services/credit-health-guidance",
          label: "View Credit Health Guidance",
        },
        quickReplies: [
          "Get Free Callback / Assessment",
          "View Services & Pricing",
        ],
      });
      return;
    }

    if (
      lower.includes("settlement") ||
      lower.includes("restructur") ||
      lower.includes("loan") ||
      lower.includes("card")
    ) {
      appendBotReply({
        text: "Individual Settlement & restructuring is AED 2,999 (one-time, excl. 5% VAT)—our most popular solution for managing multiple UAE credit cards, personal loans, or overdue balances.",
        link: {
          href: "/services/settlement-and-restructuring",
          label: "View Settlement & Restructuring",
        },
        quickReplies: [
          "Get Free Callback / Assessment",
          "View Services & Pricing",
        ],
      });
      return;
    }

    if (lower.includes("whatsapp")) {
      appendBotReply({
        text: "You can reach our UAE advisory desk directly on WhatsApp using the green WhatsApp button right next to this chat, or leave your details here for a callback.",
        quickReplies: [
          "Get Free Callback / Assessment",
          "View Services & Pricing",
        ],
      });
      return;
    }

    // Default helpful response nudging towards lead capture
    appendBotReply({
      text: "Thanks for reaching out! Our UAE advisory specialists handle Early deferment (AED 299), Credit health guidance (AED 499), Settlement & restructuring (AED 2,999), Legal-assisted support (AED 4,999), and SME restructuring (AED 5,999)—all excl. 5% VAT.\n\nWould you like a free confidential callback right now?",
      link: { href: "/free-assessment", label: "Or open the Easy Free Assessment" },
      quickReplies: [
        "Get Free Callback / Assessment",
        "View Services & Pricing",
      ],
    });
  }

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    waCustomMessage.trim()
      ? `Hello DebZero UAE, I am inquiring about ${waTopic}. ${waCustomMessage.trim()}`
      : `Hello DebZero UAE, I would like confidential guidance regarding: ${waTopic}.`
  )}`;

  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {/* ═════════════ WHATSAPP QUICK-CHAT PANEL ═════════════ */}
      {mode === "whatsapp" && (
        <section
          role="dialog"
          aria-label="DebZero WhatsApp Support Widget"
          className="pointer-events-auto w-[min(calc(100vw-2rem),22.5rem)] overflow-hidden rounded-[24px] border border-[#25D366]/35 bg-[#041226]/95 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#0e3c26] via-[#0b2e21] to-[#071c1b] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-[#031a0d] shadow-[0_0_20px_rgba(37,211,102,0.45)]">
                <WhatsAppIcon className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0b2e21] bg-emerald-300" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#F7FAFF]">
                  DebZero WhatsApp Desk
                </p>
                <p className="text-[11px] text-emerald-200/90">
                  UAE Advisory · Confidential Reply
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMode("none")}
              aria-label="Close WhatsApp widget"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#D2E2F5] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-4 p-4">
            <div className="rounded-2xl rounded-tl-sm border border-[#25D366]/20 bg-[#07162D] p-3.5 text-xs leading-relaxed text-[#D2E2F5]">
              Assalamu Alaikum / Hello! Select a topic below and start a direct, confidential WhatsApp chat with our UAE debt advisory desk.
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]">
                Choose a topic
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {WHATSAPP_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setWaTopic(topic)}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      waTopic === topic
                        ? "border-[#25D366] bg-[#25D366]/18 text-[#F7FAFF]"
                        : "border-[#64BEFF]/20 bg-[#020B1C]/70 text-[#A7B8CC] hover:border-[#25D366]/50"
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="wa-custom-note"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7B8CC]"
              >
                Optional message
              </label>
              <input
                id="wa-custom-note"
                type="text"
                value={waCustomMessage}
                onChange={(e) => setWaCustomMessage(e.target.value)}
                placeholder="Type a quick note (optional)..."
                className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#64BEFF]/20 bg-[#020B1C] px-3 text-xs text-[#F7FAFF] placeholder:text-[#A7B8CC]/55 focus:border-[#25D366] focus:outline-none"
              />
            </div>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-[#021208] shadow-[0_8px_24px_rgba(37,211,102,0.3)] transition-all hover:bg-[#32e074]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Start WhatsApp Chat
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#A7B8CC]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
              Private UAE desk · Sun–Fri, 9:00 AM – 7:00 PM GST
            </p>
          </div>
        </section>
      )}

      {/* ═════════════ LIVE LEAD-COLLECTION CHATBOT PANEL ═════════════ */}
      {mode === "chat" && (
        <section
          role="dialog"
          aria-label="DebZero Live Advisory Chatbot"
          className="pointer-events-auto flex h-[min(34rem,calc(100dvh-7.5rem))] w-[min(calc(100vw-2rem),24rem)] flex-col overflow-hidden rounded-[24px] border border-[#00D9FF]/35 bg-[#041226]/96 shadow-[0_24px_80px_rgba(0,0,0,0.72)] backdrop-blur-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#64BEFF]/18 bg-gradient-to-r from-[#071A36] via-[#0B2242] to-[#07162D] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#00D9FF] to-[#168BFF] text-[#020B1C] shadow-[0_0_20px_rgba(0,217,255,0.4)]">
                <Bot className="h-5 w-5" aria-hidden="true" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#071A36] bg-emerald-400" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#F7FAFF]">
                  DebZero Live Assistant
                </p>
                <p className="text-[11px] text-[#78EEFF]">
                  Online · Instant Pricing & Free Assessment
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Restart chat conversation"
                title="Restart chat"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#A7B8CC] transition-colors hover:bg-white/10 hover:text-[#F7FAFF]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setMode("none")}
                aria-label="Close live chat"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#A7B8CC] transition-colors hover:bg-white/10 hover:text-[#F7FAFF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Active lead-capture progress ribbon */}
          {leadStage !== "idle" && leadStage !== "submitted" && (
            <div className="flex items-center justify-between border-b border-[#00D9FF]/20 bg-[#00D9FF]/10 px-4 py-1.5 text-[11px] text-[#78EEFF]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Free Assessment Callback (No login)
              </span>
              <span className="font-mono text-[10px]">
                Step{" "}
                {leadStage === "service"
                  ? "1/5"
                  : leadStage === "band"
                  ? "2/5"
                  : leadStage === "name"
                  ? "3/5"
                  : leadStage === "mobile"
                  ? "4/5"
                  : "5/5"}
              </span>
            </div>
          )}

          {/* Message Feed */}
          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                    msg.sender === "user"
                      ? "rounded-br-sm bg-gradient-to-r from-[#00D9FF] to-[#168BFF] font-medium text-[#020B1C]"
                      : "rounded-bl-sm border border-[#64BEFF]/20 bg-[#07162D] text-[#E6F1FF]"
                  }`}
                >
                  {msg.leadRef && (
                    <div className="mb-2 flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-400/12 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Reference: {msg.leadRef}
                    </div>
                  )}

                  {msg.text}

                  {msg.link && (
                    <div className="mt-2.5">
                      {msg.link.external ? (
                        <a
                          href={msg.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-[11px] font-semibold text-[#021208] transition-colors hover:bg-[#32e074]"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          {msg.link.label}
                        </a>
                      ) : (
                        <Link
                          href={msg.link.href}
                          onClick={() => setMode("none")}
                          className="inline-flex items-center gap-1 rounded-full border border-[#00D9FF]/45 bg-[#00D9FF]/12 px-3 py-1.5 text-[11px] font-semibold text-[#78EEFF] transition-colors hover:bg-[#00D9FF]/22"
                        >
                          {msg.link.label}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  )}
                </div>

                <span className="mt-1 px-1 text-[10px] text-[#A7B8CC]/70">
                  {msg.time}
                </span>

                {/* Quick Reply Chips on the latest bot message */}
                {msg.sender === "bot" &&
                  msg.quickReplies &&
                  msg.id === messages[messages.length - 1]?.id &&
                  !typing && (
                    <div className="mt-2 flex max-w-[95%] flex-wrap gap-1.5">
                      {msg.quickReplies.map((reply) => (
                        <button
                          key={reply}
                          type="button"
                          onClick={() => handleUserMessage(reply)}
                          className="cursor-pointer rounded-full border border-[#00D9FF]/35 bg-[#0B1E38]/90 px-3 py-1.5 text-left text-[11px] font-medium text-[#D2E2F5] transition-all hover:border-[#00D9FF] hover:bg-[#00D9FF]/18 hover:text-[#F7FAFF]"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {typing && (
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#64BEFF]/20 bg-[#07162D] px-3.5 py-2.5 text-xs text-[#78EEFF] w-fit">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00D9FF]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00D9FF] [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00D9FF] [animation-delay:300ms]" />
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleUserMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#64BEFF]/18 bg-[#020B1C]/90 p-3"
          >
            <input
              ref={inputRef}
              type={
                leadStage === "email"
                  ? "email"
                  : leadStage === "mobile"
                  ? "tel"
                  : "text"
              }
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                leadStage === "name"
                  ? "Enter your full name..."
                  : leadStage === "mobile"
                  ? "Enter UAE mobile / WhatsApp..."
                  : leadStage === "email"
                  ? "Enter your email address..."
                  : "Ask about pricing, process, or request a callback..."
              }
              aria-label="Message DebZero live assistant"
              className="min-h-[42px] flex-1 rounded-full border border-[#64BEFF]/25 bg-[#07162D] px-4 text-xs text-[#F7FAFF] placeholder:text-[#A7B8CC]/60 focus:border-[#00D9FF] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#00D9FF] to-[#168BFF] text-[#020B1C] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* ═════════════ FLOATING LAUNCHER BUTTONS ═════════════ */}
      <div className="pointer-events-auto flex flex-col items-end gap-2.5">
        {/* WhatsApp Launcher */}
        <button
          type="button"
          onClick={() => setMode((m) => (m === "whatsapp" ? "none" : "whatsapp"))}
          aria-expanded={mode === "whatsapp"}
          aria-label="Open DebZero WhatsApp chat widget"
          className="group relative flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-[#25D366]/50 bg-[#25D366] px-3.5 text-[#021208] shadow-[0_12px_32px_rgba(37,211,102,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#32e074] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C] sm:px-4"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="hidden text-xs font-bold tracking-tight sm:inline">
            WhatsApp
          </span>
        </button>

        {/* DebZero Live Chatbot Launcher */}
        <button
          type="button"
          onClick={() => setMode((m) => (m === "chat" ? "none" : "chat"))}
          aria-expanded={mode === "chat"}
          aria-label="Open DebZero live advisory chatbot"
          className="group relative flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-[#78EEFF]/45 bg-gradient-to-r from-[#00D9FF] to-[#168BFF] px-3.5 text-[#020B1C] shadow-[0_12px_36px_rgba(0,217,255,0.4)] transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78EEFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020B1C] sm:px-4"
        >
          <span className="relative flex items-center justify-center">
            {mode === "chat" ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
            )}
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-[#020B1C] bg-emerald-400" />
          </span>
          <span className="hidden text-xs font-bold tracking-tight sm:inline">
            Live Chat
          </span>
        </button>
      </div>
    </div>
  );
}
