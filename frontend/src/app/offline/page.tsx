import type { Metadata } from "next";
import Link from "next/link";
import { WifiOff, RefreshCw, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Offline",
  description: "You are currently offline. Reconnect to access your DebZero Customer Portal.",
};

export default function OfflinePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-12 bg-[#020B1C]">
      <BrandLogo />
      <GlassPanel elevated className="mt-8 max-w-md w-full p-7 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D9FF]/35 bg-[#00D9FF]/10 text-[#78EEFF]">
          <WifiOff className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold text-[#F7FAFF]">
          You&apos;re Currently Offline
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A7B8CC]">
          For your security, DebZero never stores sensitive financial records or
          account data in offline caches. Please reconnect to the internet to
          view your live advisory cases.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/portal">
            <Button variant="primary" className="w-full">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try Reconnecting
            </Button>
          </Link>
          <Link href="/">
            <Button variant="secondary" className="w-full">
              Return to Home
            </Button>
          </Link>
        </div>
        <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#A7B8CC]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
          Protected by DebZero Privacy Boundaries
        </p>
      </GlassPanel>
    </main>
  );
}
