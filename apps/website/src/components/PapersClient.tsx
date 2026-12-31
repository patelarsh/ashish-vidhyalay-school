"use client";

import { useMemo, useState } from "react";
import { Download, ExternalLink, FileText, Search } from "lucide-react";
import type { ExamPaper, ExamType } from "@school-os/shared-types";

const EXAM_TYPE_LABELS: Record<ExamType, string> = {
  BOARD: "Board Exam",
  ANNUAL: "Annual Exam",
  FIRST_TERM: "First Term",
  SECOND_TERM: "Second Term",
  UNIT_TEST: "Unit Test",
};

export function PapersClient({ initialPapers }: { initialPapers: ExamPaper[] }) {
  const [query, setQuery] = useState("");
  const [standard, setStandard] = useState("ALL");
  const [year, setYear] = useState("ALL");
  const [examType, setExamType] = useState<"ALL" | ExamType>("ALL");

  const standards = useMemo(
    () => Array.from(new Set(initialPapers.map((p) => p.standard))).sort(),
    [initialPapers]
  );

  const years = useMemo(
    () => Array.from(new Set(initialPapers.map((p) => p.year))).sort((a, b) => b.localeCompare(a)),
    [initialPapers]
  );

  const filtered = initialPapers.filter((p) => {
    if (standard !== "ALL" && p.standard !== standard) return false;
    if (year !== "ALL" && p.year !== year) return false;
    if (examType !== "ALL" && p.examType !== examType) return false;
    const q = query.trim().toLowerCase();
    if (
      q &&
      !p.title.toLowerCase().includes(q) &&
      !p.subject.toLowerCase().includes(q) &&
      !p.standard.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  return (
    <section className="bg-[#FAF8F5] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search & Filters */}
        <div className="grid grid-cols-1 gap-3 border border-[#DCE2E2] bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7676]"
              aria-hidden="true"
            />
            <label htmlFor="paper-search" className="sr-only">
              Search exam papers
            </label>
            <input
              id="paper-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search subject or title..."
              className="min-h-[44px] w-full rounded-xl border border-[#DCE2E2] bg-white pl-9 pr-3 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by standard"
            value={standard}
            onChange={(e) => setStandard(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
          >
            <option value="ALL">All Standards</option>
            {standards.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
          >
            <option value="ALL">All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by exam type"
            value={examType}
            onChange={(e) => setExamType(e.target.value as "ALL" | ExamType)}
            className="min-h-[44px] w-full rounded-xl border border-[#DCE2E2] bg-white px-3 text-sm text-[#232323] focus:border-[#183D3E] focus:outline-none"
          >
            <option value="ALL">All Exam Types</option>
            {Object.entries(EXAM_TYPE_LABELS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* Results */}
        {initialPapers.length === 0 ? (
          <div className="mt-8 rounded-[22px] border border-[#DCE2E2] bg-white p-10 text-center shadow-xs">
            <FileText className="mx-auto h-10 w-10 text-[#183D3E]/40" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-bold text-[#183D3E]">
              No exam papers uploaded yet
            </h2>
            <p className="mt-1.5 text-sm text-[#5A6565]">
              Old question papers will appear here as soon as teachers upload them from the Admin Panel.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-8 rounded-[22px] border border-[#DCE2E2] bg-white p-8 text-center text-sm text-[#4F5B5B]">
            No exam papers match your selected filters.
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((paper) => (
              <article
                key={paper.id}
                className="flex flex-col rounded-[20px] border border-[#DCE2E2] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em]">
                    <span className="rounded-full bg-[#FCF5F5] px-2.5 py-1 text-[#A31F19]">
                      {paper.standard}
                    </span>
                    <span className="rounded-full bg-[#F0F6F6] px-2.5 py-1 text-[#183D3E]">
                      {paper.year}
                    </span>
                  </div>
                  <FileText className="h-5 w-5 shrink-0 text-[#183D3E]" aria-hidden="true" />
                </div>

                <h2 className="mt-3.5 text-lg font-bold leading-snug text-[#183D3E]">
                  {paper.title}
                </h2>
                <p className="mt-1.5 text-xs font-medium text-[#5A6565]">
                  {paper.subject} · {EXAM_TYPE_LABELS[paper.examType]}
                </p>

                <div className="mt-auto flex flex-wrap gap-2.5 border-t border-[#ECEFEF] pt-4">
                  <a
                    href={paper.fileUrl}
                    download={paper.fileName || undefined}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-full bg-[#183D3E] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#A31F19]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </a>
                  <a
                    href={paper.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#183D3E]/30 px-4 text-xs font-semibold text-[#183D3E] transition-colors hover:border-[#183D3E] hover:bg-[#F0F6F6]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    View
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
