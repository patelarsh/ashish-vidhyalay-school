"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { AdmissionApplication, ContactInquiry, SchoolSettings } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

interface DashboardPayload {
  counts: {
    totalAdmissions: number;
    pendingAdmissions: number;
    underReviewAdmissions: number;
    unreadInquiries: number;
    totalNotices: number;
    publishedNotices: number;
    totalEvents: number;
    totalFaculty: number;
    totalGallery: number;
    activeRoutes: number;
  };
  recentAdmissions: AdmissionApplication[];
  recentInquiries: ContactInquiry[];
  settings: SchoolSettings;
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to load dashboard summary.");
      const json = await res.json();
      setData(json.data);
    } catch {
      setError("Could not load dashboard metrics. Confirm the website API is running on port 3000.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-3 border-b border-canvas-border pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-ink">
              {data?.settings.schoolName || "School Admin"} Overview
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Academic Session {data?.settings.academicYear || "..."} · All counts are read directly from the live store.
            </p>
          </div>
          <Link
            href="/settings"
            className="inline-flex min-h-[42px] items-center justify-center rounded border border-canvas-border bg-white px-4 text-sm font-medium text-ink hover:border-forest hover:text-forest"
          >
            Edit School Settings
          </Link>
        </div>

        {loading ? (
          <div className="rounded border border-canvas-border bg-white p-8 text-sm text-ink-muted">
            Loading live school summary...
          </div>
        ) : error || !data ? (
          <div className="rounded border border-red-200 bg-red-50 p-6 text-sm text-red-800">
            <p>{error || "No data returned."}</p>
            <button
              type="button"
              onClick={load}
              className="mt-3 min-h-[40px] rounded border border-red-300 bg-white px-4 text-sm font-medium text-red-800 hover:bg-red-100"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {/* Action-oriented counts (real live numbers only, zero fake deltas) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Link
                href="/admissions"
                className="rounded border border-canvas-border bg-white p-5 transition-colors hover:border-forest"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                  Pending Admissions
                </p>
                <p className="mt-2 font-display text-4xl font-semibold tabular-nums text-forest">
                  {data.counts.pendingAdmissions}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {data.counts.totalAdmissions} total submitted
                </p>
              </Link>

              <Link
                href="/inquiries"
                className="rounded border border-canvas-border bg-white p-5 transition-colors hover:border-forest"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                  Open Inquiries
                </p>
                <p className="mt-2 font-display text-4xl font-semibold tabular-nums text-ochre-dark">
                  {data.counts.unreadInquiries}
                </p>
                <p className="mt-1 text-xs text-ink-muted">From website contact form</p>
              </Link>

              <Link
                href="/notices"
                className="rounded border border-canvas-border bg-white p-5 transition-colors hover:border-forest"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                  Published Notices
                </p>
                <p className="mt-2 font-display text-4xl font-semibold tabular-nums text-ink">
                  {data.counts.publishedNotices}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {data.counts.totalNotices} total records
                </p>
              </Link>

              <Link
                href="/routes"
                className="rounded border border-canvas-border bg-white p-5 transition-colors hover:border-forest"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                  Active Bus Routes
                </p>
                <p className="mt-2 font-display text-4xl font-semibold tabular-nums text-ink">
                  {data.counts.activeRoutes}
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  {data.counts.totalFaculty} faculty · {data.counts.totalEvents} events
                </p>
              </Link>
            </div>

            {/* Queues */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <section className="rounded border border-canvas-border bg-white p-6">
                <div className="flex items-center justify-between border-b border-canvas-border pb-3">
                  <h2 className="font-display text-xl font-semibold text-ink">
                    Recent Admissions
                  </h2>
                  <Link href="/admissions" className="text-sm font-medium text-forest hover:underline">
                    Manage all
                  </Link>
                </div>
                {data.recentAdmissions.length === 0 ? (
                  <p className="mt-5 text-sm text-ink-muted">
                    No admission applications yet. Applications submitted on the public website will appear here.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-canvas-border text-sm">
                    {data.recentAdmissions.map((a) => (
                      <li key={a.id} className="flex items-center justify-between gap-4 py-3">
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">{a.studentName}</p>
                          <p className="text-xs text-ink-muted">
                            {a.applyingForGrade} · <span className="font-mono">{a.trackingCode}</span>
                          </p>
                        </div>
                        <span className="shrink-0 rounded border border-canvas-border bg-canvas px-2 py-0.5 text-xs font-medium text-ink">
                          {a.status.replace("_", " ")}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="rounded border border-canvas-border bg-white p-6">
                <div className="flex items-center justify-between border-b border-canvas-border pb-3">
                  <h2 className="font-display text-xl font-semibold text-ink">
                    Recent Inquiries
                  </h2>
                  <Link href="/inquiries" className="text-sm font-medium text-forest hover:underline">
                    Open inbox
                  </Link>
                </div>
                {data.recentInquiries.length === 0 ? (
                  <p className="mt-5 text-sm text-ink-muted">
                    No contact inquiries yet. Messages from the Contact page appear here.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-canvas-border text-sm">
                    {data.recentInquiries.map((inq) => (
                      <li key={inq.id} className="flex items-center justify-between gap-4 py-3">
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">{inq.subject}</p>
                          <p className="truncate text-xs text-ink-muted">
                            {inq.senderName} ({inq.senderEmail})
                          </p>
                        </div>
                        <span
                          className={`shrink-0 text-xs font-medium ${
                            inq.isResolved ? "text-ink-subtle" : "text-ochre-dark"
                          }`}
                        >
                          {inq.isResolved ? "Resolved" : "Open"}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}
