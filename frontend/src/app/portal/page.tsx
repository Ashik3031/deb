"use client";

import * as React from "react";
import Link from "next/link";
import {
  Plus,
  ArrowRight,
  Briefcase,
  CheckSquare,
  Bell,
  Clock,
  Activity,
  FilePlus2,
  ShieldCheck,
  Sparkles,
  FileText,
  ChevronRight,
} from "lucide-react";
import { api } from "@/lib/api";
import type { DashboardOverview } from "@/lib/types";
import { formatDate, formatDateTime } from "@/lib/utils";
import { useAuth } from "@/components/providers/AuthProvider";
import {
  AppBadge,
  AppCard,
  AppStatusPill,
  usePortalTheme,
} from "@/components/portal/PortalThemeContext";
import { cn } from "@/lib/utils";

export default function PortalDashboardPage() {
  const { user } = useAuth();
  const { theme } = usePortalTheme();
  const isLight = theme === "light";

  const [overview, setOverview] = React.useState<DashboardOverview | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    api
      .getOverview()
      .then((data) => {
        if (active) setOverview(data);
      })
      .catch(() => {
        if (active) setError("Unable to load your dashboard right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const firstName = user?.fullName.split(" ")[0] || "Customer";

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-44 animate-pulse rounded-3xl bg-[var(--app-surface)] border border-[var(--app-border)]" />
        <div className="grid grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((k) => (
            <div
              key={k}
              className="h-20 animate-pulse rounded-2xl bg-[var(--app-surface)] border border-[var(--app-border)]"
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3].map((k) => (
            <div
              key={k}
              className="h-24 animate-pulse rounded-2xl bg-[var(--app-surface)] border border-[var(--app-border)]"
            />
          ))}
        </div>
      </div>
    );
  }

  const latestCase = overview?.latestCase || null;
  const activeStageIndex = latestCase
    ? Math.max(
        0,
        latestCase.stages.findIndex((s) => s.state === "current")
      )
    : 0;
  const activeStage = latestCase?.stages[activeStageIndex];

  const quickActions = [
    {
      href: "/portal/requests/new",
      label: "New Case",
      icon: Plus,
      tint: isLight
        ? "bg-sky-50 text-sky-700 border-sky-200/80"
        : "bg-[#00D9FF]/15 text-[#78EEFF] border-[#00D9FF]/30",
    },
    {
      href: "/portal/payments",
      label: "DebZero 360°",
      icon: Sparkles,
      tint: isLight
        ? "bg-violet-50 text-violet-700 border-violet-200/80"
        : "bg-[#8B5CF6]/20 text-[#E9D5FF] border-[#A78BFA]/35",
    },
    {
      href: "/portal/documents",
      label: "Documents",
      icon: FileText,
      tint: isLight
        ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
        : "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    },
    {
      href: "/portal/notifications",
      label: "Alerts",
      icon: Bell,
      tint: isLight
        ? "bg-amber-50 text-amber-700 border-amber-200/80"
        : "bg-amber-500/15 text-amber-200 border-amber-400/30",
    },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Desktop Greeting Row (mobile greeting lives in native top header) */}
      <div className="hidden items-center justify-between lg:flex">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--app-text)]">
            Welcome back, {firstName}
          </h1>
          <p className="mt-0.5 text-sm text-[var(--app-text-muted)]">
            Here is your live UAE advisory overview and next steps.
          </p>
        </div>
        <Link
          href="/portal/requests/new"
          className={cn(
            "inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 text-sm font-semibold shadow-sm transition-all active:scale-95",
            isLight
              ? "bg-[#0F172A] text-white hover:bg-[#1E293B]"
              : "bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]"
          )}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Advisory Request
        </Link>
      </div>

      {error && (
        <div
          role="alert"
          className={cn(
            "rounded-2xl border p-4 text-sm",
            isLight
              ? "border-rose-200 bg-rose-50 text-rose-700"
              : "border-rose-400/35 bg-rose-500/12 text-rose-200"
          )}
        >
          {error}
        </div>
      )}

      {/* ═════════════ SIGNATURE WALLET-STYLE HERO STATUS CARD ═════════════ */}
      <section
        aria-label="Primary advisory case summary"
        className={cn(
          "relative overflow-hidden rounded-[26px] p-5 sm:p-7 text-white shadow-lg",
          isLight
            ? "bg-gradient-to-br from-[#0B1F3A] via-[#0F2C56] to-[#083B66]"
            : "border border-[#64BEFF]/25 bg-gradient-to-br from-[#0B2242] via-[#07162D] to-[#0D1A3D]"
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#00D9FF]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-[#8B5CF6]/20 blur-3xl"
        />

        {latestCase ? (
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#78EEFF] backdrop-blur-sm">
                  {latestCase.caseReference}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {latestCase.status}
                </span>
              </div>
              <span className="text-[11px] text-white/70">
                Updated {formatDate(latestCase.updatedAt)}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium text-white/70">
                  Active Advisory Track
                </p>
                <h2 className="mt-0.5 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {latestCase.serviceTitle}
                </h2>
                {activeStage && (
                  <p className="mt-1 text-xs text-[#A5E8FF] sm:text-sm">
                    Stage {activeStageIndex + 1} of {latestCase.stages.length}:{" "}
                    <strong className="font-semibold text-white">
                      {activeStage.label}
                    </strong>
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href={`/portal/requests/${latestCase.id}`}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#00D9FF] px-4 text-xs font-bold text-[#020B1C] transition-all hover:bg-[#78EEFF] active:scale-95 sm:flex-none sm:px-5 sm:text-sm"
                >
                  Open Timeline
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/portal/requests"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:text-sm"
                >
                  All Cases
                </Link>
              </div>
            </div>

            {/* 5-Stage Progress Bar inside Hero Card */}
            <div className="mt-5 grid grid-cols-5 gap-1.5 sm:gap-2">
              {latestCase.stages.map((st, idx) => (
                <div key={st.key} className="space-y-1">
                  <div
                    className={cn(
                      "h-1.5 rounded-full",
                      st.state === "completed"
                        ? "bg-emerald-400"
                        : st.state === "current"
                        ? "bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]"
                        : "bg-white/20"
                    )}
                  />
                  <p className="hidden truncate text-[10.5px] text-white/75 sm:block">
                    {idx + 1}. {st.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#78EEFF]">
                Journey Towards Zero Debt
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                Ready to start your first advisory case?
              </h2>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
                Submit a confidential request to receive a tracked case
                reference and 5-stage progress timeline immediately.
              </p>
            </div>
            <Link
              href="/portal/requests/new"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#00D9FF] px-5 text-sm font-bold text-[#020B1C] transition-all hover:bg-[#78EEFF] active:scale-95"
            >
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              Start Request
            </Link>
          </div>
        )}
      </section>

      {/* ═════════════ NATIVE MOBILE-APP QUICK ACTIONS STRIP ═════════════ */}
      <section aria-label="Quick actions">
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
          {quickActions.map(({ href, label, icon: Icon, tint }) => (
            <Link
              key={label}
              href={href}
              className="portal-card flex flex-col items-center justify-center gap-2 rounded-2xl px-2 py-3.5 text-center transition-all hover:-translate-y-0.5 active:scale-95 sm:flex-row sm:justify-start sm:gap-3 sm:px-4 sm:py-3.5 sm:text-left"
            >
              <span
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border",
                  tint
                )}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="text-[11.5px] font-semibold leading-tight text-[var(--app-text)] sm:text-sm">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ═════════════ 4 COMPACT APP KPI TILES ═════════════ */}
      {overview && (
        <section aria-label="Account summary metrics">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: "Active Cases",
                value: overview.stats.activeCases,
                icon: Briefcase,
                color: isLight ? "text-sky-600 bg-sky-50" : "text-[#78EEFF] bg-[#00D9FF]/12",
              },
              {
                label: "Pending Actions",
                value: overview.stats.pendingActionsCount,
                icon: CheckSquare,
                color: isLight ? "text-amber-600 bg-amber-50" : "text-amber-300 bg-amber-500/15",
              },
              {
                label: "Unread Alerts",
                value: overview.stats.unreadNotificationsCount,
                icon: Bell,
                color: isLight ? "text-violet-600 bg-violet-50" : "text-[#E9D5FF] bg-[#8B5CF6]/18",
              },
              {
                label: "Total Requests",
                value: overview.stats.totalCases,
                icon: ShieldCheck,
                color: isLight ? "text-emerald-600 bg-emerald-50" : "text-emerald-300 bg-emerald-500/15",
              },
            ].map(({ label, value, icon: Icon, color }) => (
              <AppCard key={label} className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[var(--app-text-muted)]">
                    {label}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-xl",
                      color
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2.5 font-display text-2xl font-bold tabular-nums text-[var(--app-text)] sm:text-3xl">
                  {value}
                </p>
              </AppCard>
            ))}
          </div>
        </section>
      )}

      {/* ═════════════ GROUPED APP LISTS: PENDING ACTIONS + ACTIVITY ═════════════ */}
      {overview && (
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Pending Actions */}
          <AppCard className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--app-border)] px-5 py-4">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-base font-bold text-[var(--app-text)]">
                  Pending Actions
                </h2>
                <AppBadge tone="accent">
                  {overview.pendingActions.length}
                </AppBadge>
              </div>
              <Link
                href="/portal/requests"
                className="text-xs font-semibold text-[var(--app-accent)] hover:underline"
              >
                View Cases
              </Link>
            </div>

            {overview.pendingActions.length === 0 ? (
              <div className="p-6 text-center text-sm text-[var(--app-text-muted)]">
                You are all caught up — no pending action items right now.
              </div>
            ) : (
              <ul className="divide-y divide-[var(--app-border)]">
                {overview.pendingActions.map((act) => (
                  <li key={act.id}>
                    <Link
                      href={
                        act.caseId
                          ? `/portal/requests/${act.caseId}`
                          : "/portal/requests"
                      }
                      className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-[var(--app-surface-2)]/70 active:bg-[var(--app-surface-2)]"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[var(--app-text)]">
                          {act.title}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-[var(--app-text-muted)]">
                          {act.description}
                        </p>
                      </div>
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-[var(--app-text-soft)]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </AppCard>

          {/* Recent Alerts & Activity */}
          <AppCard className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--app-border)] px-5 py-4">
              <h2 className="font-display text-base font-bold text-[var(--app-text)]">
                Recent Updates
              </h2>
              <Link
                href="/portal/notifications"
                className="text-xs font-semibold text-[var(--app-accent)] hover:underline"
              >
                All Alerts
              </Link>
            </div>

            {overview.notifications.length === 0 &&
            overview.recentActivity.length === 0 ? (
              <div className="p-6 text-center text-sm text-[var(--app-text-muted)]">
                Activity updates will appear here once you submit a request.
              </div>
            ) : (
              <ul className="divide-y divide-[var(--app-border)]">
                {overview.notifications.slice(0, 3).map((n) => (
                  <li
                    key={n.id}
                    className="flex items-start gap-3 px-5 py-3.5"
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                        !n.read
                          ? isLight
                            ? "bg-sky-50 text-sky-600"
                            : "bg-[#00D9FF]/15 text-[#78EEFF]"
                          : "bg-[var(--app-surface-2)] text-[var(--app-text-soft)]"
                      )}
                    >
                      <Bell className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-semibold text-[var(--app-text)]">
                          {n.title}
                        </p>
                        {!n.read && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--app-accent)]" />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--app-text-muted)]">
                        {n.body}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[var(--app-text-soft)]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {formatDateTime(n.createdAt)}
                      </p>
                    </div>
                  </li>
                ))}

                {overview.recentActivity.slice(0, 2).map((ev) => (
                  <li
                    key={ev.id}
                    className="flex items-start gap-3 px-5 py-3.5"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--app-surface-2)] text-[var(--app-accent)]">
                      <Activity className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[var(--app-text)]">
                        {ev.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--app-text-muted)]">
                        {ev.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </AppCard>
        </div>
      )}

      {/* Subtle DebZero 360° App Promo Card */}
      <AppCard className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl",
              isLight
                ? "bg-violet-50 text-violet-700"
                : "bg-[#8B5CF6]/20 text-[#E9D5FF]"
            )}
          >
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-sm font-bold text-[var(--app-text)] sm:text-base">
                DebZero 360° Payment Tracker
              </p>
              <AppBadge tone="purple">3 Months Complimentary</AppBadge>
            </div>
            <p className="mt-0.5 text-xs text-[var(--app-text-muted)]">
              Stay on top of monthly payments with smart WhatsApp and email
              reminders. Start without a card.
            </p>
          </div>
        </div>
        <Link
          href="/portal/payments"
          className={cn(
            "inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-all active:scale-95",
            isLight
              ? "bg-slate-900 text-white hover:bg-slate-800"
              : "bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]"
          )}
        >
          Manage 360°
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </AppCard>
    </div>
  );
}
