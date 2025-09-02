"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import { PasswordInput } from "@/components/PasswordInput";
import { Alert } from "@/components/Primitives";

// PUBLIC_INTERFACE
export default function RegisterPage() {
  /** Registration page with name, email, password and confirm password fields. */
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [cpw, setCpw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setInfo(null);
    if (pw !== cpw) {
      setErr("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const res = await authApi.register({ name, email, password: pw });
      if (res.ok) {
        setInfo("Registration successful. You can now log in.");
        setTimeout(() => router.push("/login"), 1000);
      } else {
        setErr(res.error || "Unable to register.");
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
        <h1 className="card-title">Create your account</h1>
        <p className="card-subtitle">Get started in seconds</p>
        {err && <Alert type="error" message={err} />}
        {info && <Alert type="info" message={info} />}
        <form onSubmit={onSubmit} className="space-y-4 mt-4">
          <div className="form-control">
            <label htmlFor="name" className="label">Full name</label>
            <input
              id="name"
              type="text"
              required
              className="input"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </div>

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
              placeholder="Create a strong password"
              value={pw}
              onChange={(v) => setPw(v)}
              show={showPw}
              setShow={setShowPw}
            />
          </div>

          <div className="form-control">
            <label htmlFor="confirm" className="label">Confirm password</label>
            <PasswordInput
              id="confirm"
              placeholder="Re-enter your password"
              value={cpw}
              onChange={(v) => setCpw(v)}
              show={showCpw}
              setShow={setShowCpw}
            />
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <div className="mt-4 text-sm text-secondary">
          Already have an account? <Link href="/login" className="link">Sign in</Link>
        </div>
      </section>
    </main>
  );
}
