import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  interactive?: boolean;
}

export function GlassPanel({
  elevated = false,
  interactive = false,
  className,
  children,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-300",
        elevated ? "dz-glass-elevated" : "dz-glass",
        interactive &&
          "hover:-translate-y-1 hover:border-[#00D9FF]/45 hover:shadow-[0_24px_60px_rgba(2,11,28,0.68),0_0_28px_rgba(0,217,255,0.14)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
