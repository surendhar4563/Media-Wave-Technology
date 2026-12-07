import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { careersContent } from "@/content/careers";
import { getCareersHeroImage } from "@/lib/mediaDiscovery";
import { getPublishedCareerRoles } from "@/lib/server/careers";
import { CareersHeroSection } from "@/components/careers/CareersHeroSection";
import { CareersStorySection } from "@/components/careers/CareersStorySection";
import { CareersOpenRolesSection } from "@/components/careers/CareersOpenRolesSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore open roles at Media Wave Technologies in Chennai and Tiruchirappalli across Laravel, React.js, Flutter, and Node.js.",
};

export default async function CareersPage() {
  const heroImage = getCareersHeroImage();

  const { roles, error } = await getPublishedCareerRoles();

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
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-12 py-6 sm:py-8 flex flex-col justify-center">
          <div className="flex flex-col items-start text-left gap-3">
            <Reveal>
              <h1 className="mw-hero-heading-shadow mw-h1 text-white">
                Careers
              </h1>
            </Reveal>

            <Reveal delayMs={80}>
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 mw-label text-white/90"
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
                  Careers
                </span>
              </nav>
            </Reveal>
          </div>
        </div>
      </section>

      <CareersHeroSection
        eyebrowLeft={careersContent.hero.eyebrowLeft}
        roleCount={roles.length}
        headline={careersContent.hero.headline}
        description={careersContent.hero.description}
        primaryCtaLabel={careersContent.hero.primaryCtaLabel}
        primaryCtaHref={careersContent.hero.primaryCtaHref}
        secondaryCtaLabel={careersContent.hero.secondaryCtaLabel}
        secondaryCtaHref={careersContent.hero.secondaryCtaHref}
        imageSrc={heroImage}
        imageAlt={careersContent.hero.imageAlt}
        imagePlaceholderLabel={careersContent.hero.imagePlaceholderLabel}
        imagePlaceholderHint={careersContent.hero.imagePlaceholderHint}
        captionLeft={careersContent.hero.captionLeft}
        captionRight={careersContent.hero.captionRight}
      />

      <CareersStorySection
        headline={careersContent.story.headline}
        cards={careersContent.story.cards}
      />

      <CareersOpenRolesSection
        eyebrow={careersContent.openRoles.eyebrow}
        headline={careersContent.openRoles.headline}
        roles={roles}
        openApplication={careersContent.openRoles.openApplication}
        emptyMessage={error}
      />
    </>
  );
}
