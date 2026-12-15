import * as React from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-xl bg-gradient-to-r from-[#0B1E38]/70 via-[#168BFF]/15 to-[#0B1E38]/70 animate-pulse",
        className
      )}
    />
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "dz-glass flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center",
        className
      )}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#78EEFF]">
        {icon}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-[#F7FAFF]">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-[#A7B8CC]">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
