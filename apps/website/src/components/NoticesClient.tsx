"use client";

import { useState } from "react";
import Link from "next/link";
import type { NoticeCategory, NoticeItem } from "@school-os/shared-types";
import { ChevronRight, Search } from "lucide-react";

const CATEGORIES: ("ALL" | NoticeCategory)[] = [
  "ALL",
  "ADMISSION",
  "ACADEMIC",
  "EVENT",
  "HOLIDAY",
  "TRANSPORT",
  "GENERAL",
];

export function NoticesClient({ initialNotices }: { initialNotices: NoticeItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"ALL" | NoticeCategory>("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(
    initialNotices[0]?.id ?? null
  );

  const filtered = initialNotices.filter((n) => {
    const matchesCategory = category === "ALL" || n.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q) ||
      n.body.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h2 className="text-2xl font-bold tracking-tight text-[#1F4E4F] sm:text-3xl">
        Browse Published Circulars
      </h2>
      <p className="mt-2 text-sm text-[#4F5B5B]">
        Search published announcements, admission updates, and school circulars.
      </p>

      {/* Search & Category Filter */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7676]"
            aria-hidden="true"
          />
          <label htmlFor="notice-search" className="sr-only">
            Search notices
          </label>
          <input
            id="notice-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search circulars..."
            className="min-h-[44px] w-full border border-[#DCE2E2] bg-white pl-10 pr-4 text-sm text-[#232323] placeholder:text-[#6B7676] focus:border-[#1F4E4F] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[36px] border px-3 text-xs font-medium transition-colors ${
                category === cat
                  ? "border-[#1F4E4F] bg-[#1F4E4F] text-white"
                  : "border-[#DCE2E2] bg-white text-[#4F5B5B] hover:border-[#1F4E4F] hover:text-[#1F4E4F]"
              }`}
              aria-pressed={category === cat}
            >
              {cat === "ALL" ? "All" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-8 border border-[#DCE2E2] bg-white p-8 text-sm text-[#4F5B5B]">
          No notices match your current search or category filter.
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-[#DCE2E2] border border-[#DCE2E2] bg-white">
          {filtered.map((notice) => {
            const isExpanded = expandedId === notice.id;
            return (
              <li key={notice.id} className="p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7676]">
                  <span className="font-semibold uppercase tracking-wide text-[#A31F19]">
                    {notice.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time className="tabular-nums">{notice.publishedAt}</time>
                  {notice.isPinned && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#1F4E4F]">Pinned</span>
                    </>
                  )}
                </div>
                <h3 className="mt-1.5 text-2xl font-bold text-[#1F4E4F]">
                  <Link href={`/notices/${notice.id}`} className="hover:text-[#A31F19]">
                    {notice.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm text-[#4F5B5B]">{notice.summary}</p>
                {isExpanded && (
                  <div className="mt-4 border-t border-[#DCE2E2] pt-4 text-sm leading-relaxed text-[#232323]">
                    <p className="whitespace-pre-line">{notice.body}</p>
                    {notice.attachmentUrl && (
                      <a
                        href={notice.attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block font-semibold text-[#1F4E4F] underline underline-offset-4 hover:text-[#A31F19]"
                      >
                        {notice.attachmentLabel || "Open attachment"}
                      </a>
                    )}
                  </div>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/notices/${notice.id}`}
                    className="inline-flex items-center gap-1 border-b border-[#1F4E4F] pb-0.5 text-xs font-semibold text-[#1F4E4F] hover:border-[#A31F19] hover:text-[#A31F19]"
                  >
                    View Full Notice
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : notice.id)}
                    className="min-h-[36px] text-xs font-semibold text-[#4F5B5B] hover:text-[#1F4E4F] hover:underline"
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? "Hide preview" : "Quick preview"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
