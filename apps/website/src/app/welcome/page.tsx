import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { readStore } from "@/lib/store";
import { PageHero } from "@/components/PageHero";

export const dynamic = "force-dynamic";

export default function WelcomeAddressPage() {
  const { settings } = readStore();

  return (
    <div>
      <PageHero
        eyebrow="Who We Are · Welcome Address"
        title={`Welcome to ${settings.schoolName}`}
        subtitle="A message to parents and families considering Ashish Vidhyalay, Kesharpura for their child's education."
        image="/images/hero-campus.jpg"
        alt="Ashish Vidhyalay campus courtyard"
        currentLabel="Welcome Address"
      />

      <section className="bg-[#FAF8F5] py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <article className="rounded-[24px] border border-[#DCE2E2] bg-white p-7 sm:p-12 lg:p-14">
            <div className="flex flex-col items-start gap-5 border-b border-[#E5E8E8] pb-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
                  Welcome Address
                </p>
                <h2 className="mt-1.5 text-3xl font-bold text-[#1F4E4F] sm:text-4xl">
                  Welcome to AVK
                </h2>
              </div>
              <img
                src="/images/ashish-vidhyalay-logo.png"
                alt={`${settings.schoolName} crest`}
                width={84}
                height={84}
                className="h-20 w-20 shrink-0 object-contain"
              />
            </div>

            <div className="mt-8 space-y-5 max-w-[65ch] text-[16px] leading-[1.8] text-[#2B3535]">
              <p className="font-medium text-[#1F4E4F]">Dear Parent,</p>

              <p>
                Thank you for considering Ashish Vidhyalay for your child&apos;s education. We understand how important this decision is for you as a parent when you look for the best way to open new doors and windows to your child&apos;s world.
              </p>

              <p>
                AVK promises to provide the best educational experience with an emphasis on stimulating the all-round development of children in a fun, loving, and active learning environment. At AVK, our caring teachers nurture and support every child&apos;s natural love for learning at their own pace and inspire them to play, discover, learn, and understand with wonder and confidence.
              </p>

              <p>
                At AVK, each child will feel safe, secure, respected, and loved in a &ldquo;home away from home&rdquo; environment. In such an environment, children become confident, creative, calm, purposeful, independent, and above all happy. We want our children to love coming to school.
              </p>

              <p>
                We invite you to visit our school. Our team of dedicated and friendly staff will help you every step of the way and will be glad to answer any concerns or questions you may have.
              </p>

              <p>
                We look forward to welcoming you at our school and sharing our passion for giving our precious children the best education in their golden years of learning.
              </p>

              <div className="pt-4">
                <p className="text-sm text-[#4F5B5B]">Very sincerely,</p>
                <p className="mt-1 text-lg font-bold text-[#1F4E4F]">AVK Team</p>
                <p className="text-xs font-medium text-[#5A6565]">
                  Ashish Vidhyalay, Kesharpura · Est. 1983
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#E5E8E8] pt-8 sm:grid-cols-2">
              <div className="flex items-start gap-3 text-sm text-[#4F5B5B]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#4F5B5B]">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="font-medium text-[#1F4E4F] hover:text-[#A31F19]"
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/admissions"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#183D3E] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#A31F19]"
              >
                Apply for Admission
              </Link>
              <Link
                href="/our-story"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#183D3E]/30 px-6 text-sm font-semibold text-[#183D3E] transition-colors hover:border-[#183D3E] hover:bg-[#F0F6F6]"
              >
                Our Founding Story
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#DCE2E2] px-6 text-sm font-semibold text-[#232323] transition-colors hover:bg-[#FAF8F5]"
              >
                Plan a Campus Visit
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
