import type { Metadata } from "next";
import { Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect confidentially with the DebZero UAE debt advisory desk.",
};

export default function ContactPage() {
  return (
    <MarketingShell>
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <Badge tone="cyan">Contact DebZero</Badge>
              <h1 className="font-display text-4xl font-extrabold text-[#F7FAFF] sm:text-5xl leading-tight">
                Speak With Our{" "}
                <span className="dz-cyan-text">UAE Advisory Desk.</span>
              </h1>
              <p className="text-base leading-relaxed text-[#A7B8CC]">
                Whether you have a quick question about our advisory scope or
                want guidance before opening a portal case, every conversation is
                strictly confidential.
              </p>

              <div className="space-y-3.5 pt-2">
                {[
                  {
                    icon: MapPin,
                    label: "Location",
                    value: "Dubai, United Arab Emirates",
                  },
                  {
                    icon: Mail,
                    label: "Advisory Email",
                    value: "advisory@debzero.ae",
                  },
                  {
                    icon: Clock,
                    label: "UAE Desk Hours",
                    value: "Sunday – Friday, 9:00 AM – 6:00 PM GST",
                  },
                  {
                    icon: ShieldCheck,
                    label: "Privacy Commitment",
                    value: "Never shared with third parties without authorization",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <GlassPanel key={item.label} className="flex items-start gap-3.5 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#78EEFF]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#A7B8CC]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#F7FAFF]">
                          {item.value}
                        </p>
                      </div>
                    </GlassPanel>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <GlassPanel elevated className="p-6 sm:p-8 lg:p-10">
                <h2 className="font-display text-2xl font-bold text-[#F7FAFF]">
                  Send a Confidential Message
                </h2>
                <p className="mt-1.5 text-sm text-[#A7B8CC]">
                  Our advisory team reviews enquiries during UAE business hours.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </GlassPanel>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
