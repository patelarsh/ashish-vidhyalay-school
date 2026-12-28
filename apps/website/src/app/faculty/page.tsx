import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";
import type { FacultyMember } from "@school-os/shared-types";

export const dynamic = "force-dynamic";

const DEPARTMENT_ORDER = ["Science", "Arts & Commerce", "Secondary"];

const DEPARTMENT_META: Record<string, { eyebrow: string; title: string; subtitle: string }> = {
  Science: {
    eyebrow: "Higher Secondary",
    title: "Science Department",
    subtitle: "Biology, Mathematics, Chemistry, and Physics educators.",
  },
  "Arts & Commerce": {
    eyebrow: "Higher Secondary",
    title: "Arts & Commerce Department",
    subtitle: "Dedicated subject faculty guiding Commerce and Humanities streams.",
  },
  Secondary: {
    eyebrow: "High School",
    title: "Secondary Department",
    subtitle: "Core subject teachers and physical education mentorship.",
  },
};

const PHOTO_FALLBACK_BY_NAME: Record<string, string> = {
  "zulfikarali m. rajpura": "/images/zulfikarali-rajpura.webp",
  "hardik a. chauhan": "/images/faculty/hardik-chauhan.jpg",
  "keyur j. patel": "/images/faculty/keyur-patel.jpg",
  "rahul v. upadhyay": "/images/faculty/rahul-upadhyay.jpg",
  "smit b. soni": "/images/faculty/smit-soni.jpg",
  "ahsan s. aglodiya": "/images/faculty/ahsan-aglodiya.png",
  "najar f. dodiya": "/images/faculty/najar-dodiya.jpg",
  "sayma m. matadar": "/images/faculty/sayma-matadar.jpg",
  "shokat i. rajpura": "/images/faculty/shokat-rajpura.jpg",
  "manjur m. masiya": "/images/faculty/manjur-masiya.png",
  "jigisha v. patel": "/images/faculty/jigisha-patel.png",
  "rita m. patel": "/images/faculty/rita-patel.jpg",
};

function getInitials(name: string): string {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("") || "AV"
  );
}

function getPhotoUrl(member: FacultyMember): string | undefined {
  if (member.photoUrl) return member.photoUrl;
  return PHOTO_FALLBACK_BY_NAME[member.name.toLowerCase().trim()];
}

export default function FacultyPage() {
  const store = readStore();
  const faculty = [...store.faculty]
    .filter((f) => f.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const principal = faculty.find(
    (f) =>
      f.designation.toLowerCase() === "principal" ||
      f.department.toLowerCase() === "leadership"
  );

  const teachingStaff = faculty.filter((f) => f.id !== principal?.id);

  const grouped = new Map<string, FacultyMember[]>();
  for (const member of teachingStaff) {
    const key = member.department || "Other";
    const list = grouped.get(key) || [];
    list.push(member);
    grouped.set(key, list);
  }

  const orderedDepartments = [
    ...DEPARTMENT_ORDER.filter((dept) => grouped.has(dept)),
    ...[...grouped.keys()].filter((dept) => !DEPARTMENT_ORDER.includes(dept)),
  ];

  return (
    <div>
      <PageHero
        eyebrow="Our Educators"
        title="Leadership & Faculty Directory"
        subtitle="Dedicated teachers and administrators guiding students across Primary, Secondary, and Higher Secondary streams."
        image="/images/library.jpg"
        alt="School library reading hall"
        currentLabel="Faculty"
      />

      {/* Featured Principal Band */}
      {principal && (
        <section className="border-b border-[#DCE2E2] bg-[#F0F6F6] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <article className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 overflow-hidden border border-[#1F4E4F]/15 bg-white shadow-sm md:grid-cols-12">
              <div className="relative flex items-end justify-center overflow-hidden bg-white md:col-span-5 md:border-r md:border-[#ECEFEF]">
                <img
                  src="/images/ashish-vidhyalay-logo.png"
                  alt=""
                  aria-hidden="true"
                  width={44}
                  height={44}
                  className="pointer-events-none absolute right-4 top-4 z-10 h-11 w-11 object-contain opacity-90"
                />
                <img
                  src={getPhotoUrl(principal) || "/images/zulfikarali-rajpura.webp"}
                  alt={`${principal.name}, ${principal.designation}`}
                  width={460}
                  height={575}
                  className="block aspect-[4/5] w-full object-cover object-top"
                />
              </div>

              <div className="px-6 pb-8 md:col-span-7 md:py-10 md:pr-10 md:pl-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
                  Principal · Leadership
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4E4F] sm:text-4xl">
                  {principal.name}
                </h2>
                <p className="mt-2 text-sm font-medium text-[#5A6565]">
                  {principal.qualification}
                </p>
                <p className="mt-5 max-w-[52ch] border-l-2 border-[#A31F19] pl-4 text-[16px] leading-[1.7] text-[#232323]">
                  {principal.bio}
                </p>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Department Studio Portrait Grids */}
      <section className="bg-[#FAF8F5] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {teachingStaff.length === 0 ? (
            <div className="border border-[#DCE2E2] bg-white p-8 text-sm text-[#4F5B5B]">
              No faculty profiles are published yet. Add verified profiles from the Admin Panel.
            </div>
          ) : (
            orderedDepartments.map((dept) => {
              const members = grouped.get(dept) || [];
              const meta = DEPARTMENT_META[dept] || {
                eyebrow: "Department",
                title: dept,
                subtitle: "",
              };

              return (
                <div key={dept}>
                  <div className="mb-8 flex flex-col gap-1 border-b border-[#DCE2E2] pb-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
                        {meta.eyebrow}
                      </p>
                      <h2 className="mt-1 text-2xl font-bold text-[#1F4E4F] sm:text-3xl">
                        {meta.title}
                      </h2>
                    </div>
                    {meta.subtitle && (
                      <p className="text-sm text-[#5A6565]">{meta.subtitle}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {members.map((member) => {
                      const photo = getPhotoUrl(member);

                      return (
                        <article
                          key={member.id}
                          className="group flex flex-col overflow-hidden border border-[#DCE2E2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                        >
                          {/* Full-bleed edge-to-edge clean portrait frame with school crest badge */}
                          <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
                            <img
                              src="/images/ashish-vidhyalay-logo.png"
                              alt=""
                              aria-hidden="true"
                              width={36}
                              height={36}
                              className="pointer-events-none absolute right-3 top-3 z-10 h-9 w-9 object-contain opacity-90"
                            />
                            {photo ? (
                              <img
                                src={photo}
                                alt={`${member.name}, ${member.designation}`}
                                width={400}
                                height={500}
                                loading="lazy"
                                className={`block h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] ${
                                  member.name.toLowerCase().includes("sayma") ||
                                  member.name.toLowerCase().includes("najar")
                                    ? "brightness-[1.06] contrast-[1.04]"
                                    : "brightness-[1.02] contrast-[1.02]"
                                }`}
                              />
                            ) : (
                              <div className="flex h-full w-full flex-col items-center justify-center pb-4">
                                <span
                                  className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#1F4E4F]/20 bg-[#F0F6F6] text-3xl font-bold tracking-wider text-[#1F4E4F]"
                                  aria-hidden="true"
                                >
                                  {getInitials(member.name)}
                                </span>
                                <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B7676]">
                                  Photo Pending
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Crisp crimson divider + solid slate-teal nameplate */}
                          <div className="h-[3px] w-full bg-[#A31F19]" aria-hidden="true" />
                          <div className="flex flex-1 flex-col bg-[#1F4E4F] px-5 py-4 text-white">
                            <h3 className="text-[16.5px] font-bold leading-snug text-white">
                              {member.name}
                            </h3>
                            <p className="mt-0.5 text-xs font-medium text-[#F4D6D4]">
                              {member.designation}
                            </p>
                            <p className="mt-auto pt-3 text-xs text-white/75">
                              {member.qualification}
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
