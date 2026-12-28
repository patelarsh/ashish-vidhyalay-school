import { readStore } from "@/lib/store";
import { buildUnifiedStories } from "@/lib/stories";
import { PageHero } from "@/components/PageHero";
import { StoriesNav } from "@/components/StoriesNav";
import { NewsHubClient } from "@/components/NewsHubClient";

export const dynamic = "force-dynamic";

export default function NewsHubPage() {
  const store = readStore();
  const stories = buildUnifiedStories(store.notices, store.events);

  return (
    <div>
      <PageHero
        eyebrow="Stories · School Updates"
        title="Events, News & Activities"
        subtitle="Stay informed with official announcements, circulars, campus programmes, and upcoming school events."
        image="/images/sports-ground.jpg"
        alt="Ashish Vidhyalay campus ground"
        currentLabel="Events & News"
      />
      <StoriesNav active="news" />
      <NewsHubClient stories={stories} />
    </div>
  );
}
