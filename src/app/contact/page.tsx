import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { TrichyOfficeMap } from "@/components/TrichyOfficeMap";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Media Wave Technologies in Chennai and Tiruchirappalli or prepare a project inquiry online.",
};

export default function ContactPage() {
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
                {contactContent.hero.headline}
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
                  {contactContent.hero.breadcrumbHomeLabel}
                </Link>
                <span aria-hidden="true" className="text-mw-cyan-light">
                  &gt;
                </span>
                <span aria-current="page" className="text-mw-cyan-light font-semibold">
                  {contactContent.hero.breadcrumbCurrent}
                </span>
              </nav>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Inquiry Form & Office Contact Cards */}
      <section className="bg-mw-white max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-12 py-12 sm:py-section-sm md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl items-start">
        <Reveal className="lg:col-span-7 p-5 sm:p-gutter-xl rounded-lg bg-mw-surface border border-mw-border flex flex-col gap-gutter-lg min-w-0">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="mw-h2 uppercase text-mw-navy">
              {contactContent.form.heading}
            </h2>
            <p className="mw-caption text-mw-muted">
              {contactContent.form.requiredNote}
            </p>
          </div>

          <Suspense
            fallback={
              <div className="py-8 font-body text-body-sm text-mw-muted">
                Loading inquiry form...
              </div>
            }
          >
            <ContactForm />
          </Suspense>
        </Reveal>

        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          {siteConfig.offices.map((office, index) => (
            <Reveal key={office.id} delayMs={(index + 1) * 60}>
              <article className="p-5 sm:p-gutter-xl rounded-lg bg-mw-white border border-mw-border flex flex-col gap-gutter-md mw-card-hover hover:border-mw-cyan">
                <header className="flex items-center justify-between">
                  <span className="mw-label text-mw-blue uppercase">
                    {office.badge}
                  </span>
                  <MapPin className="w-5 h-5 text-mw-cyan" aria-hidden="true" />
                </header>
                <h2 className="mw-h3 font-bold uppercase text-mw-navy">
                  {office.name}
                </h2>
                <p className="mw-paragraph text-mw-muted text-pretty">
                  {office.fullAddress}
                </p>
                <footer className="pt-gutter-md border-t border-mw-border flex flex-col gap-gutter-sm">
                  <a
                    href={office.phoneHref}
                    className="inline-flex items-center gap-gutter-sm py-1 mw-paragraph font-semibold text-mw-navy hover:text-mw-blue transition-colors w-fit rounded-sm"
                  >
                    <Phone className="w-[18px] h-[18px] text-mw-cyan shrink-0" aria-hidden="true" />
                    <span>{office.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${office.email}`}
                    className="inline-flex items-center gap-gutter-sm py-1 mw-paragraph font-semibold text-mw-navy hover:text-mw-blue transition-colors w-fit rounded-sm break-all sm:break-normal"
                  >
                    <Mail className="w-[18px] h-[18px] text-mw-cyan shrink-0" aria-hidden="true" />
                    <span>{office.email}</span>
                  </a>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Trichy Office Location Map */}
      <section className="bg-mw-white max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-12 pb-14 sm:pb-section-lg">
        <Reveal>
          <TrichyOfficeMap {...contactContent.trichyMap} />
        </Reveal>
      </section>
    </>
  );
}
