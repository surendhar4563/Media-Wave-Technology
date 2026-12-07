"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";

export interface ClientLogoItem {
  src: string;
  alt: string;
}

export interface ClientLogoMarqueeProps {
  logos: readonly ClientLogoItem[];
}

const SCROLL_SPEED_PX_PER_SEC = 38;

export function ClientLogoMarquee({ logos }: ClientLogoMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstHalfRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const lastTimeRef = useRef<number | null>(null);

  const touchStartRef = useRef<{
    x: number;
    y: number;
    offset: number;
  } | null>(null);
  const horizontalSwipeRef = useRef<boolean | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || logos.length === 0) {
      return;
    }

    const track = trackRef.current;
    const firstHalf = firstHalfRef.current;
    if (!track || !firstHalf) {
      return;
    }

    const measure = () => {
      halfWidthRef.current = firstHalf.offsetWidth;
      if (halfWidthRef.current > 0) {
        offsetRef.current =
          ((offsetRef.current % halfWidthRef.current) + halfWidthRef.current) %
          halfWidthRef.current;
      }
    };

    measure();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    resizeObserver?.observe(firstHalf);

    let rafId: number | null = null;
    lastTimeRef.current = null;

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      const halfWidth = halfWidthRef.current;
      if (halfWidth > 0 && !isHoveredRef.current && !isDraggingRef.current) {
        offsetRef.current =
          (offsetRef.current + SCROLL_SPEED_PX_PER_SEC * dt) % halfWidth;
        track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion, logos.length]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      offset: offsetRef.current,
    };
    horizontalSwipeRef.current = null;
    isDraggingRef.current = true;
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !touchStartRef.current) return;
    const touch = event.touches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    if (horizontalSwipeRef.current === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) {
        return;
      }
      horizontalSwipeRef.current = Math.abs(dx) > Math.abs(dy);
    }

    if (!horizontalSwipeRef.current) {
      return;
    }

    const halfWidth = halfWidthRef.current;
    const track = trackRef.current;
    if (halfWidth > 0 && track) {
      const nextOffset =
        (((touchStartRef.current.offset - dx) % halfWidth) + halfWidth) %
        halfWidth;
      offsetRef.current = nextOffset;
      track.style.transform = `translate3d(${-nextOffset}px, 0, 0)`;
    }
  };

  const handleTouchEnd = () => {
    touchStartRef.current = null;
    horizontalSwipeRef.current = null;
    isDraggingRef.current = false;
    lastTimeRef.current = null;
  };

  if (logos.length === 0) {
    return null;
  }

  if (prefersReducedMotion) {
    return (
      <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-center">
        {logos.map((logo) => (
          <div
            key={logo.src}
            className="w-full flex items-center justify-center py-4 sm:py-5 px-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logo.src}
              alt={logo.alt}
              draggable={false}
              className={`max-h-14 sm:max-h-16 max-w-full w-auto h-auto object-contain opacity-90 transition-opacity duration-200 hover:opacity-100 ${
                logo.src.toLowerCase().includes("deloitte") ? "brightness-0" : ""
              }`}
            />
          </div>
        ))}
      </div>
    );
  }

  const repeatedGroup = [...logos, ...logos];

  const renderHalf = (isDuplicate: boolean) => (
    <div
      ref={isDuplicate ? undefined : firstHalfRef}
      aria-hidden={isDuplicate ? true : undefined}
      className="flex shrink-0 items-center gap-10 sm:gap-20 lg:gap-28 pr-10 sm:pr-20 lg:pr-28"
    >
      {repeatedGroup.map((logo, index) => (
        <div
          key={`${isDuplicate ? "dup" : "main"}-${logo.src}-${index}`}
          className="shrink-0 flex items-center justify-center py-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo.src}
            alt={isDuplicate ? "" : logo.alt}
            draggable={false}
            className={`max-h-11 sm:max-h-14 md:max-h-16 max-w-[140px] sm:max-w-[180px] w-auto h-auto object-contain opacity-90 transition-opacity duration-200 hover:opacity-100 ${
              logo.src.toLowerCase().includes("deloitte") ? "brightness-0" : ""
            }`}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="Our Clients"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        lastTimeRef.current = null;
      }}
      onFocus={() => {
        isHoveredRef.current = true;
      }}
      onBlur={() => {
        isHoveredRef.current = false;
        lastTimeRef.current = null;
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      className="w-full overflow-hidden select-none touch-pan-y [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center will-change-transform"
      >
        {renderHalf(false)}
        {renderHalf(true)}
      </div>
    </div>
  );
}
