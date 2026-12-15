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
} from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { UAE_EMIRATES } from "@/lib/content";
import { useAuth } from "@/components/providers/AuthProvider";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { useToast } from "@/components/ui/ToastProvider";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Field, Input, PasswordInput, Select } from "@/components/ui/FormControls";
import { ModalDialog } from "@/components/ui/ModalDialog";

export default function PortalProfilePage() {
  const router = useRouter();
  const { user, setUser, logout } = useAuth();
  const { pushToast } = useToast();
  const { canPromptNatively, isInstalled, isIos, promptInstall } = usePwaInstall();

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

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
          Profile & App Settings
        </h1>
        <p className="mt-1 text-sm text-[#A7B8CC]">
          Manage personal details, security credentials, communication
          preferences, and app installation.
        </p>
      </div>

      {/* PWA Install Application Card */}
      <GlassPanel elevated className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00D9FF]/40 bg-[#00D9FF]/12 text-[#78EEFF]">
              <Smartphone className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
                  Install DebZero App
                </h2>
                {isInstalled ? (
                  <Badge tone="emerald">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Installed
                  </Badge>
                ) : (
                  <Badge tone="cyan">Installable Web App (PWA)</Badge>
                )}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#A7B8CC] max-w-xl">
                {isInstalled
                  ? "You are currently running DebZero as an installed standalone web application."
                  : "Add DebZero to your mobile home screen or desktop for full-screen standalone access to your Customer Portal. Live case data is always fetched securely online."}
              </p>
            </div>
          </div>

          {!isInstalled && (
            <Button
              variant="primary"
              onClick={handleInstallClick}
              className="w-full sm:w-auto shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {canPromptNatively
                ? "Install DebZero App"
                : isIos
                ? "How to Install on iOS"
                : "Install DebZero App"}
            </Button>
          )}
        </div>
      </GlassPanel>

      {/* Personal Information & Communication Preferences */}
      <GlassPanel className="p-5 sm:p-7">
        <form onSubmit={handleSaveProfile} className="space-y-6">
          <div className="flex items-center gap-2.5 border-b border-[#64BEFF]/15 pb-3">
            <User className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#F7FAFF]">
              Personal Information
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="prof-name" label="Full name" required>
              <Input
                id="prof-name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                required
              />
            </Field>

            <Field id="prof-emirate" label="Emirate" required>
              <Select
                id="prof-emirate"
                value={emirate}
                onChange={(e) => setEmirate(e.target.value)}
              >
                {UAE_EMIRATES.map((em) => (
                  <option key={em} value={em}>
                    {em}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#64BEFF]/18 bg-[#020B1C]/65 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#A7B8CC]">Account Email</span>
                <Badge tone={user.emailVerified ? "emerald" : "amber"}>
                  {user.emailVerified ? "Verified" : "Unverified"}
                </Badge>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#F7FAFF] break-all">
                {user.email}
              </p>
            </div>

            <Field
              id="prof-mobile"
              label="UAE Mobile"
              required
              hint={
                user.mobileVerified
                  ? "Mobile number verified."
                  : "Used for advisor callbacks and SMS status alerts."
              }
            >
              <Input
                id="prof-mobile"
                type="tel"
                autoComplete="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />
            </Field>
          </div>

          <div className="space-y-3 border-t border-[#64BEFF]/15 pt-5">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#F7FAFF]">
              <Bell className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
              Communication Preferences
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  { key: "emailUpdates", label: "Case email updates" },
                  { key: "smsAlerts", label: "Important SMS alerts" },
                  { key: "whatsappAdvisory", label: "WhatsApp advisory follow-ups" },
                  { key: "monthlyInsights", label: "Financial wellness tips" },
                ] as const
              ).map((item) => (
                <label
                  key={item.key}
                  className="flex min-h-[48px] cursor-pointer items-center justify-between rounded-xl border border-[#64BEFF]/16 bg-[#020B1C]/60 px-4 py-2.5 text-sm text-[#F7FAFF]"
                >
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={prefs[item.key]}
                    onChange={(e) =>
                      setPrefs((p) => ({ ...p, [item.key]: e.target.checked }))
                    }
                    className="h-5 w-5 accent-[#00D9FF] cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <Button type="submit" variant="primary" loading={savingProfile}>
              Save Profile Changes
            </Button>
          </div>
        </form>
      </GlassPanel>

      {/* Password & Security */}
      <GlassPanel className="p-5 sm:p-7">
        <form onSubmit={handleSavePassword} className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#64BEFF]/15 pb-3">
            <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-[#F7FAFF]">
              <KeyRound className="h-5 w-5 text-[#00D9FF]" aria-hidden="true" />
              Password & Security
            </h2>
            <Badge tone="emerald">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Protected Session
            </Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="sec-current" label="Current password" required>
              <PasswordInput
                id="sec-current"
                name="current-password"
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
              />
            </Field>

            <Field
              id="sec-new"
              label="New password"
              required
              hint="Minimum 8 characters."
            >
              <PasswordInput
                id="sec-new"
                name="new-password"
                autoComplete="new-password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Choose new password"
              />
            </Field>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
            <Button
              type="button"
              variant="danger"
              onClick={handleSignOut}
              className="w-full sm:w-auto"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign Out of Account
            </Button>
            <Button
              type="submit"
              variant="secondary"
              loading={savingPassword}
              className="w-full sm:w-auto"
            >
              Update Password
            </Button>
          </div>
        </form>
      </GlassPanel>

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
                <Share className="inline h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />{" "}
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
                Tap <strong className="text-[#F7FAFF]">Add</strong> in the top-right
                corner to launch DebZero in standalone app mode.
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
          <Button variant="primary" onClick={() => setInstallModalMode(null)}>
            Got It
          </Button>
        </div>
      </ModalDialog>
    </div>
  );
}
