"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { UserPlus } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { UAE_EMIRATES } from "@/lib/content";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/ui/ToastProvider";
import { AuthShell } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/Button";
import { Field, Input, PasswordInput, Select } from "@/components/ui/FormControls";

function RegisterFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser, user } = useAuth();
  const { pushToast } = useToast();

  const preselectedService = searchParams.get("service");

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [emirate, setEmirate] = React.useState("Dubai");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (user) {
      router.replace(
        preselectedService
          ? `/portal/requests/new?service=${encodeURIComponent(preselectedService)}`
          : "/portal"
      );
    }
  }, [user, router, preselectedService]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.register({
        fullName,
        email,
        mobile,
        emirate,
        password,
      });
      setUser(res.user);
      pushToast({
        tone: "success",
        title: "Account created",
        description: "Welcome to your DebZero Customer Portal.",
      });
      router.push(
        preselectedService
          ? `/portal/requests/new?service=${encodeURIComponent(preselectedService)}`
          : "/portal"
      );
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to create account right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create Your Account"
      subtitle="Register privately to submit an advisory request and track every milestone."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#78EEFF] hover:text-[#00D9FF]">
            Sign in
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

        <Field id="reg-name" label="Full name" required>
          <Input
            id="reg-name"
            name="fullName"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            required
            minLength={2}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
          />
        </Field>

        <Field id="reg-email" label="Email address" required>
          <Input
            id="reg-email"
            name="email"
            type="email"
            autoComplete="username"
            spellCheck={false}
            enterKeyHint="next"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="reg-mobile" label="UAE Mobile" required>
            <Input
              id="reg-mobile"
              name="mobile"
              type="tel"
              autoComplete="tel"
              enterKeyHint="next"
              required
              minLength={7}
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+971 50 123 4567"
            />
          </Field>

          <Field id="reg-emirate" label="Emirate" required>
            <Select
              id="reg-emirate"
              name="emirate"
              value={emirate}
              onChange={(e) => setEmirate(e.target.value)}
              required
            >
              {UAE_EMIRATES.map((em) => (
                <option key={em} value={em}>
                  {em}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field
          id="reg-password"
          label="Password"
          required
          hint="Use at least 8 characters. Password managers and pasting are supported."
        >
          <PasswordInput
            id="reg-password"
            name="new-password"
            autoComplete="new-password"
            enterKeyHint="done"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a strong password"
          />
        </Field>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={submitting}
          className="w-full"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          Create Account
        </Button>

        <p className="text-[11px] leading-relaxed text-[#A7B8CC] text-center">
          By creating an account you acknowledge our{" "}
          <Link href="/terms" className="text-[#78EEFF] underline">
            Terms & Conditions
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-[#78EEFF] underline">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <React.Suspense fallback={<div className="min-h-dvh bg-[#020B1C]" />}>
      <RegisterFormInner />
    </React.Suspense>
  );
}
