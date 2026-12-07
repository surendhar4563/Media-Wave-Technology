import { ArrowDown, ImageIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export interface CareersHeroSectionProps {
  eyebrowLeft: string;
  roleCount: number;
  headline: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageSrc: string | null;
  imageAlt: string;
  imagePlaceholderLabel: string;
  imagePlaceholderHint: string;
  captionLeft: string;
  captionRight: string;
}

export function CareersHeroSection({
  eyebrowLeft,
  roleCount,
  headline,
  description,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  imageSrc,
  imageAlt,
  imagePlaceholderLabel,
  imagePlaceholderHint,
  captionLeft,
  captionRight,
}: CareersHeroSectionProps) {
  return (
    <section className="border-b border-mw-border bg-mw-white lg:min-h-[65vh] lg:flex lg:items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14 md:py-16 lg:py-[80px] grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Reveal delayMs={0}>
            <div className="flex flex-wrap items-center gap-3 mw-label uppercase tracking-[0.12em]">
              <span className="text-mw-blue">{eyebrowLeft}</span>
              <span className="text-mw-border-strong" aria-hidden="true">
                /
              </span>
              <span className="text-mw-muted tabular-nums">
                {roleCount} OPEN ROLES
              </span>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <h1 className="mw-h1 text-mw-navy text-balance max-w-2xl mb-1">
              {headline}
            </h1>
          </Reveal>

          <Reveal delayMs={120}>
            <p className="mw-paragraph font-medium text-mw-muted max-w-prose text-pretty">
              {description}
            </p>
          </Reveal>

          <Reveal delayMs={180}>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={primaryCtaHref}
                className="mw-cta-btn mw-btn-text inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-mw-cyan text-mw-cyan-ink uppercase tracking-[0.06em] hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy focus-visible:ring-offset-2 focus-visible:ring-offset-mw-white"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={secondaryCtaHref}
                className="mw-cta-btn-secondary mw-btn-text inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-mw-border-strong bg-mw-white text-mw-navy uppercase tracking-[0.06em] hover:border-mw-cyan hover:text-mw-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-mw-white"
              >
                <span>{secondaryCtaLabel}</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5 flex flex-col gap-3" delayMs={80}>
          <div className="overflow-hidden rounded-lg border border-mw-border bg-mw-surface h-52 sm:h-64 lg:h-80">
            {imageSrc ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={imageSrc}
                alt={imageAlt}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div
                role="img"
                aria-label={imageAlt}
                className="w-full h-full mw-grid-light flex flex-col items-center justify-center p-6 text-center"
              >
                <div className="w-12 h-12 rounded-md border border-mw-border bg-mw-white flex items-center justify-center text-mw-cyan mb-3">
                  <ImageIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-body text-xs font-semibold uppercase tracking-[0.12em] text-mw-navy">
                  {imagePlaceholderLabel}
                </p>
                <p className="mt-1 font-body text-xs text-mw-subtle">
                  {imagePlaceholderHint}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-1 mw-label uppercase tracking-[0.08em] text-mw-subtle">
            <span>{captionLeft}</span>
            <span>{captionRight}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
