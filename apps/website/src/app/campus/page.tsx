import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import { CampusClient } from "@/components/CampusClient";

export const dynamic = "force-dynamic";

export default function CampusPage() {
  const store = readStore();
  const gallery = store.gallery.filter((g) => g.isPublished);

  return (
    <div>
      <PageHero
        eyebrow="Life at School"
        title="Campus & Facilities Gallery"
        subtitle="Explore classrooms, library reading hall, science laboratories, and outdoor sports spaces at Ashish Vidhyalay."
        image="/images/sports-ground.jpg"
        alt="Outdoor sports ground at Ashish Vidhyalay"
        currentLabel="Campus Life"
      />
      <CampusClient items={gallery} />
    </div>
  );
}
