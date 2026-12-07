"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { testimonialsContent, type TestimonialEntry } from "@/content/testimonials";

function chunkEntries(
  items: readonly TestimonialEntry[],
  size: number
): TestimonialEntry[][] {
  const chunks: TestimonialEntry[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export function TestimonialCarouselSection() {
  const [isDesktop, setIsDesktop] = useState(true);
  const [activePage, setActivePage] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateMatch = () => setIsDesktop(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener("change", updateMatch);
    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  const cardsPerPage = isDesktop ? 2 : 1;
  const pages = chunkEntries(testimonialsContent.items, cardsPerPage);
  const totalPages = pages.length;
  const safeActivePage = Math.min(activePage, totalPages - 1);

  function goToPage(index: number) {
    const bounded = Math.max(0, Math.min(index, totalPages - 1));
    setActivePage(bounded);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActivePage((prev) => {
        const current = Math.min(prev, totalPages - 1);
        return (current + 1) % totalPages;
      });
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActivePage((prev) => {
        const current = Math.min(prev, totalPages - 1);
        return (current - 1 + totalPages) % totalPages;
      });
    } else if (event.key === "Home") {
      event.preventDefault();
      setActivePage(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActivePage(totalPages - 1);
    }
  }

  function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        setActivePage((prev) =>
          Math.min(Math.min(prev, totalPages - 1) + 1, totalPages - 1)
        );
      } else {
        setActivePage((prev) => Math.max(Math.min(prev, totalPages - 1) - 1, 0));
      }
    }
  }

  return (
    <section
      id="testimonials"
      aria-roledescription="carousel"
      aria-label={testimonialsContent.ariaLabel}
      onKeyDown={handleKeyDown}
      className="bg-mw-white border-b border-mw-border"
    >
      <div className="w-full px-4 sm:px-8 lg:px-6 py-14 sm:py-20 md:py-28">
        <Reveal>
          <div className="mx-auto w-full max-w-xl lg:max-w-none lg:w-[calc(min(38vw,580px)*2+2rem)] overflow-hidden touch-pan-y">
            <div
              className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${safeActivePage * 100}%)` }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {pages.map((pageItems, pageIndex) => (
                <div
                  key={pageIndex}
                  role="tabpanel"
                  aria-hidden={pageIndex !== safeActivePage}
                  className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 py-1"
                >
                  {pageItems.map((entry) => (
                    <article
                      key={entry.id}
                      className="flex flex-col justify-start rounded-2xl border border-mw-border bg-mw-white p-6 sm:p-10 md:p-12 min-h-[210px] sm:min-h-[250px] transition-colors duration-200 hover:border-mw-cyan/50"
                    >
                      <h3 className="mw-h3 font-bold text-mw-navy">
                        <span className="inline-block pb-2 border-b-2 border-mw-cyan/60">
                          {entry.name}
                        </span>
                      </h3>
                      <p className="mt-5 mw-paragraph text-mw-muted">
                        {entry.quote}
                      </p>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div
            role="tablist"
            aria-label="Testimonial pages"
            className="mt-8 sm:mt-10 flex items-center justify-center gap-0.5 sm:gap-1"
          >
            {pages.map((_, pageIndex) => {
              const isActive = pageIndex === safeActivePage;
              return (
                <button
                  key={pageIndex}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show testimonial page ${pageIndex + 1} of ${totalPages}`}
                  onClick={() => goToPage(pageIndex)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan focus-visible:ring-offset-2"
                >
                  {isActive ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border-[1.75px] border-mw-cyan transition-all duration-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-mw-cyan" />
                    </span>
                  ) : (
                    <span className="h-2 w-2 rounded-full border border-mw-navy/40 bg-transparent transition-all duration-200 hover:border-mw-cyan hover:bg-mw-cyan/30" />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
