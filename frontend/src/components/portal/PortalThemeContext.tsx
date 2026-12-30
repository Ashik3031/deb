"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export type PortalTheme = "light" | "dark";

const PORTAL_THEME_KEY = "debzero_portal_theme";

interface PortalThemeContextValue {
  theme: PortalTheme;
  setTheme: (theme: PortalTheme) => void;
  toggleTheme: () => void;
}

const PortalThemeContext = React.createContext<PortalThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

export function PortalThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // White / light mode by default as requested
  const [theme, setThemeState] = React.useState<PortalTheme>("light");

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PORTAL_THEME_KEY);
      if (saved === "light" || saved === "dark") {
        setThemeState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  // Sync browser mobile theme-color meta tag so status bar matches light/dark app UI
  React.useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#FFFFFF" : "#030D1E");
    }
    return () => {
      const m = document.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute("content", "#020B1C");
    };
  }, [theme]);

  const setTheme = React.useCallback((next: PortalTheme) => {
    setThemeState(next);
    try {
      window.localStorage.setItem(PORTAL_THEME_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = React.useCallback(() => {
    setThemeState((prev) => {
      const next: PortalTheme = prev === "light" ? "dark" : "light";
      try {
        window.localStorage.setItem(PORTAL_THEME_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return (
    <PortalThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      <div
        data-portal-theme={theme}
        className="portal-app min-h-dvh transition-colors duration-200"
      >
        {children}
      </div>
    </PortalThemeContext.Provider>
  );
}

export function usePortalTheme() {
  return React.useContext(PortalThemeContext);
}

/** Crisp tactile Light / Dark toggle button usable in mobile header, desktop topbar, and settings. */
export function PortalThemeToggle({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { theme, toggleTheme } = usePortalTheme();
  const isLight = theme === "light";

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
        title={isLight ? "Dark mode" : "Light mode"}
        className={cn(
          "flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--app-border)] bg-[var(--app-surface-2)] text-[var(--app-text)] transition-all active:scale-95 hover:border-[var(--app-accent-border)]",
          className
        )}
      >
        {isLight ? (
          <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
        ) : (
          <Sun className="h-4 w-4 text-[#78EEFF]" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={!isLight}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={cn(
        "inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-[var(--app-border)] bg-[var(--app-surface-2)] p-1 text-xs font-medium transition-colors hover:border-[var(--app-accent-border)]",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-all",
          isLight
            ? "bg-white text-slate-900 shadow-xs"
            : "text-[var(--app-text-soft)]"
        )}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Light</span>
      </span>
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-all",
          !isLight
            ? "bg-[#00D9FF] text-[#020B1C] font-semibold"
            : "text-[var(--app-text-soft)]"
        )}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Dark</span>
      </span>
    </button>
  );
}

/** Theme-aware app card primitive */
export function AppCard({
  elevated = false,
  interactive = false,
  className,
  children,
}: {
  elevated?: boolean;
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl sm:rounded-3xl",
        elevated ? "portal-card-elevated" : "portal-card",
        interactive &&
          "cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]",
        className
      )}
    >
      {children}
    </div>
  );
}

/** Theme-aware pill badge that reads crisply on BOTH white and dark backgrounds */
export function AppBadge({
  tone = "accent",
  className,
  children,
}: {
  tone?: "accent" | "emerald" | "amber" | "slate" | "rose" | "purple";
  className?: string;
  children: React.ReactNode;
}) {
  const { theme } = usePortalTheme();
  const isLight = theme === "light";

  const styles: Record<typeof tone, string> = isLight
    ? {
        accent: "bg-sky-50 text-sky-700 border-sky-200",
        emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
        amber: "bg-amber-50 text-amber-800 border-amber-200",
        slate: "bg-slate-100 text-slate-700 border-slate-200",
        rose: "bg-rose-50 text-rose-700 border-rose-200",
        purple: "bg-violet-50 text-violet-700 border-violet-200",
      }
    : {
        accent: "bg-[#00D9FF]/15 text-[#78EEFF] border-[#00D9FF]/30",
        emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
        amber: "bg-amber-500/15 text-amber-200 border-amber-400/30",
        slate: "bg-white/8 text-[#A7B8CC] border-white/15",
        rose: "bg-rose-500/15 text-rose-200 border-rose-400/30",
        purple: "bg-[#8B5CF6]/20 text-[#E9D5FF] border-[#A78BFA]/35",
      };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-tight",
        styles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** Theme-aware case status pill */
export function AppStatusPill({ status }: { status: string }) {
  const tone: "accent" | "emerald" | "amber" | "slate" | "purple" =
    status === "Resolved"
      ? "emerald"
      : status === "Strategy Planning" || status === "Active Advisory"
      ? "accent"
      : status === "External Coordination"
      ? "purple"
      : status === "Under Review"
      ? "amber"
      : "slate";

  return (
    <AppBadge tone={tone}>
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "emerald"
            ? "bg-emerald-500"
            : tone === "accent"
            ? "bg-sky-500"
            : tone === "purple"
            ? "bg-violet-500"
            : tone === "amber"
            ? "bg-amber-500"
            : "bg-slate-400"
        )}
      />
      {status}
    </AppBadge>
  );
}
