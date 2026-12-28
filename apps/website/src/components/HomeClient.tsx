"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import type {
  EventItem,
  HeroSlide,
  NoticeItem,
  SchoolSettings,
  TransportRoutePublic,
} from "@school-os/shared-types";
import { useLocale } from "@/components/LocaleProvider";
import { HOME_I18N } from "@/lib/home-i18n";
import { getEventImage, getNoticeImage } from "@/lib/stories";

interface HomeClientProps {
  settings: SchoolSettings;
  slides: HeroSlide[];
  notices: NoticeItem[];
  events: EventItem[];
  routes: TransportRoutePublic[];
}

const HERO_IMAGES = [
  { src: "/images/school-buses.jpg", alt: "Ashish Vidhyalay Kesharpura school bus fleet parked on campus" },
  { src: "/images/bal-vatika.jpg", alt: "Ashish Bal-Vatika playground with swings and slides at Ashish Vidhyalay" },
  { src: "/images/hero-campus.jpg", alt: "Ashish Vidhyalay campus courtyard in morning light" },
  { src: "/images/classroom.jpg", alt: "Bright sunlit classroom at Ashish Vidhyalay" },
  { src: "/images/library.jpg", alt: "Quiet school library reading hall" },
];

const SCHOOL_LIFE_CARDS = [
  {
    title: "Classrooms",
    text: "Sunlit spaces designed for daily learning and active participation.",
    image: "/images/classroom.jpg",
    href: "/campus",
  },
  {
    title: "Sports",
    text: "Combining physical development with focus, discipline, and teamwork.",
    image: "/images/sports-ground.jpg",
    href: "/campus",
  },
  {
    title: "Science Labs",
    text: "Hands-on experimentation supporting Secondary and Higher Secondary Science.",
    image: "/images/science-lab.jpg",
    href: "/campus",
  },
  {
    title: "Library & Reading",
    text: "Quiet study tables and stocked shelves nurturing daily reading habits.",
    image: "/images/library.jpg",
    href: "/campus",
  },
  {
    title: "Ashish Bal-Vatika",
    text: "Dedicated outdoor swings and play space for our youngest learners.",
    image: "/images/bal-vatika.jpg",
    href: "/campus",
  },
  {
    title: "School Transport",
    text: "Dedicated yellow bus fleet connecting Kesharpura and nearby areas.",
    image: "/images/school-buses.jpg",
    href: "/transport",
  },
];

const INFRA_CARDS = [
  { title: "Main Campus Courtyard", image: "/images/hero-campus.jpg", tall: false },
  { title: "Library Reading Hall", image: "/images/library.jpg", tall: true },
  { title: "Science Laboratory", image: "/images/science-lab.jpg", tall: false },
  { title: "Outdoor Sports Ground", image: "/images/sports-ground.jpg", tall: true },
  { title: "Ashish Bal-Vatika", image: "/images/bal-vatika.jpg", tall: false },
  { title: "School Bus Fleet", image: "/images/school-buses.jpg", tall: true },
  { title: "Sunlit Classrooms", image: "/images/classroom.jpg", tall: false },
];

export function HomeClient({ settings, slides, notices, events }: HomeClientProps) {
  const { locale } = useLocale();
  const h = HOME_I18N[locale];
  const activeSlides =
    slides.length > 0
      ? slides
      : HERO_IMAGES.map((img, i) => ({
          id: `fallback-${i}`,
          alt: img.alt,
          desktopImageUrl: img.src,
          mobileImageUrl: "",
          displayOrder: i + 1,
          isActive: true,
        }));
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [noticeBarIdx, setNoticeBarIdx] = useState(0);
  const [lifeOffset, setLifeOffset] = useState(0);
  const [lifePaused, setLifePaused] = useState(false);
  const [infraIdx, setInfraIdx] = useState(0);
  const [infraPaused, setInfraPaused] = useState(false);
  const [storyIdx, setStoryIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const safeHeroIdx = heroIdx % activeSlides.length;

  useEffect(() => {
    if (heroPaused || activeSlides.length <= 1) return;
    const t = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % activeSlides.length);
    }, 5000);
    return () => window.clearInterval(t);
  }, [heroPaused, activeSlides.length]);

  useEffect(() => {
    if (lifePaused) return;
    const t = window.setInterval(() => {
      setLifeOffset((prev) => (prev + 1) % Math.max(1, SCHOOL_LIFE_CARDS.length - 2));
    }, 4200);
    return () => window.clearInterval(t);
  }, [lifePaused]);

  useEffect(() => {
    if (infraPaused) return;
    const t = window.setInterval(() => {
      setInfraIdx((prev) => (prev + 1) % INFRA_CARDS.length);
    }, 3500);
    return () => window.clearInterval(t);
  }, [infraPaused]);

  const STORY_IMAGES = [
    "/images/school-buses.jpg",
    "/images/bal-vatika.jpg",
    "/images/sports-ground.jpg",
    "/images/hero-campus.jpg",
    "/images/library.jpg",
  ];

  const storyItems = [
    ...notices.map((n, i) => ({
      id: n.id,
      tag: n.category === "TRANSPORT" ? "Transport Update" : "Notice & Circular",
      title: n.title,
      date: n.publishedAt,
      image: getNoticeImage(n.id),
      href: `/notices/${n.id}`,
    })),
    ...events.map((e) => ({
      id: e.id,
      tag: "Events and Activities",
      title: e.title,
      date: e.date,
      image: getEventImage(e.id),
      href: `/events/${e.id}`,
    })),
  ];

  return (
    <div>
      {/* 1A. Mobile-Only Pure Image Hero Carousel (matches exact natural image size — zero cropping) */}
      <section
        className="relative w-full overflow-hidden bg-[#183D3E] md:hidden"
        aria-label="Mobile campus gallery slider"
      >
        {activeSlides.map((slide, idx) => {
          const active = idx === safeHeroIdx;
          const mobileSrc = slide.mobileImageUrl || slide.desktopImageUrl;
          return (
            <img
              key={`mob-${slide.id}`}
              src={mobileSrc}
              alt={slide.alt}
              width={800}
              height={600}
              fetchPriority={idx === 0 ? "high" : "auto"}
              className={`block w-full transition-opacity duration-700 ${
                active
                  ? "relative z-[1] h-auto opacity-100"
                  : "pointer-events-none absolute inset-0 h-full object-contain opacity-0"
              }`}
            />
          );
        })}

        {activeSlides.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setHeroIdx((prev) => (prev - 1 + activeSlides.length) % activeSlides.length)
              }
              className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-[2px] transition-colors hover:bg-black/75"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setHeroIdx((prev) => (prev + 1) % activeSlides.length)}
              className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-[2px] transition-colors hover:bg-black/75"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 backdrop-blur-sm"
              role="tablist"
              aria-label="Mobile hero slides"
            >
              {activeSlides.map((slide, idx) => (
                <button
                  key={`mob-dot-${slide.id}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeHeroIdx}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setHeroIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === safeHeroIdx
                      ? "w-6 bg-[#A31F19]"
                      : "w-2 bg-white/70 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* 1B. Desktop-Only Pure Image Hero Carousel (matches exact natural image size — zero cropping) */}
      <section
        className="group relative hidden w-full overflow-hidden bg-[#183D3E] md:block"
        aria-label="Campus gallery slider"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        {activeSlides.map((slide, idx) => {
          const active = idx === safeHeroIdx;
          return (
            <img
              key={slide.id}
              src={slide.desktopImageUrl}
              alt={slide.alt}
              width={1600}
              height={900}
              fetchPriority={idx === 0 ? "high" : "auto"}
              className={`block w-full transition-opacity duration-700 ${
                active
                  ? "relative z-[1] h-auto opacity-100"
                  : "pointer-events-none absolute inset-0 h-full object-contain opacity-0"
              }`}
            />
          );
        })}

        {activeSlides.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setHeroIdx((prev) => (prev - 1 + activeSlides.length) % activeSlides.length)
              }
              className="absolute left-5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-[2px] transition-colors hover:bg-black/75"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setHeroIdx((prev) => (prev + 1) % activeSlides.length)}
              className="absolute right-5 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-[2px] transition-colors hover:bg-black/75"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/55 px-3.5 py-2 backdrop-blur-sm"
              role="tablist"
              aria-label="Hero slides"
            >
              {activeSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeHeroIdx}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setHeroIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === safeHeroIdx
                      ? "w-7 bg-[#A31F19]"
                      : "w-2 bg-white/70 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Live Notice Ticker Bar (Calm, High-Contrast, Immediately Visible Below Hero) */}
      {notices.length > 0 && (
        <section
          aria-label="Latest school notices"
          className="border-b border-[#183D3E] bg-[#1F4E4F] text-white"
        >
          <div className="mx-auto flex min-h-[50px] max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:flex-nowrap sm:px-6 lg:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="shrink-0 bg-[#A31F19] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                {locale === "gu" ? "સૂચના" : locale === "hi" ? "सूचना" : "Notice"}
              </span>
              <Link
                href={
                  notices[noticeBarIdx % notices.length]?.id
                    ? `/notices/${notices[noticeBarIdx % notices.length].id}`
                    : "/notices"
                }
                className="min-w-0 truncate text-sm font-medium text-white hover:underline"
              >
                {notices[noticeBarIdx % notices.length]?.title}
                <span className="ml-2 hidden text-xs font-normal text-white/75 md:inline">
                  ({notices[noticeBarIdx % notices.length]?.publishedAt})
                </span>
              </Link>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {notices.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous notice"
                    onClick={() =>
                      setNoticeBarIdx((prev) => (prev - 1 + notices.length) % notices.length)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded border border-white/25 text-white hover:bg-white/15"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next notice"
                    onClick={() => setNoticeBarIdx((prev) => (prev + 1) % notices.length)}
                    className="flex h-7 w-7 items-center justify-center rounded border border-white/25 text-white hover:bg-white/15"
                  >
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
              <Link
                href="/notices"
                className="inline-flex items-center gap-1 border-b border-white/70 pb-0.5 text-xs font-semibold text-white hover:border-white"
              >
                {locale === "gu"
                  ? "બધી સૂચનાઓ"
                  : locale === "hi"
                    ? "सभी सूचनाएँ"
                    : "All Notices"}
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 2. Checkerboard Split #1 — Founder (Dr. Abdul Raheman) */}
      <section className="bg-[#F0F6F6] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[390px]">
              {/* Architectural offset backing plate for gallery depth */}
              <div
                className="pointer-events-none absolute -bottom-3.5 -right-3.5 hidden h-full w-full bg-[#1F4E4F] sm:block"
                aria-hidden="true"
              />
              <figure className="relative border border-[#1F4E4F]/30 bg-white p-2.5 shadow-sm">
                <img
                  src="/images/dr-abdul-raheman.webp"
                  alt="Dr. Abdul Raheman, Founder of Ashish Vidhyalay"
                  width={460}
                  height={590}
                  className="block h-auto w-full object-contain"
                />
              </figure>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#A31F19]">
              {h.founder.eyebrow}
            </p>
            <h1 className="mt-2.5 text-4xl font-bold leading-[1.08] tracking-tight text-[#1F4E4F] sm:text-[46px]">
              Dr. Abdul Raheman
            </h1>
            <p className="mt-2 text-sm font-medium text-[#4F5B5B]">
              {h.founder.role.replace(/\.$/, "")}
            </p>

            <blockquote className="mt-6 max-w-[54ch] border-l-2 border-[#A31F19] pl-5 text-[16.5px] leading-[1.7] text-[#232323] sm:text-[17.5px]">
              {h.founder.message}
            </blockquote>

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#1F4E4F]/15 pt-6 sm:grid-cols-3">
              {[
                {
                  title: locale === "gu" ? "ઉદ્દેશ્ય" : locale === "hi" ? "उद्देश्य" : "Purpose",
                  sub:
                    locale === "gu"
                      ? "મજબૂત પાયા સાથે શિક્ષણ"
                      : locale === "hi"
                        ? "मज़बूत नींव के साथ सीख"
                        : "Learn with discipline",
                },
                {
                  title: locale === "gu" ? "આદર" : locale === "hi" ? "सम्मान" : "Respect",
                  sub:
                    locale === "gu"
                      ? "નમ્રતા અને સહકાર"
                      : locale === "hi"
                        ? "विनम्रता और सहयोग"
                        : "Grow with humility",
                },
                {
                  title:
                    locale === "gu" ? "આત્મવિશ્વાસ" : locale === "hi" ? "आत्मविश्वास" : "Confidence",
                  sub:
                    locale === "gu"
                      ? "સમાજ માટે નેતૃત્વ"
                      : locale === "hi"
                        ? "समाज के लिए नेतृत्व"
                        : "Lead with character",
                },
              ].map((p) => (
                <div key={p.title}>
                  <p className="text-sm font-bold text-[#1F4E4F]">{p.title}</p>
                  <p className="mt-0.5 text-xs text-[#5A6565]">{p.sub}</p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 border-b-2 border-[#1F4E4F] pb-1 text-sm font-semibold text-[#1F4E4F] transition-colors hover:border-[#A31F19] hover:text-[#A31F19]"
            >
              {h.founder.cta}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Principal's Desk — Clean Editorial Split (Distinct from Founder Frame) */}
      <section className="bg-[#FCF5F5] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p className="text-[13px] font-medium text-[#1F4E4F]">
              {h.principal.eyebrow}
            </p>
            <h2 className="mt-2.5 text-4xl font-bold leading-[1.08] tracking-tight text-[#A31F19] sm:text-[44px]">
              {h.principal.heading}
            </h2>

            <p className="mt-6 max-w-[58ch] text-[16.5px] leading-[1.7] text-[#232323] sm:text-[17.5px]">
              {settings.principalMessage}
            </p>

            <div className="mt-8 border-t border-[#A31F19]/15 pt-5">
              <p className="text-base font-bold text-[#1F4E4F]">{settings.principalName}</p>
              <p className="mt-0.5 text-xs font-medium text-[#5A6565]">{settings.principalTitle}</p>
            </div>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 border-b-2 border-[#A31F19] pb-1 text-sm font-semibold text-[#A31F19] transition-colors hover:border-[#1F4E4F] hover:text-[#1F4E4F]"
            >
              {h.principal.cta}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <figure className="w-full max-w-[380px] border border-[#E5DADA] bg-white p-2 shadow-sm">
              <img
                src="/images/zulfikarali-rajpura.webp"
                alt={`${settings.principalName}, Principal of ${settings.schoolName}`}
                width={640}
                height={800}
                loading="lazy"
                className="block h-auto w-full object-contain"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Our Motto & Approach — Clean, Light Horizontal Statement Band */}
      <section className="border-y border-[#E5E8E8] bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="flex justify-center lg:col-span-4">
            <img
              src="/images/ashish-vidhyalay-logo.png"
              alt="Ashish Vidhyalay crest emblem"
              width={260}
              height={247}
              className="h-auto w-[220px] object-contain sm:w-[260px]"
            />
          </div>

          <div className="lg:col-span-8">
            <p className="text-[13px] font-medium text-[#A31F19]">
              {h.approach.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-[#1F4E4F] sm:text-[40px]">
              {h.approach.heading}
            </h2>
            <p className="mt-4 max-w-[60ch] text-[16px] leading-[1.7] text-[#3B4444]">
              {settings.aboutSummary}
            </p>
            <Link
              href="/academics"
              className="mt-6 inline-flex items-center gap-2 border-b-2 border-[#1F4E4F] pb-1 text-sm font-semibold text-[#1F4E4F] transition-colors hover:border-[#A31F19] hover:text-[#A31F19]"
            >
              {h.approach.cta}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4B. Clean Editorial Quote Band (Translated EN / GU / HI) */}
      <section className="relative overflow-hidden border-t border-[#E5E8E8] bg-[#FAF8F5] py-14 lg:py-20" aria-label="School motto quote">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span
            className="pointer-events-none select-none block text-7xl font-bold leading-none text-[#A31F19]/25 sm:text-8xl"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <blockquote className="-mt-6 text-2xl font-medium leading-relaxed tracking-tight text-[#1F4E4F] sm:-mt-8 sm:text-3xl">
            {locale === "gu"
              ? "“શિક્ષણ માત્ર પુસ્તકોનું જ્ઞાન નથી, પરંતુ સર્જનાત્મકતા, સહકાર અને આત્મવિશ્વાસનો દૈનિક અભ્યાસ છે.”"
              : locale === "hi"
                ? "“शिक्षा केवल पुस्तकों का ज्ञान नहीं है, बल्कि सृजनशीलता, सहयोग और आत्मविश्वास का निरंतर अभ्यास है।”"
                : "“Education is not only the mastery of books, it is the daily practice of creativity, collaboration, and confidence.”"}
          </blockquote>
          <p className="mt-5 text-sm font-semibold text-[#A31F19]">
            {locale === "gu"
              ? "આશિષ વિદ્યાલય · કેશરપુરા · સ્થાપના ૧૯૮૩"
              : locale === "hi"
                ? "आशिष विद्यालय · केशरपुरा · स्थापना 1983"
                : "Ashish Vidhyalay · Kesharpura · Est. 1983"}
          </p>
        </div>
      </section>

      {/* 5. Curriculum and Co-curricular — Elevated Asymmetric Heritage Crimson Band */}
      <section className="bg-gradient-to-br from-[#A31F19] to-[#871712] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#F7D7D5]">
                {h.curriculum.eyebrow}
              </p>
              <h2 className="mt-2.5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-[44px]">
                {h.curriculum.heading}
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-white/90">
                {h.curriculum.body}
              </p>
            </div>
            <Link
              href="/academics"
              className="inline-flex shrink-0 items-center gap-2 border-b-2 border-white/80 pb-1 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              {h.curriculum.cta}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4-column asymmetric layout: 2 tall framed photo cards + (Session block + 5 white interactive cards) */}
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Tall Photo Card 1 */}
            <Link
              href="/academics"
              className="group relative overflow-hidden bg-black ring-1 ring-white/15 lg:col-span-3"
            >
              <img
                src="/images/bal-vatika.jpg"
                alt={h.curriculum.card1Title}
                width={500}
                height={760}
                loading="lazy"
                className="h-[380px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04] lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-lg font-bold text-white">{h.curriculum.card1Title}</h3>
                <p className="mt-0.5 text-xs text-white/85">{h.curriculum.card1Sub}</p>
              </div>
            </Link>

            {/* Tall Photo Card 2 */}
            <Link
              href="/academics"
              className="group relative overflow-hidden bg-black ring-1 ring-white/15 lg:col-span-3"
            >
              <img
                src="/images/science-lab.jpg"
                alt={h.curriculum.card2Title}
                width={500}
                height={760}
                loading="lazy"
                className="h-[380px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04] lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-lg font-bold text-white">{h.curriculum.card2Title}</h3>
                <p className="mt-0.5 text-xs text-white/85">{h.curriculum.card2Sub}</p>
              </div>
            </Link>

            {/* Right 2x3 Sub-Grid: Balanced Session Title + 5 Interactive White Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              <div className="flex flex-col justify-center border-l-2 border-white/45 pl-5 py-2">
                <span className="text-[12px] font-medium text-[#F7D7D5]">
                  {locale === "gu"
                    ? "પ્રવેશ શરૂ"
                    : locale === "hi"
                      ? "प्रवेश प्रारंभ"
                      : "Admissions Open"}
                </span>
                <h3 className="mt-2 text-3xl font-bold leading-[1.12] tracking-tight text-white">
                  {h.curriculum.sessionLines[0]} {h.curriculum.sessionLines[1]}
                  <br />
                  {h.curriculum.sessionLines[2]} {h.curriculum.sessionLines[3]}
                  <br />
                  {settings.academicYear}
                </h3>
              </div>

              {h.curriculum.cards.map((card) => (
                <Link
                  key={card.title}
                  href="/admissions"
                  className="group flex min-h-[158px] flex-col items-center justify-center border-t-[3px] border-transparent bg-white p-6 text-center transition-colors hover:border-[#1F4E4F] hover:bg-[#FCF5F5]"
                >
                  <p className="text-[17px] font-bold text-[#1F4E4F] transition-colors group-hover:text-[#A31F19]">
                    {card.title}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#5A6565]">{card.sub}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 4-Up Photo-Backed Identity Strip (Verified Facts, Zero CLS, AA Contrast) */}
      <section className="bg-white py-12 lg:py-16" aria-label="School highlights">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { image: "/images/hero-campus.jpg", overlay: "bg-[#1F4E4F]/85" },
              { image: "/images/classroom.jpg", overlay: "bg-[#A31F19]/85" },
              { image: "/images/science-lab.jpg", overlay: "bg-[#163839]/88" },
              { image: "/images/library.jpg", overlay: "bg-[#7F1612]/88" },
            ].map((tile, idx) => {
              const fact = h.facts[idx];
              if (!fact) return null;
              return (
                <div
                  key={fact.value}
                  className="relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden p-7 text-center text-white"
                >
                  <img
                    src={tile.image}
                    alt=""
                    aria-hidden="true"
                    width={480}
                    height={320}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 ${tile.overlay}`}
                    aria-hidden="true"
                  />
                  <dt className="relative z-10 text-4xl font-bold tracking-tight text-white tabular-nums sm:text-[40px]">
                    {fact.value}
                  </dt>
                  <dd className="relative z-10 mt-2.5 max-w-[180px] text-xs font-medium leading-snug text-white/95">
                    {fact.label}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* 7. A Place to Grow — Deep Slate-Teal Peeking Horizontal Auto-Carousel */}
      <section
        className="overflow-hidden bg-[#1F4E4F] py-16 text-white lg:py-24"
        onMouseEnter={() => setLifePaused(true)}
        onMouseLeave={() => setLifePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-white/80">{h.life.eyebrow}</p>
              <h2 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-white sm:text-[42px]">
                {h.life.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/85">
                {h.life.body}
              </p>
              <Link
                href="/campus"
                className="mt-5 inline-block border-b border-white pb-0.5 text-sm font-semibold text-white hover:opacity-80"
              >
                {h.life.cta}
              </Link>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                aria-label="Previous campus card"
                disabled={lifeOffset === 0}
                onClick={() => setLifeOffset((prev) => Math.max(0, prev - 1))}
                className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F4E4F] transition-colors ${
                  lifeOffset === 0 ? "opacity-45" : "hover:bg-[#F0F6F6]"
                }`}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next campus card"
                disabled={lifeOffset >= SCHOOL_LIFE_CARDS.length - 3}
                onClick={() =>
                  setLifeOffset((prev) => Math.min(SCHOOL_LIFE_CARDS.length - 3, prev + 1))
                }
                className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F4E4F] transition-colors ${
                  lifeOffset >= SCHOOL_LIFE_CARDS.length - 3
                    ? "opacity-45"
                    : "hover:bg-[#F0F6F6]"
                }`}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10">
            <div
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${lifeOffset * 384}px)` }}
            >
              {SCHOOL_LIFE_CARDS.map((item, idx) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex w-[85vw] shrink-0 flex-col bg-white sm:w-[360px]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#E9E6E1]">
                    <img
                      src={item.image}
                      alt={h.life.cards[idx]?.title || item.title}
                      width={640}
                      height={480}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="min-h-[120px] flex-1 p-6">
                    <h3 className="text-lg font-bold text-[#232323]">
                      {h.life.cards[idx]?.title || item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A6565]">
                      {h.life.cards[idx]?.text || item.text}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Campus Infrastructure — Pale Blush Staggered Auto-Sliding Carousel (Active card raised) */}
      <section
        className="overflow-hidden bg-[#FCF5F5] py-16 lg:py-24"
        onMouseEnter={() => setInfraPaused(true)}
        onMouseLeave={() => setInfraPaused(false)}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#5A6565]">{h.infra.eyebrow}</p>
              <h2 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-[#A31F19] sm:text-[42px]">
                {h.infra.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5A6565]">
                {h.infra.body}
              </p>
              <Link
                href="/campus"
                className="mt-5 inline-block border-b border-[#A31F19] pb-0.5 text-sm font-semibold text-[#A31F19] hover:opacity-75"
              >
                {h.infra.cta}
              </Link>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                aria-label="Previous infrastructure photo"
                onClick={() =>
                  setInfraIdx((prev) => (prev - 1 + INFRA_CARDS.length) % INFRA_CARDS.length)
                }
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#A31F19] shadow-sm transition-colors hover:bg-[#A31F19] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next infrastructure photo"
                onClick={() => setInfraIdx((prev) => (prev + 1) % INFRA_CARDS.length)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#A31F19] shadow-sm transition-colors hover:bg-[#A31F19] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex min-h-[400px] items-end gap-5 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${Math.max(0, Math.min(infraIdx, INFRA_CARDS.length - 1)) * 380}px)` }}
          >
            {INFRA_CARDS.map((card, idx) => {
              const isActive = idx === infraIdx;
              const label = h.infra.titles[card.title] || card.title;
              return (
                <Link
                  key={card.title}
                  href="/campus"
                  onMouseEnter={() => setInfraIdx(idx)}
                  className={`group relative w-[84vw] shrink-0 overflow-hidden bg-[#183D3E] transition-all duration-500 sm:w-[360px] ${
                    isActive ? "shadow-xl" : "opacity-90 hover:opacity-100"
                  }`}
                >
                  <img
                    src={card.image}
                    alt={label}
                    width={600}
                    height={720}
                    loading="lazy"
                    className={`w-full object-cover transition-all duration-500 ease-out ${
                      isActive ? "h-[390px]" : "h-[275px]"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-5 text-base font-bold text-white">
                    {label}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Events, News & Activities — Soft Ice-Teal Smooth Sliding Carousel */}
      <section className="overflow-hidden bg-[#F0F6F6] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#5A6565]">{h.stories.eyebrow}</p>
              <h2 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-[#1F4E4F] sm:text-[42px]">
                {h.stories.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5A6565]">
                {h.stories.body}
              </p>
              <Link
                href="/news"
                className="mt-5 inline-block border-b border-[#1F4E4F] pb-0.5 text-sm font-semibold text-[#1F4E4F] hover:opacity-75"
              >
                {h.stories.cta}
              </Link>
            </div>

            {storyItems.length > 1 && (
              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous story"
                  disabled={storyIdx === 0}
                  onClick={() => setStoryIdx((prev) => Math.max(0, prev - 1))}
                  className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F4E4F] transition-colors ${
                    storyIdx === 0
                      ? "opacity-45"
                      : "shadow-sm hover:bg-[#1F4E4F] hover:text-white"
                  }`}
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next story"
                  disabled={storyIdx >= Math.max(0, storyItems.length - 1)}
                  onClick={() =>
                    setStoryIdx((prev) => Math.min(Math.max(0, storyItems.length - 1), prev + 1))
                  }
                  className={`flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F4E4F] transition-colors ${
                    storyIdx >= Math.max(0, storyItems.length - 1)
                      ? "opacity-45"
                      : "shadow-sm hover:bg-[#1F4E4F] hover:text-white"
                  }`}
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div className="mt-10">
            <div
              className="flex gap-5 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${storyIdx * 360}px)` }}
            >
              {storyItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group relative w-[85vw] shrink-0 overflow-hidden bg-[#183D3E] sm:w-[360px] lg:w-[380px]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    width={680}
                    height={454}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[11px] font-medium text-white/90">{item.tag}</p>
                    <h3 className="mt-1 line-clamp-2 text-lg font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] tabular-nums text-white/80">{item.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Full-Bleed 50/50 Dual Conversion Banner (0px gap) */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <Link
          href="/admissions"
          className="group relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden px-8 py-16 text-center text-white"
        >
          <img
            src="/images/classroom.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-[#A31F19]/85" aria-hidden="true" />
          <div className="relative z-10 max-w-md">
            <p className="text-xs font-medium text-white/85">
              {h.dualCta.leftEyebrow} · {settings.academicYear}
            </p>
            <h2 className="mt-2 text-4xl font-bold text-white">{h.dualCta.leftHeading}</h2>
            <p className="mt-3 text-sm text-white/90">{h.dualCta.leftBody}</p>
            <span className="mt-6 inline-block border-b border-white pb-0.5 text-sm font-semibold text-white">
              {h.dualCta.leftCta}
            </span>
          </div>
        </Link>

        <Link
          href="/contact"
          className="group relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden px-8 py-16 text-center text-white"
        >
          <img
            src="/images/hero-campus.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-[#1F4E4F]/85" aria-hidden="true" />
          <div className="relative z-10 max-w-md">
            <p className="text-xs font-medium text-white/85">{h.dualCta.rightEyebrow}</p>
            <h2 className="mt-2 text-4xl font-bold text-white">{h.dualCta.rightHeading}</h2>
            <p className="mt-3 text-sm text-white/90">{h.dualCta.rightBody}</p>
            <span className="mt-6 inline-block border-b border-white pb-0.5 text-sm font-semibold text-white">
              {h.dualCta.rightCta}
            </span>
          </div>
        </Link>
      </section>

      {/* 11. Frequently Asked Questions — Pure White Accordion Band */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold tracking-tight text-[#1F4E4F] sm:text-[42px]">
            {h.faq.heading}
          </h2>

          <div className="mt-10 divide-y divide-[#DDE2E2] border-y border-[#DDE2E2]">
            {h.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-[#232323] hover:text-[#1F4E4F]"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <Minus className="h-5 w-5 shrink-0 text-[#A31F19]" aria-hidden="true" />
                    ) : (
                      <Plus className="h-5 w-5 shrink-0 text-[#1F4E4F]" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="max-w-3xl pb-5 text-sm leading-relaxed text-[#5A6565]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <Link
            href="/admissions"
            className="mt-8 inline-block border-b border-[#1F4E4F] pb-0.5 text-sm font-semibold text-[#1F4E4F] hover:opacity-75"
          >
            {h.faq.cta}
          </Link>
        </div>
      </section>
    </div>
  );
}
