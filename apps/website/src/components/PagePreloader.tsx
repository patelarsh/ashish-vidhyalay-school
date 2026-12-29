"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "avk_intro_played_v1";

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
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1800);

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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#183D3E] to-[#1F4E4F] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "revealing" ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      {/* Subtle crest emblem with sweeping crimson progress ring */}
      <div className="relative flex h-36 w-36 items-center justify-center">
        <svg
          className="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 144 144"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="72"
            cy="72"
            r="67"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2.5"
          />
          <circle
            cx="72"
            cy="72"
            r="67"
            stroke="#A31F19"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="421"
            strokeDashoffset="421"
            className="avk-ring-sweep"
          />
        </svg>

        <div className="avk-crest-reveal flex h-28 w-28 items-center justify-center rounded-full bg-white p-3 shadow-2xl">
          <img
            src="/images/ashish-vidhyalay-logo.png"
            alt={schoolName}
            width={88}
            height={88}
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {/* Heritage Wordmark */}
      <div className="avk-text-rise mt-6 text-center">
        <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {schoolName}
        </p>
        <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F4D6D4]">
          Kesharpura · Est. 1983
        </p>
      </div>

      {/* Leading crimson edge along bottom of curtain */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[4px] bg-[#A31F19]"
        aria-hidden="true"
      />
    </div>
  );
}
