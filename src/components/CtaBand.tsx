import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface CtaBandProps {
  eyebrow: string;
  headline: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export function CtaBand({
  eyebrow,
  headline,
  description,
  buttonLabel,
  buttonHref,
}: CtaBandProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-12 pb-14 md:pb-section-lg">
      <Reveal>
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-mw-navy via-mw-navy to-mw-navy-deep border border-mw-navy-deep p-6 sm:p-gutter-xl md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-gutter-xl text-white">
          <div
            className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-mw-cyan-light via-mw-cyan to-mw-blue"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -bottom-24 w-72 h-72 rounded-full bg-mw-cyan/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-gutter-sm max-w-2xl">
            <span className="mw-label uppercase tracking-[0.12em] text-mw-cyan-light">
              {eyebrow}
            </span>
            <h2 className="mw-h2 uppercase text-white text-balance">
              {headline}
            </h2>
            <p className="mw-paragraph text-white/80 text-pretty">
              {description}
            </p>
          </div>

          <div className="relative flex flex-wrap items-center gap-gutter-md shrink-0 w-full sm:w-auto">
            <Link
              href={buttonHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-DEFAULT bg-mw-cyan text-mw-cyan-ink mw-btn-text uppercase transition-colors duration-state-change hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan-light focus-visible:ring-offset-2 focus-visible:ring-offset-mw-navy"
            >
              <span>{buttonLabel}</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
