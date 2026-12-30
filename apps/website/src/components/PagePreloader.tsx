"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "avk_intro_played_v2";

export function PagePreloader({ schoolName }: { schoolName: string }) {
  const [phase, setPhase] = useState<"loading" | "revealing" | "done">("loading");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || sessionStorage.getItem(SESSION_KEY) === "1") {
      setPhase("done");
      return;
    }

    sessionStorage.setItem(SESSION_KEY, "1");

    const revealTimer = window.setTimeout(() => {
      setPhase("revealing");
    }, 650);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1050);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden={phase === "revealing"}
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-400 ease-out ${
        phase === "revealing" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <img
        src="/images/ashish-vidhyalay-logo.png"
        alt={schoolName}
        width={96}
        height={96}
        className="avk-crest-reveal h-20 w-20 object-contain sm:h-24 sm:w-24"
      />

      <div
        className="mt-5 h-[2px] w-24 overflow-hidden rounded-full bg-[#183D3E]/12"
        aria-hidden="true"
      >
        <div className="avk-minimal-bar h-full w-full origin-left bg-[#183D3E]" />
      </div>
    </div>
  );
}
