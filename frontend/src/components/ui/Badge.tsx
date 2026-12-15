import * as React from "react";
import { cn } from "@/lib/utils";
import type { CaseStatus } from "@/lib/types";

export function Badge({
  children,
  tone = "cyan",
  className,
}: {
  children: React.ReactNode;
  tone?: "cyan" | "blue" | "emerald" | "amber" | "slate" | "rose";
  className?: string;
}) {
  const tones = {
    cyan: "border-[#00D9FF]/35 bg-[#00D9FF]/12 text-[#78EEFF]",
    blue: "border-[#168BFF]/40 bg-[#168BFF]/15 text-[#9CC9FF]",
    emerald: "border-emerald-400/35 bg-emerald-500/12 text-emerald-300",
    amber: "border-amber-400/35 bg-amber-500/12 text-amber-200",
    slate: "border-[#64BEFF]/20 bg-[#0B1E38]/80 text-[#A7B8CC]",
    rose: "border-rose-400/35 bg-rose-500/12 text-rose-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function StatusIndicator({ status }: { status: CaseStatus }) {
  const map: Record<
    CaseStatus,
    { tone: "cyan" | "blue" | "emerald" | "amber"; dot: string }
  > = {
    Submitted: { tone: "cyan", dot: "bg-[#00D9FF]" },
    "Under Review": { tone: "blue", dot: "bg-[#168BFF]" },
    "Strategy Planning": { tone: "amber", dot: "bg-amber-300" },
    "Advisory Active": { tone: "cyan", dot: "bg-[#78EEFF]" },
    "External Coordination": { tone: "blue", dot: "bg-sky-300" },
    Resolved: { tone: "emerald", dot: "bg-emerald-400" },
  };
  const cfg = map[status] || map.Submitted;

  return (
    <Badge tone={cfg.tone}>
      <span
        aria-hidden="true"
        className={cn("h-2 w-2 rounded-full shadow-[0_0_8px_currentColor]", cfg.dot)}
      />
      {status}
    </Badge>
  );
}
