import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export interface ServiceCtaBannerProps {
  headline: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export function ServiceCtaBanner({
  headline,
  description,
  buttonLabel,
  buttonHref,
}: ServiceCtaBannerProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pb-14 sm:pb-16 md:pb-20">
      <Reveal>
        <article className="bg-mw-blue text-white rounded-lg p-6 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <h3 className="mw-h3 font-bold text-white text-balance">
            {headline}
          </h3>
          <p className="mw-paragraph text-mw-cyan-light text-pretty">
            {description}
          </p>
        </div>

        <div className="shrink-0 w-full sm:w-auto">
          <Link
            href={buttonHref}
            className="mw-cta-btn mw-btn-text w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-mw-cyan text-mw-cyan-ink uppercase tracking-[0.06em] hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-mw-blue"
          >
            {buttonLabel}
          </Link>
        </div>
        </article>
      </Reveal>
    </section>
  );
}
