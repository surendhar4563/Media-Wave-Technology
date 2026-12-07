import type { Metadata } from "next";
import Link from "next/link";
import { aboutContent } from "@/content/about";
import {
  getAboutBannerImage,
  getClientLogoImages,
} from "@/lib/mediaDiscovery";
import { AboutTeamAndMetricsSection } from "@/components/about/AboutTeamAndMetricsSection";
import { AboutStorySection } from "@/components/about/AboutStorySection";
import { AboutPartnersAndCtaSection } from "@/components/about/AboutPartnersAndCtaSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded in 2009, Media Wave Technologies is a provider of IT consulting and software development services with offices in Chennai and Tiruchirappalli.",
};

export default function AboutPage() {
  const bannerImage = getAboutBannerImage();
  const clientLogos = getClientLogoImages();

  return (
    <>
      {/* 30vh Hero Banner Header */}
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
        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-lg md:px-12 py-6 sm:py-8 flex flex-col justify-center">
          <div className="flex flex-col items-start text-left gap-3">
            <h1 className="mw-hero-heading-shadow font-display font-bold text-[clamp(2.25rem,3.4vw+1rem,3.5rem)] leading-[1.08] tracking-[-0.015em] text-white hero-text-reveal">
              About Us
            </h1>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-body text-xs sm:text-sm font-medium text-white/90 hero-text-reveal"
              style={{ animationDelay: "120ms" }}
            >
              <Link
                href="/"
                className="transition-colors duration-150 hover:text-mw-cyan-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan-light rounded-sm"
              >
                Home
              </Link>
              <span aria-hidden="true" className="text-mw-cyan-light">
                &gt;
              </span>
              <span aria-current="page" className="text-mw-cyan-light font-semibold">
                About Us
              </span>
            </nav>
          </div>
        </div>
      </section>

      <AboutTeamAndMetricsSection
        headlinePrefix={aboutContent.hero.headlinePrefix}
        headlineAccent={aboutContent.hero.headlineAccent}
        headlineSuffix={aboutContent.hero.headlineSuffix}
        subtitle={aboutContent.hero.subtitle}
        bannerImage={bannerImage}
        bannerAlt={aboutContent.hero.bannerAlt}
        placeholderLabel={aboutContent.hero.bannerPlaceholderLabel}
        placeholderHint={aboutContent.hero.bannerPlaceholderHint}
        metrics={aboutContent.milestones}
      />

      <AboutStorySection
        eyebrow={aboutContent.story.eyebrow}
        headlinePrefix={aboutContent.story.headlinePrefix}
        headlineHighlight={aboutContent.story.headlineHighlight}
        pillars={aboutContent.pillars}
      />

      <AboutPartnersAndCtaSection
        eyebrow={aboutContent.partners.eyebrow}
        headlinePrefix={aboutContent.partners.headlinePrefix}
        headlineAccent={aboutContent.partners.headlineAccent}
        headlineSuffix={aboutContent.partners.headlineSuffix}
        clientLogos={clientLogos}
        placeholderCount={aboutContent.partners.placeholderCount}
        placeholderHint={aboutContent.partners.placeholderHint}
        cta={aboutContent.cta}
      />
    </>
  );
}
