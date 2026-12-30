"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bell, X } from "lucide-react";
import type { PushNotification } from "@school-os/shared-types";

const DISMISSED_KEY = "avk_dismissed_notifications_v1";
const SEEN_OS_KEY = "avk_os_notified_v1";

function readIds(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveIds(key: string, ids: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(ids.slice(-50)));
  } catch {
    // ignore storage quota errors
  }
}

export function LiveNotificationToast() {
  const [active, setActive] = useState<PushNotification[]>([]);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [osAllowed, setOsAllowed] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    setDismissed(readIds(DISMISSED_KEY));

    if (typeof window !== "undefined" && "Notification" in window) {
      setOsAllowed(Notification.permission === "granted");
    }

    async function fetchAlerts() {
      try {
        const res = await fetch("/api/notifications", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (!mountedRef.current) return;
        const list: PushNotification[] = Array.isArray(json?.data) ? json.data : [];
        setActive(list);

        // Trigger native browser push notification for brand-new alerts if granted
        if (
          typeof window !== "undefined" &&
          "Notification" in window &&
          Notification.permission === "granted"
        ) {
          const seen = readIds(SEEN_OS_KEY);
          const fresh = list.filter((n) => !seen.includes(n.id));
          if (fresh.length > 0) {
            fresh.slice(0, 1).forEach((n) => {
              try {
                new Notification(n.title || "Ashish Vidhyalay", {
                  body: n.message || "New school update",
                  icon: "/images/ashish-vidhyalay-logo.png",
                  ...(n.imageUrl ? { image: n.imageUrl } : {}),
                } as NotificationOptions);
              } catch {
                // ignore if blocked by browser context
              }
            });
            saveIds(SEEN_OS_KEY, [...seen, ...fresh.map((n) => n.id)]);
          }
        }
      } catch {
        // silent fail on network hiccup
      }
    }

    fetchAlerts();
    const timer = window.setInterval(fetchAlerts, 30000);

    return () => {
      mountedRef.current = false;
      window.clearInterval(timer);
    };
  }, []);

  const visible = active.filter((n) => !dismissed.includes(n.id));
  const current = visible[0];
  if (!current) return null;

  function dismiss(id: string) {
    const next = [...dismissed, id];
    setDismissed(next);
    saveIds(DISMISSED_KEY, next);
  }

  async function enableBrowserAlerts() {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    try {
      const permission = await Notification.requestPermission();
      setOsAllowed(permission === "granted");
    } catch {
      // ignore
    }
  }

  const accent =
    current.level === "URGENT"
      ? {
          ring: "border-[#A31F19]",
          badge: "bg-[#A31F19] text-white",
          label: "Urgent Alert",
        }
      : current.level === "IMPORTANT"
        ? {
            ring: "border-[#F2C349]",
            badge: "bg-[#F2C349] text-[#141414]",
            label: "Important Update",
          }
        : {
            ring: "border-white/25",
            badge: "bg-white/15 text-white",
            label: "School Alert",
          };

  const isExternal =
    current.linkUrl &&
    (current.linkUrl.startsWith("http://") || current.linkUrl.startsWith("https://"));

  const hasText = Boolean(current.title || current.message);
  const showFooter = Boolean(hasText || current.linkUrl);

  return (
    <div
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:px-6 sm:pt-6"
      role="dialog"
      aria-modal="true"
      aria-label={current.title || "School notification"}
    >
      {/* Soft backdrop dim — click outside to dismiss */}
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={() => dismiss(current.id)}
        aria-hidden="true"
      />

      <aside
        role="status"
        aria-live="polite"
        className={`relative z-10 max-h-[calc(100svh-32px)] w-full max-w-lg overflow-y-auto rounded-2xl border-2 bg-[#183D3E] text-white shadow-2xl transition-all duration-300 sm:max-h-[calc(100svh-48px)] sm:max-w-xl ${accent.ring}`}
      >
        <button
          type="button"
          onClick={() => dismiss(current.id)}
          aria-label="Close notification"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white shadow-md backdrop-blur-xs transition-colors hover:bg-[#A31F19]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {current.imageUrl && (
          <div className="w-full bg-[#123031]">
            <img
              src={current.imageUrl}
              alt={current.title || "School alert"}
              className={`mx-auto block h-auto w-full object-contain ${
                showFooter ? "max-h-[65svh]" : "max-h-[82svh]"
              }`}
            />
          </div>
        )}

        {showFooter && (
          <div className="p-4 sm:p-5">
            {hasText && (
              <>
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] ${accent.badge}`}>
                    <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                    {accent.label}
                  </span>
                  {visible.length > 1 && (
                    <span className="text-[11px] font-semibold text-white/75">
                      +{visible.length - 1} more
                    </span>
                  )}
                </div>

                {current.title && (
                  <h3 className="mt-2.5 text-lg font-bold leading-snug text-white sm:text-xl">
                    {current.title}
                  </h3>
                )}
                {current.message && (
                  <p className="mt-1.5 text-sm leading-relaxed text-white/90">
                    {current.message}
                  </p>
                )}
              </>
            )}

            <div className={`${hasText ? "mt-4" : ""} flex flex-wrap items-center justify-between gap-3`}>
              <div className="flex flex-wrap items-center gap-2.5">
                {current.linkUrl &&
                  (isExternal ? (
                    <a
                      href={current.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F2C349] px-5 text-xs font-extrabold text-[#141414] transition-colors hover:bg-white sm:text-sm"
                    >
                      <span>{current.linkLabel || "View Details"}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={current.linkUrl}
                      onClick={() => dismiss(current.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F2C349] px-5 text-xs font-extrabold text-[#141414] transition-colors hover:bg-white sm:text-sm"
                    >
                      <span>{current.linkLabel || "View Details"}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ))}
                <button
                  type="button"
                  onClick={() => dismiss(current.id)}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-white/25 px-4 text-xs font-semibold text-white/90 hover:bg-white/10"
                >
                  Close
                </button>
              </div>

              {typeof window !== "undefined" && "Notification" in window && !osAllowed && (
                <button
                  type="button"
                  onClick={enableBrowserAlerts}
                  className="text-[11px] font-semibold text-white/75 underline hover:text-[#F2C349]"
                >
                  Enable browser alerts
                </button>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
