"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
      setError(
        "Could not reach the School OS backend API. Confirm the website server is running on port 3000."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-white">
      {/* Top Minimal Header */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 pt-6 sm:px-8">
        <div className="flex items-center gap-3">
          <img
            src="/images/ashish-vidhyalay-logo.png"
            alt="Ashish Vidhyalay crest"
            width={46}
            height={46}
            className="h-11 w-11 shrink-0 object-contain"
          />
          <div>
            <p className="text-base font-bold leading-tight text-[#183D3E]">
              Ashish Vidhyalay
            </p>
            <p className="text-[11px] font-medium text-[#5A6565]">
              Shree Unnati Edu Trust · GSEB · Est. 1983
            </p>
          </div>
        </div>
        <a
          href="http://localhost:3000"
          className="rounded-full border border-[#183D3E]/25 px-4 py-2 text-xs font-semibold text-[#183D3E] transition-colors hover:bg-[#183D3E] hover:text-white"
        >
          Back to Website
        </a>
      </header>

      {/* Centered Branded Login Card */}
      <main className="relative z-10 mx-auto my-8 w-full max-w-md px-4 sm:my-10">
        <div className="rounded-[24px] bg-[#183D3E] p-7 text-white shadow-xl sm:p-9">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Admin portal
            </h1>
            <p className="mt-1.5 text-sm text-white/80">
              Sign in to manage Ashish Vidhyalay
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {error && (
              <div
                className="rounded-lg border border-red-300/60 bg-red-500/20 p-3 text-xs font-medium text-red-100"
                role="alert"
              >
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="sr-only">
                Admin Email
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Admin Email"
                className="min-h-[48px] w-full rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/60 transition-colors focus:border-[#F2C349] focus:bg-white/15 focus:outline-none"
              />
            </div>

            <div className="relative">
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="min-h-[48px] w-full rounded-xl border border-white/20 bg-white/10 pl-4 pr-11 text-sm text-white placeholder:text-white/60 transition-colors focus:border-[#F2C349] focus:bg-white/15 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 transition-colors hover:text-[#F2C349]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 min-h-[48px] w-full rounded-full bg-[#F2C349] px-5 text-sm font-bold text-[#141414] shadow-sm transition-colors hover:bg-white disabled:opacity-60"
            >
              {submitting ? "Signing in..." : "Sign in to your account"}
            </button>
          </form>

          <p className="mt-5 text-center text-[11px] leading-relaxed text-white/60">
            Dev access: <span className="font-mono text-white/85">admin@schoolos.local</span> /{" "}
            <span className="font-mono text-white/85">ChangeMe@2026</span>
          </p>
        </div>
      </main>

      {/* Full Uncropped Architectural School Building Elevation Across Bottom Edge */}
      <footer className="relative z-0 w-full select-none pt-2">
        <div className="mx-auto w-full max-w-[1600px] px-2 sm:px-6">
          <img
            src="http://localhost:3000/images/footer-building-sketch.png?v=2"
            alt="Ashish Vidhyalay school building architectural elevation"
            className="block h-auto w-full object-contain object-bottom"
          />
        </div>
        <div className="border-t border-[#E5E8E8] bg-[#183D3E] py-3 text-center text-[11px] text-white/75">
          © {new Date().getFullYear()} Ashish Vidhyalay (Shree Unnati Edu Trust) · School OS Admin Console
        </div>
      </footer>
    </div>
  );
}
