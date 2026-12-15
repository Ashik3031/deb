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
} from "lucide-react";
import { api } from "@/lib/api";
import type { DashboardOverview } from "@/lib/types";
import { formatDate, formatDateTime } from "@/lib/utils";
import { useAuth } from "@/components/providers/AuthProvider";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { StatusIndicator, Badge } from "@/components/ui/Badge";
import { Skeleton, EmptyState } from "@/components/ui/States";

export default function PortalDashboardPage() {
  const { user } = useAuth();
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
      <div className="space-y-5">
        <Skeleton className="h-24" />
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </div>
        <Skeleton className="h-56" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <GlassPanel elevated className="p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#78EEFF]">
              DebZero Customer Portal
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
              Welcome, {firstName}
            </h1>
            <p className="mt-1 text-sm text-[#A7B8CC]">
              Track your advisory requests, review pending steps, and stay updated
              securely.
            </p>
          </div>
          <Link href="/portal/requests/new" className="shrink-0">
            <Button variant="primary" className="w-full sm:w-auto">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Submit Advisory Request
            </Button>
          </Link>
        </div>
      </GlassPanel>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-400/35 bg-rose-500/12 p-4 text-sm text-rose-200"
        >
          {error}
        </div>
      )}

      {/* Key Metrics */}
      {overview && (
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          <GlassPanel className="p-4 sm:p-5">
            <div className="flex items-center justify-between text-[#A7B8CC]">
              <span className="text-xs font-medium">Active Cases</span>
              <Briefcase className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-[#F7FAFF] sm:text-3xl">
              {overview.stats.activeCases}
            </p>
          </GlassPanel>

          <GlassPanel className="p-4 sm:p-5">
            <div className="flex items-center justify-between text-[#A7B8CC]">
              <span className="text-xs font-medium">Pending Actions</span>
              <CheckSquare className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-[#F7FAFF] sm:text-3xl">
              {overview.stats.pendingActionsCount}
            </p>
          </GlassPanel>

          <GlassPanel className="p-4 sm:p-5">
            <div className="flex items-center justify-between text-[#A7B8CC]">
              <span className="text-xs font-medium">Unread Alerts</span>
              <Bell className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-[#F7FAFF] sm:text-3xl">
              {overview.stats.unreadNotificationsCount}
            </p>
          </GlassPanel>

          <GlassPanel className="p-4 sm:p-5">
            <div className="flex items-center justify-between text-[#A7B8CC]">
              <span className="text-xs font-medium">Total Requests</span>
              <ShieldCheck className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-[#F7FAFF] sm:text-3xl">
              {overview.stats.totalCases}
            </p>
          </GlassPanel>
        </div>
      )}

      {/* Primary Case Overview or Clean Empty State */}
      {overview && overview.latestCase ? (
        <GlassPanel elevated className="p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#78EEFF]">
                  {overview.latestCase.caseReference}
                </span>
                <StatusIndicator status={overview.latestCase.status} />
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-[#F7FAFF]">
                {overview.latestCase.serviceTitle}
              </h2>
              <p className="mt-1 text-xs text-[#A7B8CC]">
                Submitted {formatDate(overview.latestCase.createdAt)} · Last updated{" "}
                {formatDateTime(overview.latestCase.updatedAt)}
              </p>
            </div>
            <Link href={`/portal/requests/${overview.latestCase.id}`}>
              <Button size="sm" variant="secondary" className="w-full sm:w-auto">
                Open Case Timeline
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          {/* Compact 5-Stage Progress Bar */}
          <div className="mt-5 grid grid-cols-5 gap-2">
            {overview.latestCase.stages.map((st, idx) => (
              <div key={st.key} className="space-y-1.5">
                <div
                  className={`h-2 rounded-full transition-colors ${
                    st.state === "completed"
                      ? "bg-emerald-400"
                      : st.state === "current"
                      ? "bg-[#00D9FF] shadow-[0_0_10px_#00D9FF]"
                      : "bg-[#0B1E38] border border-[#64BEFF]/20"
                  }`}
                />
                <p className="hidden sm:block truncate text-[11px] text-[#A7B8CC]">
                  {idx + 1}. {st.label}
                </p>
              </div>
            ))}
          </div>
        </GlassPanel>
      ) : (
        <EmptyState
          icon={<FilePlus2 className="h-7 w-7" aria-hidden="true" />}
          title="No Advisory Requests Yet"
          description="Start your journey towards zero debt by submitting a confidential advisory request. You will receive a live case reference and 5-stage progress tracker immediately."
          action={
            <Link href="/portal/requests/new">
              <Button variant="primary">
                <Plus className="h-4 w-4" aria-hidden="true" />
                Submit Your First Request
              </Button>
            </Link>
          }
        />
      )}

      {/* Pending Actions + Recent Activity + Notifications */}
      {overview && (
        <div className="grid gap-5 lg:grid-cols-2">
          <GlassPanel className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                Pending Actions
              </h2>
              <Badge tone="cyan">{overview.pendingActions.length}</Badge>
            </div>

            {overview.pendingActions.length === 0 ? (
              <p className="mt-4 text-sm text-[#A7B8CC]">
                You are all caught up—no pending action items right now.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {overview.pendingActions.map((act) => (
                  <li
                    key={act.id}
                    className="rounded-xl border border-[#64BEFF]/16 bg-[#020B1C]/65 p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#F7FAFF]">
                          {act.title}
                        </p>
                        <p className="mt-1 text-xs text-[#A7B8CC]">
                          {act.description}
                        </p>
                      </div>
                      {act.caseId && (
                        <Link
                          href={`/portal/requests/${act.caseId}`}
                          className="shrink-0 text-xs font-semibold text-[#78EEFF] hover:text-[#00D9FF]"
                        >
                          Open
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </GlassPanel>

          <GlassPanel className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                Recent Activity & Alerts
              </h2>
              <Link
                href="/portal/notifications"
                className="text-xs font-semibold text-[#78EEFF] hover:text-[#00D9FF]"
              >
                All Alerts
              </Link>
            </div>

            {overview.recentActivity.length === 0 &&
            overview.notifications.length === 0 ? (
              <p className="mt-4 text-sm text-[#A7B8CC]">
                Activity updates will appear here once you submit a request.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {overview.notifications.slice(0, 3).map((n) => (
                  <li
                    key={n.id}
                    className="flex items-start gap-3 rounded-xl border border-[#64BEFF]/14 bg-[#020B1C]/60 p-3.5"
                  >
                    <Bell
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        n.read ? "text-[#A7B8CC]" : "text-[#00D9FF]"
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#F7FAFF]">
                        {n.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A7B8CC]">{n.body}</p>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#A7B8CC]/75">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {formatDateTime(n.createdAt)}
                      </p>
                    </div>
                  </li>
                ))}
                {overview.recentActivity.slice(0, 2).map((ev) => (
                  <li
                    key={ev.id}
                    className="flex items-start gap-3 rounded-xl border border-[#64BEFF]/12 bg-[#07162D]/50 p-3.5"
                  >
                    <Activity
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#78EEFF]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#F7FAFF]">
                        {ev.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A7B8CC]">{ev.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </GlassPanel>
        </div>
      )}
    </div>
  );
}
