"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type TouchEvent,
} from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { OrderedHeroSlideData } from "@/lib/mediaDiscovery";

interface HeroSliderProps {
  slides: OrderedHeroSlideData[];
}

const AUTOPLAY_INTERVAL_MS = 9000;
const TRANSITION_DURATION_MS = 1200;
const SWIPE_THRESHOLD_PX = 45;

export function HeroSlider({ slides }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [transitionId, setTransitionId] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Set<string>>(() => new Set());
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const remainingMsRef = useRef(AUTOPLAY_INTERVAL_MS);
  const lastResumedAtRef = useRef<number | null>(null);

  const slideCount = slides.length;

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    slides.forEach((slide) => {
      if (!slide.imageSrc) return;
      const img = new window.Image();
      img.src = slide.imageSrc;
    });
  }, [slides]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  const triggerSlideChange = useCallback(
    (targetIndex: number) => {
      if (slideCount <= 1) return;
      const normalized = ((targetIndex % slideCount) + slideCount) % slideCount;
      const prevIndex = activeIndexRef.current;
      if (normalized === prevIndex) return;

      remainingMsRef.current = AUTOPLAY_INTERVAL_MS;
      lastResumedAtRef.current = null;

      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }

      if (prefersReducedMotion) {
        setExitingIndex(null);
        setActiveIndex(normalized);
        activeIndexRef.current = normalized;
        return;
      }

      setExitingIndex(prevIndex);
      setActiveIndex(normalized);
      activeIndexRef.current = normalized;
      setTransitionId((id) => id + 1);

      exitTimerRef.current = setTimeout(() => {
        setExitingIndex(null);
      }, TRANSITION_DURATION_MS + 60);
    },
    [slideCount, prefersReducedMotion]
  );

  const goPrev = useCallback(() => {
    triggerSlideChange(activeIndexRef.current - 1);
  }, [triggerSlideChange]);

  const goNext = useCallback(() => {
    triggerSlideChange(activeIndexRef.current + 1);
  }, [triggerSlideChange]);

  // Reset slide remaining timer whenever slide changes
  useEffect(() => {
    remainingMsRef.current = AUTOPLAY_INTERVAL_MS;
    lastResumedAtRef.current = null;
  }, [activeIndex, transitionId]);

  // Autoplay synced with hover/focus pause
  useEffect(() => {
    if (slideCount <= 1 || prefersReducedMotion) return;

    if (isPaused) {
      if (lastResumedAtRef.current !== null) {
        const elapsed = performance.now() - lastResumedAtRef.current;
        remainingMsRef.current = Math.max(remainingMsRef.current - elapsed, 300);
        lastResumedAtRef.current = null;
      }
      return;
    }

    lastResumedAtRef.current = performance.now();
    const timer = window.setTimeout(() => {
      triggerSlideChange(activeIndexRef.current + 1);
    }, remainingMsRef.current);

    return () => {
      window.clearTimeout(timer);
      if (lastResumedAtRef.current !== null) {
        const elapsed = performance.now() - lastResumedAtRef.current;
        remainingMsRef.current = Math.max(remainingMsRef.current - elapsed, 300);
        lastResumedAtRef.current = null;
      }
    };
  }, [activeIndex, slideCount, prefersReducedMotion, isPaused, triggerSlideChange]);

  // Keyboard arrow-key navigation
  useEffect(() => {
    if (slideCount <= 1) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          target.closest('[role="dialog"]'))
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [slideCount, goPrev, goNext]);

  const handleImageError = (slideId: string) => {
    setFailedSlides((prev) => {
      if (prev.has(slideId)) return prev;
      const next = new Set(prev);
      next.add(slideId);
      return next;
    });
  };

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;

    el.style.setProperty("--hero-mx", `${(nx * 100).toFixed(2)}%`);
    el.style.setProperty("--hero-my", `${(ny * 100).toFixed(2)}%`);
    el.style.setProperty("--hero-px", `${((nx - 0.5) * -18).toFixed(2)}px`);
    el.style.setProperty("--hero-py", `${((ny - 0.5) * -14).toFixed(2)}px`);
  };

  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    const el = sectionRef.current;
    if (el) {
      el.style.setProperty("--hero-px", "0px");
      el.style.setProperty("--hero-py", "0px");
    }
  };

  const handleFocusCapture = () => {
    setIsPaused(true);
  };

  const handleBlurCapture = (event: FocusEvent<HTMLElement>) => {
    if (!sectionRef.current?.contains(event.relatedTarget as Node | null)) {
      setIsPaused(false);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    if (slideCount <= 1 || event.touches.length !== 1) return;
    touchStartXRef.current = event.touches[0].clientX;
    touchStartYRef.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (
      slideCount <= 1 ||
      touchStartXRef.current === null ||
      touchStartYRef.current === null
    ) {
      return;
    }
    const deltaX = event.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = event.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const renderKineticHeadline = (
    headline: string,
    isActiveMode: boolean,
    isHeadingTag: boolean
  ) => {
    const words = headline.trim().split(/\s+/);
    const baseDelay = transitionId > 0 ? 180 : 60;

    const content = words.map((word, wordIdx) => {
      const isHighlight = wordIdx === words.length - 1;
      const delay = baseDelay + wordIdx * 85;

      return (
        <span
          key={`${word}-${wordIdx}`}
          className="inline-block overflow-hidden align-bottom py-0.5 mr-[0.26em] last:mr-0"
        >
          <span
            className={`inline-block ${
              isActiveMode && !prefersReducedMotion ? "hero-word-rise" : ""
            } ${
              isHighlight
                ? "bg-gradient-to-r from-mw-cyan-light via-mw-cyan to-white bg-clip-text text-transparent"
                : ""
            }`}
            style={
              isActiveMode && !prefersReducedMotion
                ? { animationDelay: `${delay}ms` }
                : undefined
            }
          >
            {word}
          </span>
        </span>
      );
    });

    if (isHeadingTag) {
      return (
        <h1 className="mw-hero-heading-shadow mw-h1-hero text-white text-balance">
          {content}
        </h1>
      );
    }

    return (
      <p
        aria-hidden="true"
        className="mw-hero-heading-shadow mw-h1-hero text-white text-balance"
      >
        {content}
      </p>
    );
  };

  const renderSlide = (
    slide: OrderedHeroSlideData,
    idx: number,
    mode: "active" | "exiting"
  ) => {
    const hasValidImage = Boolean(slide.imageSrc) && !failedSlides.has(slide.id);
    const isEntering =
      mode === "active" && transitionId > 0 && !prefersReducedMotion;
    const isExiting = mode === "exiting" && !prefersReducedMotion;
    const animClass = isEntering
      ? "hero-slide-enter"
      : isExiting
      ? "hero-slide-exit"
      : "";
    const zClass = mode === "active" ? "z-20" : "z-10 pointer-events-none";
    const serviceSlug = slide.quoteService
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");

    return (
      <div
        key={`${slide.id}-${mode}-${transitionId}`}
        aria-hidden={mode === "exiting"}
        className={`${
          mode === "active"
            ? "relative min-h-[inherit] md:absolute md:inset-0"
            : "absolute inset-0"
        } ${zClass} ${animClass}`}
      >
        {/* Slide Background Image + Interactive Parallax & Subtle Ken Burns */}
        <div className="absolute inset-0 overflow-hidden bg-mw-navy-deep">
          {hasValidImage && slide.imageSrc && (
            <div className="hero-parallax-layer h-full w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.imageSrc}
                alt={slide.imageAlt}
                loading={idx === 0 ? "eager" : "lazy"}
                onError={() => handleImageError(slide.id)}
                className={`h-full w-full object-cover object-center ${
                  mode === "active" && !prefersReducedMotion
                    ? "hero-ken-burns"
                    : ""
                }`}
              />
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[rgba(14,20,46,0.84)] via-[rgba(20,26,56,0.72)] to-[rgba(20,26,56,0.48)]"
          />
          <div
            aria-hidden="true"
            className="hero-spotlight pointer-events-none absolute inset-0"
          />
        </div>

        {/* Synchronized Kinetic Typography & Dual CTA Block */}
        <div className="relative z-10 min-h-[inherit] md:h-full w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-8 pb-32 sm:pt-10 sm:pb-28 flex flex-col justify-center">
          <div
            className={`w-full md:w-[78%] lg:w-[60%] max-w-[700px] flex flex-col items-start text-left gap-3.5 sm:gap-5 ${
              isExiting ? "hero-text-exit" : ""
            }`}
          >
            {/* Kinetic Display Heading (Space Grotesk) */}
            {renderKineticHeadline(
              slide.headline,
              mode === "active",
              mode === "active"
            )}

            {/* Animated Cyan Accent Rule + Supporting Tagline */}
            <div
              className={`flex items-center gap-3.5 ${
                mode === "active" && !prefersReducedMotion
                  ? "hero-text-reveal"
                  : ""
              }`}
              style={
                mode === "active" && !prefersReducedMotion
                  ? { animationDelay: transitionId > 0 ? "340ms" : "220ms" }
                  : undefined
              }
            >
              <span
                aria-hidden="true"
                className={`h-[3px] w-10 shrink-0 rounded-full bg-gradient-to-r from-mw-cyan to-mw-cyan-light ${
                  mode === "active" && !prefersReducedMotion
                    ? "hero-accent-line"
                    : ""
                }`}
                style={
                  mode === "active" && !prefersReducedMotion
                    ? { animationDelay: transitionId > 0 ? "360ms" : "240ms" }
                    : undefined
                }
              />
              <p className="mw-hero-copy-shadow mw-h4 text-mw-cyan-light">
                {slide.supportingLine}
              </p>
            </div>

            {/* Editorial Left-Bordered Hero Paragraph */}
            <div
              className={`pl-4 border-l-2 border-mw-cyan/55 max-w-[50ch] ${
                mode === "active" && !prefersReducedMotion
                  ? "hero-text-reveal"
                  : ""
              }`}
              style={
                mode === "active" && !prefersReducedMotion
                  ? { animationDelay: transitionId > 0 ? "460ms" : "320ms" }
                  : undefined
              }
            >
              <p className="mw-hero-copy-shadow mw-paragraph text-white/90 text-pretty">
                {slide.description}
              </p>
            </div>

            {/* Dual Interactive CTA Row */}
            <div
              className={`w-full sm:w-auto flex flex-col min-[380px]:flex-row flex-wrap items-stretch min-[380px]:items-center gap-3 sm:gap-3.5 pt-2 ${
                mode === "active" && !prefersReducedMotion
                  ? "hero-text-reveal"
                  : ""
              }`}
              style={
                mode === "active" && !prefersReducedMotion
                  ? { animationDelay: transitionId > 0 ? "580ms" : "420ms" }
                  : undefined
              }
            >
              <Link
                href="/services"
                tabIndex={mode === "active" ? 0 : -1}
                className="group mw-cta-btn mw-btn-text inline-flex items-center justify-center gap-2 py-3 px-5 sm:py-3.5 sm:px-6 rounded-md bg-mw-cyan text-mw-cyan-ink uppercase hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan-light focus-visible:ring-offset-2 focus-visible:ring-offset-mw-navy-deep"
              >
                <span>EXPLORE SERVICES</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={`/contact?service=${encodeURIComponent(serviceSlug)}`}
                tabIndex={mode === "active" ? 0 : -1}
                className="mw-cta-btn mw-cta-btn-secondary mw-btn-text inline-flex items-center justify-center py-3 px-5 sm:py-3.5 sm:px-6 rounded-md border border-white/35 bg-white/10 backdrop-blur-md text-white uppercase hover:border-mw-cyan-light hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan-light focus-visible:ring-offset-2 focus-visible:ring-offset-mw-navy-deep"
              >
                START A PROJECT
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const activeSlide = slides[activeIndex];
  const exitingSlide = exitingIndex !== null ? slides[exitingIndex] : null;

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Media Wave Technologies hero showcase"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full mw-hero-height overflow-hidden bg-mw-navy-deep text-white"
    >
      {exitingSlide &&
        exitingIndex !== null &&
        renderSlide(exitingSlide, exitingIndex, "exiting")}
      {activeSlide && renderSlide(activeSlide, activeIndex, "active")}

      {slideCount > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-7 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 justify-items-center gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div className="hidden sm:block" aria-hidden="true" />
            {/* Progress Slide Indicators */}
            <div
              role="tablist"
              aria-label="Hero slide indicators"
              className="pointer-events-auto flex items-center justify-center gap-1.5 sm:gap-3 sm:justify-self-center"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1} of ${slideCount}: ${slide.headline}`}
                    onClick={() => triggerSlideChange(idx)}
                    className="group relative flex items-center justify-center py-3 px-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan rounded-sm"
                  >
                    <span
                      className={`relative block h-1 overflow-hidden rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-10 sm:w-14 bg-white/25"
                          : "w-3 sm:w-4 bg-white/35 group-hover:bg-white/65"
                      }`}
                    >
                      {isActive && (
                        <span
                          key={`${activeIndex}-${transitionId}`}
                          className={`absolute inset-0 bg-mw-cyan ${
                            !prefersReducedMotion ? "hero-progress-fill" : ""
                          } ${isPaused ? "hero-progress-paused" : ""}`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Previous / Next Slide Controls */}
            <div className="pointer-events-auto flex items-center gap-2.5 sm:justify-self-end">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={goPrev}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-mw-navy-deep/55 backdrop-blur-md text-white transition-all duration-200 hover:border-mw-cyan-light hover:bg-mw-cyan/20 hover:text-mw-cyan-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={goNext}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-mw-navy-deep/55 backdrop-blur-md text-white transition-all duration-200 hover:border-mw-cyan-light hover:bg-mw-cyan/20 hover:text-mw-cyan-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
