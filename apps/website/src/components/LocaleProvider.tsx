"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Locale } from "@school-os/shared-types";
import { SITE_STRINGS, type SiteStrings } from "@/lib/i18n";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: SiteStrings;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("school_os_locale") as Locale | null;
      if (saved === "en" || saved === "gu" || saved === "hi") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("school_os_locale", next);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: SITE_STRINGS[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}
