"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LogIn, Sparkles } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/Button";
import { Field, Input, PasswordInput } from "@/components/ui/FormControls";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser, user } = useAuth();
  const { pushToast } = useToast();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const nextPath = searchParams.get("next") || "/portal";

  React.useEffect(() => {
    if (user) {
      router.replace(nextPath);
    }
  }, [user, router, nextPath]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.login({ email, password });
      setUser(res.user);
      pushToast({
        tone: "success",
        title: `Welcome back, ${res.user.fullName.split(" ")[0]}`,
      });
      router.push(nextPath);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to sign in right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoSignIn = async () => {
    const demoEmail = "demo@debzero.ae";
    const demoPass = "Demo@1234";
    setEmail(demoEmail);
    setPassword(demoPass);
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.login({ email: demoEmail, password: demoPass });
      setUser(res.user);
      pushToast({
        tone: "success",
        title: `Signed in as ${res.user.fullName}`,
        description: "Demo account loaded with sample advisory cases.",
      });
      router.push(nextPath);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to sign in with demo account. Make sure the backend server is running."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Customer Sign In"
      subtitle="Access your confidential DebZero advisory cases and updates."
      footer={
        <>
          New to DebZero?{" "}
          <Link href="/register" className="font-semibold text-[#78EEFF] hover:text-[#00D9FF]">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} method="POST" className="space-y-4">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-400/35 bg-rose-500/12 px-4 py-3 text-sm text-rose-200"
          >
            {error}
          </div>
        )}

        <Field id="login-email" label="Email address" required>
          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="username"
            spellCheck={false}
            enterKeyHint="next"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            placeholder="you@example.com"
          />
        </Field>

        <Field id="login-password" label="Password" required>
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            enterKeyHint="done"
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Enter your password"
          />
        </Field>

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-[#78EEFF] hover:text-[#00D9FF]"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={submitting}
          className="w-full"
        >
          <LogIn className="h-4 w-4" aria-hidden="true" />
          Sign In
        </Button>

        <div className="rounded-xl border border-[#00D9FF]/22 bg-[#07162D]/75 p-4 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#78EEFF]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Demo Test Account
            </span>
            <button
              type="button"
              disabled={submitting}
              onClick={handleDemoSignIn}
              className="rounded-lg border border-[#00D9FF]/45 bg-[#00D9FF]/15 px-3 py-1.5 font-semibold text-[#78EEFF] hover:bg-[#00D9FF]/25 transition-colors cursor-pointer disabled:opacity-50"
            >
              One-Click Sign In
            </button>
          </div>
          <p className="mt-2 font-mono text-[11px] text-[#A7B8CC]">
            Email: <span className="text-[#F7FAFF]">demo@debzero.ae</span> · Password:{" "}
            <span className="text-[#F7FAFF]">Demo@1234</span>
          </p>
        </div>
      </form>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[#020B1C]" />}>
      <LoginFormInner />
    </React.Suspense>
  );
}
