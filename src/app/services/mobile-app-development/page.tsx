import type { Metadata } from "next";
import {
  Bell,
  Box,
  Check,
  CheckSquare,
  Code2,
  Compass,
  Headphones,
  ImageIcon,
  Lightbulb,
  Link2,
  Monitor,
  PenTool,
  Rocket,
  Send,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { servicePagesContent } from "@/content/servicePages";
import { getServiceCardImages } from "@/lib/mediaDiscovery";
import { Reveal } from "@/components/Reveal";
import { ServicePageBanner } from "@/components/services/ServicePageBanner";

const content = servicePagesContent.mobileAppDevelopment;

const FEATURE_ICONS = {
  user: UserCheck,
  bell: Bell,
  link: Link2,
  shield: ShieldCheck,
} as const;

const APP_PROCESS_ICONS = {
  compass: Compass,
  design: PenTool,
  code: Code2,
  rocket: Rocket,
} as const;

const PROCESS_ICONS = {
  send: Send,
  monitor: Monitor,
  box: Box,
  check_square: CheckSquare,
  rocket: Rocket,
  headset: Headphones,
} as const;

export const metadata: Metadata = {
  title: content.title,
  description: content.metaDescription,
};

export default function MobileAppDevelopmentPage() {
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

          <Reveal className="h-full min-w-0" delayMs={100}>
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full overflow-hidden rounded-xl border border-mw-border bg-mw-surface">
              {introImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={introImage}
                  alt="Mobile app development illustration"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Mobile app development visual placeholder"
                  className="w-full h-full lg:absolute lg:inset-0 mw-grid-light flex flex-col items-center justify-center p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-md border border-mw-border bg-mw-white flex items-center justify-center text-mw-cyan mb-3">
                    <ImageIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="mw-label uppercase tracking-[0.1em] text-mw-navy">
                    Mobile App Image
                  </p>
                  <p className="mt-1 mw-caption text-mw-subtle">
                    public/images/services/{content.slug}
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delayMs={80} className="mt-8 md:mt-10">
          <p className="mw-paragraph text-mw-muted text-pretty">
            {content.intro.summaryParagraph}
          </p>
        </Reveal>
      </section>

      {/* SECTION 2 — What Your App Can Include */}
      <section className="bg-mw-white border-t border-mw-border/70 py-12 sm:py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14 flex flex-col gap-3">
            <Reveal>
              <h2 className="mw-h2 text-mw-navy">
                {content.appIncludesSection.heading}
              </h2>
            </Reveal>
            <Reveal delayMs={70}>
              <p className="mw-paragraph text-center text-mw-muted text-pretty">
                {content.appIncludesSection.intro}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {content.appIncludesSection.items.map((item, index) => {
              const Icon = FEATURE_ICONS[item.icon];
              return (
                <Reveal
                  key={item.id}
                  delayMs={(index % 2) * 80}
                  className="h-full min-w-0"
                >
                  <article className="h-full rounded-xl bg-mw-surface/60 border border-mw-border p-5 sm:p-7 shadow-[0_4px_16px_rgba(20,26,56,0.04)] flex items-start gap-3.5 sm:gap-4 mw-card-hover hover:bg-mw-white hover:border-mw-cyan/60">
                    <div className="w-11 h-11 rounded-lg bg-mw-cyan-tint border border-mw-cyan/25 flex items-center justify-center text-mw-blue shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex flex-col gap-2">
                      <h3 className="mw-h3 font-bold text-mw-navy">
                        {item.title}
                      </h3>
                      <p className="mw-paragraph text-mw-muted text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Our App Development Process */}
      <section className="bg-mw-surface/60 border-y border-mw-border py-12 sm:py-14 md:py-20">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 xl:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 flex flex-col gap-3">
            <Reveal>
              <h2 className="mw-h2 text-mw-navy">
                {content.appProcessSection.heading}
              </h2>
            </Reveal>
            <Reveal delayMs={70}>
              <p className="mw-paragraph text-center text-mw-muted text-pretty">
                {content.appProcessSection.intro}
              </p>
            </Reveal>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute top-7 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-mw-navy/25 via-mw-cyan/60 to-mw-blue/40"
            />
            <ol
              aria-label={content.appProcessSection.heading}
              className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 items-stretch"
            >
              {content.appProcessSection.steps.map((step, index) => {
                const Icon = APP_PROCESS_ICONS[step.icon];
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

                      <article className="flex-1 w-full rounded-xl bg-mw-white border border-mw-border p-5 sm:p-7 shadow-[0_6px_20px_rgba(20,26,56,0.05)] flex flex-col gap-3 mw-card-hover hover:border-mw-cyan/60">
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

      {/* Technologies & Features */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 pt-12 sm:pt-14 md:pt-20 pb-14 sm:pb-16 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 md:gap-12">
          <Reveal className="h-full min-w-0">
            <div className="h-full flex flex-col gap-5 p-5 sm:p-8 rounded-lg border border-mw-border bg-mw-surface/60">
              <div className="flex flex-col items-center text-center gap-2">
                <Lightbulb className="w-8 h-8 text-mw-cyan" aria-hidden="true" />
                <h3 className="mw-h3 font-bold text-mw-navy uppercase">
                  {content.frontendTechnologies.heading}
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5">
                {content.frontendTechnologies.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 text-mw-blue shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <span className="mw-paragraph text-mw-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="h-full min-w-0">
            <div className="h-full flex flex-col gap-5 p-5 sm:p-8 rounded-lg border border-mw-border bg-mw-surface/60">
              <div className="flex flex-col items-center text-center gap-2">
                <Box className="w-8 h-8 text-mw-cyan" aria-hidden="true" />
                <h3 className="mw-h3 font-bold text-mw-navy uppercase">
                  {content.features.heading}
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5">
                {content.features.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 text-mw-blue shrink-0 mt-1.5"
                      aria-hidden="true"
                    />
                    <span className="mw-paragraph text-mw-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6-Step Process Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pb-14 sm:pb-16 md:pb-24">
        <div className="bg-mw-surface border border-mw-border rounded-lg p-4 sm:p-8 md:p-10 grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {content.processSteps.map((step, index) => {
            const Icon = PROCESS_ICONS[step.icon];
            return (
              <Reveal key={step.id} delayMs={(index % 3) * 70} className="min-w-0">
                <div className="p-3.5 sm:p-4 flex flex-col items-center text-center gap-2 rounded-md bg-mw-white border border-mw-border">
                  <Icon className="w-6 h-6 text-mw-blue shrink-0" aria-hidden="true" />
                  <span className="mw-h4 font-bold text-mw-navy break-words">
                    {step.label}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
