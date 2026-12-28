"use client";

import { useEffect, useState } from "react";
import type { TransportRoutePublic } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const EMPTY = {
  code: "",
  name: "",
  morningStart: "07:05",
  afternoonDeparture: "14:20",
  stopsText: "",
  isActive: true,
};

export default function AdminRoutesPage() {
  const [items, setItems] = useState<TransportRoutePublic[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/routes?all=true", { credentials: "include" });
      if (res.ok) setItems((await res.json()).data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const stops = form.stopsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    if (stops.length === 0) {
      alert("Enter at least one stop (one stop per line).");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/routes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          code: form.code,
          name: form.name,
          morningStart: form.morningStart,
          afternoonDeparture: form.afternoonDeparture,
          stops,
          isActive: form.isActive,
        }),
      });
      if (res.ok) {
        setForm(EMPTY);
        await load();
      }
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this bus route?")) return;
    const res = await fetch(`/api/routes/${id}`, { method: "DELETE", credentials: "include" });
    if (res.ok) await load();
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Transport Routes</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Public route codes and stop names only. No student data or live GPS is exposed publicly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <form onSubmit={handleSubmit} className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-ink">Add Public Route</h2>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="r-code" className="block text-sm font-medium text-ink">Code *</label>
                <input id="r-code" required placeholder="R-03" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 font-mono text-sm" />
              </div>
              <div className="col-span-2">
                <label htmlFor="r-name" className="block text-sm font-medium text-ink">Route Name *</label>
                <input id="r-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="r-morn" className="block text-sm font-medium text-ink">Morning Start</label>
                <input id="r-morn" required value={form.morningStart} onChange={(e) => setForm({ ...form, morningStart: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
              <div>
                <label htmlFor="r-aft" className="block text-sm font-medium text-ink">Afternoon Dept.</label>
                <input id="r-aft" required value={form.afternoonDeparture} onChange={(e) => setForm({ ...form, afternoonDeparture: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
            </div>
            <div>
              <label htmlFor="r-stops" className="block text-sm font-medium text-ink">Stops (one per line) *</label>
              <textarea id="r-stops" rows={4} required placeholder={"Stop 1\nStop 2\nMain Campus"} value={form.stopsText} onChange={(e) => setForm({ ...form, stopsText: e.target.value })} className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm" />
            </div>
            <button type="submit" disabled={saving} className="min-h-[44px] w-full rounded bg-forest text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60">
              {saving ? "Saving..." : "Add Route"}
            </button>
          </form>

          <section className="rounded border border-canvas-border bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-ink">Routes ({items.length})</h2>
            {loading ? (
              <p className="mt-4 text-sm text-ink-muted">Loading routes...</p>
            ) : items.length === 0 ? (
              <p className="mt-4 text-sm text-ink-muted">No routes added yet.</p>
            ) : (
              <ul className="mt-4 divide-y divide-canvas-border">
                {items.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                    <div>
                      <p className="font-medium text-ink">
                        <span className="mr-2 font-mono text-xs text-ochre-dark">{r.code}</span>
                        {r.name}
                      </p>
                      <p className="mt-0.5 text-xs tabular-nums text-ink-muted">
                        Morning: {r.morningStart} · Afternoon: {r.afternoonDeparture} · {r.stops.length} stops
                      </p>
                      <p className="mt-1 text-xs text-ink-subtle">{r.stops.join(" -> ")}</p>
                    </div>
                    <button type="button" onClick={() => remove(r.id)} className="min-h-[34px] rounded border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50">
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
