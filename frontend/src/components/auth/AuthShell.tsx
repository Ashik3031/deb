import * as React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh flex-col justify-between bg-[#020B1C] px-4 py-8 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(0,217,255,0.14),transparent_68%)]"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link href="/" aria-label="DebZero Home">
          <BrandLogo />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#A7B8CC] hover:text-[#78EEFF] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Website
        </Link>
      </header>

      <main className="relative z-10 mx-auto my-8 w-full max-w-md">
        <GlassPanel elevated className="p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-[#A7B8CC]">{subtitle}</p>
          </div>
          {children}
          <div className="mt-6 border-t border-[#64BEFF]/15 pt-5 text-center text-sm text-[#A7B8CC]">
            {footer}
          </div>
        </GlassPanel>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-center gap-2 text-xs text-[#A7B8CC]">
        <ShieldCheck className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
        <span>Encrypted Session · Confidential UAE Advisory Portal</span>
      </footer>
    </div>
  );
}
