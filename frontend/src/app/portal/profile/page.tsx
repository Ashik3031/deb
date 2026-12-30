"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  User,
  ShieldCheck,
  KeyRound,
  Bell,
  Smartphone,
  Download,
  CheckCircle2,
  Share,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { UAE_EMIRATES } from "@/lib/content";
import { useAuth } from "@/components/providers/AuthProvider";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { useToast } from "@/components/ui/ToastProvider";
import { ModalDialog } from "@/components/ui/ModalDialog";
import {
  AppBadge,
  AppCard,
  PortalThemeToggle,
  usePortalTheme,
} from "@/components/portal/PortalThemeContext";
import { cn } from "@/lib/utils";

export default function PortalProfilePage() {
  const router = useRouter();
  const { user, setUser, logout } = useAuth();
  const { pushToast } = useToast();
  const { theme } = usePortalTheme();
  const isLight = theme === "light";

  const { canPromptNatively, isInstalled, isIos, promptInstall } =
    usePwaInstall();

  const [fullName, setFullName] = React.useState(user?.fullName || "");
  const [mobile, setMobile] = React.useState(user?.mobile || "");
  const [emirate, setEmirate] = React.useState(user?.emirate || "Dubai");
  const [prefs, setPrefs] = React.useState(
    user?.communicationPreferences || {
      emailUpdates: true,
      smsAlerts: true,
      whatsappAdvisory: false,
      monthlyInsights: true,
    }
  );
  const [savingProfile, setSavingProfile] = React.useState(false);

  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [savingPassword, setSavingPassword] = React.useState(false);

  const [installModalMode, setInstallModalMode] = React.useState<
    null | "ios" | "manual"
  >(null);

  React.useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setMobile(user.mobile);
      setEmirate(user.emirate);
      setPrefs(user.communicationPreferences);
    }
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await api.updateProfile({
        fullName,
        mobile,
        emirate,
        communicationPreferences: prefs,
      });
      setUser(res.user);
      pushToast({
        tone: "success",
        title: "Profile saved",
        description: "Your details and communication preferences are updated.",
      });
    } catch (err) {
      pushToast({
        tone: "error",
        title: "Could not save profile",
        description: err instanceof ApiError ? err.message : undefined,
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPassword(true);
    try {
      await api.changePassword({ currentPassword, newPassword });
      setCurrentPassword("");
      setNewPassword("");
      pushToast({
        tone: "success",
        title: "Password updated",
        description: "Your account password has been changed.",
      });
    } catch (err) {
      pushToast({
        tone: "error",
        title: "Password update failed",
        description: err instanceof ApiError ? err.message : undefined,
      });
    } finally {
      setSavingPassword(false);
    }
  };

  const handleInstallClick = async () => {
    const outcome = await promptInstall();
    if (outcome === "accepted") {
      pushToast({
        tone: "success",
        title: "Installation confirmed",
        description: "DebZero is being added to your device.",
      });
    } else if (outcome === "dismissed") {
      pushToast({
        tone: "info",
        title: "Installation cancelled",
        description: "You can install DebZero anytime from this page.",
      });
    } else if (outcome === "ios-instructions") {
      setInstallModalMode("ios");
    } else {
      setInstallModalMode("manual");
    }
  };

  const handleSignOut = async () => {
    await logout();
    router.push("/login");
  };

  if (!user) return null;

  const initials = user.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <div className="max-w-4xl space-y-5">
      {/* App Profile Header Banner */}
      <AppCard elevated className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span
              className={cn(
                "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-bold shadow-sm",
                isLight
                  ? "bg-gradient-to-br from-[#0284C7] to-[#0F172A] text-white"
                  : "bg-gradient-to-br from-[#00D9FF] to-[#168BFF] text-[#020B1C]"
              )}
            >
              {initials}
            </span>
            <div className="min-w-0">
              <h1 className="truncate font-display text-lg font-bold text-[var(--app-text)] sm:text-xl">
                {user.fullName}
              </h1>
              <p className="truncate text-xs text-[var(--app-text-muted)] sm:text-sm">
                {user.email} · {user.emirate}, UAE
              </p>
            </div>
          </div>
          <AppBadge tone="emerald">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Protected Session
          </AppBadge>
        </div>
      </AppCard>

      {/* Appearance: White / Dark App Theme Switcher */}
      <AppCard className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--app-surface-2)] text-[var(--app-accent)]">
            {isLight ? (
              <Sun className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5" aria-hidden="true" />
            )}
          </span>
          <div>
            <h2 className="font-display text-sm font-bold text-[var(--app-text)] sm:text-base">
              App Appearance
            </h2>
            <p className="text-xs text-[var(--app-text-muted)]">
              Switch between crisp White (Light) and Midnight (Dark) dashboard
              modes anytime.
            </p>
          </div>
        </div>
        <PortalThemeToggle />
      </AppCard>

      {/* PWA Install Application Card */}
      <AppCard className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl",
                isLight
                  ? "bg-sky-50 text-sky-600"
                  : "bg-[#00D9FF]/15 text-[#78EEFF]"
              )}
            >
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-sm font-bold text-[var(--app-text)] sm:text-base">
                  Install DebZero App
                </h2>
                {isInstalled ? (
                  <AppBadge tone="emerald">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Installed
                  </AppBadge>
                ) : (
                  <AppBadge tone="accent">Installable Web App</AppBadge>
                )}
              </div>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--app-text-muted)]">
                {isInstalled
                  ? "You are running DebZero in standalone application mode."
                  : "Add DebZero to your phone home screen or desktop for full-screen native-feeling access. Live case data is always fetched securely online."}
              </p>
            </div>
          </div>

          {!isInstalled && (
            <button
              type="button"
              onClick={handleInstallClick}
              className={cn(
                "inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold transition-all active:scale-95 sm:text-sm",
                isLight
                  ? "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                  : "bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]"
              )}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {canPromptNatively
                ? "Install DebZero App"
                : isIos
                ? "How to Install on iOS"
                : "Install DebZero App"}
            </button>
          )}
        </div>
      </AppCard>

      {/* Personal Information & iOS-Style Communication Switches */}
      <AppCard className="p-5 sm:p-7">
        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div className="flex items-center gap-2.5 border-b border-[var(--app-border)] pb-3">
            <User className="h-4.5 w-4.5 text-[var(--app-accent)]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[var(--app-text)]">
              Personal Information
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prof-name"
                className="block text-xs font-semibold text-[var(--app-text-muted)]"
              >
                Full name *
              </label>
              <input
                id="prof-name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                required
                className="portal-input mt-1.5 w-full px-3.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="prof-emirate"
                className="block text-xs font-semibold text-[var(--app-text-muted)]"
              >
                Emirate *
              </label>
              <select
                id="prof-emirate"
                value={emirate}
                onChange={(e) => setEmirate(e.target.value)}
                className="portal-input mt-1.5 w-full px-3.5 text-sm"
              >
                {UAE_EMIRATES.map((em) => (
                  <option key={em} value={em}>
                    {em}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)]/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--app-text-soft)]">
                  Account Email
                </span>
                <AppBadge tone={user.emailVerified ? "emerald" : "amber"}>
                  {user.emailVerified ? "Verified" : "Unverified"}
                </AppBadge>
              </div>
              <p className="mt-1.5 break-all text-sm font-semibold text-[var(--app-text)]">
                {user.email}
              </p>
            </div>

            <div>
              <label
                htmlFor="prof-mobile"
                className="block text-xs font-semibold text-[var(--app-text-muted)]"
              >
                UAE Mobile *
              </label>
              <input
                id="prof-mobile"
                type="tel"
                autoComplete="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
                className="portal-input mt-1.5 w-full px-3.5 text-sm"
              />
            </div>
          </div>

          {/* Communication Preferences with native-style switches */}
          <div className="space-y-3 border-t border-[var(--app-border)] pt-5">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-[var(--app-text)] sm:text-base">
              <Bell className="h-4 w-4 text-[var(--app-accent)]" aria-hidden="true" />
              Communication Preferences
            </h3>
            <div className="divide-y divide-[var(--app-border)] overflow-hidden rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-2)]/40">
              {(
                [
                  { key: "emailUpdates", label: "Case email updates" },
                  { key: "smsAlerts", label: "Important SMS alerts" },
                  { key: "whatsappAdvisory", label: "WhatsApp advisory follow-ups" },
                  { key: "monthlyInsights", label: "Financial wellness tips" },
                ] as const
              ).map((item) => {
                const checked = prefs[item.key];
                return (
                  <label
                    key={item.key}
                    className="flex min-h-[52px] cursor-pointer items-center justify-between px-4 py-2.5 text-sm font-medium text-[var(--app-text)]"
                  >
                    <span>{item.label}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      onClick={() =>
                        setPrefs((p) => ({ ...p, [item.key]: !p[item.key] }))
                      }
                      className={cn(
                        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors",
                        checked
                          ? isLight
                            ? "bg-sky-600"
                            : "bg-[#00D9FF]"
                          : "bg-slate-300 dark:bg-slate-700"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform",
                          checked ? "translate-x-5.5" : "translate-x-0.5"
                        )}
                      />
                    </button>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingProfile}
              className={cn(
                "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-6 text-sm font-semibold transition-all active:scale-95 disabled:opacity-55",
                isLight
                  ? "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                  : "bg-[#00D9FF] text-[#020B1C] hover:bg-[#78EEFF]"
              )}
            >
              {savingProfile ? "Saving..." : "Save Profile Changes"}
            </button>
          </div>
        </form>
      </AppCard>

      {/* Password & Security */}
      <AppCard className="p-5 sm:p-7">
        <form onSubmit={handleSavePassword} className="space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--app-border)] pb-3">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[var(--app-text)]">
              <KeyRound className="h-4.5 w-4.5 text-[var(--app-accent)]" aria-hidden="true" />
              Password &amp; Security
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sec-current"
                className="block text-xs font-semibold text-[var(--app-text-muted)]"
              >
                Current password *
              </label>
              <input
                id="sec-current"
                type="password"
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="portal-input mt-1.5 w-full px-3.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="sec-new"
                className="block text-xs font-semibold text-[var(--app-text-muted)]"
              >
                New password * (min 8 chars)
              </label>
              <input
                id="sec-new"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Choose new password"
                className="portal-input mt-1.5 w-full px-3.5 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleSignOut}
              className={cn(
                "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold",
                isLight
                  ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                  : "border-rose-400/40 bg-rose-500/12 text-rose-200 hover:bg-rose-500/20"
              )}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign Out of Account
            </button>
            <button
              type="submit"
              disabled={savingPassword}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--app-border-strong)] bg-[var(--app-surface-2)] px-6 text-sm font-semibold text-[var(--app-text)] hover:border-[var(--app-accent)] disabled:opacity-55"
            >
              {savingPassword ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>
      </AppCard>

      {/* Install Instructions Modal for iOS / Manual Browsers */}
      <ModalDialog
        open={installModalMode !== null}
        onClose={() => setInstallModalMode(null)}
        title={
          installModalMode === "ios"
            ? "Install DebZero on iPhone or iPad"
            : "Install DebZero Web App"
        }
        description="Follow these quick browser steps to add DebZero to your device."
      >
        {installModalMode === "ios" ? (
          <ol className="space-y-3 text-sm text-[#A7B8CC]">
            <li className="flex items-start gap-3 rounded-xl border border-[#64BEFF]/16 bg-[#020B1C]/65 p-3.5">
              <span className="font-display font-bold text-[#78EEFF]">1.</span>
              <span>
                Tap the <strong className="text-[#F7FAFF]">Share</strong>{" "}
                <Share
                  className="inline h-3.5 w-3.5 text-[#00D9FF]"
                  aria-hidden="true"
                />{" "}
                button in Safari&apos;s bottom toolbar.
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-[#64BEFF]/16 bg-[#020B1C]/65 p-3.5">
              <span className="font-display font-bold text-[#78EEFF]">2.</span>
              <span>
                Scroll down and select{" "}
                <strong className="text-[#F7FAFF]">Add to Home Screen</strong>.
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-[#64BEFF]/16 bg-[#020B1C]/65 p-3.5">
              <span className="font-display font-bold text-[#78EEFF]">3.</span>
              <span>
                Tap <strong className="text-[#F7FAFF]">Add</strong> in the
                top-right corner to launch DebZero in standalone app mode.
              </span>
            </li>
          </ol>
        ) : (
          <div className="space-y-3 text-sm text-[#A7B8CC]">
            <p>
              Your browser did not expose an automatic install prompt right now
              (this can happen in private windows, Firefox, or before HTTPS
              deployment).
            </p>
            <p className="rounded-xl border border-[#64BEFF]/16 bg-[#020B1C]/65 p-3.5 text-xs leading-relaxed">
              In Chrome or Edge on desktop or Android, open the browser menu
              (three dots) or the address-bar install icon and choose{" "}
              <strong className="text-[#F7FAFF]">Install DebZero</strong> or{" "}
              <strong className="text-[#F7FAFF]">Add to Home screen</strong>.
            </p>
          </div>
        )}
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => setInstallModalMode(null)}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full bg-[#00D9FF] px-6 text-sm font-semibold text-[#020B1C]"
          >
            Got It
          </button>
        </div>
      </ModalDialog>
    </div>
  );
}
