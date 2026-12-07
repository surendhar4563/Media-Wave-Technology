import type { Metadata } from "next";
import {
  ArrowRightCircle,
  ImageIcon,
  Layers,
  LayoutGrid,
  ShieldCheck,
} from "lucide-react";
import { servicePagesContent } from "@/content/servicePages";
import { getServiceCardImages } from "@/lib/mediaDiscovery";
import { Reveal } from "@/components/Reveal";
import { ServicePageBanner } from "@/components/services/ServicePageBanner";
import { ServiceClientsStrip } from "@/components/services/ServiceClientsStrip";

const content = servicePagesContent.webDevelopment;

const PILLAR_ICONS = {
  layers: Layers,
  grid: LayoutGrid,
  shield: ShieldCheck,
} as const;

export const metadata: Metadata = {
  title: content.title,
  description: content.metaDescription,
};

export default function WebDevelopmentPage() {
  const images = getServiceCardImages([content.slug]);
  const introImage = images[content.slug] ?? null;

  return (
    <div className="bg-mw-white">
      <ServicePageBanner title={content.title} />

      {/* Intro Split */}
      <section className="w-full px-4 sm:px-6 md:px-10 lg:px-[10vw] py-12 sm:py-14 md:py-20">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <h2 className="mt-0 mw-h2 text-mw-navy text-balance">
            {content.intro.headingPrefix}{" "}
            <span className="relative inline-block pb-2.5">
              {content.intro.headingHighlight}
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[4px] rounded-sm bg-mw-cyan"
              />
            </span>
          </h2>
        </Reveal>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <Reveal className="h-full min-w-0">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full overflow-hidden rounded-xl border border-mw-border bg-mw-surface">
              {introImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={introImage}
                  alt={content.intro.imageAlt}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                />
              ) : (
                <div
                  role="img"
                  aria-label={content.intro.imageAlt}
                  className="w-full h-full lg:absolute lg:inset-0 mw-grid-light flex flex-col items-center justify-center p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-md border border-mw-border bg-mw-white flex items-center justify-center text-mw-cyan mb-3">
                    <ImageIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="mw-label uppercase tracking-[0.1em] text-mw-navy">
                    {content.intro.placeholderLabel}
                  </p>
                  <p className="mt-1 mw-caption text-mw-subtle">
                    public/images/services/{content.slug}
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          <div className="min-w-0 h-full flex flex-col justify-center gap-5 sm:gap-6">
            {content.intro.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delayMs={60 + index * 70}>
                <p
                  className={`mw-paragraph text-left leading-[1.75] text-pretty ${
                    index === 0 ? "font-medium text-mw-navy" : "text-mw-muted"
                  }`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Profits of PHP MySql Development India */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pb-14 sm:pb-16 md:pb-20">
        <Reveal>
          <h2 className="mw-h2 text-mw-navy mb-6">
            {content.phpBenefitsHeading}
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {content.phpBenefits.map((benefit, index) => (
            <Reveal key={benefit} delayMs={(index % 2) * 70}>
              <div className="flex items-center gap-3">
                <ArrowRightCircle
                  className="w-5 h-5 text-mw-cyan shrink-0"
                  aria-hidden="true"
                />
                <span className="mw-paragraph text-mw-muted">
                  {benefit}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Value Pillars */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10 pb-14 sm:pb-16 md:pb-20 flex flex-col gap-10 sm:gap-12">
        {content.pillars.map((pillar, index) => {
          const Icon = PILLAR_ICONS[pillar.icon];
          return (
            <Reveal key={pillar.id} delayMs={index * 80}>
              <article className="text-center flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-md bg-mw-surface border border-mw-border flex items-center justify-center text-mw-blue">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="mw-h3 font-bold text-mw-navy uppercase">
                  {pillar.title}
                </h3>
                <p className="mw-paragraph text-center text-mw-muted max-w-prose text-pretty">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          );
        })}
      </section>

      <ServiceClientsStrip />
    </div>
  );
}
