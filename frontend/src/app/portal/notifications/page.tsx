"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, CheckCheck, Clock, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import type { NotificationItem } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";
import {
  AppBadge,
  AppCard,
  usePortalTheme,
} from "@/components/portal/PortalThemeContext";
import { useToast } from "@/components/ui/ToastProvider";
import { cn } from "@/lib/utils";

export default function PortalNotificationsPage() {
  const { pushToast } = useToast();
  const { theme } = usePortalTheme();
  const isLight = theme === "light";

  const [items, setItems] = React.useState<NotificationItem[]>([]);
  const [loading, setLoading] = React.useState(true);

  const load = React.useCallback(() => {
    api
      .listNotifications()
      .then((res) => setItems(res.notifications))
      .finally(() => setLoading(false));
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const unreadCount = items.filter((i) => !i.read).length;

  const handleMarkRead = async (id: string) => {
    await api.markNotificationRead(id);
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllRead = async () => {
    await api.markAllNotificationsRead();
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    pushToast({ tone: "success", title: "All notifications marked as read" });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-[var(--app-text)] sm:text-2xl">
            Alerts &amp; Updates
          </h1>
          <p className="mt-0.5 text-xs text-[var(--app-text-muted)] sm:text-sm">
            Case milestone updates and account security notifications.
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--app-border-strong)] bg-[var(--app-surface)] px-4 text-xs font-semibold text-[var(--app-text)] transition-colors hover:border-[var(--app-accent)]"
          >
            <CheckCheck className="h-4 w-4 text-[var(--app-accent)]" aria-hidden="true" />
            Mark All Read ({unreadCount})
          </button>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="h-24 animate-pulse rounded-3xl border border-[var(--app-border)] bg-[var(--app-surface)]"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <AppCard className="p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--app-surface-2)] text-[var(--app-accent)]">
            <Bell className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-base font-bold text-[var(--app-text)]">
            No Notifications Yet
          </h2>
          <p className="mx-auto mt-1 max-w-sm text-xs text-[var(--app-text-muted)] sm:text-sm">
            You will be notified here whenever your advisory case status changes
            or security updates occur.
          </p>
        </AppCard>
      ) : (
        <AppCard className="overflow-hidden">
          <ul className="divide-y divide-[var(--app-border)]">
            {items.map((n) => (
              <li
                key={n.id}
                className={cn(
                  "p-4 sm:p-5 transition-colors",
                  !n.read &&
                    (isLight ? "bg-sky-50/55" : "bg-[#00D9FF]/[0.06]")
                )}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                        !n.read
                          ? isLight
                            ? "bg-sky-100 text-sky-700"
                            : "bg-[#00D9FF]/20 text-[#78EEFF]"
                          : "bg-[var(--app-surface-2)] text-[var(--app-text-soft)]"
                      )}
                    >
                      <Bell className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {!n.read && <AppBadge tone="accent">New</AppBadge>}
                        <AppBadge tone="slate">{n.category}</AppBadge>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--app-text-soft)]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {formatDateTime(n.createdAt)}
                        </span>
                      </div>
                      <h2 className="font-display text-sm font-bold text-[var(--app-text)] sm:text-base">
                        {n.title}
                      </h2>
                      <p className="text-xs leading-relaxed text-[var(--app-text-muted)] sm:text-sm">
                        {n.body}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-12 shrink-0 sm:pl-0">
                    {n.caseId && (
                      <Link
                        href={`/portal/requests/${n.caseId}`}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--app-border-strong)] bg-[var(--app-surface)] px-3.5 text-xs font-semibold text-[var(--app-text)] hover:border-[var(--app-accent)]"
                      >
                        View Case
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                    {!n.read && (
                      <button
                        type="button"
                        onClick={() => handleMarkRead(n.id)}
                        className="min-h-[36px] cursor-pointer rounded-full px-3 text-xs font-semibold text-[var(--app-accent)] hover:bg-[var(--app-accent-soft)]"
                      >
                        Mark Read
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </AppCard>
      )}
    </div>
  );
}
