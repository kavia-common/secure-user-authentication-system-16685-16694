import React from "react";

export default function NotFound() {
  return (
    <main className="page">
      <section className="card max-w-xl w-full" role="alert" aria-live="assertive">
        <h1 className="card-title">404 – Page Not Found</h1>
        <p className="card-subtitle mt-4">The page you’re looking for doesn’t exist.</p>
      </section>
    </main>
  );
}
