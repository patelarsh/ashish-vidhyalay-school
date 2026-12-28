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
  const { locale, setLocale, t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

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
        { label: "Science (Grades 11 & 12)", href: "/academics" },
        { label: "Arts & Commerce", href: "/academics" },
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

  return (
    <>
      {/* Top Utility Bar (scrolls away naturally, matching reference) */}
      <div className="bg-[#1F4E4F] text-white">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-2 px-4 text-xs sm:px-6 lg:px-8">
          <div className="min-w-0 flex-1 truncate text-white/90">
            {settings.affiliationLabel}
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
                  className={`min-h-[26px] min-w-[32px] px-1.5 text-[11px] font-medium transition-colors ${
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

      {/* Main Sticky Crisp White Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#E6E8E8] bg-white">
        <div className="mx-auto flex h-[84px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[96px] lg:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-3.5">
            <img
              src="/images/ashish-vidhyalay-logo.png"
              alt={`${settings.schoolName} crest`}
              width={58}
              height={58}
              className="h-14 w-14 shrink-0 object-contain"
            />
            <div className="min-w-0">
              <span className="block truncate text-lg font-bold leading-tight tracking-tight text-[#1F4E4F] sm:text-xl">
                {settings.schoolName}
              </span>
              <span className="block truncate text-[11px] font-medium text-[#5A6565]">
                Kesharpura · Est. 1983
              </span>
            </div>
          </Link>

          {/* Right-aligned Horizontal Navigation */}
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

          {/* Mobile Menu Trigger */}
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

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div id="mobile-nav-drawer" className="border-t border-[#E6E8E8] bg-white px-4 pb-6 pt-3 xl:hidden">
            <nav className="grid grid-cols-1 gap-1 sm:grid-cols-2" aria-label="Mobile navigation">
              {navGroups.map((group) => (
                <div key={group.label}>
                  <Link
                    href={group.href}
                    className={`flex min-h-[44px] items-center justify-between px-3 text-sm font-medium ${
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
                    <div className="mb-1 ml-3 border-l border-[#DCE2E2] pl-2">
                      {group.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block py-1.5 pl-2 text-xs text-[#4F5B5B] hover:text-[#1F4E4F]"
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
