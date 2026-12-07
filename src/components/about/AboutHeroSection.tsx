import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export interface AboutHeroSectionProps {
  breadcrumbHomeLabel: string;
  breadcrumbCurrent: string;
  headlinePrefix: string;
  headlineAccent: string;
  headlineSuffix: string;
  subtitle: string;
}

export function AboutHeroSection({
  breadcrumbHomeLabel,
  breadcrumbCurrent,
  headlinePrefix,
  headlineAccent,
  headlineSuffix,
  subtitle,
}: AboutHeroSectionProps) {
  return (
    <section className="bg-mw-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-14 md:pt-20 pb-8 text-center flex flex-col items-center gap-5 md:gap-6">
        <Reveal delayMs={0}>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 mw-label uppercase tracking-[0.12em] text-mw-muted"
          >
            <Link
              href="/"
              className="transition-colors duration-150 hover:text-mw-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan rounded-sm"
            >
              {breadcrumbHomeLabel}
            </Link>
            <span aria-hidden="true" className="text-mw-blue-mid">
              •
            </span>
            <span className="text-mw-blue">{breadcrumbCurrent}</span>
          </nav>
        </Reveal>

        <Reveal delayMs={60}>
          <h1 className="mw-h1 text-mw-navy text-balance max-w-4xl">
            {headlinePrefix}{" "}
            <span className="text-mw-blue-mid">{headlineAccent}</span>{" "}
            {headlineSuffix}
          </h1>
        </Reveal>

        <Reveal delayMs={120}>
          <p className="mw-paragraph font-medium text-center text-mw-muted max-w-2xl text-pretty">
            {subtitle}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
