"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, ArrowRight, Briefcase, Clock } from "lucide-react";
import { api } from "@/lib/api";
import type { AdvisoryCase } from "@/lib/types";
import { formatDate, formatDateTime } from "@/lib/utils";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { StatusIndicator } from "@/components/ui/Badge";
import { Skeleton, EmptyState } from "@/components/ui/States";

export default function PortalRequestsPage() {
  const [cases, setCases] = React.useState<AdvisoryCase[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState<"all" | "active" | "resolved">("all");

  React.useEffect(() => {
    api
      .listCases()
      .then((res) => setCases(res.cases))
      .finally(() => setLoading(false));
  }, []);

  const filtered = cases.filter((c) => {
    if (filter === "active") return c.status !== "Resolved";
    if (filter === "resolved") return c.status === "Resolved";
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
            My Advisory Requests
          </h1>
          <p className="mt-1 text-sm text-[#A7B8CC]">
            View case references, current stage, and update history.
          </p>
        </div>
        <Link href="/portal/requests/new">
          <Button variant="primary" className="w-full sm:w-auto">
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Request
          </Button>
        </Link>
      </div>

      <div role="group" aria-label="Filter requests" className="flex gap-2">
        {(
          [
            { key: "all", label: "All Cases" },
            { key: "active", label: "Active" },
            { key: "resolved", label: "Resolved" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            aria-pressed={filter === tab.key}
            className={`min-h-[40px] rounded-xl border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              filter === tab.key
                ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#78EEFF]"
                : "border-[#64BEFF]/20 bg-[#07162D]/80 text-[#A7B8CC] hover:text-[#F7FAFF]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-36" />
          <Skeleton className="h-36" />
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-7 w-7" aria-hidden="true" />}
          title={
            cases.length === 0
              ? "No Advisory Cases Submitted"
              : "No Cases Match This Filter"
          }
          description={
            cases.length === 0
              ? "Submit your first confidential advisory request to begin your 5-stage progress timeline."
              : "Try switching to another filter tab to view all of your cases."
          }
          action={
            cases.length === 0 ? (
              <Link href="/portal/requests/new">
                <Button variant="primary">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Submit Advisory Request
                </Button>
              </Link>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const currentStage =
              item.stages.find((s) => s.state === "current") || item.stages[0];
            return (
              <GlassPanel key={item.id} interactive className="p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#78EEFF]">
                        {item.caseReference}
                      </span>
                      <StatusIndicator status={item.status} />
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#F7FAFF] sm:text-xl">
                      {item.serviceTitle}
                    </h2>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#A7B8CC]">
                      <span>Submitted: {formatDate(item.createdAt)}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                        Updated: {formatDateTime(item.updatedAt)}
                      </span>
                      <span>Emirate: {item.emirate}</span>
                    </div>
                    {currentStage && (
                      <p className="text-xs text-[#78EEFF]">
                        Current Stage: {currentStage.label}
                      </p>
                    )}
                  </div>

                  <Link href={`/portal/requests/${item.id}`} className="shrink-0">
                    <Button size="sm" variant="secondary" className="w-full sm:w-auto">
                      Case Details
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </Link>
                </div>

                {item.history.length > 0 && (
                  <div className="mt-4 border-t border-[#64BEFF]/12 pt-3 text-xs text-[#A7B8CC]">
                    <span className="font-medium text-[#F7FAFF]">Latest Event:</span>{" "}
                    {item.history[0].title} — {item.history[0].detail}
                  </div>
                )}
              </GlassPanel>
            );
          })}
        </div>
      )}
    </div>
  );
}
