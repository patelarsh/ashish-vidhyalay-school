"use client";

import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import type { SchoolSettings } from "@school-os/shared-types";

export function SiteFooter({ settings }: { settings: SchoolSettings }) {
  const year = new Date().getFullYear();

  return (
    <div className="bg-white px-2 pt-3 sm:px-3 sm:pt-4">
      <footer className="relative overflow-hidden rounded-t-[20px] bg-[#183D3E] text-white shadow-lg sm:rounded-t-[28px]">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Quick Links Row with inset hairline divider */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-white/15 py-6 text-[13.5px]">
            <span className="font-bold uppercase tracking-[0.08em] text-[#F2C349]">Quick Links</span>
          <Link href="/about" className="text-white/85 transition-colors hover:text-white hover:underline">
            Who We Are
          </Link>
          <Link href="/campus" className="text-white/85 transition-colors hover:text-white hover:underline">
            Our Infrastructure
          </Link>
          <Link href="/transport" className="text-white/85 transition-colors hover:text-white hover:underline">
            Transportation
          </Link>
          <Link href="/notices" className="text-white/85 transition-colors hover:text-white hover:underline">
            Notices &amp; Circulars
          </Link>
          <a
            href="http://localhost:3001"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/85 transition-colors hover:text-white hover:underline"
          >
            Staff Admin
          </a>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Logo Lockup & Verified Contact */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-md">
                <img
                  src="/images/ashish-vidhyalay-logo.png"
                  alt={`${settings.schoolName} crest`}
                  width={52}
                  height={52}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-2xl font-bold leading-tight tracking-tight text-white">
                  {settings.schoolName}
                </p>
                <p className="mt-0.5 text-[11px] font-medium tracking-wide text-white/80">
                  GSEB · Gujarati Medium · Est. 1983
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-3.5 text-[13.5px] leading-relaxed text-white/90">
              <p className="flex max-w-sm items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-white/75" aria-hidden="true" />
                <span>{settings.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-white/75" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="hover:text-white hover:underline">
                  {settings.email}
                </a>
              </p>
              <p className="flex items-center gap-3 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-white/75" aria-hidden="true" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white hover:underline"
                >
                  {settings.phone}
                </a>
              </p>
            </div>

            {/* Social Media Links (rendered only when configured in Admin > Settings) */}
            {(settings.facebookUrl || settings.instagramUrl || settings.youtubeUrl) && (
              <div className="mt-6 flex items-center gap-3" aria-label="Official social media links">
                {settings.facebookUrl && (
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ashish Vidhyalay on Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/90 transition-colors hover:border-white hover:bg-white hover:text-[#1F4E4F]"
                  >
                    <Facebook className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ashish Vidhyalay on Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/90 transition-colors hover:border-white hover:bg-white hover:text-[#1F4E4F]"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {settings.youtubeUrl && (
                  <a
                    href={settings.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ashish Vidhyalay on YouTube"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/90 transition-colors hover:border-white hover:bg-white hover:text-[#1F4E4F]"
                  >
                    <Youtube className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Learning */}
          <div className="lg:col-span-2">
            <h2 className="text-[14px] font-bold text-white">Learning</h2>
            <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/85">
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-white hover:underline">
                  Primary Wing
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-white hover:underline">
                  Secondary Wing
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-white hover:underline">
                  Science Stream
                </Link>
              </li>
              <li>
                <Link href="/academics#arts-commerce" className="hover:text-white hover:underline">
                  Arts &amp; Commerce
                </Link>
              </li>
              <li>
                <Link href="/papers" className="hover:text-white hover:underline">
                  Old Exam Papers
                </Link>
              </li>
              <li>
                <Link href="/results" className="hover:text-white hover:underline">
                  Exam Results
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Life at School */}
          <div className="lg:col-span-3">
            <h2 className="text-[14px] font-bold text-white">Life at School</h2>
            <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/85">
              <li>
                <Link href="/campus" className="hover:text-white hover:underline">
                  Campus Gallery
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white hover:underline">
                  Events &amp; Calendar
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="hover:text-white hover:underline">
                  Leadership &amp; Faculty
                </Link>
              </li>
              <li>
                <Link href="/transport" className="hover:text-white hover:underline">
                  School Bus Routes
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-white hover:underline">
                  Notice Board
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Admissions */}
          <div className="lg:col-span-2">
            <h2 className="text-[14px] font-bold text-white">Admissions</h2>
            <ul className="mt-5 space-y-3.5 text-[13.5px] text-white/85">
              <li>
                <Link href="/admissions" className="hover:text-white hover:underline">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-white hover:underline">
                  Inquire Now
                </Link>
              </li>
              <li>
                <Link href="/admissions#status" className="hover:text-white hover:underline">
                  Track Status
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:underline">
                  Contact Office
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Low-transparency full-width architectural building sketch watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-[1] -mt-20 w-full overflow-hidden select-none sm:-mt-28 lg:-mt-40"
      >
        <img
          src="/images/footer-building-sketch.png?v=2"
          alt=""
          width={1600}
          height={520}
          loading="lazy"
          className="block h-auto w-full object-cover object-bottom opacity-[0.07] invert mix-blend-screen"
        />
      </div>

      {/* Bottom Copyright Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#123031]">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2.5 px-4 pb-20 pt-5 text-center text-[13px] text-white/80 sm:flex-row sm:items-center sm:justify-between sm:py-5 sm:pl-20 sm:pr-20 sm:text-left lg:px-8 lg:pr-24">
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
            <span>© {year} {settings.schoolName} (Shree Unnati Edu Trust)</span>
            <span className="hidden text-white/40 sm:inline" aria-hidden="true">•</span>
            <span className="whitespace-nowrap">
              Developed By{" "}
              <a
                href="https://spaceon.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#F2C349] transition-colors hover:text-white hover:underline"
              >
                SpaceOn Technology
              </a>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/about" className="hover:text-[#F2C349] hover:underline">
              About
            </Link>
            <span aria-hidden="true">•</span>
            <Link href="/contact" className="hover:text-[#F2C349] hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </div>
      </footer>
    </div>
  );
}
