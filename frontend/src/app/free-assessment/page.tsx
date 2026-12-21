import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Lock, PhoneCall, UserX } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { EasyAssessmentFlow } from "@/components/assessment/EasyAssessmentFlow";
import { HAIR, PANEL_BG } from "@/components/home/sectionPrimitives";
import { Reveal } from "@/components/home/ScrollFx";

export const metadata: Metadata = {
  title: "Free Debt Assessment — No Login Required",
  description:
    "Complete a confidential 90-second UAE debt assessment with DebZero without creating an account. Get a personalized service recommendation and transparent pricing.",
};

const ASSURANCES = [
  { icon: Clock, text: "Under 90 seconds" },
  { icon: UserX, text: "No account needed" },
  { icon: Lock, text: "Confidential" },
  { icon: PhoneCall, text: "Callback your way" },
];

const STEPS = [
  { title: "Share a snapshot", text: "Tell us about your UAE commitments. A quick overview is enough to start." },
  { title: "See a recommendation", text: "Get an instant suggestion for the service that may suit you." },
  { title: "Hear from us", text: "Receive a callback on your preferred channel." },
];

const LINK = "font-medium text-[#78EEFF] underline underline-offset-4";

export default function FreeAssessmentPage() {
  return (
    <MarketingShell>
      <section className="relative isolate overflow-clip pb-16 pt-28 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]"
          style={{
            backgroundImage:
              "conic-gradient(from 160deg at 78% -8%, transparent 0deg, rgba(120,238,255,0.18) 18deg, transparent 42deg), radial-gradient(60% 45% at 50% 0%, rgba(22,139,255,0.22), transparent 70%)",
          }}
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.045em] text-[#F7FAFF]">
              Get clarity on your options in{" "}
              <span className="bg-gradient-to-r from-[#78EEFF] to-[#00D9FF] bg-clip-text text-transparent">
                under 90 seconds.
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#A7B8CC]">
              A free, simple check of your UAE commitments. No registration.
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2">
              {ASSURANCES.map(({ icon: Icon, text }) => (
                <li key={text} className={`inline-flex items-center gap-2 rounded-full border ${HAIR} bg-[#07162D]/60 px-4 py-2 text-sm text-[#D2E2F5]`}>
                  <Icon className="h-4 w-4 text-[#78EEFF]" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`mt-10 rounded-[32px] border ${HAIR} p-2 shadow-[0_0_100px_-30px_rgba(0,217,255,0.5)] sm:p-6`}
            style={PANEL_BG}
          >
            <EasyAssessmentFlow />
          </div>

          <h2 className="mt-20 text-center font-display text-3xl font-medium tracking-[-0.035em] text-[#F7FAFF]">
            How it works
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 120}>
                <div className={`h-full rounded-[24px] border ${HAIR} p-6`} style={PANEL_BG}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00D9FF]/15 font-medium text-[#78EEFF]">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-medium text-[#F7FAFF]">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#A7B8CC]">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <p className="mt-12 text-center text-sm text-[#A7B8CC]">
            Already a DebZero client?{" "}
            <Link href="/login" className={LINK}>Sign in to your Customer Portal</Link>
            {" "}or{" "}
            <Link href="/services" className={LINK}>view transparent pricing</Link>.
          </p>
        </div>
      </section>
    </MarketingShell>
  );
}