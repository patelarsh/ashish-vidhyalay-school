import type { EventItem, NoticeItem } from "@school-os/shared-types";

export const STORY_IMAGES = [
  "/images/hero-campus.jpg",
  "/images/classroom.jpg",
  "/images/science-lab.jpg",
  "/images/library.jpg",
  "/images/sports-ground.jpg",
];

function hashIndex(input: string, mod: number): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash % mod;
}

export function getNoticeImage(id: string): string {
  return STORY_IMAGES[hashIndex(id, STORY_IMAGES.length)];
}

export function getEventImage(id: string): string {
  return STORY_IMAGES[(hashIndex(id, STORY_IMAGES.length) + 2) % STORY_IMAGES.length];
}

export function formatStoryDate(dateStr: string): string {
  const dateObj = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(dateObj.getTime())) return dateStr;
  return dateObj.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export interface UnifiedStory {
  id: string;
  kind: "notice" | "event";
  tag: string;
  title: string;
  summary: string;
  date: string;
  formattedDate: string;
  image: string;
  href: string;
  isPinned?: boolean;
  location?: string;
}

export function buildUnifiedStories(
  notices: NoticeItem[],
  events: EventItem[]
): UnifiedStory[] {
  const noticeStories: UnifiedStory[] = notices
    .filter((n) => n.isPublished)
    .map((n) => ({
      id: n.id,
      kind: "notice",
      tag: n.category,
      title: n.title,
      summary: n.summary,
      date: n.publishedAt,
      formattedDate: formatStoryDate(n.publishedAt),
      image: getNoticeImage(n.id),
      href: `/notices/${n.id}`,
      isPinned: n.isPinned,
    }));

  const eventStories: UnifiedStory[] = events
    .filter((e) => e.isPublished)
    .map((e) => ({
      id: e.id,
      kind: "event",
      tag: "EVENT",
      title: e.title,
      summary: e.description,
      date: e.date,
      formattedDate: formatStoryDate(e.date),
      image: getEventImage(e.id),
      href: `/events/${e.id}`,
      location: e.location,
    }));

  return [...noticeStories, ...eventStories].sort((a, b) => {
    if (Boolean(a.isPinned) !== Boolean(b.isPinned)) {
      return a.isPinned ? -1 : 1;
    }
    return b.date.localeCompare(a.date);
  });
}
