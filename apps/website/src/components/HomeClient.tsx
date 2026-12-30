"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Bell,
  Bus,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  Minus,
  Plus,
} from "lucide-react";
import type {
  AchievementItem,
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
  achievements: AchievementItem[];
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

export function HomeClient({ settings, slides, notices, events, achievements }: HomeClientProps) {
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
  const [achIdx, setAchIdx] = useState(0);
  const [achPaused, setAchPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const safeHeroIdx = heroIdx % activeSlides.length;

  const HERO_PHRASES = {
    en: [
      { top: "Rooted in Culture", accent: "Excellence" },
      { top: "Nurturing Minds With", accent: "Creativity" },
      { top: "Growing Together In", accent: "Collaboration" },
      { top: "Shaping Futures With", accent: "Confidence" },
    ],
    gu: [
      { top: "સંસ્કાર સાથે શિક્ષણ", accent: "શ્રેષ્ઠતા" },
      { top: "વિચારોને નવી દિશા", accent: "સર્જનાત્મકતા" },
      { top: "સાથે મળીને પ્રગતિ", accent: "સહકાર" },
      { top: "ઉજ્જવળ ભવિષ્ય માટે", accent: "આત્મવિશ્વાસ" },
    ],
    hi: [
      { top: "संस्कार के साथ शिक्षा", accent: "उत्कृष्टता" },
      { top: "नई सोच के साथ", accent: "रचनात्मकता" },
      { top: "साथ मिलकर प्रगति", accent: "सहयोग" },
      { top: "उज्ज्वल भविष्य के लिए", accent: "आत्मविश्वास" },
    ],
  }[locale];

  const activePhrase = HERO_PHRASES[safeHeroIdx % HERO_PHRASES.length];

  useEffect(() => {
    if (heroPaused || activeSlides.length <= 1) return;
    const t = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % activeSlides.length);
    }, 5000);
    return () => window.clearInterval(t);
  }, [heroPaused, activeSlides.length]);

  // Silently preload remaining hero slides in the background after initial paint
  // so slide transitions are instant with zero waiting and 100% original image quality.
  useEffect(() => {
    if (activeSlides.length <= 1) return;
    const timer = window.setTimeout(() => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      activeSlides.slice(1).forEach((slide) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = isMobile
          ? slide.mobileImageUrl || slide.desktopImageUrl
          : slide.desktopImageUrl;
      });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [activeSlides]);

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

  const achSlideCount = achievements.length > 0 ? achievements.length : 4;
  useEffect(() => {
    if (achPaused || achSlideCount <= 1) return;
    const t = window.setInterval(() => {
      setAchIdx((prev) => (prev + 1) % achSlideCount);
    }, 4800);
    return () => window.clearInterval(t);
  }, [achPaused, achSlideCount]);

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
      {/* 1. Signature Framed Hero Card (Mody-Inspired: White Frame + Rounded Corners + Full Viewport Fit) */}
      <div className="bg-white p-2 sm:p-3">
        <div className="relative w-full overflow-hidden rounded-[20px] bg-[#183D3E] shadow-lg sm:rounded-[28px] md:h-[calc(100svh-24px)] md:min-h-[500px]">
          {/* 1A. Mobile-Only Hero Carousel */}
          <section
            className="relative h-[600px] w-full overflow-hidden bg-[#183D3E] md:hidden"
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
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding={idx === 0 ? "sync" : "async"}
                  fetchPriority={idx === 0 ? "high" : "low"}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-[opacity,transform] duration-[1200ms] ease-out ${
                    active ? "scale-100 opacity-100" : "pointer-events-none scale-[1.03] opacity-0"
                  }`}
                />
              );
            })}
          </section>

          {/* 1B. Desktop-Only Admin-Managed Photo Hero Slider (zero video buttons, instant load) */}
          <section
            className="group relative hidden h-full w-full overflow-hidden bg-[#183D3E] md:block"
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
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding={idx === 0 ? "sync" : "async"}
                  fetchPriority={idx === 0 ? "high" : "low"}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-[opacity,transform] duration-[1200ms] ease-out ${
                    active ? "scale-100 opacity-100" : "pointer-events-none scale-[1.035] opacity-0"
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
                  className="absolute left-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#183D3E]/60 text-white backdrop-blur-xs transition-colors hover:bg-[#F2C349] hover:border-[#F2C349] hover:text-[#141414]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => setHeroIdx((prev) => (prev + 1) % activeSlides.length)}
                  className="absolute right-14 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#183D3E]/60 text-white backdrop-blur-xs transition-colors hover:bg-[#F2C349] hover:border-[#F2C349] hover:text-[#141414]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </section>

          {/* Subtle Natural Slate-Teal Vignette (keeps photos bright & clear, crisp text contrast) */}
          <div
            className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-[#183D3E]/70 via-[#183D3E]/15 to-[#183D3E]/35"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 z-[5] hidden bg-gradient-to-r from-[#183D3E]/40 via-transparent to-transparent md:block"
            aria-hidden="true"
          />

          {/* Bottom-Left Animated Motto Headline — synced directly to hero slide changes */}
          <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 sm:bottom-[104px]">
            <div className="w-full px-4 sm:px-6 lg:px-8">
              <div key={`${locale}-${safeHeroIdx}`}>
                <div className="overflow-hidden">
                  <p className="avk-hero-line-top text-xl font-medium leading-tight tracking-tight text-white drop-shadow sm:text-3xl lg:text-[42px]">
                    {activePhrase.top}
                  </p>
                </div>
                <div className="overflow-hidden">
                  <p className="avk-hero-line-accent mt-0.5 text-3xl font-bold italic leading-none tracking-tight text-[#F2C349] drop-shadow sm:text-5xl lg:text-[62px]">
                    {activePhrase.accent}
                  </p>
                </div>
                <div
                  className="avk-hero-accent-bar mt-2.5 h-[3px] w-20 origin-left rounded-full bg-[#F2C349] sm:mt-3 sm:h-[4px] sm:w-28"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* Floating Bottom Bar: Desktop/Tablet ● LIVE AVK Marquee (Call & WhatsApp float globally on scroll) */}
          <div className="absolute inset-x-0 bottom-5 z-20 hidden px-24 sm:block">
            <div className="avk-marquee-wrap flex min-h-[56px] w-full items-center gap-4 overflow-hidden rounded-full bg-white py-2 pl-2.5 pr-7 shadow-2xl ring-1 ring-black/5">
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#A31F19] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.09em] text-white">
                <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                LIVE AVK
              </span>
              <div className="min-w-0 flex-1 overflow-hidden">
                <div className="avk-marquee-track items-center gap-10">
                  {[...notices, ...notices].length > 0 ? (
                    [...notices, ...notices].map((n, i) => (
                      <Link
                        key={`mq-${n.id}-${i}`}
                        href={`/notices/${n.id}`}
                        className="inline-flex shrink-0 items-center gap-2.5 text-[16px] font-semibold text-[#183D3E] hover:text-[#A31F19]"
                      >
                        <span>{n.title}</span>
                        <span className="text-[#A31F19]" aria-hidden="true">•</span>
                      </Link>
                    ))
                  ) : (
                    <Link
                      href="/admissions"
                      className="inline-flex shrink-0 items-center gap-2.5 text-[16px] font-semibold text-[#183D3E]"
                    >
                      <span>{settings.admissionSessionLabel}</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Full-Width ● LIVE AVK News Marquee (sits cleanly below hero so it never overlaps poster text or floating buttons) */}
        <div className="pt-2.5 sm:hidden">
          <div className="avk-marquee-wrap flex min-h-[48px] w-full items-center gap-2.5 overflow-hidden rounded-full border border-[#183D3E]/12 bg-white py-1.5 pl-1.5 pr-4 shadow-[0_2px_12px_rgba(24,61,62,0.08)]">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#A31F19] px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.09em] text-white">
              <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
              LIVE AVK
            </span>
            <div className="min-w-0 flex-1 overflow-hidden">
              <div className="avk-marquee-track items-center gap-8">
                {[...notices, ...notices].length > 0 ? (
                  [...notices, ...notices].map((n, i) => (
                    <Link
                      key={`mq-mob-${n.id}-${i}`}
                      href={`/notices/${n.id}`}
                      className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#183D3E] hover:text-[#A31F19]"
                    >
                      <span>{n.title}</span>
                      <span className="text-[#A31F19]" aria-hidden="true">•</span>
                    </Link>
                  ))
                ) : (
                  <Link
                    href="/admissions"
                    className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#183D3E]"
                  >
                    <span>{settings.admissionSessionLabel}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1C. Full-Width Quick Access Dock (pixel-aligned icons, crisp hairline dividers) */}
      <section
        aria-label="Quick access links"
        className="bg-white px-2 py-3 sm:px-3"
      >
        <nav
          className="grid w-full grid-cols-2 divide-y divide-[#E9EDED] overflow-hidden rounded-[20px] border border-[#183D3E]/12 bg-white shadow-[0_2px_14px_rgba(24,61,62,0.06)] lg:grid-cols-5 lg:divide-x lg:divide-y-0 lg:divide-[#E9EDED]"
          aria-label="School quick links"
        >
          {[
            {
              href: "/admissions",
              label:
                locale === "gu"
                  ? "એડમિશન ફોર્મ"
                  : locale === "hi"
                    ? "प्रवेश फ़ॉर्म"
                    : "Admission Form",
              sub:
                locale === "gu"
                  ? "ઓનલાઈન અરજી"
                  : locale === "hi"
                    ? "ऑनलाइन आवेदन"
                    : "Apply Online",
              icon: ClipboardList,
              primary: true,
            },
            {
              href: "/results",
              label:
                locale === "gu"
                  ? "પરીક્ષા પરિણામ"
                  : locale === "hi"
                    ? "परीक्षा परिणाम"
                    : "Exam Results",
              sub:
                locale === "gu"
                  ? "રોલ નંબરથી જુઓ"
                  : locale === "hi"
                    ? "रोल नंबर से देखें"
                    : "Check by Roll No.",
              icon: Award,
              primary: false,
            },
            {
              href: "/papers",
              label:
                locale === "gu"
                  ? "જૂના પ્રશ્નપત્રો"
                  : locale === "hi"
                    ? "पुराने प्रश्नपत्र"
                    : "Old Exam Papers",
              sub:
                locale === "gu"
                  ? "PDF ડાઉનલોડ"
                  : locale === "hi"
                    ? "PDF डाउनलोड"
                    : "Download PDFs",
              icon: FileText,
              primary: false,
            },
            {
              href: "/notices",
              label:
                locale === "gu" ? "સૂચના બોર્ડ" : locale === "hi" ? "सूचना पट्ट" : "Notices",
              sub:
                locale === "gu"
                  ? "તાજા પરિપત્રો"
                  : locale === "hi"
                    ? "ताज़ा सूचनाएं"
                    : "Latest Circulars",
              icon: Bell,
              primary: false,
            },
            {
              href: "/transport",
              label:
                locale === "gu"
                  ? "ટ્રાન્સપોર્ટ રૂટ"
                  : locale === "hi"
                    ? "परिवहन मार्ग"
                    : "Transport Routes",
              sub:
                locale === "gu"
                  ? "બસ સમયપત્રક"
                  : locale === "hi"
                    ? "बस समय-सारणी"
                    : "Bus Stops & Time",
              icon: Bus,
              primary: false,
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex transition-colors duration-200 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
                  item.primary
                    ? "col-span-2 items-center justify-between gap-3 bg-[#183D3E] px-4 py-3.5 text-white hover:bg-[#A31F19] focus-visible:outline-[#F2C349] sm:px-5 sm:py-4 lg:col-span-1 lg:gap-2.5 lg:px-4 xl:gap-3 xl:px-5 xl:py-[18px]"
                    : `min-h-[88px] flex-col items-start justify-between gap-2.5 bg-white px-3.5 py-3.5 text-[#183D3E] hover:bg-[#F4F8F8] focus-visible:outline-[#A31F19] sm:min-h-0 sm:flex-row sm:items-center sm:gap-3 sm:px-5 sm:py-4 lg:gap-2.5 lg:px-4 xl:gap-3 xl:px-5 xl:py-[18px] ${
                        idx % 2 === 0 ? "border-l border-[#E9EDED] lg:border-l-0" : ""
                      }`
                }`}
              >
                {item.primary ? (
                  <>
                    <div className="flex min-w-0 items-center gap-3.5 lg:gap-2.5 xl:gap-3.5">
                      <Icon
                        className="h-[22px] w-[22px] shrink-0 stroke-[1.85] text-[#F2C349] transition-colors"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <span className="block text-[15px] font-bold leading-snug tracking-[-0.01em] text-white">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-[11.5px] font-medium leading-snug text-white/80">
                          {item.sub}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 stroke-[2.2] text-[#F2C349] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <>
                    <div className="flex w-full items-center justify-between sm:contents">
                      <Icon
                        className="h-5 w-5 shrink-0 stroke-[1.85] text-[#A31F19] transition-colors group-hover:text-[#183D3E] sm:order-1 sm:h-[22px] sm:w-[22px]"
                        aria-hidden="true"
                      />
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 stroke-[2.2] text-[#8C9898] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A31F19] sm:order-3"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="w-full min-w-0 sm:order-2 sm:flex-1">
                      <span className="block break-words text-[13.5px] font-bold leading-snug tracking-[-0.01em] text-[#183D3E] group-hover:text-[#A31F19] sm:text-[15px]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block break-words text-[11.5px] font-medium leading-snug text-[#637070]">
                        {item.sub}
                      </span>
                    </div>
                  </>
                )}
                {!item.primary && (
                  <span
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] origin-left scale-x-0 bg-[#A31F19] transition-transform duration-200 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </section>

      {/* 2. Checkerboard Split #1 — Founder (Dr. Abdul Raheman) */}
      <section className="relative overflow-hidden bg-[#F0F6F6] py-16 lg:py-24">
        {/* Whisper-quiet real Ashish Vidhyalay building watermark */}
        <img
          src="/images/footer-school-building.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full select-none object-cover object-bottom opacity-[0.08] grayscale"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[390px]">
              {/* Architectural offset backing plate for gallery depth */}
              <div
                className="pointer-events-none absolute -bottom-3.5 -right-3.5 hidden h-full w-full rounded-[24px] bg-[#183D3E] sm:block"
                aria-hidden="true"
              />
              <figure className="relative overflow-hidden rounded-[22px] border border-[#1F4E4F]/25 bg-white p-2.5 shadow-md">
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
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#183D3E] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#A31F19]"
            >
              {h.founder.cta}
              <ChevronRight className="h-4 w-4 text-[#F2C349]" aria-hidden="true" />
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
            <figure className="w-full max-w-[380px] overflow-hidden rounded-[22px] border border-[#E5DADA] bg-white p-2 shadow-md">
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
      <section
        className="relative overflow-hidden bg-gradient-to-br from-[#A31F19] to-[#7D1611] py-16 text-white lg:py-24"
        aria-labelledby="curriculum-heading"
      >
        {/* Subtle decorative geometric background motifs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="pointer-events-none absolute -right-20 -top-16 h-72 w-72 text-white opacity-[0.05] sm:h-96 sm:w-96"
          fill="currentColor"
        >
          <path d="M100 10h40v220h-40zM10 100h220v40H10z" />
          <path d="M100 10h40v220h-40z" transform="rotate(45 120 120)" />
          <path d="M100 10h40v220h-40z" transform="rotate(-45 120 120)" />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-white opacity-[0.045]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 180 120"
          className="pointer-events-none absolute bottom-0 left-[44%] h-24 w-36 text-white opacity-[0.04]"
          fill="currentColor"
        >
          <polygon points="90,0 180,120 0,120" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#F2C349]">
                {h.curriculum.eyebrow}
              </p>
              <h2
                id="curriculum-heading"
                className="mt-2.5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-[44px]"
              >
                {h.curriculum.heading}
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-white/90">
                {h.curriculum.body}
              </p>
            </div>
            <Link
              href="/academics"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#F2C349] hover:bg-[#F2C349] hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C349]"
            >
              {h.curriculum.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4-column asymmetric layout: 2 tall framed photo cards + balanced 2x3 interactive grid */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 lg:grid-cols-12 lg:gap-5">
            {/* Photo Cards Row (side-by-side 2-col on mobile/tablet, separate tall cols on desktop) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:contents">
              {/* Tall Photo Card 1 */}
              <Link
                href="/academics#primary"
                className="group relative min-h-[260px] overflow-hidden rounded-[22px] bg-[#183D3E] shadow-lg ring-1 ring-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C349] sm:min-h-[340px] lg:col-span-3 lg:min-h-[420px]"
              >
                <img
                  src="/images/bal-vatika.jpg"
                  alt={h.curriculum.card1Title}
                  width={500}
                  height={760}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide text-[#183D3E] shadow-sm">
                  Bal-Vatika - Std 8
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <h3 className="text-base font-bold leading-snug text-white sm:text-lg">
                      {h.curriculum.card1Title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-white/85">
                      {h.curriculum.card1Sub}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors duration-200 group-hover:bg-[#F2C349] group-hover:text-[#141414]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>

              {/* Tall Photo Card 2 */}
              <Link
                href="/academics#secondary"
                className="group relative min-h-[260px] overflow-hidden rounded-[22px] bg-[#183D3E] shadow-lg ring-1 ring-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C349] sm:min-h-[340px] lg:col-span-3 lg:min-h-[420px]"
              >
                <img
                  src="/images/science-lab.jpg"
                  alt={h.curriculum.card2Title}
                  width={500}
                  height={760}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide text-[#183D3E] shadow-sm">
                  Std 9 - 12
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <h3 className="text-base font-bold leading-snug text-white sm:text-lg">
                      {h.curriculum.card2Title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-white/85">
                      {h.curriculum.card2Sub}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition-colors duration-200 group-hover:bg-[#F2C349] group-hover:text-[#141414]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>

            {/* Right 2x3 Sub-Grid: Balanced Admissions Card + 5 Interactive Editorial Wing Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-6">
              <div className="col-span-2 flex min-h-[156px] flex-col justify-between rounded-[22px] border border-white/20 bg-black/20 p-5 shadow-inner backdrop-blur-xs sm:col-span-1 sm:min-h-[168px] sm:p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2C349]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F2C349]" aria-hidden="true" />
                    {locale === "gu"
                      ? "પ્રવેશ શરૂ"
                      : locale === "hi"
                        ? "प्रवेश प्रारंभ"
                        : "Admissions Open"}
                  </span>
                  <h3 className="mt-2.5 text-2xl font-bold leading-[1.15] tracking-tight text-white">
                    {h.curriculum.sessionLines[0]} {h.curriculum.sessionLines[1]}{" "}
                    {h.curriculum.sessionLines[2]} {h.curriculum.sessionLines[3]}{" "}
                    <span className="text-[#F2C349]">{settings.academicYear}</span>
                  </h3>
                </div>
                <Link
                  href="/admissions"
                  className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F2C349] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#141414] shadow-sm transition-transform duration-150 hover:scale-[1.02] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {locale === "gu" ? "અરજી કરો" : locale === "hi" ? "आवेदन करें" : "Apply Now"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {h.curriculum.cards.map((card, idx) => {
                const sectionHashes = [
                  "/academics#primary",
                  "/academics#primary",
                  "/academics#secondary",
                  "/academics#science",
                  "/academics#arts-commerce",
                ];
                return (
                  <Link
                    key={card.title}
                    href={sectionHashes[idx] || "/academics"}
                    className={`group flex min-h-[140px] flex-col justify-between rounded-[20px] bg-white p-4 text-left shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C349] motion-reduce:transition-none sm:min-h-[168px] sm:rounded-[22px] sm:p-6 ${
                      idx === h.curriculum.cards.length - 1 ? "col-span-2 sm:col-span-1" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[#A31F19] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F4F6F6] text-[#183D3E] transition-colors duration-200 group-hover:bg-[#183D3E] group-hover:text-[#F2C349] sm:h-8 sm:w-8">
                        <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-3 sm:mt-4">
                      <p className="text-[15.5px] font-bold leading-snug tracking-tight text-[#183D3E] transition-colors group-hover:text-[#A31F19] sm:text-[18px]">
                        {card.title}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-[#5A6565] sm:mt-1 sm:text-xs">{card.sub}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 4-Up Photo-Backed Identity Strip (Verified Facts, Zero CLS, AA Contrast) */}
      <section className="bg-white py-12 lg:py-16" aria-label="School highlights">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { image: "/images/hero-campus.jpg", overlay: "bg-[#183D3E]/85" },
              { image: "/images/classroom.jpg", overlay: "bg-[#A31F19]/85" },
              { image: "/images/science-lab.jpg", overlay: "bg-[#163839]/88" },
              { image: "/images/library.jpg", overlay: "bg-[#7F1612]/88" },
            ].map((tile, idx) => {
              const fact = h.facts[idx];
              if (!fact) return null;
              return (
                <div
                  key={fact.value}
                  className="relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-[20px] p-7 text-center text-white shadow-sm"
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

      {/* 7. A Place to Grow — Deep Slate-Teal Peeking Horizontal Auto-Carousel (native snap on mobile) */}
      <section
        className="overflow-hidden bg-[#1F4E4F] py-14 text-white sm:py-16 lg:py-24"
        onMouseEnter={() => setLifePaused(true)}
        onMouseLeave={() => setLifePaused(false)}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-white/80">{h.life.eyebrow}</p>
              <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-white sm:text-[42px]">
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

            <div className="hidden shrink-0 items-center gap-3 sm:flex">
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

          {/* Mobile: smooth thumb-swipe snap strip */}
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SCHOOL_LIFE_CARDS.map((item, idx) => (
              <Link
                key={`mob-${item.title}`}
                href={item.href}
                className="flex w-[84vw] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] bg-white shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E9E6E1]">
                  <img
                    src={item.image}
                    alt={h.life.cards[idx]?.title || item.title}
                    width={640}
                    height={480}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 p-5">
                  <h3 className="text-lg font-bold text-[#232323]">
                    {h.life.cards[idx]?.title || item.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#5A6565]">
                    {h.life.cards[idx]?.text || item.text}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop / Tablet: animated auto-carousel */}
          <div className="mt-10 hidden sm:block">
            <div
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${lifeOffset * 384}px)` }}
            >
              {SCHOOL_LIFE_CARDS.map((item, idx) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex w-[360px] shrink-0 flex-col overflow-hidden rounded-[20px] bg-white shadow-md"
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

      {/* 8. Campus Infrastructure — Pale Blush Staggered Auto-Sliding Carousel (native snap on mobile) */}
      <section
        className="overflow-hidden bg-[#FCF5F5] py-14 sm:py-16 lg:py-24"
        onMouseEnter={() => setInfraPaused(true)}
        onMouseLeave={() => setInfraPaused(false)}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#5A6565]">{h.infra.eyebrow}</p>
              <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight text-[#A31F19] sm:text-[42px]">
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

            <div className="hidden shrink-0 items-center gap-3 sm:flex">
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

          {/* Mobile: uniform thumb-swipe snap strip */}
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {INFRA_CARDS.map((card) => {
              const label = h.infra.titles[card.title] || card.title;
              return (
                <Link
                  key={`mob-${card.title}`}
                  href="/campus"
                  className="relative w-[84vw] shrink-0 snap-start overflow-hidden rounded-[20px] bg-[#183D3E] shadow-md"
                >
                  <img
                    src={card.image}
                    alt={label}
                    width={600}
                    height={450}
                    loading="lazy"
                    className="h-[270px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-4 text-base font-bold text-white">
                    {label}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Desktop / Tablet: staggered raised active-card carousel */}
        <div className="mx-auto mt-10 hidden max-w-7xl px-4 sm:block sm:px-6 lg:px-8">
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
                  className={`group relative w-[360px] shrink-0 overflow-hidden rounded-[20px] bg-[#183D3E] transition-all duration-500 ${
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

      {/* 8B. Student Achievements Showcase — Split Editorial Slider (matches reference) */}
      {(() => {
        const achSlides =
          achievements.length > 0
            ? achievements.map((a) => ({
                id: a.id,
                eyebrow: `${a.category} · ${a.year}`,
                heading: a.title,
                sub1: a.studentName,
                sub2: a.standard,
                image: a.photoUrl || "/images/sports-ground.jpg",
                href: "/results",
              }))
            : [
                {
                  id: "pillar-board",
                  eyebrow: "GSEB Boards · Kesharpura",
                  heading: "Academic Excellence,\nStrong Foundations",
                  sub1: "Std 10 & Std 12 Preparation",
                  sub2: "Science, Arts & Commerce Streams at Ashish Vidhyalay",
                  image: "/images/classroom.jpg",
                  href: "/results",
                },
                {
                  id: "pillar-science",
                  eyebrow: "Practical Learning",
                  heading: "Science & Innovation,\nHands-On Discovery",
                  sub1: "Modern School Laboratories",
                  sub2: "Physics, Chemistry, Biology & Mathematics",
                  image: "/images/science-lab.jpg",
                  href: "/papers",
                },
                {
                  id: "pillar-sports",
                  eyebrow: "Athletics & Teamwork",
                  heading: "Young Achievers,\nChampions On the Field",
                  sub1: "Sports & Daily Discipline",
                  sub2: "Building focus, fitness, and confidence every day",
                  image: "/images/sports-ground.jpg",
                  href: "/campus",
                },
                {
                  id: "pillar-cultural",
                  eyebrow: "Co-Curricular Life",
                  heading: "Creativity & Culture,\nGrowing Together",
                  sub1: "School Celebrations & Events",
                  sub2: "Annual programs, assemblies, and student activities",
                  image: "/images/bal-vatika.jpg",
                  href: "/news",
                },
              ];
        const safeAchIdx = achIdx % achSlides.length;
        const activeSlide = achSlides[safeAchIdx];

        return (
          <section
            className="bg-white py-14 sm:py-16 lg:py-24"
            aria-labelledby="achievements-heading"
            onMouseEnter={() => setAchPaused(true)}
            onMouseLeave={() => setAchPaused(false)}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#A31F19]">
                    {locale === "gu"
                      ? "વિદ્યાર્થી ગૌરવ"
                      : locale === "hi"
                        ? "विद्यार्थी गौरव"
                        : "Student Achievements"}
                  </p>
                  <h2
                    id="achievements-heading"
                    className="mt-1.5 text-3xl font-bold tracking-tight text-[#183D3E] sm:text-4xl"
                  >
                    {locale === "gu"
                      ? "અમારા ગૌરવશાળી વિદ્યાર્થીઓ"
                      : locale === "hi"
                        ? "हमारी विद्यार्थी उपलब्धियाँ"
                        : "Spotlight & Achievements"}
                  </h2>
                </div>
                <Link
                  href="/results"
                  className="inline-flex w-fit items-center gap-1.5 border-b-2 border-[#A31F19] pb-0.5 text-sm font-semibold text-[#A31F19] transition-colors hover:border-[#183D3E] hover:text-[#183D3E]"
                >
                  {locale === "gu" ? "પરિણામ જુઓ" : locale === "hi" ? "परिणाम देखें" : "View Exam Results"}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Branded Split Showcase Card — clean editorial layout, restrained palette */}
              <div className="relative overflow-hidden rounded-[20px] bg-[#183D3E] shadow-md sm:rounded-[24px]">
                <div
                  key={activeSlide.id}
                  className="grid grid-cols-1 items-stretch lg:grid-cols-12"
                >
                  {/* Left Branded Slate-Teal Panel */}
                  <div className="order-2 flex flex-col justify-between p-6 sm:p-10 lg:order-1 lg:col-span-6 lg:p-12">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F2C349]">
                        {activeSlide.eyebrow}
                      </p>

                      <h3 className="mt-3 text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-[34px]">
                        {activeSlide.heading.split("\n").map((line, i) => (
                          <span
                            key={line}
                            className={
                              i > 0
                                ? "mt-0.5 block italic text-[#F2C349]"
                                : "block text-white"
                            }
                          >
                            {line}
                          </span>
                        ))}
                      </h3>

                      <div className="mt-6">
                        <p className="text-sm font-semibold text-white sm:text-[15px]">
                          {activeSlide.sub1}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-white/80">
                          {activeSlide.sub2}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                      <Link
                        href={activeSlide.href}
                        className="inline-flex min-h-[42px] items-center rounded-full bg-[#F2C349] px-6 text-xs font-extrabold uppercase tracking-wider text-[#141414] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C349]"
                      >
                        Explore More
                      </Link>

                      <div className="flex items-center gap-3">
                        {achSlides.length > 1 && (
                          <div className="flex items-center gap-1.5" role="tablist" aria-label="Achievement slides">
                            {achSlides.map((s, i) => (
                              <button
                                key={s.id}
                                type="button"
                                role="tab"
                                aria-selected={i === safeAchIdx}
                                aria-label={`Slide ${i + 1}`}
                                onClick={() => setAchIdx(i)}
                                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C349] ${
                                  i === safeAchIdx
                                    ? "w-6 bg-[#F2C349]"
                                    : "w-2 bg-white/30 hover:bg-white/60"
                                }`}
                              />
                            ))}
                          </div>
                        )}

                        {achSlides.length > 1 && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Previous achievement"
                              onClick={() =>
                                setAchIdx((prev) => (prev - 1 + achSlides.length) % achSlides.length)
                              }
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#F2C349] hover:bg-[#F2C349] hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C349]"
                            >
                              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              aria-label="Next achievement"
                              onClick={() => setAchIdx((prev) => (prev + 1) % achSlides.length)}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#F2C349] hover:bg-[#F2C349] hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C349]"
                            >
                              <ChevronRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Full-Bleed Photo Panel — crisp photo with minimal edge transition */}
                  <div className="relative order-1 min-h-[240px] overflow-hidden bg-[#123031] sm:min-h-[320px] lg:order-2 lg:col-span-6 lg:min-h-[420px]">
                    <img
                      src={activeSlide.image}
                      alt={activeSlide.heading.replace("\n", " ")}
                      width={760}
                      height={500}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-[#183D3E] to-transparent lg:block"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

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
                  className="group relative w-[85vw] shrink-0 overflow-hidden rounded-[20px] bg-[#183D3E] shadow-md sm:w-[360px] lg:w-[380px]"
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

      {/* 10. Dual Conversion Banner (outer edges curved, center seam straight & seamless) */}
      <section className="bg-white p-2 sm:p-3">
        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] shadow-md sm:rounded-[28px] md:grid-cols-2">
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
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F2C349]">
                {h.dualCta.leftEyebrow} · {settings.academicYear}
              </p>
              <h2 className="mt-2 text-4xl font-bold text-white">{h.dualCta.leftHeading}</h2>
              <p className="mt-3 text-sm text-white/90">{h.dualCta.leftBody}</p>
              <span className="mt-6 inline-block rounded-full bg-[#F2C349] px-6 py-2.5 text-sm font-bold text-[#141414] transition-colors group-hover:bg-white">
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
            <div className="absolute inset-0 bg-[#183D3E]/85" aria-hidden="true" />
            <div className="relative z-10 max-w-md">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F2C349]">{h.dualCta.rightEyebrow}</p>
              <h2 className="mt-2 text-4xl font-bold text-white">{h.dualCta.rightHeading}</h2>
              <p className="mt-3 text-sm text-white/90">{h.dualCta.rightBody}</p>
              <span className="mt-6 inline-block rounded-full border border-white/50 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-[#F2C349] group-hover:border-[#F2C349] group-hover:text-[#141414]">
                {h.dualCta.rightCta}
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 11. Frequently Asked Questions — Pure White Accordion Band */}
      <section className="bg-white pb-24 pt-16 sm:pb-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-14 lg:px-20 2xl:px-8">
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
