import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";

export const dynamic = "force-dynamic";

const METHODOLOGY = [
  {
    title: "Project & Lab Learning",
    desc: "Hands-on experiments, working science models, and guided practical activities that turn textbook concepts into lasting understanding.",
    image: "/images/science-rocket-activity.jpg",
    alt: "Hands-on water rocket science activity at Ashish Vidhyalay",
  },
  {
    title: "Bal-Vatika Early Years",
    desc: "Child-centered pre-primary learning with colorful classrooms, outdoor swings, foundational literacy, and joyful motor-skill activities.",
    image: "/images/bal-vatika.jpg?v=2",
    alt: "Ashish Bal-Vatika colorful indoor classroom",
  },
  {
    title: "Maths & Science Discovery",
    desc: "Dedicated models, anatomy displays, solar system charts, and astronomy telescope tools supporting curiosity beyond the blackboard.",
    image: "/images/maths-science-hall.jpg",
    alt: "Maths and Science discovery hall at Ashish Vidhyalay",
  },
  {
    title: "Chemistry & Practicals",
    desc: "Supervised laboratory benches where Secondary and Higher Secondary students practice real experimental procedures and observation.",
    image: "/images/science-lab.jpg?v=2",
    alt: "Chemistry and Science laboratory at Ashish Vidhyalay",
  },
];

const STAGES = [
  {
    id: "primary",
    name: "Primary Wing",
    grades: "GSEB · Private (Self-Financed) · Bal-Vatika to Std 8",
    focus:
      "Strong foundations in Gujarati reading, writing, numeracy, environmental awareness, and structured classroom habits in a caring, disciplined environment.",
    highlights: [
      "Private (self-financed) section from Bal-Vatika to Std 8",
      "Guided literacy, numeracy & core mathematics",
      "Creative expression, outdoor play & morning assemblies",
    ],
    image: "/images/bal-vatika-playground.jpg",
    alt: "Ashish Bal-Vatika outdoor swings and playground",
  },
  {
    id: "secondary",
    name: "Secondary Wing",
    grades: "GSEB · Government (Grant-in-Aid) · Std 9 & 10",
    focus:
      "Subject-specialist instruction linking concepts to practical observation, periodic evaluations, and steady GSEB Std 10 Board exam readiness.",
    highlights: [
      "Government (grant-in-aid) section for Std 9 & 10",
      "Periodic tests, paper practice & individual feedback",
      "Library reading habits & introduction to lab practicals",
    ],
    image: "/images/hero-campus.jpg?v=2",
    alt: "Students studying on the campus lawn at Ashish Vidhyalay",
  },
  {
    id: "science",
    name: "Higher Secondary: Science",
    grades: "GSEB · Government (Grant-in-Aid) · Std 11 & 12 Science",
    focus:
      "Focused study in Physics, Chemistry, Biology, and Mathematics supported by dedicated laboratory work, practice papers, and systematic assessments.",
    highlights: [
      "Government (grant-in-aid) Science stream",
      "Physics, Chemistry, Biology & Mathematics",
      "Supervised lab benches & practical examination prep",
    ],
    image: "/images/science-lab.jpg?v=2",
    alt: "Ashish Vidhyalay science laboratory",
  },
  {
    id: "arts-commerce",
    name: "Higher Secondary: Arts & Commerce",
    grades: "GSEB · Government (Grant-in-Aid) · Std 11 & 12 General",
    focus:
      "Structured Arts and Commerce curriculum preparing students for university pathways, accounting, humanities, and responsible citizenship.",
    highlights: [
      "Government (grant-in-aid) Arts & Commerce streams",
      "Analytical writing, accounting & reading support",
      "Steady mentorship ahead of GSEB Std 12 Board exams",
    ],
    image: "/images/sports-ground.jpg",
    alt: "Ashish Vidhyalay campus and open playground",
  },
];

export default function AcademicsPage() {
  const { settings } = readStore();

  return (
    <div>
      <PageHero
        eyebrow={`GSEB · Session ${settings.academicYear} · Gujarati Medium`}
        title="Learning at Ashish Vidhyalay"
        subtitle="Balancing strong academic fundamentals with hands-on practical learning, character building, and board exam readiness from Bal-Vatika through Std 12."
        image="/images/maths-science-hall.jpg"
        alt="Maths and Science discovery hall at Ashish Vidhyalay"
        currentLabel="Learning"
      />

      {/* Quick Wing Jump Navigation */}
      <section className="border-b border-[#E5E8E8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2.5 px-4 py-5 sm:px-6 lg:px-8">
          {[
            { label: "Methodology", href: "#methodology" },
            { label: "Bal-Vatika & Primary", href: "#primary" },
            { label: "Secondary (Std 9-10)", href: "#secondary" },
            { label: "Science Stream", href: "#science" },
            { label: "Arts & Commerce", href: "#arts-commerce" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[38px] items-center rounded-full border border-[#DCE2E2] bg-[#FAF8F5] px-4 text-xs font-semibold text-[#183D3E] transition-colors hover:border-[#183D3E] hover:bg-[#183D3E] hover:text-[#F2C349]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </section>

      {/* Learning Methodology 4-Card Showcase (inspired by reference) */}
      <section id="methodology" className="scroll-mt-24 bg-[#FAF8F5] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A31F19]">
              How We Teach
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#183D3E] sm:text-4xl">
              Practical, Structured &amp; Student-Centered
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4F5B5B] sm:text-base">
              Across every standard, our educators blend GSEB curriculum mastery with real-world activities, laboratory observation, reading habits, and steady mentorship.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY.map((item) => (
              <article
                key={item.title}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#DCE2E2] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEFEF]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={560}
                    height={350}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold leading-snug text-[#183D3E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4F5B5B]">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Wings — Alternating Editorial Rows */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A31F19]">
              Academic Pathways
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#183D3E] sm:text-4xl">
              Programs From Bal-Vatika to Std 12
            </h2>
            <p className="mt-2 text-sm text-[#4F5B5B]">
              <strong>Bal-Vatika to Std 8</strong> operate as a <strong>Private (Self-Financed)</strong> section, while <strong>Std 9 to Std 12</strong> (Science, Arts &amp; Commerce) are <strong>Government (Grant-in-Aid)</strong> sections.
            </p>
          </div>

          {STAGES.map((stage, idx) => (
            <article
              key={stage.name}
              id={stage.id}
              className="grid scroll-mt-24 grid-cols-1 overflow-hidden rounded-[22px] border border-[#DCE2E2] bg-[#FAF8F5] lg:grid-cols-12 lg:items-center"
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
              <div className="p-6 sm:p-9 lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#A31F19]">
                  {stage.grades}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#183D3E] sm:text-3xl">
                  {stage.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4F5B5B] sm:text-base">
                  {stage.focus}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#2B3535]">
                  {stage.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#183D3E]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom Student & Admission Action Strip */}
      <div className="bg-white px-2 pb-2 sm:px-3 sm:pb-3">
        <section className="rounded-[20px] bg-[#183D3E] text-white sm:rounded-[28px]">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Admissions Open for {settings.academicYear}
              </h2>
              <p className="mt-1.5 text-sm text-white/85">
                Explore old exam papers, check results, or submit your online admission form.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-full bg-[#F2C349] px-7 text-sm font-bold text-[#141414] transition-colors hover:bg-white"
              >
                Apply for Admission
              </Link>
              <Link
                href="/papers"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Old Exam Papers
              </Link>
              <Link
                href="/results"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Exam Results
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
