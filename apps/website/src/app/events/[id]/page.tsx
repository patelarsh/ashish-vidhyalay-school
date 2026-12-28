import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MapPin, Users } from "lucide-react";
import { readStore } from "@/lib/store";
import { formatStoryDate, getEventImage } from "@/lib/stories";
import { PageHero } from "@/components/PageHero";
import { StoriesNav } from "@/components/StoriesNav";

export const dynamic = "force-dynamic";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const store = readStore();
  const publishedEvents = [...store.events]
    .filter((e) => e.isPublished)
    .sort((a, b) => a.date.localeCompare(b.date));

  const event = publishedEvents.find((e) => e.id === id);
  if (!event) {
    notFound();
  }

  const heroImage = getEventImage(event.id);
  const formattedDate = formatStoryDate(event.date);
  const related = publishedEvents.filter((e) => e.id !== event.id).slice(0, 3);

  return (
    <div>
      <PageHero
        eyebrow="Stories · Events, News & Activities"
        title={event.title}
        subtitle={`${formattedDate} · ${event.location}`}
        image={heroImage}
        alt={event.title}
        currentLabel="Events"
      />
      <StoriesNav active="events" />

      <article className="bg-white py-12 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-[#1F4E4F] hover:text-[#A31F19]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Events &amp; News
            </Link>
            <span className="text-[#C0C8C8]" aria-hidden="true">·</span>
            <Link href="/events" className="text-[#5A6565] hover:text-[#1F4E4F]">
              Events &amp; Calendar
            </Link>
          </div>

          <figure className="mt-8 overflow-hidden border border-[#DCE2E2] bg-[#F0F6F6]">
            <img
              src={heroImage}
              alt={event.title}
              width={1280}
              height={720}
              className="aspect-[16/9] w-full object-cover"
            />
          </figure>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.1em]">
            <span className="text-[#A31F19]">{formattedDate}</span>
            <span className="text-[#C0C8C8]" aria-hidden="true">·</span>
            <span className="text-[#1F4E4F]">Events and Activities</span>
          </div>

          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#1F4E4F] sm:text-4xl">
            {event.title}
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-4 border-y border-[#E5E8E8] py-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-2.5 text-sm">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7676]">Date</p>
                <p className="font-semibold text-[#1F4E4F]">{formattedDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7676]">Time</p>
                <p className="font-semibold text-[#1F4E4F]">{event.timeLabel}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7676]">Venue</p>
                <p className="font-semibold text-[#1F4E4F]">{event.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sm">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7676]">Audience</p>
                <p className="font-semibold text-[#1F4E4F]">{event.audience}</p>
              </div>
            </div>
          </div>

          <div className="mt-7 whitespace-pre-line text-[16.5px] leading-[1.85] text-[#232323]">
            {event.description}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-[#DCE2E2] bg-[#F0F6F6] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
                  More Stories
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#1F4E4F] sm:text-3xl">
                  Explore Other Events &amp; Activities
                </h2>
              </div>
              <Link
                href="/news"
                className="shrink-0 border-b border-[#1F4E4F] pb-0.5 text-sm font-semibold text-[#1F4E4F] hover:border-[#A31F19] hover:text-[#A31F19]"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/events/${item.id}`}
                  className="group flex flex-col overflow-hidden border border-[#DCE2E2] bg-white transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#ECEFEF]">
                    <img
                      src={getEventImage(item.id)}
                      alt={item.title}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A31F19]">
                      Events and Activities · {formatStoryDate(item.date)}
                    </p>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#1F4E4F] group-hover:text-[#A31F19]">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
