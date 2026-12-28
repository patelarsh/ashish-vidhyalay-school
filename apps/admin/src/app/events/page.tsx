"use client";

import { useEffect, useState } from "react";
import type { EventItem } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const EMPTY_FORM = {
  title: "",
  description: "",
  date: new Date().toISOString().slice(0, 10),
  timeLabel: "09:30 to 12:00",
  location: "School Auditorium",
  audience: "Parents and Students",
  isPublished: true,
};

export default function AdminEventsPage() {
  const [items, setItems] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/events?all=true", { credentials: "include" });
      if (res.ok) {
        const json = await res.json();
        setItems(json.data || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm(EMPTY_FORM);
        await load();
      }
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this event?")) return;
    const res = await fetch(`/api/events/${id}`, { method: "DELETE", credentials: "include" });
    if (res.ok) await load();
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Events Calendar</h1>
          <p className="mt-1 text-sm text-ink-muted">Schedule school programmes shown on the website.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <form onSubmit={handleSubmit} className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-ink">Add Event</h2>
            <div>
              <label htmlFor="ev-title" className="block text-sm font-medium text-ink">Title *</label>
              <input id="ev-title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ev-date" className="block text-sm font-medium text-ink">Date *</label>
                <input id="ev-date" type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-2.5 text-sm" />
              </div>
              <div>
                <label htmlFor="ev-time" className="block text-sm font-medium text-ink">Time *</label>
                <input id="ev-time" required value={form.timeLabel} onChange={(e) => setForm({ ...form, timeLabel: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
            </div>
            <div>
              <label htmlFor="ev-loc" className="block text-sm font-medium text-ink">Location *</label>
              <input id="ev-loc" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>
            <div>
              <label htmlFor="ev-aud" className="block text-sm font-medium text-ink">Audience *</label>
              <input id="ev-aud" required value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>
            <div>
              <label htmlFor="ev-desc" className="block text-sm font-medium text-ink">Description *</label>
              <textarea id="ev-desc" rows={3} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm" />
            </div>
            <button type="submit" disabled={saving} className="min-h-[44px] w-full rounded bg-forest text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60">
              {saving ? "Saving..." : "Add Event"}
            </button>
          </form>

          <section className="rounded border border-canvas-border bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-ink">Scheduled Events ({items.length})</h2>
            {loading ? (
              <p className="mt-4 text-sm text-ink-muted">Loading events...</p>
            ) : items.length === 0 ? (
              <p className="mt-4 text-sm text-ink-muted">No events scheduled yet.</p>
            ) : (
              <ul className="mt-4 divide-y divide-canvas-border">
                {items.map((ev) => (
                  <li key={ev.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                    <div>
                      <p className="text-xs font-medium tabular-nums text-forest">{ev.date} · {ev.timeLabel}</p>
                      <h3 className="mt-1 font-medium text-ink">{ev.title}</h3>
                      <p className="mt-0.5 text-xs text-ink-muted">{ev.location} · {ev.audience}</p>
                    </div>
                    <button type="button" onClick={() => remove(ev.id)} className="min-h-[34px] rounded border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50">
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
