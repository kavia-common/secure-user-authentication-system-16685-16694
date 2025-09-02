"use client";

import { useEffect, useState } from "react";
import { authApi } from "@/lib/api";
import { Alert, Loader } from "@/components/Primitives";
import { PasswordInput } from "@/components/PasswordInput";
import Link from "next/link";

// Types for profile and sessions
type Profile = {
  id: string;
  name: string;
  email: string;
};

type Session = {
  id: string;
  userAgent?: string;
  createdAt?: string;
  current?: boolean;
};

// PUBLIC_INTERFACE
export default function ProfilePage() {
  /** Profile dashboard page with profile info, password change, and session management. */
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const [profile, setProfile] = useState<Profile | null>(null);
  const [name, setName] = useState("");
  const [sessions, setSessions] = useState<Session[]>([]);

  const [pw1, setPw1] = useState("");
  const [pw2, setPw2] = useState("");
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);

  const load = async () => {
    setLoading(true);
    setErr(null);
    try {
      const me = await authApi.getMe();
      if (!me.ok || !me.data) {
        setErr(me.error || "Please log in.");
        setLoading(false);
        return;
      }
      setProfile(me.data);
      setName(me.data.name || "");
      const sess = await authApi.getSessions();
      if (sess.ok && sess.data) setSessions(sess.data);
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Failed to load profile.";
      setErr(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setInfo(null);
    setErr(null);
    try {
      const res = await authApi.updateProfile({ name });
      if (res.ok) {
        setInfo("Profile updated.");
        await load();
      } else {
        setErr(res.error || "Failed to update profile.");
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Unexpected error.";
      setErr(msg);
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setInfo(null);
    setErr(null);
    if (pw1 !== pw2) {
      setErr("New passwords do not match.");
      return;
    }
    try {
      const res = await authApi.changePassword({ newPassword: pw1 });
      if (res.ok) {
        setInfo("Password updated.");
        setPw1("");
        setPw2("");
      } else {
        setErr(res.error || "Failed to change password.");
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Unexpected error.";
      setErr(msg);
    }
  };

  const logout = async () => {
    setErr(null);
    try {
      await authApi.logout();
      window.location.href = "/login";
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Failed to logout.";
      setErr(msg);
    }
  };

  const logoutAll = async () => {
    setErr(null);
    try {
      const res = await authApi.logoutAll();
      if (res.ok) {
        setInfo("Logged out from all sessions.");
        await load();
      } else {
        setErr(res.error || "Failed to logout all sessions.");
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Failed to logout all sessions.";
      setErr(msg);
    }
  };

  const revoke = async (id: string) => {
    setErr(null);
    try {
      const res = await authApi.revokeSession(id);
      if (res.ok) {
        setInfo("Session revoked.");
        setSessions((s) => s.filter((x) => x.id !== id));
      } else {
        setErr(res.error || "Failed to revoke session.");
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Failed to revoke session.";
      setErr(msg);
    }
  };

  if (loading) {
    return (
      <main className="page">
        <section className="card max-w-3xl w-full">
          <Loader label="Loading profile..." />
        </section>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="page">
        <section className="card max-w-md w-full">
          <Alert type="error" message={err || "Not authenticated."} />
          <div className="mt-4">
            <Link href="/login" className="btn btn-primary w-full">Go to Login</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="card max-w-3xl w-full space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="card-title">Your profile</h1>
            <p className="card-subtitle">Manage your account settings</p>
          </div>
          <div className="flex gap-2">
            <button onClick={logout} className="btn btn-secondary">Logout</button>
            <button onClick={logoutAll} className="btn btn-accent">Logout all</button>
          </div>
        </div>

        {err && <Alert type="error" message={err} />}
        {info && <Alert type="info" message={info} />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={saveProfile} className="panel lg:col-span-2">
            <h2 className="panel-title">Profile</h2>
            <div className="form-control mt-4">
              <label className="label">Email</label>
              <input className="input" value={profile.email} disabled />
            </div>
            <div className="form-control mt-4">
              <label className="label" htmlFor="name">Full name</label>
              <input
                id="name"
                className="input"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="mt-6">
              <button className="btn btn-primary">Save changes</button>
            </div>
          </form>

          <form onSubmit={changePassword} className="panel">
            <h2 className="panel-title">Change password</h2>
            <div className="form-control mt-4">
              <label className="label" htmlFor="newpw">New password</label>
              <PasswordInput
                id="newpw"
                value={pw1}
                onChange={setPw1}
                placeholder="New password"
                show={show1}
                setShow={setShow1}
              />
            </div>
            <div className="form-control mt-4">
              <label className="label" htmlFor="confirmpw">Confirm new password</label>
              <PasswordInput
                id="confirmpw"
                value={pw2}
                onChange={setPw2}
                placeholder="Confirm new password"
                show={show2}
                setShow={setShow2}
              />
            </div>
            <div className="mt-6">
              <button className="btn btn-secondary">Update password</button>
            </div>
          </form>
        </div>

        <div className="panel">
          <h2 className="panel-title">Sessions</h2>
          <div className="divide-y mt-4">
            {sessions.length === 0 && (
              <p className="text-secondary text-sm">No active sessions.</p>
            )}
            {sessions.map((s) => (
              <div key={s.id} className="py-3 flex items-center justify-between gap-4">
                <div className="truncate">
                  <div className="font-medium">
                    {s.current ? "This device" : (s.userAgent || "Unknown device")}
                  </div>
                  <div className="text-secondary text-xs">
                    {s.createdAt ? new Date(s.createdAt).toLocaleString() : ""}
                  </div>
                </div>
                {!s.current && (
                  <button onClick={() => revoke(s.id)} className="btn btn-outline">
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
