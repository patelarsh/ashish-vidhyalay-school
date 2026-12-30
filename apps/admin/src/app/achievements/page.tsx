"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, Pencil, Trash2, Trophy, X } from "lucide-react";
import type { AchievementCategory, AchievementItem } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const CATEGORIES: { value: AchievementCategory; label: string }[] = [
  { value: "ACADEMIC", label: "Academic / Board" },
  { value: "SCIENCE", label: "Science & Innovation" },
  { value: "SPORTS", label: "Sports & Athletics" },
  { value: "CULTURAL", label: "Cultural & Arts" },
  { value: "OTHER", label: "Other" },
];

const EMPTY_FORM = {
  studentName: "",
  standard: "Std 10",
  title: "",
  category: "ACADEMIC" as AchievementCategory,
  year: "2026",
  photoUrl: "",
  displayOrder: 1,
  isPublished: true,
};

function resolveImg(url: string): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `http://localhost:3000${url}`;
}

export default function AdminAchievementsPage() {
  const [items, setItems] = useState<AchievementItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/achievements?all=1", { credentials: "include" });
      if (!res.ok) throw new Error();
      const json = await res.json();
      setItems(json.data || []);
    } catch {
      setError("Failed to load student achievements.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        credentials: "include",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Could not upload photo.");
        return;
      }
      setForm((prev) => ({ ...prev, photoUrl: json.url || "" }));
    } catch {
      setError("Network error while uploading photo.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function startEdit(item: AchievementItem) {
    setEditingId(item.id);
    setForm({
      studentName: item.studentName,
      standard: item.standard,
      title: item.title,
      category: item.category,
      year: item.year,
      photoUrl: item.photoUrl || "",
      displayOrder: item.displayOrder,
      isPublished: item.isPublished,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const url = editingId ? `/api/achievements/${editingId}` : "/api/achievements";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ ...form, displayOrder: Number(form.displayOrder) || 1 }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Could not save achievement.");
        return;
      }
      if (editingId) {
        setItems((prev) => prev.map((a) => (a.id === editingId ? json.data : a)));
      } else {
        setItems((prev) => [json.data, ...prev]);
      }
      resetForm();
    } catch {
      setError("Network error while saving achievement.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this achievement permanently?")) return;
    const res = await fetch(`/api/achievements/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((a) => a.id !== id));
      if (editingId === id) resetForm();
    }
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">
            Student Achievements
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Add real student honors, board ranks, science fair prizes, and sports awards shown on the Home page showcase.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-2 border-b border-canvas-border pb-3">
              <Trophy className="h-5 w-5 text-forest" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-ink">
                {editingId ? "Edit Achievement" : "Add Student Achievement"}
              </h2>
            </div>

            {error && (
              <p className="rounded border border-red-200 bg-red-50 p-3 text-xs text-red-700" role="alert">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="ach-name" className="block text-xs font-semibold text-ink">
                Student Name *
              </label>
              <input
                id="ach-name"
                type="text"
                required
                value={form.studentName}
                onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                placeholder="Full name of student"
                className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ach-std" className="block text-xs font-semibold text-ink">
                  Standard *
                </label>
                <input
                  id="ach-std"
                  type="text"
                  required
                  value={form.standard}
                  onChange={(e) => setForm({ ...form, standard: e.target.value })}
                  placeholder="e.g., Std 10"
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="ach-year" className="block text-xs font-semibold text-ink">
                  Year *
                </label>
                <input
                  id="ach-year"
                  type="text"
                  required
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  placeholder="2026"
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ach-title" className="block text-xs font-semibold text-ink">
                Achievement / Award *
              </label>
              <input
                id="ach-title"
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., 96.4% in GSEB Std 10 Board"
                className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ach-cat" className="block text-xs font-semibold text-ink">
                  Category
                </label>
                <select
                  id="ach-cat"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value as AchievementCategory })
                  }
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ach-order" className="block text-xs font-semibold text-ink">
                  Order
                </label>
                <input
                  id="ach-order"
                  type="number"
                  min={1}
                  value={form.displayOrder}
                  onChange={(e) =>
                    setForm({ ...form, displayOrder: Number(e.target.value) || 1 })
                  }
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink">
                Student Photo (optional)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
              {form.photoUrl ? (
                <div className="relative mt-1.5 overflow-hidden rounded border border-canvas-border bg-canvas">
                  <img
                    src={resolveImg(form.photoUrl)}
                    alt="Student preview"
                    className="h-36 w-full object-cover object-top"
                  />
                  <div className="flex items-center gap-2 border-t border-canvas-border bg-white p-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="min-h-[32px] rounded border border-canvas-border px-3 text-xs font-semibold text-ink"
                    >
                      Change Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, photoUrl: "" })}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded border border-red-200 px-2.5 text-xs font-semibold text-red-700"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="mt-1.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded border border-dashed border-forest/40 bg-canvas px-4 text-xs font-semibold text-forest hover:bg-forest-tint"
                >
                  <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  <span>{uploading ? "Uploading..." : "Upload Student Photo"}</span>
                </button>
              )}
            </div>

            <label className="flex items-center gap-2.5 text-sm text-ink">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                className="h-4 w-4 accent-forest"
              />
              <span>Show on Home page showcase</span>
            </label>

            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                disabled={saving}
                className="min-h-[42px] flex-1 rounded bg-forest px-4 text-sm font-semibold text-white hover:bg-forest-dark disabled:opacity-60"
              >
                {saving ? "Saving..." : editingId ? "Save Changes" : "Add Achievement"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="min-h-[42px] rounded border border-canvas-border px-4 text-sm font-medium text-ink-muted"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3 lg:col-span-7">
            <h2 className="text-lg font-semibold text-ink">
              Published Achievements ({items.length})
            </h2>
            {loading ? (
              <div className="rounded border border-canvas-border bg-white p-6 text-sm text-ink-muted">
                Loading achievements...
              </div>
            ) : items.length === 0 ? (
              <div className="rounded border border-canvas-border bg-white p-8 text-center text-sm text-ink-muted">
                <Trophy className="mx-auto mb-2 h-6 w-6 text-ink-subtle" aria-hidden="true" />
                No achievements added yet. Add real student winners to replace the default achievement pillar cards on the Home page.
              </div>
            ) : (
              items.map((item) => (
                <article
                  key={item.id}
                  className="flex items-center gap-4 rounded border border-canvas-border bg-white p-4 shadow-xs"
                >
                  {item.photoUrl ? (
                    <img
                      src={resolveImg(item.photoUrl)}
                      alt={item.studentName}
                      className="h-16 w-16 shrink-0 rounded-lg object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-forest/10 text-forest">
                      <Trophy className="h-6 w-6" aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-forest">
                      {item.category} · {item.standard} · {item.year}
                    </p>
                    <h3 className="truncate text-base font-semibold text-ink">
                      {item.studentName}
                    </h3>
                    <p className="truncate text-sm text-ink-muted">{item.title}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      aria-label={`Edit ${item.studentName}`}
                      className="flex h-9 w-9 items-center justify-center rounded border border-canvas-border text-ink-muted hover:text-forest"
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Delete ${item.studentName}`}
                      className="flex h-9 w-9 items-center justify-center rounded border border-red-200 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
