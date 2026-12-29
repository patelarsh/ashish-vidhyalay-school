import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import { ResultsClient } from "@/components/ResultsClient";

export const dynamic = "force-dynamic";

export default function ResultsPage() {
  const store = readStore();
  const sheets = store.resultSheets.filter((s) => s.isPublished);

  return (
    <div>
      <PageHero
        eyebrow="Student Resources · Academic Results"
        title="Exam Results"
        subtitle="Check individual student results by Roll / Seat Number or download official class and Board result sheets."
        image="/images/science-lab.jpg"
        alt="Ashish Vidhyalay campus"
        currentLabel="Results"
      />
      <ResultsClient sheets={sheets} />
    </div>
  );
}
