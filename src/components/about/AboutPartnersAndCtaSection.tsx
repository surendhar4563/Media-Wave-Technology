import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export interface AboutPartnersAndCtaSectionProps {
  eyebrow: string;
  headlinePrefix: string;
  headlineAccent: string;
  headlineSuffix: string;
  clientLogos: { src: string; alt: string }[];
  placeholderCount: number;
  placeholderHint: string;
  cta: {
    headline: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export function AboutPartnersAndCtaSection({
  eyebrow,
  headlinePrefix,
  headlineAccent,
  headlineSuffix,
  clientLogos,
  placeholderCount,
  placeholderHint,
  cta,
}: AboutPartnersAndCtaSectionProps) {
  return (
    <section className="bg-mw-white">
      {/* Our Clients section — 10vw side spacing & equal-width 4-logo grid */}
      <div className="w-full px-[5vw] md:px-[6vw] lg:px-[10vw] pt-16 md:pt-20 pb-14 md:pb-16 flex flex-col gap-10">
        <Reveal className="flex flex-col items-center text-center gap-1">
          <span className="mw-label uppercase tracking-[0.12em] text-mw-muted">
            {eyebrow}
          </span>
          <h2 className="mw-h2 text-mw-navy">
            {headlinePrefix}{" "}
            <span className="text-mw-blue-mid">{headlineAccent}</span>{" "}
            {headlineSuffix}
          </h2>
          {clientLogos.length === 0 ? (
            <p className="mw-caption text-mw-subtle mt-1">
              {placeholderHint}
            </p>
          ) : null}
        </Reveal>

        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 items-center">
          {clientLogos.length > 0
            ? clientLogos.slice(0, placeholderCount).map((logo, index) => (
                <Reveal key={logo.src} delayMs={index * 70} className="min-w-0">
                  <div className="w-full flex items-center justify-center py-3 sm:py-5 px-2 sm:px-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className={`max-h-11 sm:max-h-14 md:max-h-16 max-w-full w-auto h-auto object-contain ${
                        logo.src.toLowerCase().includes("deloitte")
                          ? "brightness-0 opacity-85"
                          : ""
                      }`}
                    />
                  </div>
                </Reveal>
              ))
            : Array.from({ length: placeholderCount }, (_, index) => (
                <Reveal key={index} delayMs={index * 70} className="min-w-0">
                  <div className="flex h-16 items-center justify-center rounded-md border border-dashed border-mw-border bg-mw-surface/60 px-3 text-center">
                    <span className="mw-label uppercase tracking-[0.1em] text-mw-subtle">
                      Client Logo {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </Reveal>
              ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16 md:pb-20">
        <Reveal delayMs={60}>
          <article className="w-full p-6 sm:p-8 md:px-12 md:py-10 rounded-lg bg-mw-blue text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1.5">
              <h3 className="mw-h3 font-bold text-white text-balance">
                {cta.headline}
              </h3>
              <p className="mw-paragraph text-mw-cyan-light text-pretty">
                {cta.description}
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href={cta.buttonHref}
                className="mw-cta-btn mw-btn-text inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-md bg-mw-cyan text-mw-navy-deep uppercase tracking-[0.06em] hover:bg-mw-cyan-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-mw-blue"
              >
                {cta.buttonLabel}
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
