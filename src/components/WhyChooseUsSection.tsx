import { Check, ImageIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { getWhyChooseUsImage } from "@/lib/mediaDiscovery";

const WHY_CHOOSE_US_ITEMS = [
  "Flexible business models",
  "One-stop service and solution provider",
  "24/7 global service provider",
  "We onboard certified, skilled, experienced, and industry-specific employees experts worldwide",
  "We onboard certified, skilled, experienced, and industry-specific employees experts worldwide",
] as const;

export function WhyChooseUsSection() {
  const featureImage =
    getWhyChooseUsImage() ?? "/images/hero/images/whychooseus.png";

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-mw-white border-b border-mw-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-14 sm:py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left column: Ghosted watermark, heading with cyan bar, intro & checklist */}
          <div className="lg:col-span-6 relative pt-4 lg:pt-0 min-w-0">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-6 sm:-top-10 left-0 sm:left-4 text-[3.25rem] min-[375px]:text-[4rem] sm:text-[5.5rem] lg:text-[6.25rem] font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgba(34,42,85,0.08)]"
            >
              Feature
            </span>

            <div className="relative z-10">
              <Reveal>
                <h2
                  id="why-choose-us-heading"
                  className="mw-h2 text-mw-navy"
                >
                  Why Choose{" "}
                  <span className="relative inline-block pb-1.5">
                    Us?
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[5px] bg-mw-cyan rounded-sm"
                    />
                  </span>
                </h2>
              </Reveal>

              <Reveal delayMs={70}>
                <p className="mt-6 mw-paragraph font-medium text-mw-muted max-w-xl">
                  Our unique and 360-degree approach keeps us one step ahead in
                  the market. There are many reasons why you should choose us over
                  others; let me list down some:
                </p>
              </Reveal>

              <ul className="mt-7 sm:mt-8 space-y-4 sm:space-y-5">
                {WHY_CHOOSE_US_ITEMS.map((item, index) => (
                  <Reveal
                    as="li"
                    key={index}
                    delayMs={index * 60}
                    className="flex items-start gap-3.5 sm:gap-4"
                  >
                    <span className="mt-0.5 flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-mw-white border border-mw-border/70 shadow-[0_6px_18px_-6px_rgba(34,42,85,0.16)] text-mw-cyan">
                      <Check
                        className="h-4 w-4 stroke-[2.75]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="pt-1.5 mw-paragraph text-mw-muted">
                      {item}
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Feature image slot + bottom-left interlocking chevron */}
          <Reveal className="lg:col-span-6" delayMs={100}>
            <div className="relative aspect-[480/381] w-full max-w-[520px] mx-auto lg:ml-auto lg:mr-0 overflow-hidden rounded-md border border-mw-border bg-mw-white">
              {featureImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={featureImage}
                  alt="Media Wave Technologies team delivering global IT solutions"
                  className="h-full w-full object-contain object-center"
                />
              ) : (
                <div className="h-full w-full mw-grid-light flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-12 h-12 rounded-md border border-mw-border bg-mw-white flex items-center justify-center text-mw-cyan mb-3">
                    <ImageIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-mw-navy">
                    Why Choose Us Image
                  </p>
                  <p className="mt-1 text-xs text-mw-subtle">
                    public/images/why-choose-us/feature
                  </p>
                </div>
              )}

              {/* Bottom-left interlocking cyan/light-cyan chevron emblem */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 120"
                fill="none"
                className="pointer-events-none absolute bottom-0 left-0 z-10 w-20 sm:w-24 h-auto"
              >
                <polygon
                  points="0,120 42,46 84,120 62,120 42,84 22,120"
                  fill="#83D6FC"
                />
                <polygon
                  points="32,120 92,16 152,120 128,120 92,56 56,120"
                  fill="#00ACFD"
                />
              </svg>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
