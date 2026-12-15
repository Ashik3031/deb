"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-display font-semibold tracking-tight transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-50 active:scale-[0.99] min-h-[48px]",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-[#00D9FF] via-[#168BFF] to-[#00D9FF] bg-[length:200%_100%] text-[#020B1C] shadow-[0_0_24px_rgba(0,217,255,0.32)] hover:bg-[position:100%_0] hover:shadow-[0_0_34px_rgba(0,217,255,0.48)]",
        secondary:
          "bg-[#0B1E38]/85 text-[#F7FAFF] border border-[#64BEFF]/25 hover:border-[#00D9FF]/60 hover:bg-[#0B1E38] hover:shadow-[0_0_22px_rgba(0,217,255,0.16)]",
        ghost:
          "text-[#A7B8CC] hover:text-[#F7FAFF] hover:bg-[#0B1E38]/65",
        outline:
          "border border-[#64BEFF]/30 bg-transparent text-[#78EEFF] hover:border-[#00D9FF] hover:bg-[#00D9FF]/10",
        danger:
          "bg-rose-500/15 text-rose-200 border border-rose-400/35 hover:bg-rose-500/25",
      },
      size: {
        sm: "min-h-[40px] px-4 text-sm",
        md: "px-6 py-3 text-sm sm:text-[15px]",
        lg: "min-h-[52px] px-7 py-3.5 text-base",
        icon: "h-11 w-11 min-h-[44px] p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, children, disabled, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {loading && (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
