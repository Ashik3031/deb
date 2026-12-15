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
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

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
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
            Documents Vault
          </h1>
          <p className="mt-1 text-sm text-[#A7B8CC]">
            Structured document checklist prepared for DebZero Phase 2 secure
            uploads.
          </p>
        </div>
        <Badge tone="blue">Phase 2 Interface Preview</Badge>
      </div>

      {/* Phase 2 honest status banner */}
      <GlassPanel elevated className="p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00D9FF]/35 bg-[#00D9FF]/12 text-[#78EEFF]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
              Encrypted Document Uploads Activate in Phase 2
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#A7B8CC]">
              Direct file uploads are intentionally disabled until encrypted
              document storage and verification workflows are activated for your
              account. Below is the exact checklist of documents typically
              reviewed during advisory so you can prepare in advance.
            </p>
          </div>
        </div>

        {/* Upload & Verification State Legend */}
        <div className="mt-5 grid gap-2.5 sm:grid-cols-3 border-t border-[#64BEFF]/14 pt-4 text-xs">
          <div className="flex items-center gap-2 text-[#A7B8CC]">
            <UploadCloud className="h-4 w-4 text-[#78EEFF]" aria-hidden="true" />
            <span>Upload State: Required / Uploaded</span>
          </div>
          <div className="flex items-center gap-2 text-[#A7B8CC]">
            <Clock className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <span>Verification: In Review / Action Needed</span>
          </div>
          <div className="flex items-center gap-2 text-[#A7B8CC]">
            <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>Confirmed: Verified by Advisory Desk</span>
          </div>
        </div>
      </GlassPanel>

      {/* Required Documents Checklist Preview */}
      <div className="grid gap-4 sm:grid-cols-2">
        {PHASE2_DOCUMENT_CATEGORIES.map((doc) => (
          <GlassPanel key={doc.name} className="p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#64BEFF]/25 bg-[#020B1C]/70 text-[#78EEFF]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge tone="slate">{doc.status}</Badge>
              </div>
              <h3 className="mt-3.5 font-display text-base font-bold text-[#F7FAFF]">
                {doc.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A7B8CC]">
                {doc.description}
              </p>
            </div>
            <div className="rounded-lg border border-dashed border-[#64BEFF]/25 bg-[#020B1C]/50 px-3.5 py-2.5 text-xs text-[#A7B8CC] flex items-center justify-between">
              <span>Secure upload slot</span>
              <span className="text-[#78EEFF]/80 font-medium">Coming in Phase 2</span>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* Additional Document Requests Area */}
      <GlassPanel className="p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-base font-bold text-[#F7FAFF]">
              Additional Document Requests
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#A7B8CC]">
              No additional document requests are pending for your cases. When
              Phase 2 uploads launch, any advisor-requested files will appear
              here with clear verification states.
            </p>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
