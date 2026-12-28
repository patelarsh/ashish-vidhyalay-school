import Link from "next/link";
import { ChevronRight, Clock, MapPin, Users } from "lucide-react";
import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import { StoriesNav } from "@/components/StoriesNav";

export const dynamic = "force-dynamic";

export default function EventsPage() {
  const store = readStore();
  const events = [...store.events]
    .filter((e) => e.isPublished)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div>
      <PageHero
        eyebrow={`Academic Session ${store.settings.academicYear}`}
        title="Events & Calendar"
        subtitle="Upcoming school programmes, parent orientations, and campus activities."
        image="/images/sports-ground.jpg"
        alt="Outdoor school ground"
        currentLabel="Events"
      />
      <StoriesNav active="events" />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          {events.length === 0 ? (
            <div className="border border-[#DCE2E2] bg-[#F0F6F6] p-8 text-sm text-[#4F5B5B]">
              No events are published yet. Schedule events from the Admin Panel.
            </div>
          ) : (
            <ul className="space-y-5">
              {events.map((event) => {
                const dateObj = new Date(event.date + "T00:00:00");
                const day = Number.isNaN(dateObj.getTime())
                  ? "--"
                  : String(dateObj.getDate()).padStart(2, "0");
                const month = Number.isNaN(dateObj.getTime())
                  ? ""
                  : dateObj.toLocaleString("en-US", { month: "short" });
                const year = Number.isNaN(dateObj.getTime()) ? "" : dateObj.getFullYear();

                return (
                  <li
                    key={event.id}
                    className="flex flex-col gap-5 border border-[#DCE2E2] bg-[#F0F6F6] p-6 sm:flex-row sm:items-start"
                  >
                    <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center bg-[#1F4E4F] text-white">
                      <span className="text-3xl font-bold leading-none tabular-nums">
                        {day}
                      </span>
                      <span className="mt-1 text-[11px] font-medium uppercase text-[#F4D6D4]">
                        {month} {year}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-2xl font-bold text-[#1F4E4F]">
                        <Link href={`/events/${event.id}`} className="hover:text-[#A31F19]">
                          {event.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#4F5B5B]">
                        {event.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#6B7676]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#A31F19]" aria-hidden="true" />
                          {event.timeLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#A31F19]" aria-hidden="true" />
                          {event.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-[#A31F19]" aria-hidden="true" />
                          {event.audience}
                        </span>
                      </div>
                      <Link
                        href={`/events/${event.id}`}
                        className="mt-4 inline-flex items-center gap-1 border-b border-[#1F4E4F] pb-0.5 text-xs font-semibold text-[#1F4E4F] hover:border-[#A31F19] hover:text-[#A31F19]"
                      >
                        View Event Details
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
