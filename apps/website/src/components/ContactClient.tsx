"use client";

import { useState } from "react";
import Link from "next/link";
import type { SchoolSettings } from "@school-os/shared-types";
import {
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const MAP_QUERY = encodeURIComponent(
  "Ashish Vidhyalay, Kesharpura, Idar, Sabarkantha, Gujarat 383230"
);

export function ContactClient({ settings }: { settings: SchoolSettings }) {
  const [form, setForm] = useState({
    senderName: "",
    senderEmail: "",
    senderPhone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Where is Ashish Vidhyalay located?",
      a: `Our campus is located at ${settings.address}.`,
    },
    {
      q: "What are the school office timings?",
      a: `The school office is open ${settings.officeHours}. You are welcome to call us or visit during office hours for admission and administrative queries.`,
    },
    {
      q: "Whom do I contact for admissions?",
      a: "You can submit the Admission Inquiry form above, call the school office directly, or apply online through our Admissions page. Save your tracking code after submitting an application.",
    },
    {
      q: "Which grades, medium, and streams are offered?",
      a: "Ashish Vidhyalay offers Gujarati-medium education from Primary through Secondary and Higher Secondary levels, including Science, Arts, and Commerce streams.",
    },
    {
      q: "Is school bus transport available for nearby villages?",
      a: "Yes. Dedicated school buses serve Kesharpura and surrounding villages across Idar taluka and nearby areas. Visit the Transport page for route details and timings.",
    },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSent(false);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error?.message || "Please complete all fields.");
        return;
      }
      setSent(true);
      setForm({
        senderName: "",
        senderEmail: "",
        senderPhone: "",
        subject: "",
        message: "",
      });
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      {/* 2. Overview Band */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
            Overview
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#1F4E4F] sm:text-4xl">
            Dedicated to Disciplined Rural Education Since 1983
          </h2>
          <p className="mx-auto mt-5 max-w-[68ch] text-[16px] leading-[1.8] text-[#4F5B5B]">
            Managed by Shree Unnati Education Trust, {settings.schoolName} prioritizes creating a welcoming, disciplined environment where students build strong academic foundations alongside character, humility, and confidence. From foundational Primary learning through Secondary and Higher Secondary streams (Science, Arts, and Commerce), our campus serves families across Kesharpura, Idar, and surrounding villages in Sabarkantha.
          </p>
        </div>
      </section>

      {/* 3. Admission Inquiry Band */}
      <section id="inquiry-form" className="scroll-mt-24 border-y border-[#DCE2E2] bg-[#F0F6F6] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
              Get in Touch with Us
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4E4F] sm:text-4xl">
              Admission Inquiry
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#4F5B5B]">
              We are here to address all your questions regarding admissions, academics, school transport, or campus visits. Send us a message and our school office will get back to you promptly.
            </p>

            <div className="mt-8 border-t border-[#1F4E4F]/15 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1F4E4F]">
                Direct Contact
              </p>
              <div className="mt-4 space-y-3 text-sm text-[#232323]">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 font-medium hover:text-[#A31F19]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
                  <span className="tabular-nums">{settings.phone}</span>
                </a>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 font-medium hover:text-[#A31F19]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
                  <span>{settings.email}</span>
                </a>
                <p className="flex items-start gap-3 text-[#4F5B5B]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
                  <span>{settings.officeHours}</span>
                </p>
              </div>
              <Link
                href="/admissions"
                className="mt-6 inline-flex items-center gap-1.5 border-b-2 border-[#A31F19] pb-1 text-sm font-semibold text-[#A31F19] transition-colors hover:border-[#1F4E4F] hover:text-[#1F4E4F]"
              >
                Submit Full Admission Application
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border border-[#DCE2E2] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold text-[#1F4E4F]">Inquire Now</h3>

            {sent ? (
              <div className="mt-5 border border-[#1F4E4F]/25 bg-[#F0F6F6] p-6 text-sm text-[#1F4E4F]">
                <p className="font-semibold">Thank you! Your inquiry has been received.</p>
                <p className="mt-1 text-[#4F5B5B]">
                  Our school office will review your message and contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 inline-flex min-h-[42px] items-center border border-[#1F4E4F] bg-white px-4 text-sm font-semibold text-[#1F4E4F] transition-colors hover:bg-[#1F4E4F] hover:text-white"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {error && (
                  <div
                    className="border border-red-300 bg-red-50 p-3 text-sm text-red-800"
                    role="alert"
                  >
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="senderName" className="block text-sm font-medium text-[#232323]">
                      Your Name *
                    </label>
                    <input
                      id="senderName"
                      type="text"
                      required
                      value={form.senderName}
                      onChange={(e) => setForm({ ...form, senderName: e.target.value })}
                      placeholder="Full name"
                      className="mt-1.5 min-h-[46px] w-full border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#1F4E4F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="senderPhone" className="block text-sm font-medium text-[#232323]">
                      Phone Number *
                    </label>
                    <input
                      id="senderPhone"
                      type="tel"
                      required
                      value={form.senderPhone}
                      onChange={(e) => setForm({ ...form, senderPhone: e.target.value })}
                      placeholder="+91 9XXXXXXXXX"
                      className="mt-1.5 min-h-[46px] w-full border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#1F4E4F] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="senderEmail" className="block text-sm font-medium text-[#232323]">
                    Email Address *
                  </label>
                  <input
                    id="senderEmail"
                    type="email"
                    required
                    value={form.senderEmail}
                    onChange={(e) => setForm({ ...form, senderEmail: e.target.value })}
                    placeholder="email@example.com"
                    className="mt-1.5 min-h-[46px] w-full border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#1F4E4F] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[#232323]">
                    Subject *
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Admission, campus visit, transport..."
                    className="mt-1.5 min-h-[46px] w-full border border-[#DCE2E2] bg-white px-3.5 text-sm text-[#232323] focus:border-[#1F4E4F] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#232323]">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your question here..."
                    className="mt-1.5 w-full border border-[#DCE2E2] bg-white px-3.5 py-2.5 text-sm text-[#232323] focus:border-[#1F4E4F] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] items-center gap-2 bg-[#A31F19] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#871712] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Submit Inquiry"}
                  {!submitting && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. Location — Visit Our School Band */}
      <section className="bg-[#FCF5F5] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
              Location
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4E4F] sm:text-4xl">
              Visit Our School
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#4F5B5B]">
              We warmly welcome parents and families to visit the {settings.schoolName} campus in Kesharpura. Meet our leadership team, see our classrooms and facilities, and discuss your child&apos;s educational journey.
            </p>

            <div className="mt-7 space-y-4 border-t border-[#A31F19]/15 pt-6 text-sm text-[#232323]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
                <span className="leading-relaxed">{settings.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="font-medium hover:text-[#A31F19]">
                  {settings.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#A31F19]" aria-hidden="true" />
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="font-medium tabular-nums hover:text-[#A31F19]"
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 border border-[#1F4E4F] bg-white px-5 text-sm font-semibold text-[#1F4E4F] transition-colors hover:bg-[#1F4E4F] hover:text-white"
            >
              Open in Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden border border-[#DCE2E2] bg-white shadow-sm">
              <iframe
                title="Ashish Vidhyalay Kesharpura Map Location"
                src={`https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[360px] w-full border-0 sm:h-[420px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions Accordion */}
      <section className="border-t border-[#E5E8E8] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A31F19]">
              Help &amp; Information
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4E4F] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#DCE2E2] border-y border-[#DCE2E2]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[16px] font-semibold text-[#1F4E4F] transition-colors hover:text-[#A31F19]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#A31F19] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-[15px] leading-[1.7] text-[#4F5B5B]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
