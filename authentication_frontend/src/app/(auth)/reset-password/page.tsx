"use client";

import Link from "next/link";
import { useState } from "react";
import { authApi } from "@/lib/api";
import { Alert } from "@/components/Primitives";

// PUBLIC_INTERFACE
export default function ResetPasswordPage() {
  /** Password reset request page, sends email to receive reset link. */
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setInfo(null);
    setLoading(true);
    try {
      const res = await authApi.requestPasswordReset({ email });
      if (res.ok) {
        setInfo("If an account exists for this email, a reset link has been sent.");
      } else {
        setErr(res.error || "Unable to process the request.");
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Unexpected error.";
      setErr(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      <section className="card max-w-md w-full">
        <h1 className="card-title">Reset your password</h1>
        <p className="card-subtitle">We’ll email you a reset link</p>
        {err && <Alert type="error" message={err} />}
        {info && <Alert type="info" message={info} />}
        <form onSubmit={onSubmit} className="space-y-4 mt-4">
          <div className="form-control">
            <label htmlFor="email" className="label">Email</label>
            <input
              id="email"
              type="email"
              required
              className="input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Sending..." : "Send reset link"}
          </button>
        </form>

        <div className="mt-4 text-sm text-secondary flex justify-between">
          <Link href="/login" className="link">Back to login</Link>
          <Link href="/register" className="link">Create account</Link>
        </div>
      </section>
    </main>
  );
}
