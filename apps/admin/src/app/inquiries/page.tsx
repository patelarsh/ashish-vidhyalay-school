"use client";

import { useEffect, useState } from "react";
import type { ContactInquiry } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

export default function AdminInquiriesPage() {
  const [items, setItems] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/inquiries", { credentials: "include" });
      if (!res.ok) throw new Error();
      const json = await res.json();
      setItems(json.data || []);
    } catch {
      setError("Failed to load inquiries.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleResolved(item: ContactInquiry) {
    const res = await fetch(`/api/inquiries/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isResolved: !item.isResolved }),
    });
    if (res.ok) {
      const json = await res.json();
      setItems((prev) => prev.map((i) => (i.id === item.id ? json.data : i)));
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this inquiry permanently?")) return;
    const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE", credentials: "include" });
    if (res.ok) setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Contact Inquiries</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Messages submitted from the public Contact page.
          </p>
        </div>

        {loading ? (
          <div className="rounded border border-canvas-border bg-white p-6 text-sm text-ink-muted">
            Loading inquiries...
          </div>
        ) : error ? (
          <div className="rounded border border-red-200 bg-red-50 p-6 text-sm text-red-800">
            {error}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded border border-canvas-border bg-white p-8 text-sm text-ink-muted">
            No contact inquiries received yet.
          </div>
        ) : (
          <ul className="space-y-4">
            {items.map((inq) => (
              <li
                key={inq.id}
                className="rounded border border-canvas-border bg-white p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-ink">{inq.subject}</h2>
                    <p className="mt-1 text-xs text-ink-muted">
                      From {inq.senderName} · {inq.senderPhone} ·{" "}
                      <a href={`mailto:${inq.senderEmail}`} className="text-forest underline">
                        {inq.senderEmail}
                      </a>
                    </p>
                  </div>
                  <span
                    className={`rounded border px-2.5 py-0.5 text-xs font-medium ${
                      inq.isResolved
                        ? "border-canvas-border bg-canvas text-ink-subtle"
                        : "border-ochre/40 bg-ochre-tint text-ochre-dark"
                    }`}
                  >
                    {inq.isResolved ? "Resolved" : "Open"}
                  </span>
                </div>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink">
                  {inq.message}
                </p>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-canvas-border pt-4">
                  <button
                    type="button"
                    onClick={() => toggleResolved(inq)}
                    className="min-h-[40px] rounded border border-forest px-4 text-xs font-medium text-forest hover:bg-forest hover:text-white"
                  >
                    {inq.isResolved ? "Reopen" : "Mark Resolved"}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(inq.id)}
                    className="min-h-[40px] rounded border border-red-200 px-4 text-xs font-medium text-red-700 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminShell>
  );
}
