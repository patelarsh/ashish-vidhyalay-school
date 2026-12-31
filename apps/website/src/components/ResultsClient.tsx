"use client";

import { useState } from "react";
import { Award, Download, ExternalLink, FileText, Search } from "lucide-react";
import type { ResultRecord, ResultSheet } from "@school-os/shared-types";

const STANDARDS = [
  "ALL",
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

export function ResultsClient({ sheets }: { sheets: ResultSheet[] }) {
  const [rollNo, setRollNo] = useState("");
  const [standard, setStandard] = useState("ALL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<ResultRecord[] | null>(null);

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const qs = new URLSearchParams({
        rollNo: rollNo.trim(),
        standard,
      });
      const res = await fetch(`/api/results?${qs.toString()}`);
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "No result found for that Roll / Seat Number.");
        return;
      }
      setResults(json.data || []);
    } catch {
      setError("Unable to reach server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#FAF8F5] py-14 lg:py-20">
      <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
        {/* 1. Roll / Seat Number Result Lookup */}
        <section className="border border-[#DCE2E2] bg-white p-6 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
              Online Result Portal
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#1F4E4F] sm:text-3xl">
              Check Student Result
            </h2>
            <p className="mt-2 text-sm text-[#4F5B5B]">
              Enter your Roll Number or Seat Number to view your published marks, percentage, grade, and downloadable marksheet.
            </p>
          </div>

          <form onSubmit={handleLookup} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label htmlFor="lookup-roll" className="block text-xs font-semibold uppercase tracking-wide text-[#4F5B5B]">
                Roll / Seat Number *
              </label>
              <input
                id="lookup-roll"
                required
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                placeholder="e.g., 101 or A-2026-01"
                className="mt-1.5 min-h-[46px] w-full border border-[#DCE2E2] bg-white px-3.5 text-sm font-mono uppercase text-[#232323] focus:border-[#1F4E4F] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="lookup-std" className="block text-xs font-semibold uppercase tracking-wide text-[#4F5B5B]">
                Standard (optional)
              </label>
              <select
                id="lookup-std"
                value={standard}
                onChange={(e) => setStandard(e.target.value)}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
              >
                {STANDARDS.map((s) => (
                  <option key={s} value={s}>
                    {s === "ALL" ? "All Standards" : s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end sm:col-span-3">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#183D3E] px-5 text-sm font-bold text-[#F2C349] transition-colors hover:bg-[#A31F19] hover:text-white disabled:opacity-60"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                {loading ? "Checking..." : "Check Result"}
              </button>
            </div>
          </form>

          {error && (
            <div className="mt-6 border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
              {error}
            </div>
          )}

          {results && results.length > 0 && (
            <div className="mt-8 space-y-5">
              {results.map((r) => (
                <article key={r.id} className="rounded-[22px] border border-[#183D3E]/20 bg-[#F0F6F6] p-6 shadow-sm">
                  <div className="flex flex-col gap-3 border-b border-[#1F4E4F]/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A31F19]">
                        {r.examName} · {r.year} · {r.standard}
                      </p>
                      <h3 className="mt-1 text-2xl font-bold text-[#1F4E4F]">
                        {r.studentName}
                      </h3>
                      <p className="text-xs font-medium text-[#4F5B5B]">
                        Roll / Seat No.: <span className="font-mono font-bold text-[#1F4E4F]">{r.rollNo}</span>
                      </p>
                    </div>
                    <span
                      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide ${
                        r.status === "PASS"
                          ? "bg-[#183D3E] text-[#F2C349]"
                          : "bg-[#A31F19] text-white"
                      }`}
                    >
                      <Award className="h-4 w-4" aria-hidden="true" />
                      {r.status}
                    </span>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="rounded-xl bg-white p-4 shadow-xs">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#5A6565]">
                        Marks
                      </dt>
                      <dd className="mt-1 text-xl font-bold text-[#183D3E]">
                        {r.marksObtained} / {r.totalMarks}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-4 shadow-xs">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#5A6565]">
                        Percentage
                      </dt>
                      <dd className="mt-1 text-xl font-bold text-[#183D3E]">{r.percentage}%</dd>
                    </div>
                    <div className="rounded-xl bg-white p-4 shadow-xs">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#5A6565]">
                        Grade
                      </dt>
                      <dd className="mt-1 text-xl font-bold text-[#A31F19]">{r.grade}</dd>
                    </div>
                    <div className="rounded-xl bg-white p-4 shadow-xs">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#5A6565]">
                        Standard
                      </dt>
                      <dd className="mt-1 text-base font-bold text-[#183D3E]">{r.standard}</dd>
                    </div>
                  </dl>

                  {r.remarks && (
                    <p className="mt-4 text-sm text-[#232323]">
                      <strong>Remarks:</strong> {r.remarks}
                    </p>
                  )}

                  {r.marksheetUrl && (
                    <div className="mt-5">
                      <a
                        href={r.marksheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#183D3E] px-5 text-xs font-semibold text-white hover:bg-[#A31F19]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download Marksheet
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 2. Official Board / Class Result Sheets */}
        <section>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
              Board &amp; Class Sheets
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#1F4E4F] sm:text-3xl">
              Published Result Sheets
            </h2>
          </div>

          {sheets.length === 0 ? (
            <div className="rounded-[20px] border border-[#DCE2E2] bg-white p-8 text-sm text-[#5A6565]">
              Official Board and class result sheets uploaded by the school office will appear here.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sheets.map((s) => (
                <article key={s.id} className="flex flex-col rounded-[20px] border border-[#DCE2E2] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-[#F0F6F6] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#183D3E]">
                      {s.standard} · {s.year}
                    </span>
                    <FileText className="h-5 w-5 text-[#A31F19]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#183D3E]">{s.title}</h3>
                  <div className="mt-auto flex gap-2.5 border-t border-[#ECEFEF] pt-4">
                    <a
                      href={s.fileUrl}
                      download={s.fileName || undefined}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#183D3E] px-3 text-xs font-semibold text-white hover:bg-[#A31F19]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download
                    </a>
                    <a
                      href={s.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#183D3E]/30 px-4 text-xs font-semibold text-[#183D3E] hover:bg-[#F0F6F6]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      View
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
