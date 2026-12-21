import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  Info,
  Users,
} from "lucide-react";
import { SERVICES } from "@/lib/content";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <MarketingShell>
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm text-[#A7B8CC] hover:text-[#78EEFF] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Solutions
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            {/* Main Column */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <Badge tone="cyan">{service.category}</Badge>
                <h1 className="mt-4 font-display text-3xl font-extrabold text-[#F7FAFF] sm:text-5xl leading-tight">
                  {service.title}
                </h1>
                <p className="mt-3 text-lg font-medium text-[#78EEFF]">
                  {service.tagline}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#A7B8CC]">
                  {service.summary}
                </p>
              </div>

              <GlassPanel className="p-6 sm:p-7">
                <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-[#F7FAFF]">
                  <Users className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
                  Who This Advisory Track Supports
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#A7B8CC]">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                        aria-hidden="true"
                      />
                      <span className="text-[#F7FAFF]">{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassPanel>

              <GlassPanel className="p-6 sm:p-7">
                <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-[#F7FAFF]">
                  <FileCheck2 className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
                  Scope of Advisory Work
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.whatWeCover.map((item, idx) => (
                    <div
                      key={item}
                      className="rounded-xl border border-[#64BEFF]/16 bg-[#020B1C]/60 p-4"
                    >
                      <span className="font-display text-xs font-bold text-[#78EEFF]">
                        0{idx + 1}
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#F7FAFF]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassPanel>

              <div className="rounded-2xl border border-amber-400/25 bg-amber-500/8 p-5 flex items-start gap-3">
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-200"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-amber-100/90">
                  <strong className="font-semibold text-amber-100">
                    Transparency Note:
                  </strong>{" "}
                  {service.importantNote}
                </p>
              </div>
            </div>

            {/* Sticky Action Sidebar */}
            <aside className="lg:col-span-4 space-y-5">
              <GlassPanel elevated className="p-6 sm:p-7 lg:sticky lg:top-28">
                <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                  What You Receive
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#A7B8CC]">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                        aria-hidden="true"
                      />
                      <span className="text-[#F7FAFF]">{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl border border-[#64BEFF]/16 bg-[#020B1C]/65 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78EEFF]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Typical Assessment Window
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A7B8CC]">
                    {service.expectedTimeline}
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <Link
                    href={`/register?service=${service.slug}`}
                    className="block"
                  >
                    <Button variant="primary" className="w-full">
                      Start This Request
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Link>
                  <Link href="/contact" className="block">
                    <Button variant="secondary" className="w-full">
                      Ask a Question First
                    </Button>
                  </Link>
                </div>
              </GlassPanel>
            </aside>
          </div>

          {/* Related Services */}
          <div className="mt-16 border-t border-[#64BEFF]/15 pt-12">
            <h2 className="font-display text-2xl font-bold text-[#F7FAFF]">
              Explore Related Advisory Tracks
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {otherServices.map((item) => (
                <GlassPanel key={item.slug} interactive className="p-5">
                  <Badge tone="slate">{item.category}</Badge>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#F7FAFF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A7B8CC]">
                    {item.tagline}
                  </p>
                  <Link
                    href={`/solutions/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#78EEFF] hover:text-[#00D9FF]"
                  >
                    View Track
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </GlassPanel>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
