"use client";

import { useState } from "react";
import type { SchoolSettings, TransportRoutePublic } from "@school-os/shared-types";
import { useLocale } from "@/components/LocaleProvider";

const GRADES = [
  "Nursery",
  "Junior KG",
  "Senior KG",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
];

interface AdmissionsClientProps {
  settings: SchoolSettings;
  routes: TransportRoutePublic[];
}

export function AdmissionsClient({ settings, routes }: AdmissionsClientProps) {
  const { t } = useLocale();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [trackingResult, setTrackingResult] = useState<{
    trackingCode: string;
    studentName: string;
    applyingForGrade: string;
  } | null>(null);

  const [form, setForm] = useState({
    studentName: "",
    dateOfBirth: "",
    gender: "PREFER_NOT_TO_SAY",
    applyingForGrade: "Grade 1",
    previousSchool: "",
    guardianName: "",
    guardianPhone: "",
    guardianEmail: "",
    address: "",
    transportRequired: false,
    preferredRouteCode: "",
    notes: "",
  });

  const [statusCode, setStatusCode] = useState("");
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusData, setStatusData] = useState<{
    trackingCode: string;
    studentName: string;
    applyingForGrade: string;
    status: string;
    publicRemark: string;
    updatedAt: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    setTrackingResult(null);

    try {
      const res = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitError(json?.error?.message || "Could not submit your application. Please check all fields.");
        return;
      }
      setTrackingResult(json.data);
      setStatusCode(json.data.trackingCode);
    } catch {
      setSubmitError("Network error while submitting application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCheckStatus(e: React.FormEvent) {
    e.preventDefault();
    setCheckingStatus(true);
    setStatusError(null);
    setStatusData(null);

    try {
      const res = await fetch(`/api/admissions/status?code=${encodeURIComponent(statusCode.trim())}`);
      const json = await res.json();
      if (!res.ok) {
        setStatusError(json?.error?.message || "Application not found.");
        return;
      }
      setStatusData(json.data);
    } catch {
      setStatusError("Unable to reach the server right now. Please try again.");
    } finally {
      setCheckingStatus(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Application Form */}
        <section className="rounded border border-parchment-border bg-white p-6 sm:p-8 lg:col-span-8">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Online Admission Inquiry Form
          </h2>

          {!settings.admissionsOpen ? (
            <div className="mt-5 rounded border border-ochre/40 bg-ochre-tint p-4 text-sm text-ink">
              {t.admissions.closedBanner}
            </div>
          ) : trackingResult ? (
            <div className="mt-6 rounded border border-forest/25 bg-forest-tint p-6">
              <p className="text-sm font-medium text-forest">Application submitted successfully</p>
              <p className="mt-2 text-sm text-ink">
                Save your tracking code to check status updates from the school admissions office:
              </p>
              <p className="mt-3 font-mono text-2xl font-semibold tracking-wide text-forest">
                {trackingResult.trackingCode}
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                Applicant: {trackingResult.studentName} ({trackingResult.applyingForGrade})
              </p>
              <button
                type="button"
                onClick={() => {
                  setTrackingResult(null);
                  setForm({
                    studentName: "",
                    dateOfBirth: "",
                    gender: "PREFER_NOT_TO_SAY",
                    applyingForGrade: "Grade 1",
                    previousSchool: "",
                    guardianName: "",
                    guardianPhone: "",
                    guardianEmail: "",
                    address: "",
                    transportRequired: false,
                    preferredRouteCode: "",
                    notes: "",
                  });
                }}
                className="mt-5 min-h-[44px] rounded border border-forest bg-white px-4 text-sm font-medium text-forest hover:bg-forest hover:text-white"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {submitError && (
                <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800" role="alert">
                  {submitError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="studentName" className="block text-sm font-medium text-ink">
                    Student Full Name *
                  </label>
                  <input
                    id="studentName"
                    type="text"
                    required
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    placeholder="Student's full name"
                    className="mt-1.5 min-h-[44px] w-full rounded border border-parchment-border px-3 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="dateOfBirth" className="block text-sm font-medium text-ink">
                    Date of Birth *
                  </label>
                  <input
                    id="dateOfBirth"
                    type="date"
                    required
                    value={form.dateOfBirth}
                    onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                    className="mt-1.5 min-h-[44px] w-full rounded border border-parchment-border px-3 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="applyingForGrade" className="block text-sm font-medium text-ink">
                    Applying For Grade *
                  </label>
                  <select
                    id="applyingForGrade"
                    value={form.applyingForGrade}
                    onChange={(e) => setForm({ ...form, applyingForGrade: e.target.value })}
                    className="mt-1.5 min-h-[44px] w-full rounded border border-parchment-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
                  >
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-ink">
                    Gender
                  </label>
                  <select
                    id="gender"
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    className="mt-1.5 min-h-[44px] w-full rounded border border-parchment-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
                  >
                    <option value="PREFER_NOT_TO_SAY">Prefer not to say</option>
                    <option value="FEMALE">Female</option>
                    <option value="MALE">Male</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="previousSchool" className="block text-sm font-medium text-ink">
                  Previous School (if applicable)
                </label>
                <input
                  id="previousSchool"
                  type="text"
                  value={form.previousSchool}
                  onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                  placeholder="Name of previous school"
                  className="mt-1.5 min-h-[44px] w-full rounded border border-parchment-border px-3 text-sm focus:border-forest focus:outline-none"
                />
              </div>

              <div className="border-t border-parchment-border pt-5">
                <h3 className="font-display text-lg font-semibold text-ink">
                  Parent / Guardian Details
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="guardianName" className="block text-sm font-medium text-ink">
                      Guardian Full Name *
                    </label>
                    <input
                      id="guardianName"
                      type="text"
                      required
                      value={form.guardianName}
                      onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                      placeholder="Parent or guardian name"
                      className="mt-1.5 min-h-[44px] w-full rounded border border-parchment-border px-3 text-sm focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="guardianPhone" className="block text-sm font-medium text-ink">
                      Mobile Number *
                    </label>
                    <input
                      id="guardianPhone"
                      type="tel"
                      required
                      value={form.guardianPhone}
                      onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })}
                      placeholder="Phone number"
                      className="mt-1.5 min-h-[44px] w-full rounded border border-parchment-border px-3 text-sm focus:border-forest focus:outline-none"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="guardianEmail" className="block text-sm font-medium text-ink">
                    Email Address *
                  </label>
                  <input
                    id="guardianEmail"
                    type="email"
                    required
                    value={form.guardianEmail}
                    onChange={(e) => setForm({ ...form, guardianEmail: e.target.value })}
                    placeholder="email@example.com"
                    className="mt-1.5 min-h-[44px] w-full rounded border border-parchment-border px-3 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
                <div className="mt-4">
                  <label htmlFor="address" className="block text-sm font-medium text-ink">
                    Residential Address *
                  </label>
                  <textarea
                    id="address"
                    required
                    rows={2}
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Street address, area, city"
                    className="mt-1.5 w-full rounded border border-parchment-border px-3 py-2 text-sm focus:border-forest focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded border border-parchment-border bg-parchment p-4">
                <label className="flex items-center gap-3 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={form.transportRequired}
                    onChange={(e) =>
                      setForm({ ...form, transportRequired: e.target.checked })
                    }
                    className="h-4 w-4 accent-forest"
                  />
                  Request school bus transport information (billed separately from school fees)
                </label>

                {form.transportRequired && routes.length > 0 && (
                  <div className="mt-3">
                    <label htmlFor="preferredRouteCode" className="block text-xs font-medium text-ink-muted">
                      Preferred Route (optional)
                    </label>
                    <select
                      id="preferredRouteCode"
                      value={form.preferredRouteCode}
                      onChange={(e) =>
                        setForm({ ...form, preferredRouteCode: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded border border-parchment-border bg-white px-3 text-sm focus:border-forest focus:outline-none"
                    >
                      <option value="">Select a route (if known)</option>
                      {routes.map((r) => (
                        <option key={r.id} value={r.code}>
                          {r.code} - {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-ink">
                  Additional Notes (optional)
                </label>
                <textarea
                  id="notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Any question or note for the admissions office"
                  className="mt-1.5 w-full rounded border border-parchment-border px-3 py-2 text-sm focus:border-forest focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[48px] w-full rounded bg-forest px-6 text-sm font-medium text-white transition-colors hover:bg-forest-dark disabled:opacity-60 sm:w-auto"
              >
                {submitting ? "Submitting..." : t.admissions.submitButton}
              </button>
            </form>
          )}
        </section>

        {/* Status Checker */}
        <aside
          id="status"
          className="rounded border border-parchment-border bg-white p-6 lg:col-span-4"
        >
          <h2 className="font-display text-xl font-semibold text-ink">
            {t.admissions.checkStatusTitle}
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Enter the tracking code issued when you submitted your admission inquiry.
          </p>
          <form onSubmit={handleCheckStatus} className="mt-4 space-y-3">
            <div>
              <label htmlFor="statusCode" className="sr-only">
                Tracking Code
              </label>
              <input
                id="statusCode"
                type="text"
                required
                value={statusCode}
                onChange={(e) => setStatusCode(e.target.value)}
                placeholder="ADM-2026-XXXXXX"
                className="min-h-[44px] w-full rounded border border-parchment-border px-3 font-mono text-sm uppercase focus:border-forest focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={checkingStatus}
              className="min-h-[44px] w-full rounded border border-forest bg-forest-tint px-4 text-sm font-medium text-forest hover:bg-forest hover:text-white disabled:opacity-60"
            >
              {checkingStatus ? "Checking..." : t.admissions.checkButton}
            </button>
          </form>

          {statusError && (
            <p className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-xs text-red-800" role="alert">
              {statusError}
            </p>
          )}

          {statusData && (
            <div className="mt-4 rounded border border-parchment-border bg-parchment p-4 text-sm">
              <p className="font-mono text-xs text-ink-subtle">{statusData.trackingCode}</p>
              <p className="mt-1 font-semibold text-ink">{statusData.studentName}</p>
              <p className="text-xs text-ink-muted">{statusData.applyingForGrade}</p>
              <p className="mt-3 inline-block rounded border border-forest/20 bg-white px-2.5 py-1 text-xs font-semibold text-forest">
                Status: {statusData.status.replace("_", " ")}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {statusData.publicRemark}
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
