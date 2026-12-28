import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface CtaAction {
  label: string;
  href: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  currentLabel: string;
  primaryCta?: CtaAction;
  secondaryCta?: CtaAction;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  alt,
  currentLabel,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#183D3E]">
      <img
        src={image}
        alt={alt}
        width={1600}
        height={600}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#183D3E]/95 via-[#1F4E4F]/85 to-[#183D3E]/60"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex min-h-[320px] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:min-h-[380px] lg:px-8 lg:py-24">
        <nav
          className="mb-4 flex items-center gap-1.5 text-xs font-medium text-white/75"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-white">{currentLabel}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F4D6D4]">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
          {subtitle}
        </p>

        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {primaryCta &&
              (primaryCta.href.startsWith("#") ? (
                <a
                  href={primaryCta.href}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#A31F19] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#871712]"
                >
                  {primaryCta.label}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={primaryCta.href}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#A31F19] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#871712]"
                >
                  {primaryCta.label}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ))}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex min-h-[46px] items-center gap-2 border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
