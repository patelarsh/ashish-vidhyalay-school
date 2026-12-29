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
    <div className="bg-white px-2 pt-2 sm:px-3 sm:pt-3">
      <section className="relative overflow-hidden rounded-[20px] bg-[#183D3E] shadow-lg sm:rounded-[28px]">
        <img
          src={image}
          alt={alt}
          width={1600}
          height={600}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#183D3E]/95 via-[#1F4E4F]/85 to-[#183D3E]/55"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[240px] max-w-7xl flex-col justify-center px-5 py-10 sm:min-h-[300px] sm:px-8 sm:py-14 lg:min-h-[360px] lg:px-10 lg:py-20">
          <nav
            className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/75 sm:mb-4"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-[#F2C349]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#F2C349]" aria-hidden="true" />
            <span className="text-white">{currentLabel}</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2C349]">
            {eyebrow}
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:mt-4 sm:text-base">
            {subtitle}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {primaryCta &&
                (primaryCta.href.startsWith("#") ? (
                  <a
                    href={primaryCta.href}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F2C349] px-7 text-sm font-bold text-[#141414] shadow-md transition-colors hover:bg-[#E6B330]"
                  >
                    {primaryCta.label}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F2C349] px-7 text-sm font-bold text-[#141414] shadow-md transition-colors hover:bg-[#E6B330]"
                  >
                    {primaryCta.label}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ))}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/45 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
