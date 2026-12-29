import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";

export const dynamic = "force-dynamic";

const MISSION_PILLARS = [
  "Pursuit of excellence in academics, games and sports, co-curricular activities, and human values.",
  "Development of personality, instilling self-reliance, courage, self-confidence, and self-esteem.",
  "Nurturing physically, mentally, and spiritually balanced citizens with a deep sense of patriotism.",
  "Encouraging a lifelong desire for learning alongside independent thinking, critical analysis, and intellectual humility.",
  "Helping students live with clarity of thought, harmony in nature, and appreciation for freedom and beauty.",
  "Inculcating the best of Indian culture and tradition to shape disciplined, responsible citizens dedicated to serving humanity.",
];

const TRUST_MEMBERS = [
  { sr: 1, name: "Dodiya Gulamhaider", relation: "Nurbhai", designation: "Secretary" },
  { sr: 2, name: "Matadar Hafizbhai", relation: "Hanifbhai", designation: "Treasurer" },
  { sr: 3, name: "Khanusiya Salmaben", relation: "Mehbubbhai", designation: "Trustee" },
  { sr: 4, name: "Kaku Salimbhai", relation: "Hanifbhai", designation: "Trustee" },
  { sr: 5, name: "Rajpura Ibrahimbhai", relation: "Nashirbhai", designation: "Trustee" },
  { sr: 6, name: "Tambadiya Ganibhai", relation: "Nashirbhai", designation: "Trustee" },
  { sr: 7, name: "Dantreliya MohammadYasin", relation: "Usmanbhai", designation: "Trustee" },
  { sr: 8, name: "Rajpura MahammadRafik", relation: "Valibhai", designation: "Trustee" },
  { sr: 9, name: "Dantroliya Arifbhai", relation: "Usmanbhai", designation: "Trustee" },
];

export default function AboutPage() {
  const { settings } = readStore();

  return (
    <div>
      <PageHero
        eyebrow="Who We Are · Est. 1983"
        title={`About ${settings.schoolName}`}
        subtitle="Managed by Shri Unnati Education Trust in Kesharpura, nurturing Creativity, Collaboration, and Confidence."
        image="/images/hero-campus.jpg"
        alt="Ashish Vidhyalay campus courtyard"
        currentLabel="Who We Are"
      />

      {/* Heritage Narrative */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
              Our Heritage
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1F4E4F] sm:text-4xl">
              Four Decades of Commitment to Kesharpura &amp; Idar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4F5B5B]">
              {settings.aboutSummary}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4F5B5B]">
              Founded with Dr. Abdul Raheman&apos;s contribution of ancestral land and funds so rural families could access primary, secondary, and higher secondary education on a single campus, Ashish Vidhyalay places strong emphasis on girls&apos; education, with 50% of students being girls.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="border border-[#DCE2E2] bg-[#FAF8F5] p-6">
                <h3 className="text-lg font-bold text-[#1F4E4F]">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5B5B]">
                  To provide opportunities to create global citizens and leaders of tomorrow through traditional values of love, empathy, discipline, and respect, while training the skills required for successful interaction with others.
                </p>
              </div>
              <div className="border border-[#DCE2E2] bg-[#FAF8F5] p-6">
                <h3 className="text-lg font-bold text-[#1F4E4F]">Our Philosophy</h3>
                <p className="mt-2 text-sm font-semibold text-[#A31F19]">
                  &ldquo;Rooted to culture and committed to success.&rdquo;
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5B5B]">
                  We believe a happy child is a successful one, providing a welcoming, safe, and supportive environment where everyone is equal and every achievement is celebrated.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[#DCE2E2] bg-[#FAF8F5]">
              <img
                src="/images/classroom.jpg"
                alt="Sunlit classroom at Ashish Vidhyalay"
                width={800}
                height={500}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4 bg-[#1F4E4F] p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F4D6D4]">
                Managing Trust
              </p>
              <p className="mt-1 text-2xl font-bold">
                Shree Unnati Education Trust
              </p>
              <p className="mt-1 text-xs text-white/80">
                {settings.address}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Pillars */}
      <section className="border-t border-[#DCE2E2] bg-[#F0F6F6]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
              Our Mission
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1F4E4F] sm:text-4xl">
              What Guides Every Classroom
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MISSION_PILLARS.map((pillar, idx) => (
              <li
                key={pillar}
                className="border border-[#DCE2E2] bg-white p-6"
              >
                <span className="text-xs font-bold tracking-[0.12em] text-[#A31F19]">
                  0{idx + 1}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-[#232323]">
                  {pillar}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <Link
              href="/welcome"
              className="inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[#1F4E4F] pb-1 text-sm font-semibold text-[#1F4E4F] transition-colors hover:border-[#A31F19] hover:text-[#A31F19]"
            >
              Read Welcome Address
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Leadership Section: Founder & Principal */}
      <section className="border-t border-[#DCE2E2] bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
              Leadership &amp; Legacy
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1F4E4F] sm:text-4xl">
              Founder &amp; Principal
            </h2>
          </div>

          <article className="grid grid-cols-1 gap-8 border border-[#DCE2E2] bg-white p-6 sm:p-8 md:grid-cols-12 md:items-center">
            <div className="mx-auto w-full max-w-[260px] md:col-span-4 md:max-w-none">
              <div className="border border-[#1F4E4F]/20 bg-white p-2">
                <img
                  src="/images/dr-abdul-raheman.webp"
                  alt="Dr. Abdul Raheman, Founder of Ashish Vidhyalay"
                  width={460}
                  height={590}
                  className="block h-auto w-full object-contain"
                />
              </div>
            </div>
            <div className="md:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A31F19]">
                Founder · Est. 1983
              </p>
              <h3 className="mt-1 text-3xl font-bold text-[#1F4E4F]">
                Dr. Abdul Raheman
              </h3>
              <blockquote className="mt-4 border-l-2 border-[#A31F19] pl-5 text-lg leading-relaxed text-[#232323] sm:text-xl">
                True education builds strong character alongside academic knowledge. When a student learns with discipline, humility, and steady effort, they gain the confidence to lift both their family and their community.
              </blockquote>
              <p className="mt-5 text-sm font-medium text-[#1F4E4F]">
                Learn with Purpose · Grow with Respect · Lead with Confidence
              </p>
            </div>
          </article>

          <article className="grid grid-cols-1 gap-8 bg-[#1F4E4F] p-6 text-white sm:p-8 md:grid-cols-12 md:items-center">
            <div className="mx-auto w-full max-w-[260px] md:col-span-4 md:max-w-none">
              <div className="flex items-end justify-center overflow-hidden bg-white px-2 pt-3">
                <img
                  src="/images/zulfikarali-rajpura.webp"
                  alt={`${settings.principalName}, Principal of ${settings.schoolName}`}
                  width={460}
                  height={575}
                  className="h-auto w-full object-contain object-bottom"
                />
              </div>
            </div>
            <div className="md:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F4D6D4]">
                Message from the Principal
              </p>
              <h3 className="mt-1 text-3xl font-bold text-white">
                {settings.principalName}
              </h3>
              <p className="mt-0.5 text-xs text-white/80">{settings.principalTitle}</p>
              <blockquote className="mt-5 border-l-2 border-[#F4D6D4] pl-5 text-base leading-relaxed text-white/95">
                {settings.principalMessage}
              </blockquote>
              <div className="mt-6">
                <Link
                  href="/admissions"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#A31F19] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#871712]"
                >
                  Apply for Admission
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Shree Unnati Education Trust Members */}
      <section className="border-t border-[#DCE2E2] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
              Governance
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1F4E4F] sm:text-4xl">
              Shree Unnati Education Trust
            </h2>
            <p className="mt-2 text-sm text-[#4F5B5B]">
              Present members overseeing Ashish Vidhyalay, Kesharpura.
            </p>
          </div>

          {/* Mobile stacked cards — zero horizontal scrolling */}
          <ul className="mt-8 space-y-3 md:hidden">
            {TRUST_MEMBERS.map((member) => (
              <li
                key={member.sr}
                className="flex items-start justify-between gap-3 border border-[#DCE2E2] bg-[#FAF8F5] p-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#1F4E4F]">
                    {member.sr}. {member.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5A6565]">
                    S/O · D/O: {member.relation}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-[3px] px-2 py-0.5 text-xs font-semibold ${
                    member.designation === "Trustee"
                      ? "bg-[#F0F6F6] text-[#1F4E4F]"
                      : "bg-[#FCF5F5] text-[#A31F19]"
                  }`}
                >
                  {member.designation}
                </span>
              </li>
            ))}
          </ul>

          {/* Desktop table */}
          <div className="mt-8 hidden overflow-x-auto border border-[#DCE2E2] md:block">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#1F4E4F] text-white">
                  <th scope="col" className="px-4 py-3 font-semibold">Sr. No.</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Name of Member</th>
                  <th scope="col" className="px-4 py-3 font-semibold">S/O · D/O</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Designation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E8E8]">
                {TRUST_MEMBERS.map((member) => (
                  <tr key={member.sr} className="hover:bg-[#F0F6F6]">
                    <td className="px-4 py-3 font-medium text-[#4F5B5B]">{member.sr}</td>
                    <td className="px-4 py-3 font-semibold text-[#232323]">{member.name}</td>
                    <td className="px-4 py-3 text-[#4F5B5B]">{member.relation}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-[3px] px-2 py-0.5 text-xs font-semibold ${
                          member.designation === "Trustee"
                            ? "bg-[#F0F6F6] text-[#1F4E4F]"
                            : "bg-[#FCF5F5] text-[#A31F19]"
                        }`}
                      >
                        {member.designation}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
