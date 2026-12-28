import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import { StoriesNav } from "@/components/StoriesNav";
import { NoticesClient } from "@/components/NoticesClient";

export const dynamic = "force-dynamic";

export default function NoticesPage() {
  const store = readStore();
  const notices = [...store.notices]
    .filter((n) => n.isPublished)
    .sort((a, b) =>
      a.isPinned === b.isPinned
        ? b.publishedAt.localeCompare(a.publishedAt)
        : a.isPinned
          ? -1
          : 1
    );

  return (
    <div>
      <PageHero
        eyebrow="School Communications"
        title="Notice Board & Circulars"
        subtitle="Official announcements, academic updates, admission notices, and transport schedules."
        image="/images/hero-campus.jpg"
        alt="Ashish Vidhyalay campus"
        currentLabel="Notices"
      />
      <StoriesNav active="notices" />
      <NoticesClient initialNotices={notices} />
    </div>
  );
}
