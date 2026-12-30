import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarClock,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { DebZero360Section } from "@/components/home/DebZero360Section";
import {
  BTN_GHOST,
  BTN_PRIMARY,
  CONTAINER,
  HAIR,
} from "@/components/home/sectionPrimitives";

export const metadata: Metadata = {
  title: "DebZero 360° — Smart Payment Tracking & Reminders",
  description:
    "Every payment. Every commitment. One place. Explore the interactive DebZero 360° sample dashboard and start a 30-day free trial without a card.",
};

const BILLING_GUARDS = [
  {
    icon: CreditCard,
    title: "Start without a card",
    text: "Begin your 30-day free trial (or 3-month complimentary benefit for existing advisory customers) with no card required upfront.",
  },
  {
    icon: ShieldCheck,
    title: "Explicit renewal opt-in",
    text: "Saving a payment method during your trial never authorises a charge. Automatic renewal only activates if you explicitly opt in.",
  },
  {
    icon: Bell,
    title: "Expiry reminders first",
    text: "We send reminders before your trial ends. If you haven’t subscribed, premium access pauses at expiry without charging you.",
  },
  {
    icon: CalendarClock,
    title: "Cancel anytime in dashboard",
    text: "Manage your plan, payment method, and updated renewal status directly inside your DebZero Customer Portal.",
  },
];

export default function DebZero360Page() {
  return (
    <MarketingShell>
      <div className="pt-20 sm:pt-24">
        <DebZero360Section standalone />
      </div>

      <section className={`border-t ${HAIR} bg-[#020B1C] py-16 lg:py-24`}>
        <div className={CONTAINER}>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-medium tracking-[-0.03em] text-[#F7FAFF] sm:text-3xl">
              Flexible subscription built on explicit consent.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC] sm:text-base">
              Clear billing safeguards so you always remain in full control of
              your DebZero 360° membership.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BILLING_GUARDS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className={`rounded-[24px] border ${HAIR} bg-[#64BEFF]/[0.04] p-6 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)]`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#07162D]/80 text-[#78EEFF]">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-medium text-[#F7FAFF]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B8CC]">
                  {text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/portal/payments?startTrial=1&tier=new"
              className={BTN_PRIMARY}
            >
              Start My 30-Day Free Trial
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/free-assessment" className={BTN_GHOST}>
              Get My Free Assessment
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
