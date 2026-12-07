import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CareerRole } from "@/content/careers";
import { Reveal } from "@/components/Reveal";

export interface CareersOpenApplication {
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface CareersOpenRolesSectionProps {
  eyebrow: string;
  headline: string;
  roles: readonly CareerRole[];
  openApplication: CareersOpenApplication;
  emptyMessage?: string | null;
}

export function CareersOpenRolesSection({
  eyebrow,
  headline,
  roles,
  openApplication,
  emptyMessage,
}: CareersOpenRolesSectionProps) {
  return (
    <section
      id="open-roles"
      className="scroll-mt-[12vh] bg-mw-white border-b border-mw-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14 md:py-20 flex flex-col gap-8">
        {/* Header */}
        <Reveal className="flex flex-col gap-2">
          <span className="mw-label uppercase tracking-[0.12em] text-mw-blue">
            {eyebrow}
          </span>
          <h2 className="mw-h2 text-mw-navy">
            {headline}
          </h2>
        </Reveal>

        {/* Role Cards List */}
        {roles.length > 0 ? (
          <div className="flex flex-col gap-4">
            {roles.map((role, index) => (
              <Reveal key={role.id} delayMs={index * 75}>
                <article className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 p-5 sm:p-7 rounded-lg border border-mw-border bg-mw-white transition-colors duration-150 hover:border-mw-cyan/60 hover:bg-mw-surface/40">
                  <div className="flex flex-col gap-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mw-label uppercase tracking-[0.08em]">
                      <span className="text-mw-blue">{role.code}</span>
                      <span className="text-mw-subtle">
                        {role.locationSchedule}
                      </span>
                    </div>

                    <h3 className="mw-h3 font-bold text-mw-navy">
                      {role.title}
                    </h3>

                    <p className="mw-paragraph text-mw-muted max-w-prose text-pretty">
                      {role.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Link
                      href={`/careers/${role.id}`}
                      className="mw-cta-btn mw-btn-text w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-mw-cyan text-mw-cyan-ink hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy focus-visible:ring-offset-2"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-lg border border-mw-border bg-mw-surface text-center">
            <p className="mw-paragraph text-mw-muted">
              {emptyMessage ||
                "There are currently no active published roles listed. Feel free to send an open application below."}
            </p>
          </div>
        )}

        {/* Open Application CTA Card */}
        <Reveal delayMs={80}>
          <div className="mt-2 rounded-2xl bg-mw-navy-deep border border-white/10 p-6 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="mw-label uppercase tracking-[0.12em] text-mw-cyan-light">
                {openApplication.eyebrow}
              </span>
              <h3 className="mw-h2 text-white">
                {openApplication.headline}
              </h3>
              <p className="mw-paragraph text-white/80">
                {openApplication.description}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href={openApplication.ctaHref}
                className="mw-cta-btn mw-btn-text w-full md:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-mw-cyan text-mw-cyan-ink hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan-light focus-visible:ring-offset-2 focus-visible:ring-offset-mw-navy-deep"
              >
                <span>{openApplication.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
