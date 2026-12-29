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
      className="fixed right-0 top-1/2 z-30 flex items-center justify-center rounded-r-lg bg-[#F2C349] px-1.5 py-4 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-[#141414] shadow-xl transition-all duration-200 hover:bg-[#E6B330] sm:rounded-r-xl sm:px-3 sm:py-7 sm:text-[15px] sm:tracking-[0.14em] sm:hover:px-3.5"
      style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
    >
      Admission {academicYear}
    </Link>
  );
}
