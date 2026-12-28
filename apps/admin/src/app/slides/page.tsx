"use client";

import { useEffect, useState } from "react";
import type { HeroSlide } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";
import { Upload } from "lucide-react";

const WEBSITE_ORIGIN = "http://localhost:3000";

function previewSrc(url: string): string {
  if (!url) return "";
  return url.startsWith("/") ? `${WEBSITE_ORIGIN}${url}` : url;
}

const EMPTY_FORM = {
  alt: "",
  desktopImageUrl: "",
  mobileImageUrl: "",
  displayOrder: 1,
  isActive: true,
};

export default function AdminSlidesPage() {
  const [items, setItems] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/slides?all=true", { credentials: "include" });
      if (!res.ok) throw new Error();
      const json = await res.json();
      setItems(json.data || []);
      setForm((prev) => ({ ...prev, displayOrder: (json.data?.length || 0) + 1 }));
    } catch {
      setError("Failed to load hero slides.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function uploadImageFile(file: File): Promise<string | null> {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", {
      method: "POST",
      credentials: "include",
      body: fd,
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json?.error?.message || "Upload failed. Use JPG, PNG, WEBP, GIF, or AVIF.");
      return null;
    }
    return json.url as string;
  }

  async function handleFormUpload(file: File, target: "desktop" | "mobile") {
    setUploadingKey(`form-${target}`);
    setError(null);
    try {
      const url = await uploadImageFile(file);
      if (url) {
        setForm((prev) => ({
          ...prev,
          [target === "desktop" ? "desktopImageUrl" : "mobileImageUrl"]: url,
        }));
      }
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploadingKey(null);
    }
  }

  async function handleSlideReplaceUpload(
    slide: HeroSlide,
    file: File,
    target: "desktop" | "mobile"
  ) {
    setUploadingKey(`${slide.id}-${target}`);
    setError(null);
    try {
      const url = await uploadImageFile(file);
      if (!url) return;
      const res = await fetch(`/api/slides/${slide.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(
          target === "desktop" ? { desktopImageUrl: url } : { mobileImageUrl: url }
        ),
      });
      if (!res.ok) {
        setError("Failed to update slide image.");
        return;
      }
      await load();
    } catch {
      setError("Network error while updating slide.");
    } finally {
      setUploadingKey(null);
    }
  }

  async function clearMobileImage(slide: HeroSlide) {
    const res = await fetch(`/api/slides/${slide.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ mobileImageUrl: "" }),
    });
    if (res.ok) await load();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.desktopImageUrl.trim()) {
      setError("Upload or paste a Desktop slider image first.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/slides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          alt: form.alt,
          desktopImageUrl: form.desktopImageUrl,
          mobileImageUrl: form.mobileImageUrl || "",
          displayOrder: Number(form.displayOrder) || 1,
          isActive: form.isActive,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Could not add hero slide.");
        return;
      }
      setForm(EMPTY_FORM);
      await load();
    } catch {
      setError("Network error while saving slide.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(slide: HeroSlide) {
    const res = await fetch(`/api/slides/${slide.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isActive: !slide.isActive }),
    });
    if (res.ok) await load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this hero slide?")) return;
    const res = await fetch(`/api/slides/${id}`, { method: "DELETE", credentials: "include" });
    if (res.ok) await load();
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Hero Slider Images</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Upload separate <strong>Desktop</strong> and <strong>Mobile</strong> banner images. The website slider automatically matches each image&apos;s exact natural size — zero cropping.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Add Slide Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-display text-xl font-semibold text-ink">Add Hero Slide</h2>

            {error && (
              <div className="rounded border border-red-300 bg-red-50 p-3 text-xs text-red-800" role="alert">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="sl-alt" className="block text-sm font-medium text-ink">
                Image Description (alt text) *
              </label>
              <input
                id="sl-alt"
                required
                placeholder="e.g., Annual Sports Day 2026"
                value={form.alt}
                onChange={(e) => setForm({ ...form, alt: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
              />
            </div>

            {/* Desktop Image Upload + URL */}
            <div className="rounded border border-canvas-border bg-canvas p-3.5">
              <label htmlFor="sl-desk" className="block text-sm font-medium text-ink">
                Desktop Image Upload *
              </label>
              <p className="mt-0.5 text-[11px] text-ink-subtle">
                Shown on tablets &amp; desktops at its exact natural size.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded border border-forest bg-white px-3 text-xs font-medium text-forest hover:bg-forest hover:text-white">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{uploadingKey === "form-desktop" ? "Uploading..." : "Upload Desktop Image"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFormUpload(f, "desktop");
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              <input
                id="sl-desk"
                required
                placeholder="/images/... or https://..."
                value={form.desktopImageUrl}
                onChange={(e) => setForm({ ...form, desktopImageUrl: e.target.value })}
                className="mt-2 min-h-[40px] w-full rounded border border-canvas-border bg-white px-3 text-xs focus:border-forest focus:outline-none"
              />
              {form.desktopImageUrl && (
                <img
                  src={previewSrc(form.desktopImageUrl)}
                  alt="Desktop preview"
                  className="mt-2 block h-auto w-full rounded border border-canvas-border bg-white object-contain"
                />
              )}
            </div>

            {/* Separate Mobile Image Upload + URL */}
            <div className="rounded border border-canvas-border bg-canvas p-3.5">
              <label htmlFor="sl-mob" className="block text-sm font-medium text-ink">
                Mobile Image Upload (optional)
              </label>
              <p className="mt-0.5 text-[11px] text-ink-subtle">
                Shown on phones at its exact natural size. If empty, mobile uses the Desktop image.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded border border-ochre bg-white px-3 text-xs font-medium text-ochre-dark hover:bg-ochre hover:text-white">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{uploadingKey === "form-mobile" ? "Uploading..." : "Upload Mobile Image"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFormUpload(f, "mobile");
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
              <input
                id="sl-mob"
                placeholder="Optional /uploads/... or https://..."
                value={form.mobileImageUrl}
                onChange={(e) => setForm({ ...form, mobileImageUrl: e.target.value })}
                className="mt-2 min-h-[40px] w-full rounded border border-canvas-border bg-white px-3 text-xs focus:border-forest focus:outline-none"
              />
              {form.mobileImageUrl && (
                <img
                  src={previewSrc(form.mobileImageUrl)}
                  alt="Mobile preview"
                  className="mt-2 block h-auto w-44 rounded border border-canvas-border bg-white object-contain"
                />
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="sl-order" className="block text-sm font-medium text-ink">
                  Display Order
                </label>
                <input
                  id="sl-order"
                  type="number"
                  min={1}
                  value={form.displayOrder}
                  onChange={(e) =>
                    setForm({ ...form, displayOrder: Number(e.target.value) || 1 })
                  }
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm"
                />
              </div>
              <label className="mt-6 flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="h-4 w-4 accent-forest"
                />
                Show on Home
              </label>
            </div>

            <button
              type="submit"
              disabled={saving || uploadingKey !== null}
              className="min-h-[44px] w-full rounded bg-forest text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60"
            >
              {saving ? "Saving..." : "Add Hero Slide"}
            </button>
          </form>

          {/* Existing Slides List with Separate Desktop & Mobile Upload Controls */}
          <section className="rounded border border-canvas-border bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-ink">
              Active &amp; Saved Slides ({items.length})
            </h2>
            {loading ? (
              <p className="mt-4 text-sm text-ink-muted">Loading slides...</p>
            ) : items.length === 0 ? (
              <p className="mt-4 text-sm text-ink-muted">No slides added yet.</p>
            ) : (
              <ul className="mt-4 divide-y divide-canvas-border">
                {items.map((slide) => (
                  <li key={slide.id} className="space-y-3 py-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-forest">#{slide.displayOrder}</span>
                          <span
                            className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                              slide.isActive
                                ? "bg-forest-tint text-forest"
                                : "bg-canvas text-ink-subtle"
                            }`}
                          >
                            {slide.isActive ? "Active" : "Hidden"}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-ink">{slide.alt}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => toggleActive(slide)}
                          className="min-h-[34px] rounded border border-canvas-border px-3 text-xs font-medium text-ink hover:border-forest hover:text-forest"
                        >
                          {slide.isActive ? "Hide" : "Show"}
                        </button>
                        <button
                          type="button"
                          onClick={() => remove(slide.id)}
                          className="min-h-[34px] rounded border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {/* Desktop Slot */}
                      <div className="rounded border border-canvas-border bg-canvas p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-forest">
                          Desktop Image
                        </p>
                        <img
                          src={previewSrc(slide.desktopImageUrl)}
                          alt={`${slide.alt} desktop`}
                          className="mt-2 block h-auto w-full rounded border border-canvas-border bg-white object-contain"
                        />
                        <label className="mt-2.5 inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border border-forest bg-white px-2.5 text-[11px] font-medium text-forest hover:bg-forest hover:text-white">
                          <Upload className="h-3 w-3" aria-hidden="true" />
                          <span>
                            {uploadingKey === `${slide.id}-desktop`
                              ? "Uploading..."
                              : "Replace Desktop"}
                          </span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                            className="sr-only"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) handleSlideReplaceUpload(slide, f, "desktop");
                              e.target.value = "";
                            }}
                          />
                        </label>
                      </div>

                      {/* Mobile Slot */}
                      <div className="rounded border border-canvas-border bg-canvas p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-ochre-dark">
                          Mobile Image {slide.mobileImageUrl ? "(Custom)" : "(Uses Desktop)"}
                        </p>
                        {slide.mobileImageUrl ? (
                          <img
                            src={previewSrc(slide.mobileImageUrl)}
                            alt={`${slide.alt} mobile`}
                            className="mt-2 block h-auto max-h-40 w-auto rounded border border-canvas-border bg-white object-contain"
                          />
                        ) : (
                          <div className="mt-2 flex h-24 items-center justify-center rounded border border-dashed border-canvas-border bg-white px-3 text-center text-[11px] text-ink-subtle">
                            Using Desktop image on mobile
                          </div>
                        )}
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          <label className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border border-ochre bg-white px-2.5 text-[11px] font-medium text-ochre-dark hover:bg-ochre hover:text-white">
                            <Upload className="h-3 w-3" aria-hidden="true" />
                            <span>
                              {uploadingKey === `${slide.id}-mobile`
                                ? "Uploading..."
                                : slide.mobileImageUrl
                                  ? "Replace Mobile"
                                  : "Upload Mobile"}
                            </span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                              className="sr-only"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) handleSlideReplaceUpload(slide, f, "mobile");
                                e.target.value = "";
                              }}
                            />
                          </label>
                          {slide.mobileImageUrl && (
                            <button
                              type="button"
                              onClick={() => clearMobileImage(slide)}
                              className="min-h-[34px] rounded border border-canvas-border bg-white px-2.5 text-[11px] font-medium text-ink-muted hover:text-red-700"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      </div>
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
