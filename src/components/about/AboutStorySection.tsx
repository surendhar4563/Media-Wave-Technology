import { Code2, Globe, TrendingUp } from "lucide-react";
import type { AboutPillar } from "@/content/about";
import { Reveal } from "@/components/Reveal";

export interface AboutStorySectionProps {
  eyebrow: string;
  headlinePrefix: string;
  headlineHighlight: string;
  pillars: readonly AboutPillar[];
}

const PILLAR_ICONS: Record<AboutPillar["icon"], typeof Globe> = {
  globe: Globe,
  code: Code2,
  trending: TrendingUp,
};

export function AboutStorySection({
  eyebrow,
  headlinePrefix,
  headlineHighlight,
  pillars,
}: AboutStorySectionProps) {
  return (
    <section className="bg-mw-surface/80 border-y border-mw-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14 md:py-16 flex flex-col gap-8 md:gap-10">
        <Reveal className="flex flex-col gap-2 max-w-2xl">
          <span className="mw-label uppercase tracking-[0.12em] text-mw-blue">
            {eyebrow}
          </span>
          <h2 className="mw-h2 text-mw-navy text-balance">
            {headlinePrefix}{" "}
            <span className="relative inline-block">
              <span className="relative z-10">{headlineHighlight}</span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-1 h-2 bg-mw-cyan z-0"
              />
            </span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <Reveal key={pillar.id} delayMs={index * 60} className="h-full">
                <article className="p-5 sm:p-8 rounded-lg bg-mw-white border border-mw-border flex flex-col gap-4 h-full mw-card-hover hover:border-mw-cyan/60">
                  <div className="w-10 h-10 rounded-md bg-mw-cyan-tint text-mw-blue flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mw-h3 font-bold text-mw-navy">
                    {pillar.title}
                  </h3>
                  <p className="mw-paragraph text-mw-muted text-pretty">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
