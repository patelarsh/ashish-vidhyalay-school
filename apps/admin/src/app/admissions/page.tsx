"use client";

import { useEffect, useState } from "react";
import type { AdmissionApplication, AdmissionStatus } from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const STATUSES: AdmissionStatus[] = [
  "PENDING",
  "UNDER_REVIEW",
  "APPROVED",
  "WAITLISTED",
  "REJECTED",
];

export default function AdminAdmissionsPage() {
  const [items, setItems] = useState<AdmissionApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"ALL" | AdmissionStatus>("ALL");
  const [selected, setSelected] = useState<AdmissionApplication | null>(null);
  const [draftStatus, setDraftStatus] = useState<AdmissionStatus>("PENDING");
  const [draftNotes, setDraftNotes] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admissions", { credentials: "include" });
      if (!res.ok) throw new Error();
      const json = await res.json();
      setItems(json.data || []);
    } catch {
      setError("Failed to load admission applications.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openApplication(app: AdmissionApplication) {
    setSelected(app);
    setDraftStatus(app.status);
    setDraftNotes(app.adminNotes || "");
  }

  async function saveDecision() {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admissions/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: draftStatus, adminNotes: draftNotes }),
      });
      if (!res.ok) throw new Error();
      const json = await res.json();
      setItems((prev) => prev.map((a) => (a.id === selected.id ? json.data : a)));
      setSelected(json.data);
    } catch {
      alert("Could not save status update.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteApplication(id: string) {
    if (!confirm("Delete this admission application permanently?")) return;
    const res = await fetch(`/api/admissions/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((a) => a.id !== id));
      if (selected?.id === id) setSelected(null);
    }
  }

  const visible = filter === "ALL" ? items : items.filter((i) => i.status === filter);

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-ink">
              Admission Applications
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Review online inquiries, update status, and leave remarks visible via tracking code.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["ALL", ...STATUSES] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`min-h-[36px] rounded border px-3 text-xs font-medium ${
                  filter === st
                    ? "border-forest bg-forest text-white"
                    : "border-canvas-border bg-white text-ink-muted hover:border-forest"
                }`}
              >
                {st.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="rounded border border-canvas-border bg-white p-6 text-sm text-ink-muted">
            Loading applications...
          </div>
        ) : error ? (
          <div className="rounded border border-red-200 bg-red-50 p-6 text-sm text-red-800">
            {error}
          </div>
        ) : visible.length === 0 ? (
          <div className="rounded border border-canvas-border bg-white p-8 text-sm text-ink-muted">
            No admission applications match this filter. Submit a test inquiry from the public website Admissions page to see it here.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="overflow-x-auto rounded border border-canvas-border bg-white lg:col-span-7">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-canvas-border bg-canvas text-xs uppercase text-ink-subtle">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Applicant</th>
                    <th className="px-4 py-3 font-semibold">Grade</th>
                    <th className="px-4 py-3 font-semibold">Code</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-canvas-border">
                  {visible.map((app) => (
                    <tr
                      key={app.id}
                      onClick={() => openApplication(app)}
                      className={`cursor-pointer transition-colors hover:bg-canvas ${
                        selected?.id === app.id ? "bg-forest-tint" : ""
                      }`}
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-ink">{app.studentName}</p>
                        <p className="text-xs text-ink-muted">{app.guardianName}</p>
                      </td>
                      <td className="px-4 py-3 text-ink">{app.applyingForGrade}</td>
                      <td className="px-4 py-3 font-mono text-xs text-ink-subtle">
                        {app.trackingCode}
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded border border-canvas-border bg-white px-2 py-0.5 text-xs font-medium text-ink">
                          {app.status.replace("_", " ")}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className="rounded border border-canvas-border bg-white p-6 lg:col-span-5">
              {!selected ? (
                <p className="text-sm text-ink-muted">
                  Select an application from the table to review full details and update its decision.
                </p>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4 border-b border-canvas-border pb-3">
                    <div>
                      <p className="font-mono text-xs text-forest">{selected.trackingCode}</p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                        {selected.studentName}
                      </h2>
                      <p className="text-sm text-ink-muted">
                        Applying for {selected.applyingForGrade} · DOB: {selected.dateOfBirth}
                      </p>
                    </div>
                    {selected.studentPhotoUrl && (
                      <img
                        src={
                          selected.studentPhotoUrl.startsWith("http")
                            ? selected.studentPhotoUrl
                            : `http://localhost:3000${selected.studentPhotoUrl}`
                        }
                        alt={`${selected.studentName} photo`}
                        className="h-24 w-20 shrink-0 rounded border border-canvas-border object-cover object-top"
                      />
                    )}
                  </div>

                  <dl className="space-y-2 text-sm">
                    <div>
                      <dt className="text-xs text-ink-subtle">Guardian</dt>
                      <dd className="text-ink">
                        {selected.guardianName} · {selected.guardianPhone} · {selected.guardianEmail}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-subtle">Address</dt>
                      <dd className="text-ink">{selected.address}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-subtle">Transport Requested</dt>
                      <dd className="text-ink">
                        {selected.transportRequired
                          ? `Yes${selected.preferredRouteCode ? ` (${selected.preferredRouteCode})` : ""}`
                          : "No"}
                      </dd>
                    </div>
                    {selected.notes && (
                      <div>
                        <dt className="text-xs text-ink-subtle">Parent Notes</dt>
                        <dd className="text-ink">{selected.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="space-y-3 border-t border-canvas-border pt-4">
                    <div>
                      <label htmlFor="draftStatus" className="block text-sm font-medium text-ink">
                        Application Status
                      </label>
                      <select
                        id="draftStatus"
                        value={draftStatus}
                        onChange={(e) => setDraftStatus(e.target.value as AdmissionStatus)}
                        className="mt-1 min-h-[44px] w-full rounded border border-canvas-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s.replace("_", " ")}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="draftNotes" className="block text-sm font-medium text-ink">
                        Status Remark (shown to parent via tracking code)
                      </label>
                      <textarea
                        id="draftNotes"
                        rows={3}
                        value={draftNotes}
                        onChange={(e) => setDraftNotes(e.target.value)}
                        placeholder="Add document verification date or next step..."
                        className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm focus:border-forest focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={saving}
                        onClick={saveDecision}
                        className="min-h-[44px] flex-1 rounded bg-forest px-4 text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60"
                      >
                        {saving ? "Saving..." : "Save Update"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteApplication(selected.id)}
                        className="min-h-[44px] rounded border border-red-200 px-4 text-sm font-medium text-red-700 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </aside>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
