"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import type { Locale, SchoolSettings } from "@school-os/shared-types";
import { LOCALE_LABELS } from "@/lib/i18n";
import { useLocale } from "@/components/LocaleProvider";

interface NavGroup {
  label: string;
  href: string;
  badge?: string;
  children?: { label: string; href: string }[];
}

export function SiteHeader({ settings }: { settings: SchoolSettings }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { locale, setLocale, t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const quickFindLinks = [
    { label: "Admission Form", href: "/admissions", highlight: true },
    { label: "Exam Results", href: "/results" },
    { label: "Old Exam Papers", href: "/papers" },
    { label: "Notices", href: "/notices" },
    { label: "Bus Routes", href: "/transport" },
    { label: "Faculty", href: "/faculty" },
    { label: "Events & News", href: "/news" },
    { label: "Contact Office", href: "/contact" },
  ];

  const navGroups: NavGroup[] = [
    {
      label: locale === "en" ? "Who We Are" : t.nav.about,
      href: "/about",
      children: [
        { label: "About Ashish Vidhyalay", href: "/about" },
        { label: "Welcome Address", href: "/welcome" },
        { label: "Leadership & Faculty", href: "/faculty" },
        { label: "Notice Board", href: "/notices" },
      ],
    },
    {
      label: locale === "en" ? "Learning" : t.nav.academics,
      href: "/academics",
      children: [
        { label: "Academic Wings & Streams", href: "/academics" },
        { label: "Science (Grades 11 & 12)", href: "/academics#science" },
        { label: "Arts & Commerce", href: "/academics#arts-commerce" },
        { label: "Old Exam Papers", href: "/papers" },
        { label: "Exam Results", href: "/results" },
      ],
    },
    {
      label: locale === "en" ? "Life at School" : t.nav.campus,
      href: "/campus",
      children: [
        { label: "Events, News & Activities", href: "/news" },
        { label: "Campus & Facilities Gallery", href: "/campus" },
        { label: "Events & Calendar", href: "/events" },
        { label: "School Transport Routes", href: "/transport" },
      ],
    },
    {
      label: locale === "en" ? "Admissions" : t.nav.admissions,
      href: "/admissions",
      badge: settings.admissionsOpen ? "OPEN" : undefined,
      children: [
        { label: "Online Admission Form", href: "/admissions" },
        { label: "Check Application Status", href: "/admissions#status" },
      ],
    },
    { label: t.nav.notices, href: "/notices" },
    { label: t.nav.transport, href: "/transport" },
    { label: locale === "en" ? "Contact Us" : t.nav.contact, href: "/contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]);

  // ── HOME PAGE: Floating Translucent Capsule Navbar at top + Original White Sticky Header on scroll ──
  if (isHome) {
    return (
      <>
        <header
          className={`pointer-events-none absolute inset-x-0 top-0 z-40 transition-opacity duration-300 ${
            scrolled ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex w-full items-start justify-between gap-3 px-4 pt-4 sm:px-7 sm:pt-6 lg:px-8">
            {/* Solid White Rounded Logo Badge */}
            <Link
              href="/"
              aria-label={settings.schoolName}
              className="pointer-events-auto flex shrink-0 items-center rounded-2xl bg-white px-3.5 py-2 shadow-xl ring-1 ring-black/5 transition-transform hover:scale-[1.01] sm:px-5 sm:py-2.5"
            >
              <img
                src="/images/ashish-vidhyalay-lockup.png"
                alt={`${settings.schoolName} | Shree Unnati Edu Trust`}
                width={420}
                height={96}
                className="h-10 w-auto max-w-[200px] object-contain sm:h-12 sm:max-w-[260px] lg:h-[60px] lg:max-w-none"
              />
            </Link>

            {/* Right Translucent Capsule Pill Bar + Overlapping Gold MORE Button */}
            <div className="pointer-events-auto flex items-center">
              <nav
                aria-label="Quick navigation"
                className="hidden items-center rounded-l-full border border-white/50 bg-[#183D3E]/90 py-4 pl-8 pr-10 text-[13px] font-bold uppercase tracking-[0.11em] text-white shadow-xl backdrop-blur-md lg:flex"
              >
                <Link href="/contact" className="px-5 transition-colors hover:text-[#F2C349]">
                  Contact
                </Link>
                <span className="h-4 w-px bg-white/30" aria-hidden="true" />
                <Link href="/papers" className="px-5 transition-colors hover:text-[#F2C349]">
                  Exam Papers
                </Link>
                <span className="h-4 w-px bg-white/30" aria-hidden="true" />
                <Link href="/results" className="px-5 transition-colors hover:text-[#F2C349]">
                  Results
                </Link>
                <span className="h-4 w-px bg-white/30" aria-hidden="true" />
                <Link
                  href="/admissions"
                  className="px-5 text-[#F2C349] transition-colors hover:text-white"
                >
                  Admission {settings.academicYear}
                </Link>
              </nav>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open full navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="home-more-drawer"
                className="relative -ml-5 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-[#183D3E] bg-[#F2C349] text-[#141414] shadow-xl transition-transform hover:scale-105 sm:h-[68px] sm:w-[68px] lg:h-[78px] lg:w-[78px]"
              >
                <Menu className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                <span className="mt-0.5 text-[9px] font-extrabold uppercase tracking-[0.12em] leading-none sm:text-[10px]">
                  More
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Original Sticky White Header — glides in smoothly when scrolling down on Home */}
        <header
          className={`fixed inset-x-0 top-0 z-40 rounded-b-[20px] border-b border-[#E6E8E8] bg-white shadow-md transition-transform duration-300 ease-out sm:rounded-b-[28px] ${
            scrolled && !mobileOpen
              ? "translate-y-0"
              : "pointer-events-none -translate-y-full"
          }`}
          aria-hidden={!scrolled || mobileOpen}
        >
          <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[92px] lg:px-8">
            <Link href="/" className="flex min-w-0 shrink-0 items-center" aria-label={settings.schoolName}>
              <img
                src="/images/ashish-vidhyalay-lockup.png"
                alt={`${settings.schoolName} | Shree Unnati Edu Trust, Primary, Secondary & Higher Secondary`}
                width={480}
                height={110}
                className="h-11 w-auto max-w-[230px] object-contain sm:h-[52px] sm:max-w-[290px] lg:h-[62px] lg:max-w-none"
              />
            </Link>

            <nav className="hidden items-center gap-1.5 xl:flex" aria-label="Main navigation">
              {navGroups.map((group) => {
                const active = isActive(group.href);
                const isOpen = openDropdown === group.label;
                return (
                  <div
                    key={group.label}
                    className="relative"
                    onMouseEnter={() => group.children && setOpenDropdown(group.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={group.href}
                      className={`group/nav relative inline-flex min-h-[46px] items-center gap-1.5 px-3 text-[16px] font-medium tracking-[-0.01em] transition-colors ${
                        active || isOpen
                          ? "text-[#1F4E4F]"
                          : "text-[#232323] hover:text-[#1F4E4F]"
                      }`}
                    >
                      <span className="relative inline-flex items-center">
                        {group.badge && (
                          <span className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-[3px] bg-[#A31F19] px-1.5 py-[2px] text-[9px] font-bold uppercase leading-none tracking-[0.1em] text-white shadow-sm">
                            {group.badge}
                          </span>
                        )}
                        {group.label}
                      </span>
                      {group.children && (
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#A31F19]" : "text-[#646D6D] group-hover/nav:text-[#1F4E4F]"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`pointer-events-none absolute inset-x-3 bottom-1 h-[2px] bg-[#A31F19] transition-transform duration-200 origin-left ${
                          active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>

                    {group.children && isOpen && (
                      <div className="absolute left-0 top-full z-50 w-60 border border-[#E6E8E8] border-t-2 border-t-[#1F4E4F] bg-white py-2 shadow-xl">
                        {group.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-4 py-2.5 text-[14.5px] text-[#232323] transition-all duration-150 hover:bg-[#F0F6F6] hover:pl-5 hover:text-[#1F4E4F]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#D7DCDC] bg-white px-3.5 text-sm font-medium text-[#232323] xl:hidden"
              aria-expanded={mobileOpen}
              aria-controls="home-more-drawer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.menu}</span>
            </button>
          </div>
        </header>

        {/* Full-Screen / Slide-Over Menu Drawer triggered by Gold MORE button */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Full navigation">
            <div
              className="absolute inset-0 bg-black/55 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div
              id="home-more-drawer"
              className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto bg-[#183D3E] p-6 text-white shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-5">
                <div className="rounded-lg bg-white px-2.5 py-1.5">
                  <img
                    src="/images/ashish-vidhyalay-lockup.png"
                    alt={settings.schoolName}
                    width={220}
                    height={50}
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white hover:bg-[#A31F19] hover:border-[#A31F19]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Language Switcher inside Drawer */}
              <div className="mt-5 flex items-center justify-between border-b border-white/15 pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4D6D4]">
                  Language
                </span>
                <div className="flex items-center gap-1" role="group" aria-label="Language switcher">
                  {(["en", "gu", "hi"] as Locale[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLocale(code)}
                      className={`min-h-[32px] rounded px-2.5 text-xs font-semibold transition-colors ${
                        locale === code
                          ? "bg-[#F2C349] text-[#141414]"
                          : "bg-white/10 text-white/85 hover:bg-white/20"
                      }`}
                      aria-pressed={locale === code}
                    >
                      {LOCALE_LABELS[code]}
                    </button>
                  ))}
                </div>
              </div>

              {/* 1-Tap Quick Find Grid */}
              <div className="mt-5 border-b border-white/15 pb-5">
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F4D6D4]">
                  Quick Access
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {quickFindLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[42px] items-center justify-center rounded-lg px-3 text-center text-xs font-bold transition-colors ${
                        item.highlight
                          ? "bg-[#F2C349] text-[#141414] hover:bg-white"
                          : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Full Categorized Links */}
              <nav className="mt-5 flex-1 space-y-5" aria-label="All school pages">
                {navGroups.map((group) => (
                  <div key={group.label}>
                    <Link
                      href={group.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 text-base font-bold text-[#F2C349] hover:text-white"
                    >
                      <span>{group.label}</span>
                      {group.badge && (
                        <span className="rounded bg-[#A31F19] px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                          {group.badge}
                        </span>
                      )}
                    </Link>
                    {group.children && (
                      <div className="mt-2 space-y-1.5 border-l border-white/20 pl-3.5">
                        {group.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1 text-sm text-white/85 hover:text-white"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              <div className="mt-6 border-t border-white/15 pt-5 text-xs text-white/75">
                <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="flex items-center gap-2 hover:text-white">
                  <Phone className="h-3.5 w-3.5 text-[#F2C349]" aria-hidden="true" />
                  <span>{settings.phone}</span>
                </a>
                <a href={`mailto:${settings.email}`} className="mt-2 flex items-center gap-2 hover:text-white">
                  <Mail className="h-3.5 w-3.5 text-[#F2C349]" aria-hidden="true" />
                  <span>{settings.email}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // ── INNER PAGES: Clean Sticky White Institutional Header ──
  return (
    <>
      <div className="bg-[#1F4E4F] text-white">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-2 px-4 text-xs sm:px-6 lg:px-8">
          <div className="min-w-0 flex-1 text-white/90">
            <span className="sm:hidden">AVK · Kesharpura · Est. 1983</span>
            <span className="hidden truncate sm:inline">{settings.affiliationLabel}</span>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="hidden items-center gap-1.5 tabular-nums text-white/90 hover:text-white md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="hidden items-center gap-1.5 text-white/90 hover:text-white lg:inline-flex"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{settings.email}</span>
            </a>
            <div className="flex items-center gap-1" role="group" aria-label="Language switcher">
              {(["en", "gu", "hi"] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`min-h-[28px] rounded px-2 text-xs font-medium transition-colors ${
                    locale === code
                      ? "bg-[#A31F19] text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                  aria-pressed={locale === code}
                >
                  {LOCALE_LABELS[code]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 rounded-b-[20px] border-b border-[#E6E8E8] bg-white shadow-md sm:rounded-b-[28px]">
        <div className="mx-auto flex h-[84px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[96px] lg:px-8">
          <Link href="/" className="flex min-w-0 shrink-0 items-center" aria-label={settings.schoolName}>
            <img
              src="/images/ashish-vidhyalay-lockup.png"
              alt={`${settings.schoolName} | Shree Unnati Edu Trust, Primary, Secondary & Higher Secondary`}
              width={480}
              height={110}
              className="h-12 w-auto max-w-[230px] object-contain sm:h-14 sm:max-w-[300px] lg:h-[64px] lg:max-w-none"
            />
          </Link>

          <nav className="hidden items-center gap-1.5 xl:flex" aria-label="Main navigation">
            {navGroups.map((group) => {
              const active = isActive(group.href);
              const isOpen = openDropdown === group.label;
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => group.children && setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={group.href}
                    className={`group/nav relative inline-flex min-h-[48px] items-center gap-1.5 px-3 text-[16px] font-medium tracking-[-0.01em] transition-colors ${
                      active || isOpen
                        ? "text-[#1F4E4F]"
                        : "text-[#232323] hover:text-[#1F4E4F]"
                    }`}
                  >
                    <span className="relative inline-flex items-center">
                      {group.badge && (
                        <span className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-[3px] bg-[#A31F19] px-1.5 py-[2px] text-[9px] font-bold uppercase leading-none tracking-[0.1em] text-white shadow-sm">
                          {group.badge}
                        </span>
                      )}
                      {group.label}
                    </span>
                    {group.children && (
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#A31F19]" : "text-[#646D6D] group-hover/nav:text-[#1F4E4F]"
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`pointer-events-none absolute inset-x-3 bottom-1 h-[2px] bg-[#A31F19] transition-transform duration-200 origin-left ${
                        active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>

                  {group.children && isOpen && (
                    <div className="absolute left-0 top-full z-50 w-60 border border-[#E6E8E8] border-t-2 border-t-[#1F4E4F] bg-white py-2 shadow-xl">
                      {group.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2.5 text-[14.5px] text-[#232323] transition-all duration-150 hover:bg-[#F0F6F6] hover:pl-5 hover:text-[#1F4E4F]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#D7DCDC] bg-white px-3.5 text-sm font-medium text-[#232323] xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            <span>{mobileOpen ? t.nav.close : t.nav.menu}</span>
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="max-h-[calc(100svh-84px)] overflow-y-auto overscroll-contain border-t border-[#E6E8E8] bg-white px-4 pb-8 pt-4 shadow-xl xl:hidden"
          >
            <div className="mb-4 border-b border-[#E6E8E8] pb-4">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#A31F19]">
                Quick Access
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {quickFindLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[42px] items-center justify-center rounded-lg px-2.5 text-center text-xs font-bold transition-colors ${
                      item.highlight
                        ? "bg-[#183D3E] text-[#F2C349]"
                        : "border border-[#D7DCDC] bg-[#FAF8F5] text-[#183D3E] hover:bg-[#F0F6F6]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <nav className="grid grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Mobile navigation">
              {navGroups.map((group) => (
                <div key={group.label} className="space-y-1">
                  <Link
                    href={group.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-semibold ${
                      isActive(group.href)
                        ? "bg-[#F0F6F6] text-[#1F4E4F]"
                        : "text-[#232323] hover:bg-[#F0F6F6]"
                    }`}
                  >
                    <span>{group.label}</span>
                    {group.badge && (
                      <span className="rounded-full bg-[#A31F19] px-2 py-0.5 text-[10px] font-bold text-white">
                        {group.badge}
                      </span>
                    )}
                  </Link>
                  {group.children && (
                    <div className="space-y-0.5 pl-4">
                      {group.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex min-h-[38px] items-center px-3 text-[13px] text-[#4F5B5B] hover:bg-[#F0F6F6] hover:text-[#1F4E4F]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
