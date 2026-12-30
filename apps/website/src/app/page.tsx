import { readStore } from "@/lib/store";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const store = readStore();
  const notices = [...store.notices]
    .filter((n) => n.isPublished)
    .sort((a, b) => (a.isPinned === b.isPinned ? b.publishedAt.localeCompare(a.publishedAt) : a.isPinned ? -1 : 1))
    .slice(0, 4);

  const events = [...store.events]
    .filter((e) => e.isPublished)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  const routes = store.routes.filter((r) => r.isActive);
  const slides = [...store.slides]
    .filter((s) => s.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const achievements = [...(store.achievements || [])]
    .filter((a) => a.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, 8);

  return (
    <HomeClient
      settings={store.settings}
      slides={slides}
      notices={notices}
      events={events}
      routes={routes}
      achievements={achievements}
    />
  );
}
