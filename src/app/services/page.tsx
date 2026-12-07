import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesList, servicesPageContent } from "@/content/services";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Media Wave Technologies’ six core capabilities: Web Design, Web Development, Software Solutions, Mobile App Development, E-Commerce, and Digital Marketing.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Services Hero */}
      <section className="relative w-full mw-contact-hero-height flex items-center overflow-hidden bg-mw-navy text-white border-b border-mw-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/banners/bg-banner.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[rgba(20,26,56,0.65)]"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-12 py-6 sm:py-8 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <Reveal delayMs={0}>
              <span className="mw-label text-mw-cyan-light uppercase tracking-[0.12em]">
                {servicesPageContent.eyebrow}
              </span>
            </Reveal>
            <Reveal delayMs={60}>
              <h1 className="mw-hero-heading-shadow mw-h1 uppercase text-white max-w-4xl text-balance">
                {servicesPageContent.headline}
              </h1>
            </Reveal>
            <Reveal delayMs={120}>
              <p className="mw-hero-copy-shadow mw-paragraph font-medium text-white/90 max-w-prose text-pretty">
                {servicesPageContent.intro}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Six Service Cards */}
      <section className="bg-mw-white max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-12 py-12 sm:py-section-sm md:py-section-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-gutter-lg items-stretch">
          {servicesList.map((service, index) => (
            <Reveal
              key={service.id}
              delayMs={(index % 3) * 70}
              className="h-full min-w-0"
            >
              <article
                id={service.id}
                className="scroll-mt-24 h-full flex flex-col justify-between gap-gutter-lg p-5 sm:p-gutter-xl rounded-lg bg-mw-white border border-mw-border mw-card-hover hover:border-mw-cyan"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-DEFAULT bg-mw-cyan-tint border border-mw-cyan/30 flex items-center justify-center text-mw-blue">
                      <ServiceIcon icon={service.icon} className="w-[22px] h-[22px]" />
                    </div>
                    <span className="mw-label tabular-nums text-mw-subtle">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mw-h3 font-bold uppercase text-mw-navy">
                    {service.title}
                  </h2>
                  <p className="mw-paragraph text-mw-muted text-pretty">
                    {service.fullDescription}
                  </p>
                </div>

                <footer className="pt-gutter-md border-t border-mw-border flex flex-wrap items-center justify-between gap-3">
                  <span className="mw-label text-mw-subtle uppercase">
                    {service.tags}
                  </span>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="inline-flex min-h-[44px] items-center gap-gutter-xs mw-btn-text uppercase text-mw-blue hover:text-mw-navy transition-colors rounded-sm shrink-0"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-4 h-4 text-mw-cyan" aria-hidden="true" />
                  </Link>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow={servicesPageContent.cta.eyebrow}
        headline={servicesPageContent.cta.headline}
        description={servicesPageContent.cta.description}
        buttonLabel={servicesPageContent.cta.buttonLabel}
        buttonHref={servicesPageContent.cta.buttonHref}
      />
    </>
  );
}
