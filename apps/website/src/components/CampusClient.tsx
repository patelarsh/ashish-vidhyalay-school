"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { GalleryItem } from "@school-os/shared-types";

export function CampusClient({ items }: { items: GalleryItem[] }) {
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const filtered =
    selectedCategory === "All"
      ? items
      : items.filter((i) => i.category === selectedCategory);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {categories.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] rounded-full px-5 text-sm font-semibold transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#183D3E] text-[#F2C349]"
                    : "border border-[#DCE2E2] bg-[#FAF8F5] text-[#4F5B5B] hover:border-[#1F4E4F] hover:text-[#1F4E4F]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="rounded-[20px] border border-[#DCE2E2] bg-[#FAF8F5] p-8 text-sm text-[#4F5B5B]">
            No gallery items published for this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightbox(item)}
                className="group relative overflow-hidden rounded-[20px] border border-[#DCE2E2] bg-[#183D3E] text-left shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEFEF]">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-[#6B7676]">
                      Add photo URL in Admin Panel
                    </div>
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#123031]/90 via-[#123031]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2C349]">
                    {item.category} · {item.eventDate}
                  </p>
                  <h2 className="mt-1 text-xl font-bold">{item.title}</h2>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123031]/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-[24px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#183D3E] shadow hover:bg-[#A31F19] hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {lightbox.imageUrl && (
              <img
                src={lightbox.imageUrl}
                alt={lightbox.title}
                className="max-h-[70vh] w-full bg-[#183D3E] object-contain"
              />
            )}
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#A31F19]">
                {lightbox.category} · {lightbox.eventDate}
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[#1F4E4F]">
                {lightbox.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#4F5B5B]">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
