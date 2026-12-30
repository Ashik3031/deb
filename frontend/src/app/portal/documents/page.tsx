"use client";

import * as React from "react";
import {
  FileText,
  Lock,
  UploadCloud,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import {
  AppBadge,
  AppCard,
  usePortalTheme,
} from "@/components/portal/PortalThemeContext";
import { cn } from "@/lib/utils";

const PHASE2_DOCUMENT_CATEGORIES = [
  {
    name: "Identity Verification (Emirates ID / Passport)",
    description:
      "Confirms account ownership before formal advisory proposals or lender coordination.",
    status: "Phase 2 Upload Vault",
  },
  {
    name: "Income & Employment Overview",
    description:
      "Recent salary certificate or income verification supporting affordability assessment.",
    status: "Phase 2 Upload Vault",
  },
  {
    name: "Credit Card & Loan Statements",
    description:
      "Latest monthly statements showing outstanding balances, profit/interest rates, and minimum dues.",
    status: "Phase 2 Upload Vault",
  },
  {
    name: "Additional Advisor-Requested Records",
    description:
      "Any lender correspondence, restructuring letters, or clearance notices requested during active advisory.",
    status: "On Advisor Request",
  },
];

export default function PortalDocumentsPage() {
  const { theme } = usePortalTheme();
  const isLight = theme === "light";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-[var(--app-text)] sm:text-2xl">
            Documents Vault
          </h1>
          <p className="mt-0.5 text-xs text-[var(--app-text-muted)] sm:text-sm">
            Structured document checklist prepared for DebZero Phase 2 secure
            uploads.
          </p>
        </div>
        <AppBadge tone="accent">Phase 2 Preview</AppBadge>
      </div>

      {/* Phase 2 honest status banner */}
      <AppCard elevated className="p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <span
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl",
              isLight
                ? "bg-sky-50 text-sky-600"
                : "bg-[#00D9FF]/15 text-[#78EEFF]"
            )}
          >
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-[var(--app-text)] sm:text-lg">
              Encrypted Document Uploads Activate in Phase 2
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--app-text-muted)] sm:text-sm">
              Direct file uploads remain disabled until encrypted document
              storage and verification workflows activate for your account.
              Prepare the checklist below in advance.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 border-t border-[var(--app-border)] pt-4 text-xs sm:grid-cols-3">
          <div className="flex items-center gap-2 text-[var(--app-text-muted)]">
            <UploadCloud className="h-4 w-4 text-[var(--app-accent)]" aria-hidden="true" />
            <span>Upload State: Required / Uploaded</span>
          </div>
          <div className="flex items-center gap-2 text-[var(--app-text-muted)]">
            <Clock className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <span>Verification: In Review / Action Needed</span>
          </div>
          <div className="flex items-center gap-2 text-[var(--app-text-muted)]">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <span>Confirmed: Verified by Advisory Desk</span>
          </div>
        </div>
      </AppCard>

      {/* Checklist Cards */}
      <div className="grid gap-3.5 sm:grid-cols-2">
        {PHASE2_DOCUMENT_CATEGORIES.map((doc) => (
          <AppCard
            key={doc.name}
            className="flex flex-col justify-between gap-4 p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--app-surface-2)] text-[var(--app-accent)]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <AppBadge tone="slate">{doc.status}</AppBadge>
              </div>
              <h3 className="mt-3.5 font-display text-sm font-bold text-[var(--app-text)] sm:text-base">
                {doc.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--app-text-muted)]">
                {doc.description}
              </p>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-dashed border-[var(--app-border-strong)] bg-[var(--app-surface-2)]/60 px-3.5 py-2.5 text-xs text-[var(--app-text-muted)]">
              <span>Secure upload slot</span>
              <span className="font-semibold text-[var(--app-accent)]">
                Coming in Phase 2
              </span>
            </div>
          </AppCard>
        ))}
      </div>

      {/* Additional Document Requests */}
      <AppCard className="p-5">
        <div className="flex items-start gap-3">
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--app-accent)]"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display text-sm font-bold text-[var(--app-text)] sm:text-base">
              Additional Document Requests
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--app-text-muted)]">
              No additional document requests are pending for your cases. When
              Phase 2 launches, any advisor-requested files will appear here
              with clear verification states.
            </p>
          </div>
        </div>
      </AppCard>
    </div>
  );
}
