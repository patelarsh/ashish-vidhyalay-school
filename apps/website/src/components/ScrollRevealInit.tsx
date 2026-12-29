"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollRevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const main = document.querySelector("main");
    if (!main) return;

    const explicitTargets = Array.from(
      main.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    const sectionTargets = Array.from(
      main.querySelectorAll<HTMLElement>("section")
    ).filter((sec, idx) => {
      // Never hide the first hero section (keeps LCP instant & crisp)
      if (idx === 0) return false;
      // Skip nested sections inside another section so we don't double-fade
      if (sec.parentElement?.closest("section")) return false;
      return true;
    });

    const targets = Array.from(new Set([...sectionTargets, ...explicitTargets]));
    if (targets.length === 0) return;

    const vh = window.innerHeight || 800;

    targets.forEach((el) => {
      el.classList.add("avk-reveal");
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add("is-visible");
      }
    });

    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
