import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";

export const dynamic = "force-dynamic";

const STAGES = [
  {
    id: "primary",
    name: "Primary Wing",
    grades: "Gujarati Medium · Foundational Grades",
    focus:
      "Strong foundations in Gujarati reading, writing, numeracy, environmental awareness, and structured classroom habits.",
    highlights: [
      "Guided literacy & core mathematics",
      "Consistent attendance & parent updates",
      "Creative expression and morning assemblies",
    ],
    image: "/images/classroom.jpg",
    alt: "Sunlit primary classroom",
  },
  {
    id: "secondary",
    name: "Secondary Wing",
    grades: "Gujarati Medium · High School",
    focus:
      "Subject-specialist instruction linking concepts to practical observation, regular evaluations, and steady board readiness.",
    highlights: [
      "Periodic tests & academic feedback",
      "Library reading & project habits",
      "Introduction to structured lab practicals",
    ],
    image: "/images/library.jpg",
    alt: "Quiet modern library hall",
  },
  {
    id: "science",
    name: "Higher Secondary: Science",
    grades: "Grades 11 & 12 · Science Stream",
    focus:
      "Focused study in Physics, Chemistry, Biology, and Mathematics supported by dedicated laboratory work and regular assessments.",
    highlights: [
      "Physics, Chemistry, Biology & Mathematics",
      "Supervised lab benches & microscopes",
      "Systematic exam preparation schedules",
    ],
    image: "/images/science-lab.jpg",
    alt: "School science laboratory",
  },
  {
    id: "arts-commerce",
    name: "Higher Secondary: Arts & Commerce",
    grades: "Grades 11 & 12 · Arts & Commerce",
    focus:
      "Structured Arts and Commerce curriculum preparing students for university pathways, accounting, humanities, and civic responsibility.",
    highlights: [
      "Dedicated Arts & Commerce streams",
      "Analytical writing & reading support",
      "Steady mentorship ahead of board exams",
    ],
    image: "/images/sports-ground.jpg",
    alt: "School campus and sports field",
  },
];

export default function AcademicsPage() {
  const { settings } = readStore();

  return (
    <div>
      <PageHero
        eyebrow={`Session ${settings.academicYear} · Gujarati Medium`}
        title="Academics & Learning Pathways"
        subtitle="Structured programs from Primary through Higher Secondary Science, Arts, and Commerce."
        image="/images/classroom.jpg"
        alt="Bright sunlit classroom at Ashish Vidhyalay"
        currentLabel="Academics"
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          {STAGES.map((stage, idx) => (
            <article
              key={stage.name}
              id={stage.id}
              className="grid scroll-mt-24 grid-cols-1 gap-8 overflow-hidden rounded-[22px] border border-[#DCE2E2] bg-[#FAF8F5] shadow-sm lg:grid-cols-12 lg:items-center"
            >
              <div
                className={`overflow-hidden bg-[#ECEFEF] lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={stage.image}
                  alt={stage.alt}
                  width={900}
                  height={560}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#A31F19]">
                  {stage.grades}
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[#1F4E4F]">
                  {stage.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4F5B5B] sm:text-base">
                  {stage.focus}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#232323]">
                  {stage.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4E4F]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="bg-white px-2 pb-2 sm:px-3 sm:pb-3">
        <section className="rounded-[20px] bg-[#183D3E] text-white shadow-md sm:rounded-[28px]">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Interested in admission for {settings.academicYear}?
              </h2>
              <p className="mt-1 text-sm text-white/85">
                Submit an inquiry online and receive a tracking code for status updates.
              </p>
            </div>
            <Link
              href="/admissions"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#F2C349] px-7 text-sm font-bold text-[#141414] transition-colors hover:bg-white"
            >
              Apply for Admission
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
