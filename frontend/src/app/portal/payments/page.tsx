import { CreditCard, Receipt, ShieldCheck, Info } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";

export default function PortalPaymentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
            Payments & Invoices
          </h1>
          <p className="mt-1 text-sm text-[#A7B8CC]">
            Transparent service fee tracking and downloadable invoices.
          </p>
        </div>
        <Badge tone="blue">Upcoming Billing Module</Badge>
      </div>

      {/* Honest status notice — no fake payment buttons */}
      <GlassPanel elevated className="p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#00D9FF]/35 bg-[#00D9FF]/12 text-[#78EEFF]">
            <Info className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
              No Online Charges Are Active
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#A7B8CC]">
              Online billing and automated payment checkout are not yet active
              in this release. Any advisory engagement fees are always agreed
              clearly in writing before services begin. When billing launches,
              your fee schedule, payment status, and VAT-compliant UAE invoices
              will appear in this section.
            </p>
          </div>
        </div>
      </GlassPanel>

      {/* Designed future layout sections */}
      <div className="grid gap-4 sm:grid-cols-3">
        <GlassPanel className="p-5">
          <div className="flex items-center justify-between text-[#A7B8CC]">
            <span className="text-xs font-medium">Current Balance Due</span>
            <CreditCard className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#F7FAFF]">
            AED 0.00
          </p>
          <p className="mt-1 text-xs text-[#A7B8CC]">No active invoices</p>
        </GlassPanel>

        <GlassPanel className="p-5">
          <div className="flex items-center justify-between text-[#A7B8CC]">
            <span className="text-xs font-medium">Payment Status</span>
            <ShieldCheck className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#F7FAFF]">
            Not Enrolled
          </p>
          <p className="mt-1 text-xs text-[#A7B8CC]">
            Initial intake has no online checkout
          </p>
        </GlassPanel>

        <GlassPanel className="p-5">
          <div className="flex items-center justify-between text-[#A7B8CC]">
            <span className="text-xs font-medium">Issued Invoices</span>
            <Receipt className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#F7FAFF]">0</p>
          <p className="mt-1 text-xs text-[#A7B8CC]">
            PDF receipts will appear here
          </p>
        </GlassPanel>
      </div>

      <GlassPanel className="p-6 text-center space-y-2">
        <h2 className="font-display text-base font-bold text-[#F7FAFF]">
          Payment History & Invoices
        </h2>
        <p className="text-sm text-[#A7B8CC] max-w-md mx-auto">
          There are no payment records or invoices on your account.
        </p>
      </GlassPanel>
    </div>
  );
}
