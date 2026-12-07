import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export interface ServicePageBannerProps {
  title: string;
}

export function ServicePageBanner({ title }: ServicePageBannerProps) {
  return (
    <section className="relative w-full mw-contact-hero-height flex items-center overflow-hidden bg-mw-navy border-b border-mw-border">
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
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-10 py-6 sm:py-8">
        <Reveal>
          <h1 className="mw-hero-heading-shadow mw-h1 text-white mb-2.5">
            {title}
          </h1>
        </Reveal>
        <Reveal delayMs={80}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 mw-label text-mw-cyan-light"
          >
            <Link
              href="/"
              className="transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan-light rounded-sm"
            >
              Home
            </Link>
            <span aria-hidden="true">•</span>
            <span aria-current="page" className="text-white font-semibold">
              {title}
            </span>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
