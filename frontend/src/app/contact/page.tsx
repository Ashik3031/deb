import type { Metadata } from "next";
import { Clock, Mail, MapPin, ShieldCheck } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { ContactForm } from "@/components/contact/ContactForm";
import { HAIR, PANEL_BG } from "@/components/home/sectionPrimitives";
import { Reveal, RevealWords } from "@/components/home/ScrollFx";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Connect confidentially with the DebZero UAE debt advisory desk.",
};

// Free to use under the Unsplash License
const PHOTO =
  "https://images.unsplash.com/photo-1775163024488-e88e4a71179f?auto=format&fit=crop&w=1400&q=75";

const DETAILS = [
  {
    icon: Mail,
    label: "Advisory email",
    value: "advisory@debzero.ae",
    href: "mailto:advisory@debzero.ae",
  },
  { icon: Clock, label: "UAE desk hours", value: "Sunday – Friday, 9:00 AM – 6:00 PM GST" },
  { icon: MapPin, label: "Location", value: "Dubai, United Arab Emirates" },
  {
    icon: ShieldCheck,
    label: "Privacy commitment",
    value: "Never shared with third parties without authorization",
  },
];

const STEPS = [
  { title: "You send a message", text: "Share your question in as much or as little detail as you like." },
  { title: "Our team reviews it", text: "Enquiries are reviewed during UAE business hours." },
  { title: "You choose what’s next", text: "Ask more questions, or open a case in the portal when you’re ready." },
];

const FULL = "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16";

export default function ContactPage() {
  return (
    <MarketingShell>
      <style>{`
        @keyframes ct-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes ct-zoom { from { transform: scale(1.2); } to { transform: scale(1); } }
        @supports (animation-timeline: view()) {
          @media (prefers-reduced-motion: no-preference) {
            .ct-line { transform-origin: left; animation: ct-grow linear both; animation-timeline: view(); animation-range: entry 0% cover 40%; }
            .ct-zoom { animation: ct-zoom linear both; animation-timeline: view(); }
          }
        }
      `}</style>

      {/* Hero with form */}
      <section className="relative isolate overflow-clip pb-16 pt-28 lg:pb-24 lg:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]"
          style={{
            backgroundImage:
              "conic-gradient(from 160deg at 75% -8%, transparent 0deg, rgba(120,238,255,0.22) 18deg, transparent 42deg), radial-gradient(50% 50% at 20% 15%, rgba(22,139,255,0.28), transparent 70%)",
          }}
        />

        <div className={`${FULL} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[15px] font-medium text-[#78EEFF]">Contact DebZero</p>
            </Reveal>
            <RevealWords
              text="Speak with our UAE advisory desk."
              delay={120}
              accentFrom={3}
              accentClassName="bg-gradient-to-r from-[#78EEFF] to-[#00D9FF] bg-clip-text text-transparent"
              className="mt-4 font-display text-[clamp(2.75rem,5.5vw,5rem)] font-medium leading-[1.02] tracking-[-0.05em] text-[#F7FAFF]"
            />
            <Reveal delay={500}>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-[#A7B8CC]">
                Whether you have a quick question about our advisory scope or want
                guidance before opening a portal case, every conversation is
                strictly confidential.
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {DETAILS.map(({ icon: Icon, label, value, href }, i) => (
                <Reveal as="li" key={label} delay={600 + i * 100}>
                  <div
                    className={`h-full rounded-[24px] border ${HAIR} p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_-10px_rgba(0,217,255,0.5)]`}
                    style={PANEL_BG}
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00D9FF]/15 text-[#78EEFF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-sm text-[#A7B8CC]">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block break-words font-medium text-[#F7FAFF] underline underline-offset-4 hover:text-[#78EEFF]">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 font-medium text-[#F7FAFF]">{value}</p>
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={250} className="lg:col-span-6">
            <div
              className={`rounded-[36px] border ${HAIR} p-6 shadow-[0_0_100px_-30px_rgba(0,217,255,0.55)] sm:p-10`}
              style={PANEL_BG}
            >
              <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.25rem)] font-medium tracking-[-0.035em] text-[#F7FAFF]">
                Send a confidential message
              </h2>
              <p className="mt-2 text-[15px] text-[#A7B8CC]">
                Our advisory team reviews enquiries during UAE business hours.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What happens next */}
      <section className="py-12 lg:py-20">
        <div className={FULL}>
          <div className={`relative h-64 overflow-clip rounded-[32px] border ${HAIR} lg:h-96`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTO} alt="" loading="lazy" className="ct-zoom absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#020B1C] via-[#020B1C]/40 to-transparent" />
            <h2 className="absolute bottom-6 left-6 font-display text-[clamp(1.9rem,3.5vw,3.25rem)] font-medium tracking-[-0.045em] text-[#F7FAFF] sm:left-10">
              What happens next
            </h2>
          </div>

          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 150}>
                <span aria-hidden="true" className="ct-line block h-0.5 bg-gradient-to-r from-[#168BFF] to-[#78EEFF]" />
                <span className="mt-6 block font-display text-5xl text-[#78EEFF]">{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-medium text-[#F7FAFF]">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#A7B8CC]">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </MarketingShell>
  );
}