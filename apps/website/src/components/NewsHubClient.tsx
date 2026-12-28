"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, MapPin, Pin, Search } from "lucide-react";
import type { UnifiedStory } from "@/lib/stories";

type FilterKind = "all" | "notice" | "event";

export function NewsHubClient({ stories }: { stories: UnifiedStory[] }) {
  const [filter, setFilter] = useState<FilterKind>("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = stories.filter((item) => {
    const matchesKind = filter === "all" || item.kind === filter;
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q);
    return matchesKind && matchesQuery;
  });

  const [featured, ...rest] = filtered;

  return (
    <section className="bg-[#FAF8F5] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-[#DCE2E2] pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stories">
            {(
              [
                { id: "all", label: "All Updates" },
                { id: "notice", label: "Notices & News" },
                { id: "event", label: "Events & Activities" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                aria-pressed={filter === btn.id}
                onClick={() => setFilter(btn.id)}
                className={`min-h-[40px] border px-4 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
                  filter === btn.id
                    ? "border-[#1F4E4F] bg-[#1F4E4F] text-white"
                    : "border-[#DCE2E2] bg-white text-[#4F5B5B] hover:border-[#1F4E4F] hover:text-[#1F4E4F]"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7676]"
              aria-hidden="true"
            />
            <label htmlFor="stories-search" className="sr-only">
              Search events and news
            </label>
            <input
              id="stories-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search news & events..."
              className="min-h-[42px] w-full border border-[#DCE2E2] bg-white pl-9 pr-4 text-sm text-[#232323] placeholder:text-[#6B7676] focus:border-[#1F4E4F] focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 border border-[#DCE2E2] bg-white p-10 text-center text-sm text-[#4F5B5B]">
            No published news or events match your current filter.
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Featured Lead Story */}
            {featured && (
              <Link
                href={featured.href}
                className="group grid grid-cols-1 overflow-hidden border border-[#DCE2E2] bg-white shadow-sm transition-shadow hover:shadow-md lg:grid-cols-12"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEFEF] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    width={960}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.1em]">
                    <span className="bg-[#FCF5F5] px-2.5 py-1 text-[#A31F19]">
                      {featured.kind === "event" ? "Event" : featured.tag}
                    </span>
                    <time className="text-[#5A6565]">{featured.formattedDate}</time>
                    {featured.isPinned && (
                      <span className="inline-flex items-center gap-1 text-[#1F4E4F]">
                        <Pin className="h-3 w-3" aria-hidden="true" />
                        Pinned
                      </span>
                    )}
                  </div>
                  <h2 className="mt-4 text-2xl font-bold leading-snug text-[#1F4E4F] transition-colors group-hover:text-[#A31F19] sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4F5B5B]">
                    {featured.summary}
                  </p>
                  {featured.location && (
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#5A6565]">
                      <MapPin className="h-3.5 w-3.5 text-[#A31F19]" aria-hidden="true" />
                      {featured.location}
                    </p>
                  )}
                  <span className="mt-6 inline-flex w-fit items-center gap-1 border-b-2 border-[#1F4E4F] pb-0.5 text-sm font-semibold text-[#1F4E4F] transition-colors group-hover:border-[#A31F19] group-hover:text-[#A31F19]">
                    Read Full Story
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )}

            {/* 3-Column Editorial Grid */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((item) => (
                  <Link
                    key={`${item.kind}-${item.id}`}
                    href={item.href}
                    className="group flex flex-col overflow-hidden border border-[#DCE2E2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="aspect-[3/2] w-full overflow-hidden bg-[#ECEFEF]">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={600}
                        height={400}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em]">
                        <span className="text-[#A31F19]">
                          {item.kind === "event" ? "Event" : item.tag}
                        </span>
                        <span className="text-[#C0C8C8]" aria-hidden="true">·</span>
                        <time className="text-[#5A6565]">{item.formattedDate}</time>
                      </div>
                      <h3 className="mt-2.5 text-lg font-bold leading-snug text-[#1F4E4F] transition-colors group-hover:text-[#A31F19]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4F5B5B]">
                        {item.summary}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-[#1F4E4F] group-hover:text-[#A31F19]">
                        {item.kind === "event" ? "View Event" : "Read Notice"}
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
