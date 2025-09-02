"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authApi } from "@/lib/api";

type UserSummary = { id: string; name?: string; email: string };

// PUBLIC_INTERFACE
export function Header() {
  /** App header with navigation and account status. */
  const [user, setUser] = useState<UserSummary | null>(null);

  useEffect(() => {
    // Lazy fetch; ignore errors silently
    authApi.getMe().then((r) => {
      if (r.ok && r.data) setUser(r.data);
      else setUser(null);
    });
  }, []);

  return (
    <header className="header">
      <div className="container">
        <Link href="/" className="brand">
          <span className="brand-dot" />
          <span className="brand-text">AuthApp</span>
        </Link>

        <nav className="nav">
          <Link href="/login" className="nav-link">Login</Link>
          <Link href="/register" className="nav-link">Register</Link>
          <Link href="/reset-password" className="nav-link">Reset</Link>
          {user ? (
            <Link href="/profile" className="nav-profile">
              <div className="avatar">{(user.name || user.email)[0]?.toUpperCase()}</div>
              <span className="hidden sm:inline">{user.name || user.email}</span>
            </Link>
          ) : (
            <Link href="/profile" className="btn btn-outline small">Profile</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
