"use client";

import { useMemo } from "react";
import type { AboutMetric } from "@/content/about";
import { Reveal } from "@/components/Reveal";
import { useRepeatableCountUp } from "@/hooks/useRepeatableCountUp";

export interface AboutJourneyMetricsProps {
  metrics: readonly AboutMetric[];
}

export function AboutJourneyMetrics({ metrics }: AboutJourneyMetricsProps) {
  const metricValues = useMemo(
    () => metrics.map((stat) => stat.value),
    [metrics]
  );
  const { sectionRef, displayValues } = useRepeatableCountUp(
    metricValues,
    1500
  );

  return (
    <div ref={sectionRef} className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16 md:pb-24">
      <div className="relative">
        {/* Wide Rounded Media Wave Navy & Cyan-Blue Panel */}
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-mw-navy-deep via-mw-navy to-mw-blue text-white px-5 sm:px-10 pt-9 sm:pt-12 pb-20 sm:pb-28 md:pb-32">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,172,253,0.24),transparent_55%)]"
            />
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="mw-h2 text-white">
                Our Journey in Numbers
              </h2>
              <p className="mt-2.5 mw-paragraph text-center text-white/85 text-pretty">
                Building dependable web, software, and digital solutions since
                2009.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Overlapping Row of White Statistic Cards */}
        <div className="relative z-10 -mt-14 sm:-mt-20 md:-mt-24 px-2 sm:px-6 md:px-10">
          <div className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {metrics.map((stat, index) => (
              <Reveal
                key={stat.id}
                delayMs={80 + index * 70}
                className="h-full min-w-0"
              >
                <div className="h-full min-h-[120px] sm:min-h-[144px] rounded-xl bg-mw-white border border-mw-border/70 shadow-[0_14px_34px_rgba(20,26,56,0.10)] px-3 py-4 sm:px-5 sm:py-6 flex flex-col items-center justify-center text-center gap-1.5">
                  <span className="font-display text-2xl min-[360px]:text-3xl sm:text-4xl leading-none font-bold tracking-tight text-mw-navy tabular-nums">
                    {displayValues[index] ?? stat.value}
                  </span>
                  <span className="mw-label text-mw-muted leading-snug">
                    {stat.label}
                  </span>
                  {stat.placeholderNote ? (
                    <span className="font-body text-[11px] font-medium text-mw-blue leading-snug">
                      {stat.placeholderNote}
                    </span>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
