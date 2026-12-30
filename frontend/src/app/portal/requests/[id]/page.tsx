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
import {
  AppBadge,
  AppCard,
  AppStatusPill,
  usePortalTheme,
} from "@/components/portal/PortalThemeContext";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

export default function CaseDetailsPage() {
  const params = useParams<{ id: string }>();
  const { pushToast } = useToast();
  const { theme } = usePortalTheme();
  const isLight = theme === "light";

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

  const handleToggleAction = async (
    actionId: string,
    nextCompleted: boolean
  ) => {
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
      <div className="space-y-4">
        <div className="h-36 animate-pulse rounded-3xl border border-[var(--app-border)] bg-[var(--app-surface)]" />
        <div className="h-64 animate-pulse rounded-3xl border border-[var(--app-border)] bg-[var(--app-surface)]" />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="space-y-4">
        <Link
          href="/portal/requests"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--app-accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to My Cases
        </Link>
        <AppCard className="p-6 text-sm text-rose-600">
          {error || "Advisory case not found."}
        </AppCard>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Link
        href="/portal/requests"
        className="hidden items-center gap-1.5 text-sm font-medium text-[var(--app-text-muted)] hover:text-[var(--app-accent)] lg:inline-flex"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to My Cases
      </Link>

      {/* Case Summary Hero Card */}
      <AppCard elevated className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-bold text-[var(--app-accent)]">
              {item.caseReference}
            </span>
            <AppStatusPill status={item.status} />
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--app-text-muted)]">
            <Clock className="h-3.5 w-3.5 text-[var(--app-accent)]" aria-hidden="true" />
            Updated {formatDateTime(item.updatedAt)}
          </span>
        </div>

        <h1 className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--app-text)] sm:text-2xl">
          {item.serviceTitle}
        </h1>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-3 text-xs">
          <div className="rounded-2xl bg-[var(--app-surface-2)] p-3.5">
            <span className="block text-[var(--app-text-soft)]">Submitted On</span>
            <span className="mt-0.5 block font-semibold text-[var(--app-text)]">
              {formatDate(item.createdAt)}
            </span>
          </div>
          <div className="rounded-2xl bg-[var(--app-surface-2)] p-3.5">
            <span className="block text-[var(--app-text-soft)]">Emirate / Band</span>
            <span className="mt-0.5 block font-semibold text-[var(--app-text)]">
              {item.emirate} · {item.commitmentBand}
            </span>
          </div>
          <div className="rounded-2xl bg-[var(--app-surface-2)] p-3.5">
            <span className="block text-[var(--app-text-soft)]">Preferred Channel</span>
            <span className="mt-0.5 block font-semibold text-[var(--app-text)]">
              {item.preferredContactMethod}
            </span>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)]/55 p-4 text-sm leading-relaxed text-[var(--app-text-muted)]">
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[var(--app-accent)]">
            Submitted Overview
          </span>
          {item.summary}
        </div>
      </AppCard>

      {/* 5-Stage Progress Stepper */}
      <AppCard className="p-5 sm:p-7">
        <h2 className="font-display text-base font-bold text-[var(--app-text)] sm:text-lg">
          Advisory Progress Timeline
        </h2>
        <ol className="relative mt-5 space-y-4 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[var(--app-border-strong)]">
          {item.stages.map((stage, idx) => {
            const isCompleted = stage.state === "completed";
            const isCurrent = stage.state === "current";
            return (
              <li key={stage.key} className="relative pl-11">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2",
                    isCompleted
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : isCurrent
                      ? isLight
                        ? "border-sky-600 bg-sky-50 text-sky-700"
                        : "border-[#00D9FF] bg-[#00D9FF]/20 text-[#78EEFF]"
                      : "border-[var(--app-border-strong)] bg-[var(--app-surface)] text-[var(--app-text-soft)]"
                  )}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Circle className="h-3 w-3" />
                  )}
                </span>

                <div
                  className={cn(
                    "rounded-2xl border p-4",
                    isCurrent
                      ? "border-[var(--app-accent-border)] bg-[var(--app-accent-soft)]"
                      : "border-[var(--app-border)] bg-[var(--app-surface-2)]/45"
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[var(--app-text)] sm:text-base">
                      {idx + 1}. {stage.label}
                    </h3>
                    <AppBadge
                      tone={
                        isCompleted
                          ? "emerald"
                          : isCurrent
                          ? "accent"
                          : "slate"
                      }
                    >
                      {isCompleted
                        ? "Completed"
                        : isCurrent
                        ? "Current Stage"
                        : "Pending"}
                    </AppBadge>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--app-text-muted)]">
                    {stage.description}
                  </p>
                  {stage.updatedAt && (
                    <p className="mt-1.5 text-[11px] font-medium text-[var(--app-accent)]">
                      Updated {formatDateTime(stage.updatedAt)}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </AppCard>

      {/* Required Actions + Native Chat Bubble Messages */}
      <div className="grid gap-5 lg:grid-cols-12">
        <AppCard className="p-5 sm:p-6 lg:col-span-5">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-[var(--app-text)]">
            <CheckSquare className="h-4.5 w-4.5 text-[var(--app-accent)]" aria-hidden="true" />
            Required Actions
          </h2>
          <div className="mt-4 space-y-2.5">
            {item.pendingActions.map((act) => (
              <label
                key={act.id}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-colors",
                  act.completed
                    ? isLight
                      ? "border-emerald-200 bg-emerald-50/70"
                      : "border-emerald-400/25 bg-emerald-500/10"
                    : "border-[var(--app-border)] bg-[var(--app-surface-2)]/50 hover:border-[var(--app-accent-border)]"
                )}
              >
                <input
                  type="checkbox"
                  checked={act.completed}
                  disabled={togglingId === act.id}
                  onChange={(e) => handleToggleAction(act.id, e.target.checked)}
                  className="mt-0.5 h-5 w-5 cursor-pointer rounded accent-sky-600"
                />
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      act.completed
                        ? "line-through text-[var(--app-text-soft)]"
                        : "text-[var(--app-text)]"
                    )}
                  >
                    {act.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--app-text-muted)]">
                    {act.description}
                  </p>
                  {act.dueLabel && (
                    <span className="mt-1 inline-block text-[11px] font-medium text-[var(--app-accent)]">
                      {act.dueLabel}
                    </span>
                  )}
                </div>
              </label>
            ))}
          </div>
        </AppCard>

        {/* Chat-style Case Messages */}
        <AppCard className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[var(--app-text)]">
              <MessageSquare className="h-4.5 w-4.5 text-[var(--app-accent)]" aria-hidden="true" />
              Case Messages
            </h2>

            <div className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
              {item.messages.map((m) => {
                const isMine = m.senderRole === "customer";
                return (
                  <div
                    key={m.id}
                    className={cn(
                      "flex flex-col",
                      isMine ? "items-end" : "items-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[88%] rounded-2xl px-4 py-3 text-sm",
                        isMine
                          ? isLight
                            ? "rounded-br-sm bg-[#0F172A] text-white"
                            : "rounded-br-sm bg-[#00D9FF] text-[#020B1C]"
                          : "rounded-bl-sm border border-[var(--app-border)] bg-[var(--app-surface-2)] text-[var(--app-text)]"
                      )}
                    >
                      <p
                        className={cn(
                          "text-[11px] font-semibold",
                          isMine
                            ? isLight
                              ? "text-sky-300"
                              : "text-[#020B1C]/75"
                            : "text-[var(--app-accent)]"
                        )}
                      >
                        {m.senderName}
                      </p>
                      <p className="mt-1 leading-relaxed">{m.body}</p>
                    </div>
                    <span className="mt-1 px-1 text-[10.5px] text-[var(--app-text-soft)]">
                      {formatDateTime(m.createdAt)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleSendMessage}
            className="mt-4 flex items-end gap-2 border-t border-[var(--app-border)] pt-4"
          >
            <textarea
              id="case-reply"
              rows={2}
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              placeholder="Write a message to your advisor..."
              aria-label="Write a message to your advisor"
              required
              minLength={2}
              className="portal-input min-h-[48px] flex-1 resize-none px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              disabled={sending || !messageBody.trim()}
              aria-label="Send message"
              className={cn(
                "flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-2xl transition-all active:scale-95 disabled:opacity-45",
                isLight
                  ? "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                  : "bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]"
              )}
            >
              <Send className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </form>
        </AppCard>
      </div>

      {/* Case Activity History */}
      <AppCard className="p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-display text-base font-bold text-[var(--app-text)]">
          <History className="h-4.5 w-4.5 text-[var(--app-accent)]" aria-hidden="true" />
          Case Activity History
        </h2>
        <ul className="mt-4 divide-y divide-[var(--app-border)] text-xs">
          {item.history.map((h) => (
            <li
              key={h.id}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <span className="font-semibold text-[var(--app-text)]">
                  {h.title}
                </span>
                <span className="text-[var(--app-text-muted)]">
                  {" "}
                  — {h.detail}
                </span>
              </div>
              <span className="shrink-0 text-[var(--app-text-soft)]">
                {formatDateTime(h.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      </AppCard>
    </div>
  );
}
