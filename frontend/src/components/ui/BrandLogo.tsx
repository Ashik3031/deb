import * as React from "react";
import { cn } from "@/lib/utils";

export function BrandLogo({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00D9FF]/35 bg-gradient-to-br from-[#0B1E38] via-[#07162D] to-[#020B1C] shadow-[0_0_20px_rgba(0,217,255,0.22)]">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <defs>
            <linearGradient id="dzMarkGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#78EEFF" />
              <stop offset="55%" stopColor="#00D9FF" />
              <stop offset="100%" stopColor="#168BFF" />
            </linearGradient>
          </defs>
          <path
            d="M7 8.5h7.2c5.4 0 9.8 3.3 9.8 7.5s-4.4 7.5-9.8 7.5H7V8.5Z"
            stroke="url(#dzMarkGrad)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 16h12"
            stroke="#78EEFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="24.5" cy="16" r="2.1" fill="#00D9FF" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight text-[#F7FAFF]">
            Deb<span className="text-[#00D9FF]">Zero</span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A7B8CC]">
            UAE Advisory
          </span>
        </span>
      )}
    </span>
  );
}
