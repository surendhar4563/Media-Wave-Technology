import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ClipboardList,
  Compass,
  Mail,
  Megaphone,
  Rocket,
  Search,
  Share2,
  Target,
  TrendingUp,
} from "lucide-react";
import { servicePagesContent } from "@/content/servicePages";
import { getServiceCardImages } from "@/lib/mediaDiscovery";
import { Reveal } from "@/components/Reveal";
import { ServicePageBanner } from "@/components/services/ServicePageBanner";
import { ServiceMediaSlot } from "@/components/services/ServiceMediaSlot";

const content = servicePagesContent.digitalMarketing;

const SERVICE_ICONS = {
  search: Search,
  target: Target,
  share: Share2,
  megaphone: Megaphone,
  mail: Mail,
  trending: TrendingUp,
} as const;

const PROCESS_ICONS = {
  compass: Compass,
  plan: ClipboardList,
  rocket: Rocket,
  chart: BarChart3,
} as const;

export const metadata: Metadata = {
  title: content.title,
  description: content.metaDescription,
};

export default function DigitalMarketingPage() {
  const images = getServiceCardImages([content.slug]);
  const seoDiagram = images[content.slug] ?? null;

  return (
    <div className="bg-mw-white">
      <ServicePageBanner title={content.title} />

      {/* SECTION 1 — Digital Marketing That Drives Growth */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-12 sm:py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-5 flex flex-col gap-4">
            <Reveal>
              <h2 className="mw-h2 text-mw-navy text-balance">
                {content.growthIntro.headingPrefix}{" "}
                <span className="border-b-4 border-mw-cyan pb-1">
                  {content.growthIntro.headingHighlight}
                </span>
              </h2>
            </Reveal>
            <Reveal delayMs={70}>
              <p className="mw-h4 text-mw-blue text-pretty">
                {content.growthIntro.supportingLine}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7 flex flex-col items-start gap-6 md:pt-1">
            <Reveal delayMs={100}>
              <p className="mw-paragraph font-medium text-mw-muted text-pretty">
                {content.growthIntro.description}
              </p>
            </Reveal>
            <Reveal delayMs={160}>
              <Link
                href={content.growthIntro.ctaHref}
                className="mw-cta-btn mw-btn-text inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-mw-cyan text-mw-cyan-ink uppercase tracking-[0.06em] hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy focus-visible:ring-offset-2"
              >
                <span>{content.growthIntro.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Our Marketing Process */}
      <section className="bg-mw-white border-t border-mw-border/70 py-12 sm:py-14 md:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 xl:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 flex flex-col gap-3">
            <Reveal>
              <h2 className="mw-h2 text-mw-navy">
                {content.processSection.heading}
              </h2>
            </Reveal>
            <Reveal delayMs={70}>
              <p className="mw-paragraph text-center text-mw-muted text-pretty">
                {content.processSection.intro}
              </p>
            </Reveal>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute top-7 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-mw-navy/25 via-mw-cyan/60 to-mw-blue/40"
            />
            <ol
              aria-label={content.processSection.heading}
              className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 items-stretch"
            >
              {content.processSection.steps.map((step, index) => {
                const Icon = PROCESS_ICONS[step.icon];
                return (
                  <Reveal
                    as="li"
                    key={step.id}
                    delayMs={index * 80}
                    className="h-full min-w-0"
                  >
                    <div className="h-full flex flex-col items-start gap-3 sm:flex-row sm:items-start sm:gap-4 md:flex-col md:items-center md:gap-5">
                      <div
                        aria-hidden="true"
                        className="relative z-10 flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-mw-white border-2 border-mw-cyan shadow-[0_8px_20px_-8px_rgba(20,26,56,0.18)]"
                      >
                        <span className="font-display text-sm sm:text-base font-bold tracking-tight text-mw-navy tabular-nums">
                          {step.number}
                        </span>
                      </div>

                      <article className="flex-1 w-full rounded-xl bg-mw-surface/50 border border-mw-border p-5 sm:p-7 shadow-[0_6px_20px_rgba(20,26,56,0.04)] flex flex-col gap-3 mw-card-hover hover:bg-mw-white hover:border-mw-cyan/60">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-lg bg-mw-cyan-tint border border-mw-cyan/25 flex items-center justify-center text-mw-blue shrink-0">
                            <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                          </div>
                          <h3 className="mw-h3 font-bold text-mw-navy">
                            <span className="sr-only">Step {step.number}: </span>
                            {step.title}
                          </h3>
                        </div>
                        <p className="mw-paragraph text-mw-muted text-pretty">
                          {step.description}
                        </p>
                      </article>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Our Digital Marketing Services */}
      <section className="bg-mw-surface border-y border-mw-border py-14 sm:py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 flex flex-col gap-3">
            <Reveal>
              <h2 className="mw-h2 text-mw-navy">
                {content.servicesSection.heading}
              </h2>
            </Reveal>
            <Reveal delayMs={70}>
              <p className="mw-paragraph text-center text-mw-muted text-pretty">
                {content.servicesSection.intro}
              </p>
            </Reveal>
          </div>

          <div className="relative pb-8">
            {/* Continuous vertical timeline rail (left on mobile, center on desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-4 left-[20px] sm:left-[22px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-gradient-to-b from-mw-navy/25 via-mw-cyan/70 to-mw-navy/35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-[20px] sm:left-[22px] md:left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[9px] border-l-transparent border-r-transparent border-t-mw-navy/60"
            />

            <ol
              aria-label={content.servicesSection.heading}
              className="relative flex flex-col gap-6 sm:gap-8 md:gap-9"
            >
              {content.servicesSection.items.map((item, index) => {
                const Icon = SERVICE_ICONS[item.icon];
                const isLeft = index % 2 === 0;
                const stepNumber = String(index + 1).padStart(2, "0");

                return (
                  <Reveal
                    as="li"
                    key={item.id}
                    delayMs={(index % 2) * 70}
                    className="relative"
                  >
                    <div className="relative grid grid-cols-[40px_minmax(0,1fr)] sm:grid-cols-[44px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] items-center gap-3 sm:gap-4 md:gap-0">
                      {/* Circular numbered marker + horizontal connector */}
                      <div className="relative col-start-1 row-start-1 md:col-start-2 flex items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="md:hidden pointer-events-none absolute left-1/2 top-1/2 -translate-y-1/2 w-[calc(50%+0.75rem)] sm:w-[calc(50%+1rem)] h-[2px] bg-mw-cyan/60"
                        />
                        <span
                          aria-hidden="true"
                          className={`hidden md:block pointer-events-none absolute top-1/2 -translate-y-1/2 h-[2px] bg-mw-cyan/60 ${
                            isLeft
                              ? "right-1/2 w-[calc(50%+2rem)] lg:w-[calc(50%+2.5rem)]"
                              : "left-1/2 w-[calc(50%+2rem)] lg:w-[calc(50%+2.5rem)]"
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 items-center justify-center rounded-full bg-mw-white border-2 border-mw-cyan shadow-[0_6px_18px_-4px_rgba(0,172,253,0.28)] ring-4 ring-mw-surface"
                        >
                          <span className="font-display text-xs sm:text-sm md:text-[15px] font-bold text-mw-navy tabular-nums">
                            {stepNumber}
                          </span>
                        </div>
                      </div>

                      {/* Alternating service card */}
                      <div
                        className={`min-w-0 col-start-2 row-start-1 ${
                          isLeft
                            ? "md:col-start-1 md:pr-8 lg:pr-10"
                            : "md:col-start-3 md:pl-8 lg:pl-10"
                        }`}
                      >
                        <article className="w-full rounded-2xl bg-mw-white border border-mw-border/90 p-4 sm:p-6 md:p-7 shadow-[0_12px_30px_-12px_rgba(20,26,56,0.12)] mw-card-hover hover:border-mw-cyan/60 flex flex-col gap-3">
                          <div className="flex items-start gap-3 sm:gap-3.5">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-mw-cyan-tint border border-mw-cyan/25 flex items-center justify-center text-mw-blue shrink-0 mt-0.5">
                              <Icon className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h3 className="mw-h3 font-bold text-mw-navy text-balance">
                              <span className="sr-only">{stepNumber}. </span>
                              {item.title}
                            </h3>
                          </div>
                          <p className="mw-paragraph text-mw-muted text-pretty">
                            {item.description}
                          </p>
                        </article>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Why SEO + Visual Slot */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pt-12 sm:pt-14 md:pt-20 pb-14 sm:pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-6 flex flex-col gap-4">
            <Reveal>
              <h2 className="mw-h2 text-mw-navy">
                {content.whySeo.heading}
              </h2>
            </Reveal>
            <ul className="flex flex-col gap-3 list-disc list-inside text-mw-cyan">
              {content.whySeo.bullets.map((bullet, index) => (
                <Reveal as="li" key={bullet} delayMs={index * 55}>
                  <span className="mw-paragraph text-mw-muted">
                    {bullet}
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className="md:col-span-6 flex justify-center" delayMs={100}>
            <ServiceMediaSlot
              imageSrc={seoDiagram}
              alt={content.whySeo.imageAlt}
              slug={content.slug}
              placeholderLabel={content.whySeo.placeholderLabel}
              fitMode="contain"
              className="max-w-md"
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
