import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export default function NotFound() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-12 py-16 sm:py-section-lg flex flex-col items-start gap-gutter-lg">
      <Reveal delayMs={0}>
        <span className="mw-label text-mw-blue uppercase">
          404 · Page Not Found
        </span>
      </Reveal>
      <Reveal delayMs={60}>
        <h1 className="mw-h1 uppercase text-mw-navy text-balance">
          We couldn’t find that page.
        </h1>
      </Reveal>
      <Reveal delayMs={120}>
        <p className="mw-paragraph text-mw-muted max-w-prose">
          The link may have moved or been mistyped. Return to the home page to browse Media Wave
          Technologies’ services and studio details.
        </p>
      </Reveal>
      <Reveal delayMs={180}>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-DEFAULT bg-mw-cyan text-mw-cyan-ink mw-btn-text uppercase transition-colors duration-state-change hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy"
        >
          <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </Reveal>
    </section>
  );
}
