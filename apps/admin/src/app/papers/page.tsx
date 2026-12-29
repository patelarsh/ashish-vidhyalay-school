"use client";

import { useEffect, useState } from "react";
import { Download, FileText, Upload } from "lucide-react";
import type { ExamPaper, ExamType } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const WEBSITE_ORIGIN = "http://localhost:3000";

function filePreviewUrl(url: string): string {
  if (!url) return "";
  return url.startsWith("/") ? `${WEBSITE_ORIGIN}${url}` : url;
}

const STANDARDS = [
  "Std 1",
  "Std 2",
  "Std 3",
  "Std 4",
  "Std 5",
  "Std 6",
  "Std 7",
  "Std 8",
  "Std 9",
  "Std 10",
  "Std 11 Science",
  "Std 11 Arts & Commerce",
  "Std 12 Science",
  "Std 12 Arts & Commerce",
];

const EXAM_TYPES: { value: ExamType; label: string }[] = [
  { value: "BOARD", label: "Board Exam" },
  { value: "ANNUAL", label: "Annual Exam" },
  { value: "FIRST_TERM", label: "First Term" },
  { value: "SECOND_TERM", label: "Second Term" },
  { value: "UNIT_TEST", label: "Unit Test" },
];

const EMPTY_FORM = {
  title: "",
  standard: "Std 10",
  subject: "",
  year: "2026",
  examType: "BOARD" as ExamType,
  fileUrl: "",
  fileName: "",
  isPublished: true,
};

export default function AdminPapersPage() {
  const [items, setItems] = useState<ExamPaper[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/papers?all=true", { credentials: "include" });
      if (!res.ok) throw new Error();
      const json = await res.json();
      setItems(json.data || []);
    } catch {
      setError("Failed to load exam papers.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleFileUpload(file: File) {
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
        setError(json?.error?.message || "Upload failed. Use PDF, JPG, PNG, or WEBP.");
        return;
      }
      setForm((prev) => ({
        ...prev,
        fileUrl: json.url,
        fileName: file.name,
      }));
    } catch {
      setError("Network error while uploading file.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.fileUrl.trim()) {
      setError("Please upload a PDF/image file or paste a file URL.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/papers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Could not save exam paper.");
        return;
      }
      setForm(EMPTY_FORM);
      await load();
    } catch {
      setError("Network error while saving paper.");
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(paper: ExamPaper) {
    const res = await fetch(`/api/papers/${paper.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isPublished: !paper.isPublished }),
    });
    if (res.ok) await load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this exam paper permanently?")) return;
    const res = await fetch(`/api/papers/${id}`, { method: "DELETE", credentials: "include" });
    if (res.ok) await load();
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Old Exam Papers</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Upload previous question papers (PDF or image) for students to download directly from the website.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Upload Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-display text-xl font-semibold text-ink">Upload Exam Paper</h2>

            {error && (
              <div className="rounded border border-red-300 bg-red-50 p-3 text-xs text-red-800" role="alert">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="ep-title" className="block text-sm font-medium text-ink">
                Paper Title *
              </label>
              <input
                id="ep-title"
                required
                placeholder="e.g., Std 10 Board Maths Question Paper"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="ep-std" className="block text-sm font-medium text-ink">
                  Standard *
                </label>
                <select
                  id="ep-std"
                  value={form.standard}
                  onChange={(e) => setForm({ ...form, standard: e.target.value })}
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
                >
                  {STANDARDS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ep-year" className="block text-sm font-medium text-ink">
                  Year *
                </label>
                <input
                  id="ep-year"
                  required
                  placeholder="2025"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="ep-sub" className="block text-sm font-medium text-ink">
                  Subject *
                </label>
                <input
                  id="ep-sub"
                  required
                  placeholder="e.g., Mathematics"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="ep-type" className="block text-sm font-medium text-ink">
                  Exam Type *
                </label>
                <select
                  id="ep-type"
                  value={form.examType}
                  onChange={(e) =>
                    setForm({ ...form, examType: e.target.value as ExamType })
                  }
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
                >
                  {EXAM_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded border border-canvas-border bg-canvas p-3.5">
              <label htmlFor="ep-url" className="block text-sm font-medium text-ink">
                Paper File (PDF or Image) *
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded border border-forest bg-white px-3 text-xs font-medium text-forest hover:bg-forest hover:text-white">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{uploading ? "Uploading..." : "Upload PDF / Image"}</span>
                  <input
                    type="file"
                    accept="application/pdf,image/jpeg,image/png,image/webp,image/gif,image/avif"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFileUpload(f);
                      e.target.value = "";
                    }}
                  />
                </label>
                {form.fileName && (
                  <span className="truncate text-xs font-medium text-forest">
                    {form.fileName}
                  </span>
                )}
              </div>
              <input
                id="ep-url"
                required
                placeholder="/uploads/... or https://..."
                value={form.fileUrl}
                onChange={(e) => setForm({ ...form, fileUrl: e.target.value })}
                className="mt-2 min-h-[40px] w-full rounded border border-canvas-border bg-white px-3 text-xs focus:border-forest focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-ink">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                className="h-4 w-4 accent-forest"
              />
              Publish immediately on website
            </label>

            <button
              type="submit"
              disabled={saving || uploading}
              className="min-h-[44px] w-full rounded bg-forest text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60"
            >
              {saving ? "Saving..." : "Add Exam Paper"}
            </button>
          </form>

          {/* Uploaded Papers List */}
          <section className="rounded border border-canvas-border bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-semibold text-ink">
              Uploaded Papers ({items.length})
            </h2>
            {loading ? (
              <p className="mt-4 text-sm text-ink-muted">Loading papers...</p>
            ) : items.length === 0 ? (
              <p className="mt-4 text-sm text-ink-muted">
                No exam papers uploaded yet. Use the form on the left to add your first PDF or image paper.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-canvas-border">
                {items.map((paper) => (
                  <li key={paper.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-forest-tint text-forest">
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="font-semibold text-ochre-dark">{paper.standard}</span>
                          <span className="text-ink-subtle">·</span>
                          <span className="text-ink-muted">{paper.subject}</span>
                          <span className="text-ink-subtle">·</span>
                          <span className="font-semibold text-ink">{paper.year}</span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-medium ${
                              paper.isPublished
                                ? "bg-forest-tint text-forest"
                                : "bg-canvas text-ink-subtle"
                            }`}
                          >
                            {paper.isPublished ? "Published" : "Hidden"}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm font-medium text-ink">
                          {paper.title}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <a
                        href={filePreviewUrl(paper.fileUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1 rounded border border-forest px-2.5 text-xs font-medium text-forest hover:bg-forest hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Open
                      </a>
                      <button
                        type="button"
                        onClick={() => togglePublish(paper)}
                        className="min-h-[34px] rounded border border-canvas-border px-2.5 text-xs font-medium text-ink hover:border-forest hover:text-forest"
                      >
                        {paper.isPublished ? "Hide" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(paper.id)}
                        className="min-h-[34px] rounded border border-red-200 px-2.5 text-xs font-medium text-red-700 hover:bg-red-50"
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
