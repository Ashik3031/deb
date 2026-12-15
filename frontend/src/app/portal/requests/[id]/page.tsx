"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Send,
  MessageSquare,
  History,
  CheckSquare,
} from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { AdvisoryCase } from "@/lib/types";
import { formatDate, formatDateTime } from "@/lib/utils";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { StatusIndicator, Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/FormControls";
import { Skeleton } from "@/components/ui/States";
import { useToast } from "@/components/ui/ToastProvider";

export default function CaseDetailsPage() {
  const params = useParams<{ id: string }>();
  const { pushToast } = useToast();
  const [item, setItem] = React.useState<AdvisoryCase | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [messageBody, setMessageBody] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [togglingId, setTogglingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!params?.id) return;
    api
      .getCase(params.id)
      .then((res) => setItem(res.case))
      .catch((err) =>
        setError(
          err instanceof ApiError ? err.message : "Could not load this case."
        )
      )
      .finally(() => setLoading(false));
  }, [params?.id]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!item || !messageBody.trim()) return;
    setSending(true);
    try {
      const res = await api.addCaseMessage(item.id, messageBody.trim());
      setItem(res.case);
      setMessageBody("");
      pushToast({ tone: "success", title: "Message sent to advisory desk" });
    } catch (err) {
      pushToast({
        tone: "error",
        title: "Could not send message",
        description: err instanceof ApiError ? err.message : undefined,
      });
    } finally {
      setSending(false);
    }
  };

  const handleToggleAction = async (actionId: string, nextCompleted: boolean) => {
    if (!item) return;
    setTogglingId(actionId);
    try {
      const res = await api.toggleCaseAction(item.id, actionId, nextCompleted);
      setItem(res.case);
    } catch {
      pushToast({ tone: "error", title: "Unable to update checklist item" });
    } finally {
      setTogglingId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-5">
        <Skeleton className="h-28" />
        <Skeleton className="h-64" />
        <Skeleton className="h-56" />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="space-y-4">
        <Link
          href="/portal/requests"
          className="inline-flex items-center gap-1.5 text-sm text-[#78EEFF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to My Cases
        </Link>
        <GlassPanel className="p-6 text-sm text-rose-200">
          {error || "Advisory case not found."}
        </GlassPanel>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/portal/requests"
        className="inline-flex items-center gap-1.5 text-sm text-[#A7B8CC] hover:text-[#78EEFF]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to My Cases
      </Link>

      {/* Case Header */}
      <GlassPanel elevated className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-sm font-bold text-[#78EEFF]">
              {item.caseReference}
            </span>
            <StatusIndicator status={item.status} />
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#A7B8CC]">
            <Clock className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
            Last updated {formatDateTime(item.updatedAt)}
          </span>
        </div>

        <h1 className="mt-3 font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
          {item.serviceTitle}
        </h1>

        <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl border border-[#64BEFF]/15 bg-[#020B1C]/60 p-3">
            <span className="text-[#A7B8CC] block">Submitted On</span>
            <span className="mt-0.5 block font-semibold text-[#F7FAFF]">
              {formatDate(item.createdAt)}
            </span>
          </div>
          <div className="rounded-xl border border-[#64BEFF]/15 bg-[#020B1C]/60 p-3">
            <span className="text-[#A7B8CC] block">Emirate / Band</span>
            <span className="mt-0.5 block font-semibold text-[#F7FAFF]">
              {item.emirate} · {item.commitmentBand}
            </span>
          </div>
          <div className="rounded-xl border border-[#64BEFF]/15 bg-[#020B1C]/60 p-3">
            <span className="text-[#A7B8CC] block">Preferred Channel</span>
            <span className="mt-0.5 block font-semibold text-[#F7FAFF]">
              {item.preferredContactMethod}
            </span>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-[#64BEFF]/14 bg-[#07162D]/55 p-4 text-sm leading-relaxed text-[#A7B8CC]">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#78EEFF] mb-1">
            Submitted Overview
          </span>
          {item.summary}
        </div>
      </GlassPanel>

      {/* Premium 5-Stage Progress Timeline */}
      <GlassPanel className="p-5 sm:p-7">
        <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
          Advisory Progress Timeline
        </h2>
        <ol className="relative mt-6 space-y-5 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#64BEFF]/20">
          {item.stages.map((stage, idx) => {
            const isCompleted = stage.state === "completed";
            const isCurrent = stage.state === "current";
            return (
              <li key={stage.key} className="relative pl-11">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border ${
                    isCompleted
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                      : isCurrent
                      ? "border-[#00D9FF] bg-[#00D9FF]/20 text-[#78EEFF] shadow-[0_0_16px_rgba(0,217,255,0.45)]"
                      : "border-[#64BEFF]/25 bg-[#07162D] text-[#A7B8CC]"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Circle className="h-3.5 w-3.5" />
                  )}
                </span>

                <div
                  className={`rounded-xl border p-4 ${
                    isCurrent
                      ? "border-[#00D9FF]/40 bg-[#00D9FF]/8"
                      : "border-[#64BEFF]/14 bg-[#020B1C]/55"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#F7FAFF] sm:text-base">
                      {idx + 1}. {stage.label}
                    </h3>
                    <Badge
                      tone={
                        isCompleted ? "emerald" : isCurrent ? "cyan" : "slate"
                      }
                    >
                      {isCompleted
                        ? "Completed"
                        : isCurrent
                        ? "Current Stage"
                        : "Pending"}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A7B8CC]">
                    {stage.description}
                  </p>
                  {stage.updatedAt && (
                    <p className="mt-1.5 text-[11px] text-[#78EEFF]/80">
                      Updated {formatDateTime(stage.updatedAt)}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </GlassPanel>

      {/* Required Actions + Messages */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Required Actions */}
        <GlassPanel className="p-5 sm:p-6 lg:col-span-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F7FAFF]">
            <CheckSquare className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
            Required Actions
          </h2>
          <div className="mt-4 space-y-3">
            {item.pendingActions.map((act) => (
              <label
                key={act.id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                  act.completed
                    ? "border-emerald-400/25 bg-emerald-500/8"
                    : "border-[#64BEFF]/18 bg-[#020B1C]/65 hover:border-[#00D9FF]/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={act.completed}
                  disabled={togglingId === act.id}
                  onChange={(e) => handleToggleAction(act.id, e.target.checked)}
                  className="mt-1 h-5 w-5 rounded accent-[#00D9FF] cursor-pointer"
                />
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-semibold ${
                      act.completed
                        ? "line-through text-[#A7B8CC]"
                        : "text-[#F7FAFF]"
                    }`}
                  >
                    {act.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A7B8CC]">
                    {act.description}
                  </p>
                  {act.dueLabel && (
                    <span className="mt-1.5 inline-block text-[11px] text-[#78EEFF]">
                      {act.dueLabel}
                    </span>
                  )}
                </div>
              </label>
            ))}
          </div>
        </GlassPanel>

        {/* Customer-Visible Messages */}
        <GlassPanel className="p-5 sm:p-6 lg:col-span-7 flex flex-col justify-between">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F7FAFF]">
              <MessageSquare className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
              Case Messages
            </h2>

            <div className="mt-4 space-y-3 max-h-80 overflow-y-auto pr-1">
              {item.messages.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border p-3.5 text-sm ${
                    m.senderRole === "customer"
                      ? "ml-6 border-[#00D9FF]/30 bg-[#00D9FF]/10"
                      : "mr-6 border-[#64BEFF]/18 bg-[#020B1C]/75"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#78EEFF]">
                      {m.senderName}
                    </span>
                    <span className="text-[#A7B8CC]/75">
                      {formatDateTime(m.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#F7FAFF]">{m.body}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSendMessage} className="mt-5 space-y-3 border-t border-[#64BEFF]/15 pt-4">
            <label htmlFor="case-reply" className="text-xs font-medium text-[#A7B8CC]">
              Add a secure note or availability update for your advisor
            </label>
            <Textarea
              id="case-reply"
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              placeholder="Write a message regarding this advisory case..."
              className="min-h-[84px]"
              required
              minLength={2}
            />
            <div className="flex justify-end">
              <Button type="submit" size="sm" variant="primary" loading={sending}>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Send Message
              </Button>
            </div>
          </form>
        </GlassPanel>
      </div>

      {/* Case History */}
      <GlassPanel className="p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#F7FAFF]">
          <History className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
          Case Activity History
        </h2>
        <ul className="mt-4 space-y-2.5 text-xs">
          {item.history.map((h) => (
            <li
              key={h.id}
              className="flex flex-col gap-1 rounded-xl border border-[#64BEFF]/12 bg-[#020B1C]/50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <span className="font-semibold text-[#F7FAFF]">{h.title}</span>
                <span className="text-[#A7B8CC]"> — {h.detail}</span>
              </div>
              <span className="shrink-0 text-[#A7B8CC]/80">
                {formatDateTime(h.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      </GlassPanel>
    </div>
  );
}
