"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import { PasswordInput } from "@/components/PasswordInput";
import { Alert } from "@/components/Primitives";

// PUBLIC_INTERFACE
export default function LoginPage() {
  /** Login page with email/password form and link to register and reset password. */
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const res = await authApi.login({ email, password });
      if (res.ok) {
        router.push("/profile");
      } else {
        setErr(res.error || "Unable to login.");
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
        <h1 className="card-title">Welcome back</h1>
        <p className="card-subtitle">Log in to your account</p>
        {err && <Alert type="error" message={err} />}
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

          <div className="form-control">
            <label htmlFor="password" className="label">Password</label>
            <PasswordInput
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(v) => setPassword(v)}
              show={show}
              setShow={setShow}
            />
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between text-sm text-secondary">
          <Link href="/register" className="link">Create account</Link>
          <Link href="/reset-password" className="link">Forgot password?</Link>
        </div>
      </section>
    </main>
  );
}
