"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, CheckCheck, Clock, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import type { NotificationItem } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Skeleton, EmptyState } from "@/components/ui/States";
import { useToast } from "@/components/ui/ToastProvider";

export default function PortalNotificationsPage() {
  const { pushToast } = useToast();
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
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-[#A7B8CC]">
            Case milestone updates and account security alerts.
          </p>
        </div>
        {unreadCount > 0 && (
          <Button
            size="sm"
            variant="secondary"
            onClick={handleMarkAllRead}
            className="w-full sm:w-auto"
          >
            <CheckCheck className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            Mark All Read ({unreadCount})
          </Button>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-24" />
          <Skeleton className="h-24" />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-7 w-7" aria-hidden="true" />}
          title="No Notifications Yet"
          description="You will be notified here whenever your advisory case status changes or security updates occur."
        />
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <GlassPanel
              key={n.id}
              className={`p-5 transition-colors ${
                !n.read ? "border-[#00D9FF]/40 bg-[#0B1E38]/85" : ""
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {!n.read && <Badge tone="cyan">New</Badge>}
                    <Badge tone="slate">{n.category}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-[#A7B8CC]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {formatDateTime(n.createdAt)}
                    </span>
                  </div>
                  <h2 className="font-display text-base font-bold text-[#F7FAFF]">
                    {n.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#A7B8CC]">
                    {n.body}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {n.caseId && (
                    <Link href={`/portal/requests/${n.caseId}`}>
                      <Button size="sm" variant="outline">
                        View Case
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </Link>
                  )}
                  {!n.read && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleMarkRead(n.id)}
                    >
                      Mark Read
                    </Button>
                  )}
                </div>
              </div>
            </GlassPanel>
          ))}
        </div>
      )}
    </div>
  );
}
