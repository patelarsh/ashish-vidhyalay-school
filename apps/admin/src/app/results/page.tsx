"use client";

import { useEffect, useState } from "react";
import { Download, FileText, Upload } from "lucide-react";
import type { ResultRecord, ResultSheet } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const WEBSITE_ORIGIN = "http://localhost:3000";

function previewUrl(url: string): string {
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

const EMPTY_RESULT = {
  rollNo: "",
  studentName: "",
  standard: "Std 10",
  examName: "Board Exam",
  year: "2026",
  marksObtained: "",
  totalMarks: "600",
  status: "PASS" as "PASS" | "FAIL" | "ABSENT",
  remarks: "",
  marksheetUrl: "",
  isPublished: true,
};

const EMPTY_SHEET = {
  title: "",
  standard: "Std 10",
  year: "2026",
  fileUrl: "",
  fileName: "",
  isPublished: true,
};

export default function AdminResultsPage() {
  const [tab, setTab] = useState<"individual" | "sheets">("individual");
  const [records, setRecords] = useState<ResultRecord[]>([]);
  const [sheets, setSheets] = useState<ResultSheet[]>([]);
  const [form, setForm] = useState(EMPTY_RESULT);
  const [sheetForm, setSheetForm] = useState(EMPTY_SHEET);
  const [uploading, setUploading] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadAll() {
    setError(null);
    try {
      const [r1, r2] = await Promise.all([
        fetch("/api/results?all=true", { credentials: "include" }),
        fetch("/api/result-sheets?all=true", { credentials: "include" }),
      ]);
      if (r1.ok) setRecords((await r1.json()).data || []);
      if (r2.ok) setSheets((await r2.json()).data || []);
    } catch {
      setError("Failed to load results.");
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function uploadFile(file: File): Promise<{ url: string; name: string } | null> {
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
      return null;
    }
    return { url: json.url, name: file.name };
  }

  async function handleSaveRecord(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ...form,
          marksObtained: Number(form.marksObtained),
          totalMarks: Number(form.totalMarks),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Could not save student result.");
        return;
      }
      setForm(EMPTY_RESULT);
      await loadAll();
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveSheet(e: React.FormEvent) {
    e.preventDefault();
    if (!sheetForm.fileUrl.trim()) {
      setError("Upload a PDF or image result sheet first.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/result-sheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(sheetForm),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Could not save result sheet.");
        return;
      }
      setSheetForm(EMPTY_SHEET);
      await loadAll();
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(rec: ResultRecord) {
    await fetch(`/api/results/${rec.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isPublished: !rec.isPublished }),
    });
    await loadAll();
  }

  async function deleteRecord(id: string) {
    if (!confirm("Delete this student result?")) return;
    await fetch(`/api/results/${id}`, { method: "DELETE", credentials: "include" });
    await loadAll();
  }

  async function deleteSheet(id: string) {
    if (!confirm("Delete this result sheet?")) return;
    await fetch(`/api/result-sheets/${id}`, { method: "DELETE", credentials: "include" });
    await loadAll();
  }

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-ink">Exam Results</h1>
            <p className="mt-1 text-sm text-ink-muted">
              Publish individual student results (roll-number lookup) or upload full Board / Class result PDF sheets &amp; posters.
            </p>
          </div>
          <div className="inline-flex border border-canvas-border bg-white p-1">
            <button
              type="button"
              onClick={() => setTab("individual")}
              className={`min-h-[36px] px-3 text-xs font-semibold ${
                tab === "individual" ? "bg-forest text-white" : "text-ink-muted hover:text-ink"
              }`}
            >
              Student Results ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("sheets")}
              className={`min-h-[36px] px-3 text-xs font-semibold ${
                tab === "sheets" ? "bg-forest text-white" : "text-ink-muted hover:text-ink"
              }`}
            >
              Result Sheets ({sheets.length})
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded border border-red-300 bg-red-50 p-3 text-xs text-red-800" role="alert">
            {error}
          </div>
        )}

        {tab === "individual" ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <form
              onSubmit={handleSaveRecord}
              className="space-y-3.5 rounded border border-canvas-border bg-white p-6 lg:col-span-5"
            >
              <h2 className="font-display text-xl font-semibold text-ink">Add Student Result</h2>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="res-roll" className="block text-xs font-medium text-ink">
                    Roll / Seat No. *
                  </label>
                  <input
                    id="res-roll"
                    required
                    value={form.rollNo}
                    onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
                    placeholder="e.g., 101"
                    className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="res-year" className="block text-xs font-medium text-ink">
                    Year *
                  </label>
                  <input
                    id="res-year"
                    required
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="res-name" className="block text-xs font-medium text-ink">
                  Student Full Name *
                </label>
                <input
                  id="res-name"
                  required
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                  className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="res-std" className="block text-xs font-medium text-ink">
                    Standard *
                  </label>
                  <select
                    id="res-std"
                    value={form.standard}
                    onChange={(e) => setForm({ ...form, standard: e.target.value })}
                    className="mt-1 min-h-[40px] w-full rounded border border-canvas-border bg-white px-2.5 text-sm"
                  >
                    {STANDARDS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="res-exam" className="block text-xs font-medium text-ink">
                    Exam Name *
                  </label>
                  <input
                    id="res-exam"
                    required
                    value={form.examName}
                    onChange={(e) => setForm({ ...form, examName: e.target.value })}
                    placeholder="Board / Annual / Term 1"
                    className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="res-obt" className="block text-xs font-medium text-ink">
                    Obtained *
                  </label>
                  <input
                    id="res-obt"
                    type="number"
                    required
                    min={0}
                    value={form.marksObtained}
                    onChange={(e) => setForm({ ...form, marksObtained: e.target.value })}
                    className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="res-tot" className="block text-xs font-medium text-ink">
                    Total *
                  </label>
                  <input
                    id="res-tot"
                    type="number"
                    required
                    min={1}
                    value={form.totalMarks}
                    onChange={(e) => setForm({ ...form, totalMarks: e.target.value })}
                    className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="res-st" className="block text-xs font-medium text-ink">
                    Status *
                  </label>
                  <select
                    id="res-st"
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value as "PASS" | "FAIL" | "ABSENT" })
                    }
                    className="mt-1 min-h-[40px] w-full rounded border border-canvas-border bg-white px-2 text-sm"
                  >
                    <option value="PASS">PASS</option>
                    <option value="FAIL">FAIL</option>
                    <option value="ABSENT">ABSENT</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink">
                  Marksheet PDF / Image (optional)
                </label>
                <label className="mt-1.5 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded border border-forest bg-white px-3 text-xs font-medium text-forest hover:bg-forest hover:text-white">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{uploading === "marksheet" ? "Uploading..." : "Upload Marksheet"}</span>
                  <input
                    type="file"
                    accept="application/pdf,image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      setUploading("marksheet");
                      const res = await uploadFile(f);
                      if (res) setForm((prev) => ({ ...prev, marksheetUrl: res.url }));
                      setUploading(null);
                      e.target.value = "";
                    }}
                  />
                </label>
                {form.marksheetUrl && (
                  <p className="mt-1 truncate text-[11px] text-forest">{form.marksheetUrl}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={saving || uploading !== null}
                className="min-h-[42px] w-full rounded bg-forest text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60"
              >
                {saving ? "Saving..." : "Publish Student Result"}
              </button>
            </form>

            <section className="rounded border border-canvas-border bg-white p-6 lg:col-span-7">
              <h2 className="font-display text-xl font-semibold text-ink">
                Published Results ({records.length})
              </h2>
              {records.length === 0 ? (
                <p className="mt-4 text-sm text-ink-muted">No student results added yet.</p>
              ) : (
                <ul className="mt-4 divide-y divide-canvas-border">
                  {records.map((r) => (
                    <li key={r.id} className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs text-ink-muted">
                          <span className="font-mono font-semibold text-forest">{r.rollNo}</span> · {r.standard} · {r.examName} ({r.year})
                        </p>
                        <p className="font-semibold text-ink">
                          {r.studentName} — {r.marksObtained}/{r.totalMarks} ({r.percentage}% · {r.grade})
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <button
                          type="button"
                          onClick={() => togglePublish(r)}
                          className="min-h-[32px] rounded border border-canvas-border px-2.5 text-xs font-medium text-ink hover:border-forest"
                        >
                          {r.isPublished ? "Hide" : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteRecord(r.id)}
                          className="min-h-[32px] rounded border border-red-200 px-2.5 text-xs font-medium text-red-700 hover:bg-red-50"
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
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <form
              onSubmit={handleSaveSheet}
              className="space-y-4 rounded border border-canvas-border bg-white p-6 lg:col-span-5"
            >
              <h2 className="font-display text-xl font-semibold text-ink">
                Upload Result Sheet / Poster
              </h2>
              <div>
                <label htmlFor="sh-title" className="block text-sm font-medium text-ink">
                  Title *
                </label>
                <input
                  id="sh-title"
                  required
                  placeholder="e.g., SSC Std 10 Board Result 2026"
                  value={sheetForm.title}
                  onChange={(e) => setSheetForm({ ...sheetForm, title: e.target.value })}
                  className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sh-std" className="block text-sm font-medium text-ink">
                    Standard *
                  </label>
                  <select
                    id="sh-std"
                    value={sheetForm.standard}
                    onChange={(e) => setSheetForm({ ...sheetForm, standard: e.target.value })}
                    className="mt-1 min-h-[42px] w-full rounded border border-canvas-border bg-white px-2.5 text-sm"
                  >
                    {STANDARDS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="sh-year" className="block text-sm font-medium text-ink">
                    Year *
                  </label>
                  <input
                    id="sh-year"
                    required
                    value={sheetForm.year}
                    onChange={(e) => setSheetForm({ ...sheetForm, year: e.target.value })}
                    className="mt-1 min-h-[42px] w-full rounded border border-canvas-border px-3 text-sm"
                  />
                </div>
              </div>
              <div className="rounded border border-canvas-border bg-canvas p-3.5">
                <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded border border-forest bg-white px-3 text-xs font-medium text-forest hover:bg-forest hover:text-white">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{uploading === "sheet" ? "Uploading..." : "Upload PDF / Image"}</span>
                  <input
                    type="file"
                    accept="application/pdf,image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      setUploading("sheet");
                      const res = await uploadFile(f);
                      if (res) {
                        setSheetForm((prev) => ({
                          ...prev,
                          fileUrl: res.url,
                          fileName: res.name,
                        }));
                      }
                      setUploading(null);
                      e.target.value = "";
                    }}
                  />
                </label>
                {sheetForm.fileName && (
                  <p className="mt-2 truncate text-xs font-medium text-forest">{sheetForm.fileName}</p>
                )}
              </div>
              <button
                type="submit"
                disabled={saving || uploading !== null}
                className="min-h-[42px] w-full rounded bg-forest text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60"
              >
                {saving ? "Saving..." : "Publish Result Sheet"}
              </button>
            </form>

            <section className="rounded border border-canvas-border bg-white p-6 lg:col-span-7">
              <h2 className="font-display text-xl font-semibold text-ink">
                Uploaded Result Sheets ({sheets.length})
              </h2>
              {sheets.length === 0 ? (
                <p className="mt-4 text-sm text-ink-muted">No result sheets uploaded yet.</p>
              ) : (
                <ul className="mt-4 divide-y divide-canvas-border">
                  {sheets.map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-3 py-3.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <FileText className="h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink">{s.title}</p>
                          <p className="text-xs text-ink-muted">{s.standard} · {s.year}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <a
                          href={previewUrl(s.fileUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[32px] items-center gap-1 rounded border border-forest px-2.5 text-xs font-medium text-forest hover:bg-forest hover:text-white"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          Open
                        </a>
                        <button
                          type="button"
                          onClick={() => deleteSheet(s.id)}
                          className="min-h-[32px] rounded border border-red-200 px-2.5 text-xs font-medium text-red-700 hover:bg-red-50"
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
        )}
      </div>
    </AdminShell>
  );
}
