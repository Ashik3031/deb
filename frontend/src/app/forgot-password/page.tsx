"use client";

import * as React from "react";
import Link from "next/link";
import { KeyRound, CheckCircle2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/Button";
import { Field, Input, PasswordInput } from "@/components/ui/FormControls";
import { useToast } from "@/components/ui/ToastProvider";

export default function ForgotPasswordPage() {
  const { pushToast } = useToast();
  const [step, setStep] = React.useState<"request" | "reset" | "done">("request");
  const [email, setEmail] = React.useState("");
  const [token, setToken] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [notice, setNotice] = React.useState<string | null>(null);
  const [devToken, setDevToken] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.forgotPassword(email);
      setNotice(res.message);
      if (res.devResetToken) {
        setDevToken(res.devResetToken);
        setToken(res.devResetToken);
      }
      setStep("reset");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to process request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.resetPassword({ token, newPassword });
      pushToast({ tone: "success", title: "Password reset", description: res.message });
      setStep("done");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to reset password."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Reset Password"
      subtitle="Recover secure access to your DebZero Customer Portal."
      footer={
        <>
          Remember your password?{" "}
          <Link href="/login" className="font-semibold text-[#78EEFF] hover:text-[#00D9FF]">
            Return to Sign In
          </Link>
        </>
      }
    >
      {error && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-rose-400/35 bg-rose-500/12 px-4 py-3 text-sm text-rose-200"
        >
          {error}
        </div>
      )}

      {step === "request" && (
        <form onSubmit={handleRequest} method="POST" className="space-y-4">
          <Field id="fp-email" label="Registered email address" required>
            <Input
              id="fp-email"
              name="email"
              type="email"
              autoComplete="username"
              spellCheck={false}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </Field>
          <Button type="submit" variant="primary" size="lg" loading={submitting} className="w-full">
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            Request Reset Token
          </Button>
        </form>
      )}

      {step === "reset" && (
        <form onSubmit={handleReset} method="POST" className="space-y-4">
          {notice && (
            <div className="rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-4 py-3 text-xs leading-relaxed text-[#78EEFF]">
              {notice}
              {devToken && (
                <p className="mt-2 font-mono text-[11px] text-[#F7FAFF] break-all">
                  Dev reset token pre-filled: {devToken}
                </p>
              )}
            </div>
          )}

          <Field id="fp-token" label="Reset token" required>
            <Input
              id="fp-token"
              name="token"
              type="text"
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Paste your reset token"
            />
          </Field>

          <Field id="fp-new-pass" label="New password" required hint="Minimum 8 characters.">
            <PasswordInput
              id="fp-new-pass"
              name="new-password"
              autoComplete="new-password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Choose a new password"
            />
          </Field>

          <Button type="submit" variant="primary" size="lg" loading={submitting} className="w-full">
            Set New Password
          </Button>
        </form>
      )}

      {step === "done" && (
        <div className="space-y-4 text-center py-2">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="text-sm text-[#F7FAFF]">
            Your password has been updated. You can now sign in securely.
          </p>
          <Link href="/login" className="block">
            <Button variant="primary" className="w-full">
              Go to Sign In
            </Button>
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
