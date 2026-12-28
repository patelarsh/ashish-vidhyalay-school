"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Invalid email or password.");
        return;
      }
      router.replace("/");
    } catch {
      setError("Could not reach the School OS backend API. Confirm the website server is running on port 3000.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 py-12">
      <div className="w-full max-w-md rounded border border-canvas-border bg-white p-8">
        <div className="border-b border-canvas-border pb-5">
          <div className="mb-3 flex items-center gap-3">
            <img
              src="/images/ashish-vidhyalay-logo.png"
              alt="Ashish Vidhyalay crest"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 object-contain"
            />
            <div>
              <p className="font-display text-lg font-semibold leading-tight text-forest">
                Ashish Vidhyalay
              </p>
              <p className="text-xs text-ink-subtle">Kesharpura · Est. 1983</p>
            </div>
          </div>
          <h1 className="font-display text-3xl font-semibold text-ink">Admin Sign In</h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            Manage admissions, inquiries, notices, events, faculty, transport routes, and website settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800" role="alert">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-ink">
              Admin Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@schoolos.local"
              className="mt-1.5 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-ink">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-1.5 min-h-[44px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[48px] w-full rounded bg-forest text-sm font-medium text-white transition-colors hover:bg-forest-dark disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign in to Admin Panel"}
          </button>
        </form>

        <div className="mt-6 rounded border border-canvas-border bg-canvas p-3 text-xs text-ink-muted">
          <p className="font-medium text-ink">Local development credentials</p>
          <p className="mt-1 font-mono">admin@schoolos.local / ChangeMe@2026</p>
          <p className="mt-1 text-ink-subtle">
            Override with <code>ADMIN_EMAIL</code> and <code>ADMIN_PASSWORD</code> environment variables in production.
          </p>
        </div>
      </div>
    </div>
  );
}
