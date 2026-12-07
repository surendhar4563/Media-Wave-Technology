import { ImageIcon } from "lucide-react";
import type { AboutMetric } from "@/content/about";
import { Reveal } from "@/components/Reveal";
import { AboutJourneyMetrics } from "./AboutJourneyMetrics";

export interface AboutTeamAndMetricsSectionProps {
  headlinePrefix: string;
  headlineAccent: string;
  headlineSuffix: string;
  subtitle: string;
  bannerImage: string | null;
  bannerAlt: string;
  placeholderLabel: string;
  placeholderHint: string;
  metrics: readonly AboutMetric[];
}

export function AboutTeamAndMetricsSection({
  headlinePrefix,
  headlineAccent,
  headlineSuffix,
  subtitle,
  bannerImage,
  bannerAlt,
  placeholderLabel,
  placeholderHint,
  metrics,
}: AboutTeamAndMetricsSectionProps) {
  return (
    <section aria-labelledby="about-intro-heading" className="bg-mw-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-14 md:pt-20 pb-10 sm:pb-12 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">
          {/* Left column: About photo / placeholder */}
          <Reveal className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-mw-navy-deep border border-mw-border">
                {bannerImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={bannerImage}
                    alt={bannerAlt}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={bannerAlt}
                    className="w-full h-full mw-grid-dark flex flex-col items-center justify-center p-6 text-center"
                  >
                    <div className="w-12 h-12 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-mw-cyan mb-3">
                      <ImageIcon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                      {placeholderLabel}
                    </p>
                    <p className="mt-1 text-xs text-mw-cyan-light/80 max-w-md">
                      {placeholderHint}
                    </p>
                  </div>
                )}
            </div>
          </Reveal>

          {/* Right column: Heading + summary text */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <Reveal delayMs={50}>
              <h2
                id="about-intro-heading"
                className="mt-0 mw-h2 text-mw-navy text-balance"
              >
                {headlinePrefix}{" "}
                <span className="text-mw-blue-mid">{headlineAccent}</span>{" "}
                {headlineSuffix}
              </h2>
            </Reveal>

            <Reveal delayMs={120}>
              <p className="mt-5 sm:mt-6 mw-paragraph font-medium text-mw-muted max-w-xl text-pretty">
                {subtitle}
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Statistics Section — Navy/Cyan Panel with Overlapping White Cards */}
      <AboutJourneyMetrics metrics={metrics} />
    </section>
  );
}
