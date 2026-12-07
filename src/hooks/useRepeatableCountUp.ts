"use client";

import { useEffect, useRef, useState } from "react";

interface ParsedMetricValue {
  prefix: string;
  target: number;
  suffix: string;
}

function parseMetricValue(value: string): ParsedMetricValue | null {
  const match = /^([^\d]*)(\d+)(.*)$/.exec(value);
  if (!match) {
    return null;
  }

  return {
    prefix: match[1],
    target: Number.parseInt(match[2], 10),
    suffix: match[3],
  };
}

export function useRepeatableCountUp(
  values: readonly string[],
  durationMs = 1500
) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [displayValues, setDisplayValues] = useState<string[]>(() => [
    ...values,
  ]);
  const valuesKey = values.join("\0");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const targetValues = valuesKey ? valuesKey.split("\0") : [];
    const parsed = targetValues.map((value) => parseMetricValue(value));
    if (parsed.every((item) => item === null)) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setDisplayValues(targetValues);
      return;
    }

    const getZeroedValues = () =>
      targetValues.map((value, idx) => {
        const p = parsed[idx];
        return p ? `${p.prefix}0${p.suffix}` : value;
      });

    let cancelled = false;
    let isActive = false;
    let rafId: number | null = null;

    const cancelAnimation = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startCountUp = () => {
      if (isActive || cancelled) {
        return;
      }
      isActive = true;
      cancelAnimation();

      const startTime = performance.now();
      setDisplayValues(getZeroedValues());

      const tick = (now: number) => {
        if (cancelled) {
          return;
        }

        const progress = Math.min((now - startTime) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        if (progress >= 1) {
          rafId = null;
          setDisplayValues(targetValues);
          return;
        }

        setDisplayValues(
          targetValues.map((value, idx) => {
            const p = parsed[idx];
            if (!p) {
              return value;
            }
            const current = Math.round(p.target * eased);
            return `${p.prefix}${current}${p.suffix}`;
          })
        );

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const resetOffScreen = () => {
      isActive = false;
      cancelAnimation();
      setDisplayValues(getZeroedValues());
    };

    const rect = el.getBoundingClientRect();
    const inViewNow = rect.top < window.innerHeight - 24 && rect.bottom > 0;
    if (!inViewNow) {
      setDisplayValues(getZeroedValues());
    }

    const enterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startCountUp();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
    );

    const exitObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            resetOffScreen();
          }
        }
      },
      { threshold: 0, rootMargin: "24px 0px 24px 0px" }
    );

    enterObserver.observe(el);
    exitObserver.observe(el);

    return () => {
      cancelled = true;
      cancelAnimation();
      enterObserver.disconnect();
      exitObserver.disconnect();
    };
  }, [valuesKey, durationMs]);

  return { sectionRef, displayValues };
}
