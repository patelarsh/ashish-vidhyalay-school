"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, ImagePlus, Megaphone, Pencil, Trash2, X } from "lucide-react";
import type { NotificationLevel, PushNotification } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const LEVEL_STYLES: Record<NotificationLevel, { badge: string; label: string }> = {
  INFO: { badge: "bg-slate-100 text-slate-700 border-slate-300", label: "Info" },
  IMPORTANT: { badge: "bg-amber-50 text-amber-800 border-amber-300", label: "Important" },
  URGENT: { badge: "bg-red-50 text-red-700 border-red-300", label: "Urgent" },
};

const EMPTY_FORM = {
  title: "",
  message: "",
  level: "IMPORTANT" as NotificationLevel,
  imageUrl: "",
  linkLabel: "",
  linkUrl: "",
  isActive: true,
};

function resolveImg(url: string): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `http://localhost:3000${url}`;
}

export default function AdminNotificationsPage() {
  const [items, setItems] = useState<PushNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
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
        setError(json?.error?.message || "Could not upload image.");
        return;
      }
      setForm((prev) => ({ ...prev, imageUrl: json.url || "" }));
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/notifications?all=1", { credentials: "include" });
      if (!res.ok) throw new Error();
      const json = await res.json();
      setItems(json.data || []);
    } catch {
      setError("Failed to load push notifications.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(item: PushNotification) {
    setEditingId(item.id);
    setForm({
      title: item.title || "",
      message: item.message || "",
      level: item.level,
      imageUrl: item.imageUrl || "",
      linkLabel: item.linkLabel || "",
      linkUrl: item.linkUrl || "",
      isActive: item.isActive,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() && !form.message.trim() && !form.imageUrl) {
      setError("Please upload an image or enter a title / message.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const url = editingId ? `/api/notifications/${editingId}` : "/api/notifications";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Could not save notification.");
        return;
      }
      if (editingId) {
        setItems((prev) => prev.map((n) => (n.id === editingId ? json.data : n)));
      } else {
        setItems((prev) => [json.data, ...prev]);
      }
      resetForm();
    } catch {
      setError("Network error while saving notification.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(item: PushNotification) {
    const res = await fetch(`/api/notifications/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isActive: !item.isActive }),
    });
    if (res.ok) {
      const json = await res.json();
      setItems((prev) => prev.map((n) => (n.id === item.id ? json.data : n)));
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this push notification permanently?")) return;
    const res = await fetch(`/api/notifications/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((n) => n.id !== id));
      if (editingId === id) resetForm();
    }
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">
            Push Notifications
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Create instant live alerts that appear automatically as a popup notification on the public school website.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Create / Edit Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-2 border-b border-canvas-border pb-3">
              <Megaphone className="h-5 w-5 text-forest" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-ink">
                {editingId ? "Edit Push Alert" : "Send New Push Alert"}
              </h2>
            </div>

            {error && (
              <p className="rounded border border-red-200 bg-red-50 p-3 text-xs text-red-700" role="alert">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="notif-title" className="block text-xs font-semibold text-ink">
                Title (optional)
              </label>
              <input
                id="notif-title"
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Holiday Tomorrow"
                className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="notif-message" className="block text-xs font-semibold text-ink">
                Message (optional)
              </label>
              <textarea
                id="notif-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write a short clear message for students and parents..."
                className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm focus:border-forest focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink">
                Notification Image (optional)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                onChange={handleImageUpload}
                className="sr-only"
              />
              {form.imageUrl ? (
                <div className="relative mt-1.5 overflow-hidden rounded border border-canvas-border bg-canvas">
                  <img
                    src={resolveImg(form.imageUrl)}
                    alt="Notification banner preview"
                    className="h-36 w-full object-cover"
                  />
                  <div className="flex items-center gap-2 border-t border-canvas-border bg-white p-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploading}
                      className="min-h-[32px] rounded border border-canvas-border px-3 text-xs font-semibold text-ink hover:border-forest hover:text-forest"
                    >
                      {uploading ? "Uploading..." : "Change Image"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, imageUrl: "" }))}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded border border-red-200 px-2.5 text-xs font-semibold text-red-700 hover:bg-red-50"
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
                  className="mt-1.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded border border-dashed border-forest/40 bg-canvas px-4 text-xs font-semibold text-forest hover:border-forest hover:bg-forest-tint disabled:opacity-60"
                >
                  <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  <span>{uploading ? "Uploading image..." : "Upload Banner Image"}</span>
                </button>
              )}
            </div>

            <div>
              <label htmlFor="notif-level" className="block text-xs font-semibold text-ink">
                Priority Level
              </label>
              <select
                id="notif-level"
                value={form.level}
                onChange={(e) =>
                  setForm({ ...form, level: e.target.value as NotificationLevel })
                }
                className="mt-1 min-h-[42px] w-full rounded border border-canvas-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
              >
                <option value="INFO">Info (Teal)</option>
                <option value="IMPORTANT">Important (Gold)</option>
                <option value="URGENT">Urgent (Red)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="notif-link-label" className="block text-xs font-semibold text-ink">
                  Button Label (optional)
                </label>
                <input
                  id="notif-link-label"
                  type="text"
                  value={form.linkLabel}
                  onChange={(e) => setForm({ ...form, linkLabel: e.target.value })}
                  placeholder="e.g., View Notice"
                  className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="notif-link-url" className="block text-xs font-semibold text-ink">
                  Link URL (optional)
                </label>
                <input
                  id="notif-link-url"
                  type="text"
                  value={form.linkUrl}
                  onChange={(e) => setForm({ ...form, linkUrl: e.target.value })}
                  placeholder="/notices or /admissions"
                  className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-ink">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                className="h-4 w-4 accent-forest"
              />
              <span>Show live on website immediately</span>
            </label>

            {/* Live Preview */}
            {(form.title || form.message || form.imageUrl) && (
              <div className="overflow-hidden rounded-xl border border-[#183D3E]/20 bg-[#183D3E] text-white">
                {form.imageUrl && (
                  <img
                    src={resolveImg(form.imageUrl)}
                    alt="Preview"
                    className="h-32 w-full object-cover"
                  />
                )}
                <div className="p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#F2C349]">
                    Website Preview · {form.level}
                  </p>
                  <p className="mt-1 text-sm font-bold">{form.title || "Notification Title"}</p>
                  <p className="mt-0.5 text-xs text-white/85">
                    {form.message || "Notification message preview..."}
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                disabled={saving}
                className="min-h-[42px] flex-1 rounded bg-forest px-4 text-sm font-semibold text-white hover:bg-forest-dark disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "Publish Push Alert"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="min-h-[42px] rounded border border-canvas-border px-4 text-sm font-medium text-ink-muted hover:text-ink"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {/* Existing Notifications List */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-ink">
                All Alerts ({items.length})
              </h2>
            </div>

            {loading ? (
              <div className="rounded border border-canvas-border bg-white p-6 text-sm text-ink-muted">
                Loading notifications...
              </div>
            ) : items.length === 0 ? (
              <div className="rounded border border-canvas-border bg-white p-8 text-center text-sm text-ink-muted">
                <Bell className="mx-auto mb-2 h-6 w-6 text-ink-subtle" aria-hidden="true" />
                No push notifications created yet. Use the form on the left to send your first live alert.
              </div>
            ) : (
              items.map((item) => {
                const style = LEVEL_STYLES[item.level];
                return (
                  <article
                    key={item.id}
                    className="rounded border border-canvas-border bg-white p-4 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`rounded border px-2 py-0.5 text-[10px] font-bold uppercase ${style.badge}`}>
                            {style.label}
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                              item.isActive
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {item.isActive ? "Live" : "Paused"}
                          </span>
                          <span className="text-[11px] text-ink-subtle">
                            {new Date(item.createdAt).toLocaleString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        {(item.title || item.message) && (
                          <>
                            {item.title && (
                              <h3 className="mt-2 text-base font-semibold text-ink">
                                {item.title}
                              </h3>
                            )}
                            {item.message && (
                              <p className="mt-1 text-sm text-ink-muted">{item.message}</p>
                            )}
                          </>
                        )}
                        {item.imageUrl && (
                          <img
                            src={resolveImg(item.imageUrl)}
                            alt={item.title || "Push alert banner"}
                            className="mt-2.5 h-28 w-full max-w-xs rounded border border-canvas-border object-cover"
                          />
                        )}
                        {item.linkUrl && (
                          <p className="mt-1.5 text-xs font-medium text-forest">
                            Link: {item.linkLabel || "Open"} → {item.linkUrl}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleActive(item)}
                          className="min-h-[34px] rounded border border-canvas-border px-2.5 text-xs font-semibold text-ink hover:border-forest hover:text-forest"
                        >
                          {item.isActive ? "Pause" : "Publish"}
                        </button>
                        <button
                          type="button"
                          aria-label={`Edit ${item.title}`}
                          onClick={() => startEdit(item)}
                          className="flex h-[34px] w-[34px] items-center justify-center rounded border border-canvas-border text-ink-muted hover:border-forest hover:text-forest"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${item.title}`}
                          onClick={() => handleDelete(item.id)}
                          className="flex h-[34px] w-[34px] items-center justify-center rounded border border-red-200 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
