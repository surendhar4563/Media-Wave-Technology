import type { Metadata } from "next";
import { ImageIcon } from "lucide-react";
import { servicePagesContent } from "@/content/servicePages";
import { getServiceCardImages } from "@/lib/mediaDiscovery";
import { Reveal } from "@/components/Reveal";
import { ServicePageBanner } from "@/components/services/ServicePageBanner";
import { ServiceMediaSlot } from "@/components/services/ServiceMediaSlot";
import { ServiceCtaBanner } from "@/components/services/ServiceCtaBanner";
import { ServiceClientsStrip } from "@/components/services/ServiceClientsStrip";
import { WebDesignMetricsStrip } from "@/components/services/WebDesignMetricsStrip";

const content = servicePagesContent.webDesign;

export const metadata: Metadata = {
  title: content.title,
  description: content.metaDescription,
};

export default function WebDesignPage() {
  const images = getServiceCardImages([content.slug, "web-design-intro"]);
  const introImage = images["web-design-intro"] ?? images[content.slug] ?? null;
  const spotlightImage = images[content.slug] ?? null;

  return (
    <div className="bg-mw-white">
      <ServicePageBanner title={content.title} />

      {/* Intro Split */}
      <section className="w-full px-4 sm:px-6 md:px-10 lg:px-[10vw] py-12 sm:py-14 md:py-20">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <h2 className="mt-0 mw-h2 text-mw-navy uppercase text-balance">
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
                  alt={content.spotlight.imageAlt}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                />
              ) : (
                <div
                  role="img"
                  aria-label={content.spotlight.imageAlt}
                  className="w-full h-full lg:absolute lg:inset-0 mw-grid-light flex flex-col items-center justify-center p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-md border border-mw-border bg-mw-white flex items-center justify-center text-mw-cyan mb-3">
                    <ImageIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="mw-label uppercase tracking-[0.1em] text-mw-navy">
                    Web Design Image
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

      {/* Website Designers in Chennai */}
      <section className="w-full px-4 sm:px-6 md:px-10 lg:px-[10vw] pb-14 sm:pb-16 md:pb-20">
        <Reveal>
          <h2 className="mw-h2 text-mw-navy text-center uppercase mb-10 md:mb-14">
            {content.sectionHeading}
          </h2>
        </Reveal>
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <Reveal className="min-w-0 flex flex-col gap-4">
            <h3 className="mw-h3 font-bold text-mw-navy">
              {content.spotlight.heading}
            </h3>
            {content.spotlight.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`mw-paragraph text-pretty ${
                  index === 0 ? "font-medium text-mw-navy" : "text-mw-muted"
                }`}
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal className="min-w-0" delayMs={100}>
            <ServiceMediaSlot
              imageSrc={spotlightImage}
              alt={content.spotlight.imageAlt}
              slug={content.slug}
              placeholderLabel={content.spotlight.placeholderLabel}
            />
          </Reveal>
        </div>
      </section>

      {/* Metrics Strip */}
      <WebDesignMetricsStrip metrics={content.metrics} />

      <ServiceCtaBanner
        headline={content.cta.headline}
        description={content.cta.description}
        buttonLabel={content.cta.buttonLabel}
        buttonHref={content.cta.buttonHref}
      />

      <ServiceClientsStrip />
    </div>
  );
}
