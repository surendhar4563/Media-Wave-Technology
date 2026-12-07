import type { Metadata } from "next";
import {
  ArrowRightCircle,
  CreditCard,
  ImageIcon,
  LayoutGrid,
  ShoppingCart,
  Store,
} from "lucide-react";
import { servicePagesContent } from "@/content/servicePages";
import { getServiceCardImages } from "@/lib/mediaDiscovery";
import { Reveal } from "@/components/Reveal";
import { ServicePageBanner } from "@/components/services/ServicePageBanner";

const content = servicePagesContent.eCommerce;

const ECOM_ICONS = {
  store: Store,
  catalogue: LayoutGrid,
  cart: ShoppingCart,
  checkout: CreditCard,
} as const;

export const metadata: Metadata = {
  title: content.title,
  description: content.metaDescription,
};

export default function ECommercePage() {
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
                    E-Commerce Image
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

      {/* E-commerce Solutions */}
      <section className="bg-mw-surface/60 border-y border-mw-border py-12 sm:py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14 flex flex-col gap-3">
            <Reveal>
              <h2 className="mw-h2 text-mw-navy">
                {content.gridHeading}
              </h2>
            </Reveal>
            <Reveal delayMs={70}>
              <p className="mw-paragraph text-center text-mw-muted text-pretty">
                {content.gridDescription}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {content.services.map((item, index) => {
              const Icon = ECOM_ICONS[item.icon];
              return (
                <Reveal
                  key={item.id}
                  delayMs={index * 70}
                  className="h-full"
                >
                  <article className="h-full rounded-xl bg-mw-white border border-mw-border p-5 sm:p-7 shadow-[0_6px_20px_rgba(20,26,56,0.05)] flex flex-col gap-4 mw-card-hover hover:border-mw-cyan/60">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-lg bg-mw-cyan-tint border border-mw-cyan/25 flex items-center justify-center text-mw-blue shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="mw-label tabular-nums text-mw-subtle">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mw-h3 font-bold text-mw-navy">
                      {item.title}
                    </h3>
                    <p className="mw-paragraph text-mw-muted text-pretty">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cost Factors */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pt-12 sm:pt-14 md:pt-20 pb-14 sm:pb-16 md:pb-24">
        <Reveal>
          <h2 className="mw-h2 text-mw-navy mb-4">
            {content.costSection.heading}
          </h2>
        </Reveal>
        <Reveal delayMs={60}>
          <p className="mw-paragraph text-mw-muted max-w-3xl mb-8 text-pretty">
            {content.costSection.description}
          </p>
        </Reveal>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {content.costSection.factors.map((factor, index) => (
            <Reveal
              as="li"
              key={factor}
              delayMs={(index % 2) * 70}
              className="flex items-start gap-3"
            >
              <ArrowRightCircle
                className="w-5 h-5 text-mw-cyan shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="mw-paragraph text-mw-muted">
                {factor}
              </span>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  );
}
