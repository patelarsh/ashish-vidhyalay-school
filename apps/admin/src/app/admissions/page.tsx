"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Pencil, Trash2, Upload, X } from "lucide-react";
import {
  ADMISSION_GRADES,
  openPrintableAdmissionForm,
  type AdmissionApplication,
  type AdmissionStatus,
  type SchoolSettings,
  type TransportRoutePublic,
} from "@school-os/shared-types";
import { AdminShell } from "@/components/AdminShell";

const STATUSES: AdmissionStatus[] = [
  "PENDING",
  "UNDER_REVIEW",
  "APPROVED",
  "WAITLISTED",
  "REJECTED",
];

const FALLBACK_SETTINGS: SchoolSettings = {
  schoolName: "Ashish Vidhyalay",
  shortName: "Ashish Vidhyalay",
  tagline: "Creativity, Collaboration, and Confidence. Serving Kesharpura since 1983.",
  locationLabel: "Kesharpura, Idar, Gujarat",
  affiliationLabel: "Shri Unnati Education Trust · GSEB",
  academicYear: "2026-27",
  admissionsOpen: true,
  admissionSessionLabel: "Admissions open for 2026-27",
  email: "info@ashishvidhyalay.com",
  phone: "+91 9426032450",
  address: "At & Po. Kesharpura, Taluka: Idar, District: Sabarkantha (S.K.), Gujarat, PIN: 383230",
  officeHours: "Monday to Saturday, 08:30 to 15:00",
  principalName: "Zulfikarali M. Rajpura",
  principalTitle: "Principal",
  principalMessage: "",
  missionStatement: "",
  visionStatement: "",
  aboutSummary: "",
  primaryColor: "#265657",
  accentColor: "#B3221C",
  logoText: "AV",
  updatedAt: "",
};

interface EditFormState {
  studentName: string;
  applyingForGrade: string;
  gender: AdmissionApplication["gender"];
  dateOfBirth: string;
  previousSchool: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  address: string;
  transportRequired: boolean;
  preferredRouteCode: string;
  studentPhotoUrl: string;
  notes: string;
}

function toEditForm(app: AdmissionApplication): EditFormState {
  return {
    studentName: app.studentName,
    applyingForGrade: app.applyingForGrade,
    gender: app.gender,
    dateOfBirth: app.dateOfBirth,
    previousSchool: app.previousSchool || "",
    guardianName: app.guardianName,
    guardianPhone: app.guardianPhone,
    guardianEmail: app.guardianEmail || "",
    address: app.address,
    transportRequired: app.transportRequired,
    preferredRouteCode: app.preferredRouteCode || "",
    studentPhotoUrl: app.studentPhotoUrl || "",
    notes: app.notes || "",
  };
}

function resolveImageSrc(url?: string): string {
  if (!url) return "";
  return url;
}

export default function AdminAdmissionsPage() {
  const [items, setItems] = useState<AdmissionApplication[]>([]);
  const [settings, setSettings] = useState<SchoolSettings>(FALLBACK_SETTINGS);
  const [routes, setRoutes] = useState<TransportRoutePublic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"ALL" | AdmissionStatus>("ALL");
  const [selected, setSelected] = useState<AdmissionApplication | null>(null);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState<EditFormState | null>(null);
  const [draftStatus, setDraftStatus] = useState<AdmissionStatus>("PENDING");
  const [draftNotes, setDraftNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const [admRes, siteRes, routeRes] = await Promise.all([
        fetch("/api/admissions", { credentials: "include" }),
        fetch("/api/site", { credentials: "include" }),
        fetch("/api/routes", { credentials: "include" }),
      ]);
      if (!admRes.ok) throw new Error();
      const admJson = await admRes.json();
      setItems(admJson.data || []);

      if (siteRes.ok) {
        const siteJson = await siteRes.json();
        if (siteJson.data) setSettings(siteJson.data);
      }
      if (routeRes.ok) {
        const routeJson = await routeRes.json();
        setRoutes(routeJson.data || []);
      }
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
    setEditing(false);
    setEditForm(toEditForm(app));
    setDraftStatus(app.status);
    setDraftNotes(app.adminNotes || "");
    setFeedback(null);
  }

  function handleDownloadForm(app: AdmissionApplication) {
    setFeedback(null);
    const opened = openPrintableAdmissionForm(
      {
        trackingCode: app.trackingCode,
        studentName: app.studentName,
        applyingForGrade: app.applyingForGrade,
        dateOfBirth: app.dateOfBirth,
        gender: app.gender,
        guardianName: app.guardianName,
        guardianPhone: app.guardianPhone,
        guardianEmail: app.guardianEmail,
        address: app.address,
        previousSchool: app.previousSchool,
        transportRequired: app.transportRequired,
        preferredRouteCode: app.preferredRouteCode,
        studentPhotoUrl: app.studentPhotoUrl,
        status: app.status,
        submittedAt: app.submittedAt,
      },
      settings
    );
    if (!opened) {
      setFeedback({
        kind: "err",
        text: "Popup blocked by browser. Please allow popups for this site to download or print the PDF form.",
      });
    }
  }

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editForm) return;
    setUploadingPhoto(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admissions/photo", {
        method: "POST",
        credentials: "include",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json.url) {
        throw new Error(json?.error?.message || "Photo upload failed.");
      }
      setEditForm({ ...editForm, studentPhotoUrl: json.url });
      setFeedback({ kind: "ok", text: "Student photo uploaded. Click Save Changes to persist." });
    } catch (err) {
      setFeedback({
        kind: "err",
        text: err instanceof Error ? err.message : "Could not upload student photo.",
      });
    } finally {
      setUploadingPhoto(false);
      if (photoInputRef.current) photoInputRef.current.value = "";
    }
  }

  async function saveChanges() {
    if (!selected) return;
    setSaving(true);
    setFeedback(null);
    try {
      const payload =
        editing && editForm
          ? {
              ...editForm,
              preferredRouteCode: editForm.transportRequired ? editForm.preferredRouteCode : "",
              status: draftStatus,
              adminNotes: draftNotes,
            }
          : { status: draftStatus, adminNotes: draftNotes };

      const res = await fetch(`/api/admissions/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(json?.error?.message || "Could not save changes.");
      }
      const updated: AdmissionApplication = json.data;
      setItems((prev) => prev.map((a) => (a.id === selected.id ? updated : a)));
      setSelected(updated);
      setEditForm(toEditForm(updated));
      setEditing(false);
      setFeedback({ kind: "ok", text: "Admission details updated successfully." });
    } catch (err) {
      setFeedback({
        kind: "err",
        text: err instanceof Error ? err.message : "Could not save changes.",
      });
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
      if (selected?.id === id) {
        setSelected(null);
        setEditForm(null);
        setEditing(false);
      }
    }
  }

  const visible = filter === "ALL" ? items : items.filter((i) => i.status === filter);
  const gradeOptions =
    editForm && !ADMISSION_GRADES.includes(editForm.applyingForGrade as (typeof ADMISSION_GRADES)[number])
      ? [editForm.applyingForGrade, ...ADMISSION_GRADES]
      : [...ADMISSION_GRADES];

  return (
    <AdminShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-ink">
              Admission Applications
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Review applications, edit student or guardian details, update status, and download official PDF forms.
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
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="border-b border-canvas-border bg-canvas text-xs uppercase text-ink-subtle">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Applicant</th>
                    <th className="px-4 py-3 font-semibold">Grade</th>
                    <th className="px-4 py-3 font-semibold">Code</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 text-right font-semibold">Form</th>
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
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openApplication(app);
                            handleDownloadForm(app);
                          }}
                          title="Download / Print Admission Form PDF"
                          aria-label={`Download admission form for ${app.studentName}`}
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-canvas-border bg-white px-2.5 text-xs font-medium text-ink hover:border-forest hover:text-forest"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>PDF</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className="rounded border border-canvas-border bg-white p-6 lg:col-span-5">
              {!selected ? (
                <p className="text-sm text-ink-muted">
                  Select an application from the table to review full details, edit fields, download the PDF form, or update its decision.
                </p>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4 border-b border-canvas-border pb-3">
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-forest">{selected.trackingCode}</p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                        {selected.studentName}
                      </h2>
                      <p className="text-sm text-ink-muted">
                        Applying for {selected.applyingForGrade} · DOB: {selected.dateOfBirth}
                      </p>
                    </div>
                    {(editing ? editForm?.studentPhotoUrl : selected.studentPhotoUrl) && (
                      <img
                        src={resolveImageSrc(
                          editing ? editForm?.studentPhotoUrl : selected.studentPhotoUrl
                        )}
                        alt={`${selected.studentName} photo`}
                        className="h-24 w-20 shrink-0 rounded border border-canvas-border object-cover object-top"
                      />
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadForm(selected)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded border border-forest bg-forest-tint px-3 text-xs font-semibold text-forest hover:bg-forest hover:text-white"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Form (PDF)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFeedback(null);
                        if (editing) {
                          setEditForm(toEditForm(selected));
                          setEditing(false);
                        } else {
                          setEditForm(toEditForm(selected));
                          setEditing(true);
                        }
                      }}
                      className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded border px-3 text-xs font-semibold ${
                        editing
                          ? "border-canvas-border bg-canvas text-ink"
                          : "border-canvas-border bg-white text-ink hover:border-forest hover:text-forest"
                      }`}
                    >
                      {editing ? (
                        <>
                          <X className="h-4 w-4" aria-hidden="true" />
                          <span>Cancel Edit</span>
                        </>
                      ) : (
                        <>
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Edit Details</span>
                        </>
                      )}
                    </button>
                  </div>

                  {feedback && (
                    <div
                      role="status"
                      className={`rounded border px-3 py-2 text-xs font-medium ${
                        feedback.kind === "ok"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                          : "border-red-200 bg-red-50 text-red-800"
                      }`}
                    >
                      {feedback.text}
                    </div>
                  )}

                  {editing && editForm ? (
                    <div className="space-y-3 border-t border-canvas-border pt-3 text-sm">
                      <div>
                        <label htmlFor="editStudentName" className="block text-xs font-semibold text-ink">
                          Student Full Name
                        </label>
                        <input
                          id="editStudentName"
                          type="text"
                          value={editForm.studentName}
                          onChange={(e) =>
                            setEditForm({ ...editForm, studentName: e.target.value })
                          }
                          className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="editGrade" className="block text-xs font-semibold text-ink">
                            Standard / Stream
                          </label>
                          <select
                            id="editGrade"
                            value={editForm.applyingForGrade}
                            onChange={(e) =>
                              setEditForm({ ...editForm, applyingForGrade: e.target.value })
                            }
                            className="mt-1 min-h-[40px] w-full rounded border border-canvas-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
                          >
                            {gradeOptions.map((g) => (
                              <option key={g} value={g}>
                                {g}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="editGender" className="block text-xs font-semibold text-ink">
                            Gender
                          </label>
                          <select
                            id="editGender"
                            value={editForm.gender}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                gender: e.target.value as AdmissionApplication["gender"],
                              })
                            }
                            className="mt-1 min-h-[40px] w-full rounded border border-canvas-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
                          >
                            <option value="MALE">Boy (Male)</option>
                            <option value="FEMALE">Girl (Female)</option>
                            <option value="OTHER">Other</option>
                            <option value="PREFER_NOT_TO_SAY">Prefer not to say</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="editDob" className="block text-xs font-semibold text-ink">
                            Date of Birth
                          </label>
                          <input
                            id="editDob"
                            type="date"
                            value={editForm.dateOfBirth}
                            onChange={(e) =>
                              setEditForm({ ...editForm, dateOfBirth: e.target.value })
                            }
                            className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                          />
                        </div>

                        <div>
                          <label htmlFor="editPrevSchool" className="block text-xs font-semibold text-ink">
                            Previous School
                          </label>
                          <input
                            id="editPrevSchool"
                            type="text"
                            value={editForm.previousSchool}
                            onChange={(e) =>
                              setEditForm({ ...editForm, previousSchool: e.target.value })
                            }
                            placeholder="Optional"
                            className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="editGuardianName" className="block text-xs font-semibold text-ink">
                            Parent / Guardian Name
                          </label>
                          <input
                            id="editGuardianName"
                            type="text"
                            value={editForm.guardianName}
                            onChange={(e) =>
                              setEditForm({ ...editForm, guardianName: e.target.value })
                            }
                            className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                          />
                        </div>

                        <div>
                          <label htmlFor="editGuardianPhone" className="block text-xs font-semibold text-ink">
                            Mobile / WhatsApp No.
                          </label>
                          <input
                            id="editGuardianPhone"
                            type="tel"
                            value={editForm.guardianPhone}
                            onChange={(e) =>
                              setEditForm({ ...editForm, guardianPhone: e.target.value })
                            }
                            className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="editGuardianEmail" className="block text-xs font-semibold text-ink">
                          Guardian Email (Optional)
                        </label>
                        <input
                          id="editGuardianEmail"
                          type="email"
                          value={editForm.guardianEmail}
                          onChange={(e) =>
                            setEditForm({ ...editForm, guardianEmail: e.target.value })
                          }
                          placeholder="Optional"
                          className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="editAddress" className="block text-xs font-semibold text-ink">
                          Village / Full Address
                        </label>
                        <input
                          id="editAddress"
                          type="text"
                          value={editForm.address}
                          onChange={(e) =>
                            setEditForm({ ...editForm, address: e.target.value })
                          }
                          className="mt-1 min-h-[40px] w-full rounded border border-canvas-border px-3 text-sm focus:border-forest focus:outline-none"
                        />
                      </div>

                      <div className="space-y-2 rounded border border-canvas-border bg-canvas p-3">
                        <label className="flex items-center gap-2 text-xs font-semibold text-ink">
                          <input
                            type="checkbox"
                            checked={editForm.transportRequired}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                transportRequired: e.target.checked,
                              })
                            }
                            className="h-4 w-4 accent-forest"
                          />
                          <span>School Bus Transport Required</span>
                        </label>
                        {editForm.transportRequired && (
                          <div>
                            <label htmlFor="editRoute" className="block text-xs text-ink-muted">
                              Preferred Bus Route
                            </label>
                            <select
                              id="editRoute"
                              value={editForm.preferredRouteCode}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  preferredRouteCode: e.target.value,
                                })
                              }
                              className="mt-1 min-h-[38px] w-full rounded border border-canvas-border bg-white px-2.5 text-sm focus:border-forest focus:outline-none"
                            >
                              <option value="">Not specified</option>
                              {routes.map((rt) => (
                                <option key={rt.id} value={rt.code}>
                                  {rt.code} — {rt.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>

                      <div>
                        <label htmlFor="editParentNotes" className="block text-xs font-semibold text-ink">
                          Parent / Office Notes
                        </label>
                        <textarea
                          id="editParentNotes"
                          rows={2}
                          value={editForm.notes}
                          onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                          className="mt-1 w-full rounded border border-canvas-border px-3 py-2 text-sm focus:border-forest focus:outline-none"
                        />
                      </div>

                      <div className="space-y-2 rounded border border-canvas-border bg-canvas p-3">
                        <p className="text-xs font-semibold text-ink">Student Passport Photo</p>
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            ref={photoInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handlePhotoUpload}
                            className="hidden"
                            id="adminAdmissionPhoto"
                          />
                          <label
                            htmlFor="adminAdmissionPhoto"
                            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded border border-canvas-border bg-white px-3 text-xs font-medium text-ink hover:border-forest hover:text-forest"
                          >
                            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {uploadingPhoto
                                ? "Uploading..."
                                : editForm.studentPhotoUrl
                                  ? "Replace Photo"
                                  : "Upload Photo"}
                            </span>
                          </label>
                          {editForm.studentPhotoUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                setEditForm({ ...editForm, studentPhotoUrl: "" })
                              }
                              className="inline-flex min-h-[36px] items-center gap-1 rounded border border-red-200 bg-white px-2.5 text-xs font-medium text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <dl className="space-y-2 text-sm">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <dt className="text-xs text-ink-subtle">Gender</dt>
                          <dd className="text-ink">{selected.gender}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-ink-subtle">Previous School</dt>
                          <dd className="text-ink">{selected.previousSchool || "N/A"}</dd>
                        </div>
                      </div>
                      <div>
                        <dt className="text-xs text-ink-subtle">Guardian</dt>
                        <dd className="text-ink">
                          {selected.guardianName} · {selected.guardianPhone}
                          {selected.guardianEmail ? ` · ${selected.guardianEmail}` : ""}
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
                  )}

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
                        disabled={saving || uploadingPhoto}
                        onClick={saveChanges}
                        className="min-h-[44px] flex-1 rounded bg-forest px-4 text-sm font-medium text-white hover:bg-forest-dark disabled:opacity-60"
                      >
                        {saving
                          ? "Saving..."
                          : editing
                            ? "Save Details & Status"
                            : "Save Update"}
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
