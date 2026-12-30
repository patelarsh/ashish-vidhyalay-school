"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Inbox,
  Bell,
  Calendar,
  Users,
  Images,
  Bus,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  SlidersHorizontal,
  FileText,
  Award,
  Megaphone,
  Trophy,
} from "lucide-react";

const NAV_GROUPS = [
  {
    label: "Operations",
    items: [
      { href: "/", label: "Overview", icon: LayoutDashboard },
      { href: "/admissions", label: "Admissions", icon: ClipboardList },
      { href: "/inquiries", label: "Inquiries", icon: Inbox },
    ],
  },
  {
    label: "Website CMS",
    items: [
      { href: "/slides", label: "Hero Slides", icon: SlidersHorizontal },
      { href: "/notices", label: "Notices", icon: Bell },
      { href: "/notifications", label: "Push Alerts", icon: Megaphone },
      { href: "/events", label: "Events", icon: Calendar },
      { href: "/faculty", label: "Faculty", icon: Users },
      { href: "/gallery", label: "Gallery", icon: Images },
      { href: "/papers", label: "Exam Papers", icon: FileText },
      { href: "/results", label: "Results", icon: Award },
      { href: "/achievements", label: "Achievements", icon: Trophy },
      { href: "/routes", label: "Transport Routes", icon: Bus },
    ],
  },
  {
    label: "Configuration",
    items: [{ href: "/settings", label: "School Settings", icon: Settings }],
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authState, setAuthState] = useState<"loading" | "authed" | "unauthed">("loading");
  const [adminEmail, setAdminEmail] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { credentials: "include" })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setAuthState("unauthed");
          router.replace("/login");
          return;
        }
        const json = await res.json();
        setAdminEmail(json?.user?.email || "");
        setAuthState("authed");
      })
      .catch(() => {
        if (!active) return;
        setAuthState("unauthed");
        router.replace("/login");
      });
    return () => {
      active = false;
    };
  }, [router]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    router.replace("/login");
  }

  if (authState === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas px-4 text-sm text-ink-muted">
        Verifying admin session...
      </div>
    );
  }

  if (authState === "unauthed") {
    return null;
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-canvas-border px-4 py-4">
        <img
          src="/images/ashish-vidhyalay-logo.png"
          alt="Ashish Vidhyalay crest"
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 object-contain"
        />
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-semibold leading-tight text-forest">
            Ashish Vidhyalay
          </p>
          <p className="text-xs text-ink-subtle">Admin &amp; Website CMS</p>
        </div>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4" aria-label="Admin navigation">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
              {group.label}
            </p>
            <ul className="mt-2 space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[42px] items-center gap-3 rounded px-3 text-sm font-medium transition-colors ${
                        active
                          ? "bg-forest text-white"
                          : "text-ink-muted hover:bg-canvas-subtle hover:text-ink"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-2 border-t border-canvas-border p-4">
        <a
          href="http://localhost:3000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[40px] items-center justify-between rounded border border-canvas-border bg-canvas px-3 text-xs font-medium text-ink hover:border-forest hover:text-forest"
        >
          <span>View Public Website</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <div className="px-1 pt-1">
          <p className="truncate text-xs text-ink-subtle">{adminEmail}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex min-h-[40px] w-full items-center gap-2 rounded px-3 text-sm font-medium text-ink-muted hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-canvas-border bg-white lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-ink/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white shadow-lg">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3 flex min-h-[40px] min-w-[40px] items-center justify-center rounded border border-canvas-border text-ink"
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            {navContent}
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-canvas-border bg-white px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded border border-canvas-border px-3 text-sm font-medium text-ink"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </button>
          <span className="font-display text-lg font-semibold text-forest">Ashish Vidhyalay</span>
          <a
            href="http://localhost:3000"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-forest underline"
          >
            Site
          </a>
        </header>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
