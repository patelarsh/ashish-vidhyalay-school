import Link from "next/link";
import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";

export const dynamic = "force-dynamic";

export default function OurStoryPage() {
  const { settings } = readStore();

  return (
    <div>
      <PageHero
        eyebrow="Who We Are · Legacy"
        title="Our Founding Story"
        subtitle="How Ashish Vidhyalay grew from a rented room in Kesharpura into a full rural campus serving Idar, Vadali, and Himmatnagar talukas."
        image="/images/sports-ground.jpg"
        alt="Ashish Vidhyalay campus and open playground"
        currentLabel="Our Founding Story"
      />

      <section className="bg-[#FAF8F5] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <article className="rounded-[24px] border border-[#DCE2E2] bg-white p-7 shadow-sm sm:p-12 lg:p-14">
            <div className="max-w-[65ch]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A31F19]">
                Established 1983 · Kesharpura
              </p>
              <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-[#183D3E] sm:text-4xl">
                From a Rented Room to a Full Rural Campus
              </h2>

              <div className="mt-6 space-y-5 text-[16px] leading-[1.8] text-[#2B3535]">
                <p>
                  Kesharpura and the surrounding villages are rooted in agriculture. Because families depended on farming and agricultural labour, sending children away to cities for higher education was financially out of reach for most households.
                </p>
                <p>
                  A local teacher first opened a school in a rented building, though it lacked adequate facilities and a permanent campus. Recognizing this urgent need, <strong>Dr. Abdul Raheman Rajpura</strong> stepped forward and contributed his ancestral land and personal funds to build a permanent school campus with modern facilities.
                </p>
                <p>
                  Through his dedication, Primary, Secondary, and Higher Secondary education across both <strong>General (Arts &amp; Commerce)</strong> and <strong>Science</strong> streams became accessible on a single campus. Girls&apos; education is given strong priority, and today <strong>50% of the student strength consists of girls</strong> studying with honors.
                </p>
              </div>
            </div>

            {/* Clean Editorial Hairline Metric Strip (no nested boxes) */}
            <dl className="mt-10 grid grid-cols-1 divide-y divide-[#E5E8E8] border-y border-[#E5E8E8] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-5 sm:pr-6">
                <dt className="text-3xl font-bold text-[#183D3E] tabular-nums">50%</dt>
                <dd className="mt-1.5 text-xs font-medium leading-relaxed text-[#4F5B5B]">
                  Girls&apos; student strength, prioritized for rural higher education
                </dd>
              </div>
              <div className="py-5 sm:px-6">
                <dt className="text-3xl font-bold text-[#A31F19] tabular-nums">4 Buses</dt>
                <dd className="mt-1.5 text-xs font-medium leading-relaxed text-[#4F5B5B]">
                  Connecting villages across Idar, Vadali &amp; Himmatnagar talukas
                </dd>
              </div>
              <div className="py-5 sm:pl-6">
                <dt className="text-3xl font-bold text-[#183D3E]">FCRA</dt>
                <dd className="mt-1.5 text-xs font-medium leading-relaxed text-[#4F5B5B]">
                  Trust approved by Govt. of India to receive overseas support
                </dd>
              </div>
            </dl>

            {/* Spacious 2x2 Real Campus Photo Grid with Short Captions */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {[
                {
                  src: "/images/science-rocket-activity.jpg",
                  alt: "Hands-on water rocket science activity at Ashish Vidhyalay",
                  caption: "Hands-on science activity on campus",
                  pos: "object-center",
                },
                {
                  src: "/images/maths-science-hall.jpg",
                  alt: "Maths and Science lab hall with telescope and solar system chart at Ashish Vidhyalay",
                  caption: "Maths & Science lab hall",
                  pos: "object-center",
                },
                {
                  src: "/images/school-buses.jpg",
                  alt: "Ashish Vidhyalay school bus fleet",
                  caption: "School bus fleet serving nearby villages",
                  pos: "object-center",
                },
                {
                  src: "/images/science-lab.jpg?v=2",
                  alt: "Ashish Vidhyalay science laboratory",
                  caption: "Chemistry & practical laboratory",
                  pos: "object-center",
                },
              ].map((photo) => (
                <figure key={photo.src} className="overflow-hidden rounded-[16px] bg-[#FAF8F5]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={640}
                    height={420}
                    loading="lazy"
                    className={`aspect-[16/10] w-full object-cover ${photo.pos}`}
                  />
                  <figcaption className="px-1 pt-2 text-xs font-medium text-[#5A6565]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-10 max-w-[65ch] space-y-5 text-[15.5px] leading-[1.8] text-[#2B3535]">
              <p>
                Our school library was constructed with the generous support of overseas benefactors, and our four school buses bring children daily from surrounding villages across <strong>Idar, Vadali, and Himmatnagar talukas</strong>. To meet growing demand from nearby villages, the school aims to expand its bus transport fleet and continue upgrading laboratories, smart boards, library resources, and computer facilities.
              </p>
              <p className="rounded-xl bg-[#F0F6F6] p-5 text-sm leading-relaxed text-[#183D3E]">
                <strong>FCRA Approved Trust:</strong> Shree Unnati Education Trust holds an official FCRA certificate approved by the Government of India, enabling {settings.schoolName} to receive financial aid and donations from abroad.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#183D3E] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#A31F19]"
              >
                Apply for Admission
              </Link>
              <Link
                href="/welcome"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#183D3E]/30 px-6 text-sm font-semibold text-[#183D3E] transition-colors hover:border-[#183D3E] hover:bg-[#F0F6F6]"
              >
                Welcome Address
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#DCE2E2] px-6 text-sm font-semibold text-[#232323] transition-colors hover:bg-[#FAF8F5]"
              >
                About Our School
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
