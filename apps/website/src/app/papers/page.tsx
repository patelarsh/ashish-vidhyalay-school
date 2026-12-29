import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import { PapersClient } from "@/components/PapersClient";

export const dynamic = "force-dynamic";

export default function ExamPapersPage() {
  const store = readStore();
  const papers = [...store.papers]
    .filter((p) => p.isPublished)
    .sort((a, b) =>
      b.year === a.year
        ? b.uploadedAt.localeCompare(a.uploadedAt)
        : b.year.localeCompare(a.year)
    );

  return (
    <div>
      <PageHero
        eyebrow="Student Resources · Question Bank"
        title="Old Exam Papers"
        subtitle="Download previous Board, Annual, Term, and Unit Test question papers across classes and subjects."
        image="/images/library.jpg"
        alt="Ashish Vidhyalay library reading hall"
        currentLabel="Old Exam Papers"
      />
      <PapersClient initialPapers={papers} />
    </div>
  );
}
