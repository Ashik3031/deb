"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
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
  ChevronLeft,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { useToast } from "@/components/ui/ToastProvider";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import {
  PortalThemeProvider,
  PortalThemeToggle,
  usePortalTheme,
} from "./PortalThemeContext";

const DESKTOP_NAV = [
  { href: "/portal", label: "Home", icon: Home, exact: true },
  { href: "/portal/requests", label: "My Cases", icon: Briefcase },
  { href: "/portal/payments", label: "DebZero 360°", icon: Sparkles },
  { href: "/portal/documents", label: "Documents", icon: FileText },
  { href: "/portal/notifications", label: "Alerts", icon: Bell },
  { href: "/portal/profile", label: "Profile & App", icon: User },
];

const ROUTE_TITLES: { match: string; title: string; backHref?: string }[] = [
  { match: "/portal/requests/new", title: "New Request", backHref: "/portal/requests" },
  { match: "/portal/requests/", title: "Case Details", backHref: "/portal/requests" },
  { match: "/portal/requests", title: "My Cases" },
  { match: "/portal/payments", title: "DebZero 360°" },
  { match: "/portal/documents", title: "Documents" },
  { match: "/portal/notifications", title: "Alerts" },
  { match: "/portal/profile", title: "Profile & App" },
  { match: "/portal", title: "Home" },
];

function PortalBrandMark() {
  const { theme } = usePortalTheme();
  const isLight = theme === "light";
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-bold shadow-sm",
          isLight
            ? "bg-gradient-to-br from-[#0284C7] to-[#0B2D5C] text-white"
            : "bg-gradient-to-br from-[#00D9FF] to-[#168BFF] text-[#020B1C]"
        )}
      >
        DZ
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-tight text-[var(--app-text)]">
          Deb
          <span className={isLight ? "text-[#0284C7]" : "text-[#00D9FF]"}>
            Zero
          </span>
        </span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--app-text-soft)]">
          Client App
        </span>
      </span>
    </span>
  );
}

function PortalShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const { theme } = usePortalTheme();
  const reduceMotion = useReducedMotion();
  const { canPromptNatively, isInstalled, promptInstall } = usePwaInstall();
  const { pushToast } = useToast();

  const [dismissedBanner, setDismissedBanner] = React.useState(false);
  const [unreadCount, setUnreadCount] = React.useState(0);

  React.useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname || "/portal")}`);
    }
  }, [loading, user, router, pathname]);

  // Fetch unread badge count for app nav indicator
  React.useEffect(() => {
    if (!user) return;
    let active = true;
    api
      .listNotifications()
      .then((res) => {
        if (active) {
          setUnreadCount(res.notifications.filter((n) => !n.read).length);
        }
      })
      .catch(() => {
        // ignore
      });
    return () => {
      active = false;
    };
  }, [user, pathname]);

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

  const isLight = theme === "light";

  if (loading || !user) {
    return (
      <div className="min-h-dvh bg-[var(--app-bg)] p-5">
        <div className="mx-auto max-w-4xl space-y-4 pt-10">
          <div className="h-10 w-44 animate-pulse rounded-2xl bg-[var(--app-surface-2)]" />
          <div className="h-40 animate-pulse rounded-3xl bg-[var(--app-surface)] border border-[var(--app-border)]" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[0, 1, 2, 3].map((k) => (
              <div
                key={k}
                className="h-24 animate-pulse rounded-2xl bg-[var(--app-surface)] border border-[var(--app-border)]"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const routeMeta =
    ROUTE_TITLES.find((r) => pathname?.startsWith(r.match)) || ROUTE_TITLES[ROUTE_TITLES.length - 1];

  const initials = user.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <div className="flex min-h-dvh bg-[var(--app-bg)] text-[var(--app-text)]">
      {/* ═════════════ DESKTOP APP SIDEBAR (lg+) ═════════════ */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-[264px] lg:flex-col border-r border-[var(--app-border)] bg-[var(--app-surface)]">
        <div className="flex h-16 items-center px-5 border-b border-[var(--app-border)]">
          <Link href="/portal" aria-label="DebZero App Home">
            <PortalBrandMark />
          </Link>
        </div>

        {/* Primary App Action */}
        <div className="px-4 pt-5 pb-3">
          <Link
            href="/portal/requests/new"
            className={cn(
              "flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold shadow-sm transition-all active:scale-[0.98]",
              isLight
                ? "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                : "bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]"
            )}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Advisory Request</span>
          </Link>
        </div>

        {/* Nav List */}
        <nav
          aria-label="Customer portal navigation"
          className="flex-1 space-y-1 px-3 py-2 overflow-y-auto"
        >
          {DESKTOP_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            const showBadge = item.href === "/portal/notifications" && unreadCount > 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-all",
                  active
                    ? isLight
                      ? "bg-sky-50 text-sky-700 font-semibold ring-1 ring-sky-200/80"
                      : "bg-[#00D9FF]/14 text-[#78EEFF] font-semibold ring-1 ring-[#00D9FF]/30"
                    : "text-[var(--app-text-muted)] hover:bg-[var(--app-surface-2)] hover:text-[var(--app-text)]"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {showBadge && (
                  <span
                    className={cn(
                      "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold",
                      isLight
                        ? "bg-sky-600 text-white"
                        : "bg-[#00D9FF] text-[#020B1C]"
                    )}
                  >
                    {unreadCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom User Profile & Sign Out */}
        <div className="border-t border-[var(--app-border)] p-3.5 space-y-2.5">
          <Link
            href="/portal/profile"
            className="flex items-center gap-3 rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)]/70 p-2.5 transition-colors hover:bg-[var(--app-surface-2)]"
          >
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold",
                isLight
                  ? "bg-sky-100 text-sky-800"
                  : "bg-[#00D9FF]/20 text-[#78EEFF]"
              )}
            >
              {initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[var(--app-text)]">
                {user.fullName}
              </p>
              <p className="truncate text-[11px] text-[var(--app-text-soft)]">
                {user.emirate}, UAE
              </p>
            </div>
          </Link>

          <div className="flex items-center justify-between px-1">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--app-text-soft)] hover:text-[var(--app-text)]"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ═════════════ MAIN APP COLUMN ═════════════ */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-[264px]">
        {/* DESKTOP TOP APP BAR (lg+) */}
        <header className="sticky top-0 z-30 hidden h-16 items-center justify-between border-b border-[var(--app-border)] bg-[var(--app-surface)]/88 px-8 backdrop-blur-xl lg:flex">
          <div className="flex items-center gap-3">
            {routeMeta.backHref && (
              <Link
                href={routeMeta.backHref}
                aria-label="Go back"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--app-border)] bg-[var(--app-surface-2)] text-[var(--app-text)] hover:border-[var(--app-accent-border)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <h2 className="font-display text-base font-semibold tracking-tight text-[var(--app-text)]">
              {routeMeta.title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Light / Dark Mode Switch */}
            <PortalThemeToggle />

            {/* Alerts Shortcut */}
            <Link
              href="/portal/notifications"
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--app-border)] bg-[var(--app-surface-2)] text-[var(--app-text)] transition-colors hover:border-[var(--app-accent-border)]"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-[var(--app-surface)]" />
              )}
            </Link>

            {/* Avatar Pill */}
            <Link
              href="/portal/profile"
              className="flex items-center gap-2 rounded-full border border-[var(--app-border)] bg-[var(--app-surface-2)] py-1 pl-1 pr-3 text-xs font-semibold text-[var(--app-text)] hover:border-[var(--app-accent-border)]"
            >
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full font-display text-[11px] font-bold",
                  isLight
                    ? "bg-[#0F172A] text-white"
                    : "bg-[#00D9FF] text-[#020B1C]"
                )}
              >
                {initials}
              </span>
              <span className="max-w-[120px] truncate">
                {user.fullName.split(" ")[0]}
              </span>
            </Link>
          </div>
        </header>

        {/* MOBILE NATIVE APP TOP BAR (< lg) */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[var(--app-border)] bg-[var(--app-surface)]/92 px-4 py-2.5 pt-safe backdrop-blur-xl lg:hidden">
          {routeMeta.backHref ? (
            <Link
              href={routeMeta.backHref}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full pr-2 text-sm font-medium text-[var(--app-accent)] active:opacity-70"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              <span>Back</span>
            </Link>
          ) : (
            <Link
              href="/portal/profile"
              className="flex items-center gap-2.5 active:opacity-80"
            >
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full font-display text-xs font-bold shadow-xs",
                  isLight
                    ? "bg-[#0F172A] text-white"
                    : "bg-gradient-to-br from-[#00D9FF] to-[#168BFF] text-[#020B1C]"
                )}
              >
                {initials}
              </span>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold text-[var(--app-text)]">
                  {pathname === "/portal"
                    ? `Hi, ${user.fullName.split(" ")[0]}`
                    : routeMeta.title}
                </p>
                <p className="text-[11px] text-[var(--app-text-soft)]">
                  DebZero UAE
                </p>
              </div>
            </Link>
          )}

          {routeMeta.backHref && (
            <span className="truncate font-display text-sm font-bold text-[var(--app-text)]">
              {routeMeta.title}
            </span>
          )}

          <div className="flex items-center gap-2">
            {/* Instant White/Dark Toggle on Mobile Top Bar */}
            <PortalThemeToggle compact />

            {/* Mobile Bell Button */}
            <Link
              href="/portal/notifications"
              aria-label="Alerts"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--app-border)] bg-[var(--app-surface-2)] text-[var(--app-text)] active:scale-95"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-[var(--app-surface)]" />
              )}
            </Link>
          </div>
        </header>

        {/* Subtle Native Install Banner when browser exposes beforeinstallprompt */}
        {canPromptNatively && !isInstalled && !dismissedBanner && (
          <div className="border-b border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] px-4 py-2.5">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--app-text)]">
                <Download
                  className="h-4 w-4 shrink-0 text-[var(--app-accent)]"
                  aria-hidden="true"
                />
                <span>Install DebZero for instant home-screen app access.</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleQuickInstall}
                  className={cn(
                    "cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold",
                    isLight
                      ? "bg-[#0284C7] text-white"
                      : "bg-[#00D9FF] text-[#020B1C]"
                  )}
                >
                  Install
                </button>
                <button
                  type="button"
                  onClick={() => setDismissedBanner(true)}
                  className="cursor-pointer rounded-full px-2 py-1 text-xs text-[var(--app-text-muted)]"
                >
                  Later
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Scrollable App Viewport */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-5 pb-28 sm:px-6 lg:px-8 lg:py-7 lg:pb-12">
          <motion.div
            key={pathname}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* ═════════════ NATIVE MOBILE APP BOTTOM TAB BAR (< lg) ═════════════ */}
      <nav
        aria-label="Mobile app navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--app-border)] bg-[var(--app-surface)]/95 backdrop-blur-xl pb-safe lg:hidden"
        style={{
          boxShadow: isLight
            ? "0 -8px 30px -12px rgba(15,23,42,0.10)"
            : "0 -10px 30px -10px rgba(0,0,0,0.65)",
        }}
      >
        <ul className="mx-auto grid max-w-md grid-cols-5 items-end px-2 pt-1.5 pb-1">
          {/* Tab 1: Home */}
          <li>
            <Link
              href="/portal"
              aria-current={isActive("/portal", true) ? "page" : undefined}
              className={cn(
                "flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl text-[10.5px] font-medium transition-colors active:scale-95",
                isActive("/portal", true)
                  ? "text-[var(--app-accent)] font-semibold"
                  : "text-[var(--app-text-soft)]"
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                  isActive("/portal", true) && "bg-[var(--app-accent-soft)]"
                )}
              >
                <Home className="h-[19px] w-[19px]" aria-hidden="true" />
              </span>
              <span>Home</span>
            </Link>
          </li>

          {/* Tab 2: Cases */}
          <li>
            <Link
              href="/portal/requests"
              aria-current={
                pathname === "/portal/requests" ||
                (pathname?.startsWith("/portal/requests/") &&
                  pathname !== "/portal/requests/new")
                  ? "page"
                  : undefined
              }
              className={cn(
                "flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl text-[10.5px] font-medium transition-colors active:scale-95",
                pathname === "/portal/requests" ||
                  (pathname?.startsWith("/portal/requests/") &&
                    pathname !== "/portal/requests/new")
                  ? "text-[var(--app-accent)] font-semibold"
                  : "text-[var(--app-text-soft)]"
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                  (pathname === "/portal/requests" ||
                    (pathname?.startsWith("/portal/requests/") &&
                      pathname !== "/portal/requests/new")) &&
                    "bg-[var(--app-accent-soft)]"
                )}
              >
                <Briefcase className="h-[19px] w-[19px]" aria-hidden="true" />
              </span>
              <span>Cases</span>
            </Link>
          </li>

          {/* Tab 3: Center Elevated Native App FAB (+) */}
          <li className="flex flex-col items-center justify-center">
            <Link
              href="/portal/requests/new"
              aria-label="New Advisory Request"
              className={cn(
                "-mt-5 flex h-13 w-13 items-center justify-center rounded-full shadow-lg transition-transform active:scale-90",
                isLight
                  ? "bg-gradient-to-br from-[#0284C7] to-[#0F172A] text-white ring-4 ring-[var(--app-surface)]"
                  : "bg-gradient-to-br from-[#00D9FF] to-[#168BFF] text-[#020B1C] ring-4 ring-[var(--app-surface)]"
              )}
            >
              <Plus className="h-6 w-6" aria-hidden="true" />
            </Link>
            <span className="mt-1 text-[10px] font-medium text-[var(--app-text-soft)]">
              New
            </span>
          </li>

          {/* Tab 4: DebZero 360° / Billing */}
          <li>
            <Link
              href="/portal/payments"
              aria-current={isActive("/portal/payments") ? "page" : undefined}
              className={cn(
                "flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl text-[10.5px] font-medium transition-colors active:scale-95",
                isActive("/portal/payments")
                  ? "text-[var(--app-accent)] font-semibold"
                  : "text-[var(--app-text-soft)]"
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                  isActive("/portal/payments") && "bg-[var(--app-accent-soft)]"
                )}
              >
                <CreditCard className="h-[19px] w-[19px]" aria-hidden="true" />
              </span>
              <span>360°</span>
            </Link>
          </li>

          {/* Tab 5: Profile */}
          <li>
            <Link
              href="/portal/profile"
              aria-current={isActive("/portal/profile") ? "page" : undefined}
              className={cn(
                "flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl text-[10.5px] font-medium transition-colors active:scale-95",
                isActive("/portal/profile")
                  ? "text-[var(--app-accent)] font-semibold"
                  : "text-[var(--app-text-soft)]"
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                  isActive("/portal/profile") && "bg-[var(--app-accent-soft)]"
                )}
              >
                <User className="h-[19px] w-[19px]" aria-hidden="true" />
              </span>
              <span>Profile</span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export function PortalShell({ children }: { children: React.ReactNode }) {
  return (
    <PortalThemeProvider>
      <PortalShellInner>{children}</PortalShellInner>
    </PortalThemeProvider>
  );
}
