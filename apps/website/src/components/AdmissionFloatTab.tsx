"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdmissionFloatTab({
  academicYear,
  isOpen,
}: {
  academicYear: string;
  isOpen: boolean;
}) {
  const pathname = usePathname();
  if (!isOpen || pathname === "/admissions") return null;

  return (
    <Link
      href="/admissions"
      aria-label={`Admission ${academicYear}`}
      className="fixed right-0 top-1/2 z-30 hidden items-center justify-center rounded-r-xl bg-[#F2C349] px-2.5 py-5 text-[13px] font-extrabold uppercase tracking-[0.13em] text-[#141414] shadow-xl transition-all duration-200 hover:bg-[#E6B330] md:flex lg:px-3 lg:py-6 lg:text-[14px] lg:hover:px-3.5"
      style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
    >
      Admission {academicYear}
    </Link>
  );
}
