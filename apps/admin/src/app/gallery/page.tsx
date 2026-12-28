"use client";

import { useEffect, useState } from "react";
import type { GalleryItem } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const EMPTY = {
  title: "",
  category: "Campus",
  caption: "",
  imageUrl: "",
  eventDate: new Date().toISOString().slice(0, 10),
  isPublished: true,
};

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/gallery?all=true", { credentials: "include" });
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
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm(EMPTY);
        await load();
      } else {
        alert("Check gallery fields (if providing an image URL, use a valid https:// URL).");
      }
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this gallery item?")) return;
    const res = await fetch(`/api/gallery/${id}`, { method: "DELETE", credentials: "include" });
    if (res.ok) await load();
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Campus Gallery</h1>
          <p className="mt-1 text-sm text-ink-muted">Manage campus photographs displayed on the Campus page.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <form onSubmit={handleSubmit} className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-ink">Add Photo Entry</h2>
            <div>
              <label htmlFor="g-title" className="block text-sm font-medium text-ink">Title *</label>
              <input id="g-title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="g-cat" className="block text-sm font-medium text-ink">Category *</label>
                <input id="g-cat" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
              </div>
              <div>
                <label htmlFor="g-date" className="block text-sm font-medium text-ink">Date *</label>
                <input id="g-date" type="date" required value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-2.5 text-sm" />
              </div>
            </div>
            <div>
              <label htmlFor="g-url" className="block text-sm font-medium text-ink">Image URL (optional)</label>
              <input id="g-url" type="url" placeholder="https://..." value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm" />
            </div>
            <div>
              <label htmlFor="g-cap" className="block text-sm font-medium text-ink">Caption *</label>
              <textarea id="g-cap" rows={2} required value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm" />
            </div>
            <button type="submit" disabled={saving} className="min-h-[44px] w-full rounded bg-forest text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60">
              {saving ? "Saving..." : "Add to Gallery"}
            </button>
          </form>

          <section className="rounded border border-canvas-border bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-ink">Gallery Items ({items.length})</h2>
            {loading ? (
              <p className="mt-4 text-sm text-ink-muted">Loading gallery...</p>
            ) : items.length === 0 ? (
              <p className="mt-4 text-sm text-ink-muted">No gallery items added yet.</p>
            ) : (
              <ul className="mt-4 divide-y divide-canvas-border">
                {items.map((g) => (
                  <li key={g.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                    <div>
                      <p className="text-xs font-medium text-ochre-dark">{g.category} · {g.eventDate}</p>
                      <h3 className="font-medium text-ink">{g.title}</h3>
                      <p className="text-xs text-ink-muted">{g.caption}</p>
                    </div>
                    <button type="button" onClick={() => remove(g.id)} className="min-h-[34px] rounded border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50">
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
