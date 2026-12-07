"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  as?: "div" | "li";
}

export function Reveal({
  children,
  className = "",
  delayMs = 0,
  as = "div",
}: RevealProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const liRef = useRef<HTMLLIElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "visible">("idle");

  useEffect(() => {
    const el: HTMLElement | null = as === "li" ? liRef.current : divRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setState("visible");
      return;
    }

    const rect = el.getBoundingClientRect();
    const inViewNow = rect.top < window.innerHeight - 24 && rect.bottom > 0;
    setState(inViewNow ? "visible" : "hidden");

    const enterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("visible");
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px -24px 0px" }
    );

    const exitObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            setState("hidden");
          }
        }
      },
      { threshold: 0, rootMargin: "24px 0px 24px 0px" }
    );

    enterObserver.observe(el);
    exitObserver.observe(el);

    return () => {
      enterObserver.disconnect();
      exitObserver.disconnect();
    };
  }, [as]);

  const sharedProps = {
    "data-reveal-state": state === "idle" ? undefined : state,
    style:
      delayMs > 0 && state === "visible"
        ? { transitionDelay: `${delayMs}ms` }
        : undefined,
    className: `reveal-item ${className}`,
  };

  if (as === "li") {
    return (
      <li ref={liRef} {...sharedProps}>
        {children}
      </li>
    );
  }

  return (
    <div ref={divRef} {...sharedProps}>
      {children}
    </div>
  );
}
