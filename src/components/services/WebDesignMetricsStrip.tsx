"use client";

import { useMemo } from "react";
import { Reveal } from "@/components/Reveal";
import { useRepeatableCountUp } from "@/hooks/useRepeatableCountUp";

export interface WebDesignMetricItem {
  id: string;
  value: string;
  label: string;
}

export interface WebDesignMetricsStripProps {
  metrics: readonly WebDesignMetricItem[];
}

export function WebDesignMetricsStrip({ metrics }: WebDesignMetricsStripProps) {
  const metricValues = useMemo(
    () => metrics.map((stat) => stat.value),
    [metrics]
  );
  const { sectionRef, displayValues } = useRepeatableCountUp(
    metricValues,
    1500
  );

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pb-14 sm:pb-16 md:pb-20">
      <div
        ref={sectionRef}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center py-8 border-y border-mw-border"
      >
        {metrics.map((stat, index) => (
          <Reveal key={stat.id} delayMs={index * 70} className="min-w-0">
            <div className="flex flex-col gap-1">
              <span className="font-display text-2xl min-[360px]:text-3xl sm:text-4xl md:text-5xl font-bold text-mw-blue tabular-nums">
                {displayValues[index] ?? stat.value}
              </span>
              <span className="mw-label font-semibold text-mw-navy">
                {stat.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
