"use client";

import { useState } from "react";
import Link from "next/link";
import type { NoticeCategory, NoticeItem } from "@school-os/shared-types";
import { Search } from "lucide-react";

const CATEGORIES: ("ALL" | NoticeCategory)[] = [
  "ALL",
  "ADMISSION",
  "ACADEMIC",
  "EVENT",
  "HOLIDAY",
  "TRANSPORT",
  "GENERAL",
];

function formatCategoryLabel(cat: "ALL" | NoticeCategory): string {
  if (cat === "ALL") return "All";
  return cat.charAt(0) + cat.slice(1).toLowerCase();
}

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
      <h2 className="text-2xl font-bold tracking-tight text-[#183D3E] sm:text-3xl">
        Browse Published Circulars
      </h2>
      <p className="mt-2 text-sm text-[#4F5B5B]">
        Search published announcements, admission updates, and school circulars.
      </p>

      {/* Search & Single-Row Category Filter */}
      <div className="mt-8 space-y-4">
        <div className="relative w-full max-w-md">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7676]"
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
            className="min-h-[44px] w-full rounded-full border border-[#DCE2E2] bg-white pl-10 pr-4 text-sm text-[#232323] placeholder:text-[#6B7676] focus:border-[#183D3E] focus:outline-none"
          />
        </div>

        <div
          className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-[#183D3E] text-[#F2C349]"
                  : "border border-[#DCE2E2] bg-white text-[#4F5B5B] hover:border-[#183D3E]/40 hover:text-[#183D3E]"
              }`}
              aria-pressed={category === cat}
            >
              {formatCategoryLabel(cat)}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[20px] border border-[#DCE2E2] bg-white p-8 text-sm text-[#4F5B5B]">
          No notices match your current search or category filter.
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {filtered.map((notice) => {
            const isExpanded = expandedId === notice.id;
            return (
              <li
                key={notice.id}
                className="rounded-[20px] border border-[#DCE2E2] bg-white p-6 transition-shadow hover:shadow-md sm:p-7"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7676]">
                  <span className="font-bold uppercase tracking-[0.08em] text-[#A31F19]">
                    {formatCategoryLabel(notice.category)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time className="tabular-nums">{notice.publishedAt}</time>
                  {notice.isPinned && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#183D3E]">Pinned</span>
                    </>
                  )}
                </div>

                <h3 className="mt-2 text-xl font-bold leading-snug text-[#183D3E] sm:text-2xl">
                  <Link href={`/notices/${notice.id}`} className="hover:text-[#A31F19]">
                    {notice.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4F5B5B]">
                  {notice.summary}
                </p>

                {isExpanded && (
                  <div className="mt-4 border-t border-[#ECEFEF] pt-4 text-sm leading-relaxed text-[#2B3535]">
                    <p className="whitespace-pre-line">{notice.body}</p>
                    {notice.attachmentUrl && (
                      <a
                        href={notice.attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block font-semibold text-[#183D3E] underline underline-offset-4 hover:text-[#A31F19]"
                      >
                        {notice.attachmentLabel || "Open attachment"}
                      </a>
                    )}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/notices/${notice.id}`}
                    className="inline-flex min-h-[38px] items-center rounded-full bg-[#183D3E] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#A31F19]"
                  >
                    View Full Notice
                  </Link>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : notice.id)}
                    className="inline-flex min-h-[38px] items-center rounded-full border border-[#DCE2E2] px-4 text-xs font-semibold text-[#4F5B5B] transition-colors hover:border-[#183D3E]/40 hover:text-[#183D3E]"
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
