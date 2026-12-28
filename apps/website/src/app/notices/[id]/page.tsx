import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Pin } from "lucide-react";
import { readStore } from "@/lib/store";
import { formatStoryDate, getNoticeImage } from "@/lib/stories";
import { PageHero } from "@/components/PageHero";
import { StoriesNav } from "@/components/StoriesNav";

export const dynamic = "force-dynamic";

export default async function NoticeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const store = readStore();
  const publishedNotices = [...store.notices]
    .filter((n) => n.isPublished)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const notice = publishedNotices.find((n) => n.id === id);
  if (!notice) {
    notFound();
  }

  const heroImage = getNoticeImage(notice.id);
  const formattedDate = formatStoryDate(notice.publishedAt);
  const related = publishedNotices.filter((n) => n.id !== notice.id).slice(0, 3);

  return (
    <div>
      <PageHero
        eyebrow={`Stories · ${notice.category}`}
        title={notice.title}
        subtitle={notice.summary}
        image={heroImage}
        alt={notice.title}
        currentLabel="Notices"
      />
      <StoriesNav active="notices" />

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
            <Link href="/notices" className="text-[#5A6565] hover:text-[#1F4E4F]">
              Notices &amp; Circulars
            </Link>
          </div>

          <p className="mt-6 text-lg leading-[1.7] text-[#4F5B5B] sm:text-xl">
            {notice.summary}
          </p>

          <figure className="mt-8 overflow-hidden border border-[#DCE2E2] bg-[#F0F6F6]">
            <img
              src={heroImage}
              alt={notice.title}
              width={1280}
              height={720}
              className="aspect-[16/9] w-full object-cover"
            />
          </figure>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.1em]">
            <span className="text-[#A31F19]">{formattedDate}</span>
            <span className="text-[#C0C8C8]" aria-hidden="true">·</span>
            <span className="text-[#1F4E4F]">{notice.category}</span>
            {notice.isPinned && (
              <>
                <span className="text-[#C0C8C8]" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#1F4E4F]">
                  <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                  Pinned
                </span>
              </>
            )}
          </div>

          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#1F4E4F] sm:text-4xl">
            {notice.title}
          </h2>

          <div className="mt-7 whitespace-pre-line text-[16.5px] leading-[1.85] text-[#232323]">
            {notice.body}
          </div>

          {notice.attachmentUrl && (
            <div className="mt-8 border border-[#DCE2E2] bg-[#F0F6F6] p-5">
              <a
                href={notice.attachmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F4E4F] hover:text-[#A31F19]"
              >
                {notice.attachmentLabel || "Open Attached Document"}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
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
                  Explore Other Notices &amp; Updates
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
                  href={`/notices/${item.id}`}
                  className="group flex flex-col overflow-hidden border border-[#DCE2E2] bg-white transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#ECEFEF]">
                    <img
                      src={getNoticeImage(item.id)}
                      alt={item.title}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A31F19]">
                      {item.category} · {formatStoryDate(item.publishedAt)}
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
