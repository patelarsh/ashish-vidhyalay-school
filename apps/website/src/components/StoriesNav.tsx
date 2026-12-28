import Link from "next/link";

interface StoriesNavProps {
  active: "news" | "notices" | "events" | "campus";
}

const TABS: { id: StoriesNavProps["active"]; label: string; href: string }[] = [
  { id: "news", label: "All Stories", href: "/news" },
  { id: "notices", label: "Notices & Circulars", href: "/notices" },
  { id: "events", label: "Events & Calendar", href: "/events" },
  { id: "campus", label: "Campus Gallery", href: "/campus" },
];

export function StoriesNav({ active }: StoriesNavProps) {
  return (
    <div className="border-b border-[#DCE2E2] bg-white">
      <nav
        className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:flex sm:flex-wrap sm:items-center sm:gap-2 sm:px-6 lg:px-8"
        aria-label="Events and news sections"
      >
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <Link
              key={tab.id}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={`relative px-2 py-3.5 text-center text-[13px] font-medium transition-colors sm:px-4 sm:py-4 sm:text-left sm:text-sm ${
                isActive
                  ? "font-semibold text-[#1F4E4F]"
                  : "text-[#5A6565] hover:text-[#1F4E4F]"
              }`}
            >
              {tab.label}
              {isActive && (
                <span
                  className="absolute inset-x-2 bottom-0 h-[3px] bg-[#A31F19] sm:inset-x-4"
                  aria-hidden="true"
                />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
