"use client";

import { useEffect, useState } from "react";
import type { FacultyMember } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const EMPTY = {
  name: "",
  designation: "",
  department: "Academics",
  qualification: "",
  bio: "",
  displayOrder: 10,
  isPublished: true,
};

export default function AdminFacultyPage() {
  const [items, setItems] = useState<FacultyMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/faculty?all=true", { credentials: "include" });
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
    setSaving(true);
    try {
      const res = await fetch("/api/faculty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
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
    if (!confirm("Delete this faculty profile?")) return;
    const res = await fetch(`/api/faculty/${id}`, { method: "DELETE", credentials: "include" });
    if (res.ok) await load();
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Faculty Directory</h1>
          <p className="mt-1 text-sm text-ink-muted">Manage public leadership and teacher profiles.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <form onSubmit={handleSubmit} className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-ink">Add Staff Profile</h2>
            <div>
              <label htmlFor="f-name" className="block text-sm font-medium text-ink">Full Name *</label>
              <input id="f-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>
            <div>
              <label htmlFor="f-des" className="block text-sm font-medium text-ink">Designation *</label>
              <input id="f-des" required value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="f-dept" className="block text-sm font-medium text-ink">Department *</label>
                <input id="f-dept" required value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
              <div>
                <label htmlFor="f-ord" className="block text-sm font-medium text-ink">Order</label>
                <input id="f-ord" type="number" min={1} value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) || 1 })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
            </div>
            <div>
              <label htmlFor="f-qual" className="block text-sm font-medium text-ink">Qualification *</label>
              <input id="f-qual" required value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>
            <div>
              <label htmlFor="f-bio" className="block text-sm font-medium text-ink">Short Bio *</label>
              <textarea id="f-bio" rows={3} required value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm" />
            </div>
            <button type="submit" disabled={saving} className="min-h-[44px] w-full rounded bg-forest text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60">
              {saving ? "Saving..." : "Add Profile"}
            </button>
          </form>

          <section className="rounded border border-canvas-border bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-ink">Profiles ({items.length})</h2>
            {loading ? (
              <p className="mt-4 text-sm text-ink-muted">Loading faculty...</p>
            ) : items.length === 0 ? (
              <p className="mt-4 text-sm text-ink-muted">No faculty profiles added yet.</p>
            ) : (
              <ul className="mt-4 divide-y divide-canvas-border">
                {items.map((f) => (
                  <li key={f.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                    <div>
                      <h3 className="font-medium text-ink">{f.name}</h3>
                      <p className="text-xs text-ochre-dark">{f.designation} · {f.department}</p>
                      <p className="mt-1 text-xs text-ink-muted">{f.qualification}</p>
                    </div>
                    <button type="button" onClick={() => remove(f.id)} className="min-h-[34px] rounded border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50">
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
