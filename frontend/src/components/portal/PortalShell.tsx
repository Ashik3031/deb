"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Briefcase,
  FileText,
  Bell,
  User,
  CreditCard,
  Plus,
  LogOut,
  Download,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/States";
import { useAuth } from "@/components/providers/AuthProvider";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

const DESKTOP_NAV = [
  { href: "/portal", label: "Dashboard", icon: Home, exact: true },
  { href: "/portal/requests", label: "My Cases", icon: Briefcase },
  { href: "/portal/documents", label: "Documents", icon: FileText },
  { href: "/portal/notifications", label: "Notifications", icon: Bell },
  { href: "/portal/payments", label: "Payments", icon: CreditCard },
  { href: "/portal/profile", label: "Profile & App", icon: User },
];

const MOBILE_BOTTOM_NAV = [
  { href: "/portal", label: "Home", icon: Home, exact: true },
  { href: "/portal/requests", label: "My Cases", icon: Briefcase },
  { href: "/portal/documents", label: "Docs", icon: FileText },
  { href: "/portal/notifications", label: "Alerts", icon: Bell },
  { href: "/portal/profile", label: "Profile", icon: User },
];

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const { canPromptNatively, isInstalled, promptInstall } = usePwaInstall();
  const { pushToast } = useToast();
  const [dismissedBanner, setDismissedBanner] = React.useState(false);

  React.useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname || "/portal")}`);
    }
  }, [loading, user, router, pathname]);

  const handleLogout = async () => {
    await logout();
    pushToast({ tone: "info", title: "Signed out safely" });
    router.push("/login");
  };

  const handleQuickInstall = async () => {
    const res = await promptInstall();
    if (res === "accepted") {
      pushToast({
        tone: "success",
        title: "DebZero App installation started",
        description: "Look for DebZero on your home screen or app launcher.",
      });
    } else if (res === "dismissed") {
      pushToast({
        tone: "info",
        title: "Installation dismissed",
        description: "You can install anytime from Profile & App settings.",
      });
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-dvh bg-[#020B1C] p-6">
        <div className="mx-auto max-w-5xl space-y-5 pt-8">
          <Skeleton className="h-12 w-48" />
          <div className="grid gap-4 sm:grid-cols-3">
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
          </div>
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="flex min-h-dvh bg-[#020B1C] text-[#F7FAFF]">
      {/* Desktop App Sidebar (lg+) */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 border-r border-[#64BEFF]/16 bg-[#041024]/95">
        <div className="flex h-20 items-center px-6 border-b border-[#64BEFF]/12">
          <Link href="/portal" aria-label="DebZero Customer Portal">
            <BrandLogo />
          </Link>
        </div>

        <div className="px-4 pt-5 pb-3">
          <Link href="/portal/requests/new">
            <Button variant="primary" className="w-full">
              <Plus className="h-4 w-4" aria-hidden="true" />
              New Advisory Request
            </Button>
          </Link>
        </div>

        <nav aria-label="Customer portal navigation" className="flex-1 space-y-1 px-3 py-2">
          {DESKTOP_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-[46px] items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-all",
                  active
                    ? "border border-[#00D9FF]/35 bg-[#00D9FF]/12 text-[#78EEFF] shadow-[0_0_20px_rgba(0,217,255,0.1)]"
                    : "text-[#A7B8CC] hover:bg-[#0B1E38]/70 hover:text-[#F7FAFF]"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#64BEFF]/14 p-4 space-y-3">
          <div className="rounded-xl border border-[#64BEFF]/16 bg-[#07162D]/80 p-3.5">
            <p className="truncate text-sm font-semibold text-[#F7FAFF]">
              {user.fullName}
            </p>
            <p className="truncate text-xs text-[#A7B8CC]">{user.email}</p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              className="text-xs text-[#A7B8CC] hover:text-[#78EEFF] px-2 py-1"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-200 hover:bg-rose-500/15 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-72">
        {/* Mobile App Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#64BEFF]/16 bg-[#020B1C]/90 px-4 py-3 pt-safe backdrop-blur-xl lg:hidden">
          <Link href="/portal" aria-label="DebZero Portal Home">
            <BrandLogo compact />
          </Link>
          <span className="font-display text-sm font-bold tracking-tight text-[#F7FAFF]">
            Deb<span className="text-[#00D9FF]">Zero</span> Portal
          </span>
          <Link
            href="/portal/requests/new"
            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#168BFF] px-3 text-xs font-bold text-[#020B1C]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Request
          </Link>
        </header>

        {/* Subtle native install banner when browser offers beforeinstallprompt */}
        {canPromptNatively && !isInstalled && !dismissedBanner && (
          <div className="border-b border-[#00D9FF]/25 bg-[#07162D]/90 px-4 py-2.5">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs text-[#F7FAFF]">
                <Download className="h-4 w-4 shrink-0 text-[#00D9FF]" aria-hidden="true" />
                <span>Install DebZero for faster, standalone app-like access.</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleQuickInstall}
                  className="rounded-lg bg-[#00D9FF]/20 border border-[#00D9FF]/50 px-3 py-1.5 text-xs font-semibold text-[#78EEFF] hover:bg-[#00D9FF]/30 cursor-pointer"
                >
                  Install
                </button>
                <button
                  type="button"
                  onClick={() => setDismissedBanner(true)}
                  className="rounded-lg px-2 py-1.5 text-xs text-[#A7B8CC] hover:text-[#F7FAFF] cursor-pointer"
                >
                  Later
                </button>
              </div>
            </div>
          </div>
        )}

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-8 lg:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile Native-Feeling 5-Tab Bottom Navigation */}
      <nav
        aria-label="Customer portal bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#64BEFF]/20 bg-[#041024]/95 backdrop-blur-xl pb-safe lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {MOBILE_BOTTOM_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium transition-colors",
                    active ? "text-[#00D9FF]" : "text-[#A7B8CC]"
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-[2px] w-10 rounded-full bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]"
                    />
                  )}
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
