"use client";

import * as React from "react";
import { CheckCircle2, Send } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea } from "@/components/ui/FormControls";
import { useToast } from "@/components/ui/ToastProvider";

const TOPICS = [
  "Debt Restructuring Advisory",
  "Debt Settlement Guidance",
  "Credit Consolidation Planning",
  "Financial Wellness Coaching",
  "Customer Portal Support",
  "General Enquiry",
];

export function ContactForm() {
  const { pushToast } = useToast();
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [topic, setTopic] = React.useState(TOPICS[0]);
  const [message, setMessage] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.submitEnquiry({
        fullName,
        email,
        mobile,
        topic,
        message,
        consent,
      });
      setSubmittedRef(res.enquiryId);
      pushToast({
        tone: "success",
        title: "Enquiry received",
        description: res.message,
      });
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : "Unable to send your enquiry right now. Please try again.";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/8 p-7 text-center space-y-3">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="font-display text-2xl font-bold text-[#F7FAFF]">
          Confidential Enquiry Received
        </h2>
        <p className="text-sm text-[#A7B8CC] max-w-md mx-auto">
          Thank you, {fullName}. Your message has been securely logged with the
          DebZero UAE advisory desk (Reference: <span className="text-[#78EEFF]">{submittedRef.slice(0, 8).toUpperCase()}</span>).
        </p>
        <div className="pt-3">
          <Button
            variant="secondary"
            onClick={() => {
              setSubmittedRef(null);
              setMessage("");
              setConsent(false);
            }}
          >
            Send Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-label="Contact enquiry form">
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-400/35 bg-rose-500/12 px-4 py-3 text-sm text-rose-200"
        >
          {error}
        </div>
      )}

      <Field id="contact-name" label="Full name" required>
        <Input
          id="contact-name"
          name="fullName"
          type="text"
          autoComplete="name"
          enterKeyHint="next"
          required
          minLength={2}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Your full name"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-email" label="Email address" required>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            enterKeyHint="next"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </Field>

        <Field id="contact-mobile" label="UAE Mobile (optional)">
          <Input
            id="contact-mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            enterKeyHint="next"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+971 50 000 0000"
          />
        </Field>
      </div>

      <Field id="contact-topic" label="How can we help?" required>
        <Select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </Select>
      </Field>

      <Field
        id="contact-message"
        label="Brief overview"
        required
        hint="Please avoid sharing full card numbers or passwords here."
      >
        <Textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={2500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share a brief summary of your question or what you would like to discuss..."
        />
      </Field>

      <div className="flex items-start gap-3">
        <input
          id="contact-consent"
          name="consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-5 w-5 rounded border-[#64BEFF]/35 bg-[#07162D] accent-[#00D9FF] cursor-pointer"
        />
        <label htmlFor="contact-consent" className="text-xs leading-relaxed text-[#A7B8CC] cursor-pointer">
          I understand this enquiry is handled confidentially under DebZero&apos;s{" "}
          <a href="/privacy" className="text-[#78EEFF] underline">
            Privacy Policy
          </a>{" "}
          and does not constitute a credit application or binding advisory mandate.
        </label>
      </div>

      <Button type="submit" variant="primary" size="lg" loading={submitting} className="w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        Send Confidential Enquiry
      </Button>
    </form>
  );
}
