"use client";

import * as React from "react";
import Link from "next/link";
import {
  Plus,
  Briefcase,
  Clock,
  ChevronRight,
  Search,
  MapPin,
} from "lucide-react";
import { api } from "@/lib/api";
import type { AdvisoryCase } from "@/lib/types";
import { formatDate, formatDateTime } from "@/lib/utils";
import {
  AppCard,
  AppStatusPill,
  usePortalTheme,
} from "@/components/portal/PortalThemeContext";
import { cn } from "@/lib/utils";

export default function PortalRequestsPage() {
  const { theme } = usePortalTheme();
  const isLight = theme === "light";

  const [cases, setCases] = React.useState<AdvisoryCase[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState<"all" | "active" | "resolved">(
    "all"
  );
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    api
      .listCases()
      .then((res) => setCases(res.cases))
      .finally(() => setLoading(false));
  }, []);

  const filtered = cases.filter((c) => {
    if (filter === "active" && c.status === "Resolved") return false;
    if (filter === "resolved" && c.status !== "Resolved") return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        c.caseReference.toLowerCase().includes(q) ||
        c.serviceTitle.toLowerCase().includes(q) ||
        c.status.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-[var(--app-text)] sm:text-2xl">
            My Advisory Cases
          </h1>
          <p className="mt-0.5 text-xs text-[var(--app-text-muted)] sm:text-sm">
            Tap any case to inspect milestones, required actions, and messages.
          </p>
        </div>
        <Link
          href="/portal/requests/new"
          className={cn(
            "inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold shadow-sm transition-all active:scale-95",
            isLight
              ? "bg-[#0F172A] text-white hover:bg-[#1E293B]"
              : "bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]"
          )}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Request
        </Link>
      </div>

      {/* App Search + Segmented Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter cases"
          className="inline-grid grid-cols-3 rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)] p-1 sm:w-auto"
        >
          {(
            [
              { key: "all", label: "All" },
              { key: "active", label: "Active" },
              { key: "resolved", label: "Resolved" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              aria-pressed={filter === tab.key}
              className={cn(
                "min-h-[36px] cursor-pointer rounded-xl px-4 text-xs font-semibold transition-all",
                filter === tab.key
                  ? isLight
                    ? "bg-white text-slate-900 shadow-xs"
                    : "bg-[#00D9FF] text-[#020B1C]"
                  : "text-[var(--app-text-muted)] hover:text-[var(--app-text)]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--app-text-soft)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search case ref or service..."
            aria-label="Search cases"
            className="portal-input min-h-[42px] w-full pl-10 pr-3.5 text-sm"
          />
        </div>
      </div>

      {/* Case List */}
      {loading ? (
        <div className="space-y-3">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="h-36 animate-pulse rounded-3xl border border-[var(--app-border)] bg-[var(--app-surface)]"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <AppCard className="p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--app-surface-2)] text-[var(--app-accent)]">
            <Briefcase className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-base font-bold text-[var(--app-text)]">
            {cases.length === 0
              ? "No Advisory Cases Yet"
              : "No Matching Cases"}
          </h2>
          <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-[var(--app-text-muted)] sm:text-sm">
            {cases.length === 0
              ? "Submit your first confidential advisory request to begin your 5-stage timeline."
              : "Try clearing your search or switching filter tabs."}
          </p>
          {cases.length === 0 && (
            <Link
              href="/portal/requests/new"
              className={cn(
                "mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 text-sm font-semibold",
                isLight
                  ? "bg-[#0F172A] text-white"
                  : "bg-[#00D9FF] text-[#020B1C]"
              )}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Submit Advisory Request
            </Link>
          )}
        </AppCard>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((item) => {
            const currentStage =
              item.stages.find((s) => s.state === "current") || item.stages[0];
            return (
              <Link
                key={item.id}
                href={`/portal/requests/${item.id}`}
                className="block"
              >
                <AppCard interactive className="p-4 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[var(--app-accent)]">
                          {item.caseReference}
                        </span>
                        <AppStatusPill status={item.status} />
                      </div>

                      <h2 className="font-display text-base font-bold text-[var(--app-text)] sm:text-lg">
                        {item.serviceTitle}
                      </h2>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--app-text-muted)]">
                        <span>Submitted {formatDate(item.createdAt)}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[var(--app-accent)]" aria-hidden="true" />
                          {formatDateTime(item.updatedAt)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.emirate}
                        </span>
                      </div>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--app-surface-2)] text-[var(--app-text-muted)]">
                      <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Mini 5-Stage Progress Bar */}
                  <div className="mt-4 grid grid-cols-5 gap-1.5">
                    {item.stages.map((st) => (
                      <div
                        key={st.key}
                        className={cn(
                          "h-1.5 rounded-full",
                          st.state === "completed"
                            ? "bg-emerald-500"
                            : st.state === "current"
                            ? isLight
                              ? "bg-sky-500"
                              : "bg-[#00D9FF]"
                            : "bg-[var(--app-surface-2)]"
                        )}
                      />
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--app-border)] pt-3 text-xs">
                    <span className="font-semibold text-[var(--app-text)]">
                      Stage: {currentStage?.label}
                    </span>
                    {item.history[0] && (
                      <span className="truncate text-[var(--app-text-muted)]">
                        {item.history[0].title}
                      </span>
                    )}
                  </div>
                </AppCard>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
