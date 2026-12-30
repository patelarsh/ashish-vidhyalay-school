"use client";

import { Phone } from "lucide-react";

export function CallFloatButton({
  phone,
  schoolName,
}: {
  phone?: string;
  schoolName: string;
}) {
  if (!phone) return null;
  const tel = phone.replace(/\s+/g, "");

  return (
    <a
      href={`tel:${tel}`}
      aria-label={`Call ${schoolName}`}
      title={`Call ${phone}`}
      className="fixed bottom-3 left-3 z-40 flex h-11 w-11 items-center justify-center rounded-full border-[2.5px] border-[#F2C349] bg-[#183D3E]/95 text-[#F2C349] shadow-2xl transition-transform duration-200 hover:scale-105 sm:bottom-6 sm:left-6 sm:h-14 sm:w-14"
    >
      <Phone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
    </a>
  );
}
