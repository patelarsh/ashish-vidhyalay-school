"use client";

import { useEffect, useState } from "react";
import type { NoticeCategory, NoticeItem } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const CATEGORIES: NoticeCategory[] = [
  "ADMISSION",
  "ACADEMIC",
  "EVENT",
  "HOLIDAY",
  "TRANSPORT",
  "GENERAL",
];

const EMPTY_FORM = {
  title: "",
  summary: "",
  body: "",
  category: "GENERAL" as NoticeCategory,
  publishedAt: new Date().toISOString().slice(0, 10),
  isPinned: false,
  isPublished: true,
};

export default function AdminNoticesPage() {
  const [items, setItems] = useState<NoticeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/notices?all=true", { credentials: "include" });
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
      const url = editingId ? `/api/notices/${editingId}` : "/api/notices";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        alert("Please fill out all required notice fields.");
        return;
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await load();
    } finally {
      setSaving(false);
    }
  }

  function startEdit(item: NoticeItem) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      summary: item.summary,
      body: item.body,
      category: item.category,
      publishedAt: item.publishedAt,
      isPinned: item.isPinned,
      isPublished: item.isPublished,
    });
  }

  async function remove(id: string) {
    if (!confirm("Delete this notice?")) return;
    const res = await fetch(`/api/notices/${id}`, { method: "DELETE", credentials: "include" });
    if (res.ok) await load();
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Notices and Circulars</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Published notices appear immediately on the public school website.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-display text-xl font-semibold text-ink">
              {editingId ? "Edit Notice" : "Publish New Notice"}
            </h2>
            <div>
              <label htmlFor="n-title" className="block text-sm font-medium text-ink">Title *</label>
              <input
                id="n-title"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="n-cat" className="block text-sm font-medium text-ink">Category</label>
                <select
                  id="n-cat"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as NoticeCategory })}
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border bg-white px-2.5 text-sm focus:border-forest focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="n-date" className="block text-sm font-medium text-ink">Date *</label>
                <input
                  id="n-date"
                  type="date"
                  required
                  value={form.publishedAt}
                  onChange={(e) => setForm({ ...form, publishedAt: e.target.value })}
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-2.5 text-sm focus:border-forest focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label htmlFor="n-summary" className="block text-sm font-medium text-ink">Short Summary *</label>
              <textarea
                id="n-summary"
                rows={2}
                required
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="n-body" className="block text-sm font-medium text-ink">Full Circular Text *</label>
              <textarea
                id="n-body"
                rows={4}
                required
                value={form.body}
                onChange={(e) => setForm({ ...form, body: e.target.value })}
                className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-5 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isPinned}
                  onChange={(e) => setForm({ ...form, isPinned: e.target.checked })}
                  className="h-4 w-4 accent-forest"
                />
                Pin to top
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  className="h-4 w-4 accent-forest"
                />
                Published
              </label>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="min-h-[44px] flex-1 rounded bg-forest px-4 text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60"
              >
                {saving ? "Saving..." : editingId ? "Update Notice" : "Publish Notice"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_FORM);
                  }}
                  className="min-h-[44px] rounded border border-canvas-border px-4 text-sm font-medium text-ink"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <section className="rounded border border-canvas-border bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-ink">
              All Notices ({items.length})
            </h2>
            {loading ? (
              <p className="mt-4 text-sm text-ink-muted">Loading notices...</p>
            ) : items.length === 0 ? (
              <p className="mt-4 text-sm text-ink-muted">No notices added yet.</p>
            ) : (
              <ul className="mt-4 divide-y divide-canvas-border">
                {items.map((n) => (
                  <li key={n.id} className="py-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                      <span className="font-semibold text-ochre-dark">{n.category}</span>
                      <span>·</span>
                      <time className="tabular-nums">{n.publishedAt}</time>
                      {n.isPinned && <span className="font-medium text-forest">· Pinned</span>}
                      {!n.isPublished && <span className="font-medium text-ink-subtle">· Draft</span>}
                    </div>
                    <h3 className="mt-1 font-medium text-ink">{n.title}</h3>
                    <p className="mt-1 text-xs text-ink-muted">{n.summary}</p>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(n)}
                        className="min-h-[34px] rounded border border-canvas-border px-3 text-xs font-medium text-ink hover:border-forest hover:text-forest"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(n.id)}
                        className="min-h-[34px] rounded border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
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
