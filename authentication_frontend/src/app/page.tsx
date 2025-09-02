import Link from "next/link";

export default function Home() {
  return (
    <main className="page">
      <section className="card max-w-2xl w-full text-center">
        <h1 className="card-title">Authentication UI</h1>
        <p className="card-subtitle">Choose an action to continue</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link href="/login" className="btn btn-primary w-full">Login</Link>
          <Link href="/register" className="btn btn-secondary w-full">Register</Link>
          <Link href="/reset-password" className="btn btn-accent w-full">Reset Password</Link>
        </div>
      </section>
    </main>
  );
}
