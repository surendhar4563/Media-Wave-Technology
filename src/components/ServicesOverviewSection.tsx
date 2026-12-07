import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { servicesOverviewContent } from "@/content/servicesOverview";
import { getServiceCardImages } from "@/lib/mediaDiscovery";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";

export function ServicesOverviewSection() {
  const discoveredImages = getServiceCardImages(
    servicesOverviewContent.items.map((item) => item.imageSlug)
  );

  return (
    <section
      id="services-overview"
      aria-labelledby="services-overview-heading"
      className="scroll-mt-[12vh] bg-mw-surface border-b border-mw-border"
    >
      <div className="w-full max-w-5xl lg:max-w-none mx-auto px-4 sm:px-8 lg:px-10 pt-16 sm:pt-24 md:pt-28 lg:pt-32 pb-16 sm:pb-20 md:pb-24 lg:pb-28 flex flex-col gap-10 sm:gap-12 md:gap-16">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2
            id="services-overview-heading"
            className="mw-h2 text-mw-navy"
          >
            {servicesOverviewContent.heading}
          </h2>
          <span
            aria-hidden="true"
            className="block mx-auto mt-4 h-[2.5px] w-14 rounded-full bg-mw-cyan"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[repeat(3,25vw)] lg:justify-center gap-8 md:gap-10 lg:gap-10 xl:gap-12 items-stretch">
          {servicesOverviewContent.items.map((item, index) => {
            const imageSrc = item.imageSrc ?? discoveredImages[item.imageSlug];

            return (
              <Reveal
                key={item.id}
                delayMs={(index % 3) * 80}
                className="h-full"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-mw-white border border-mw-border shadow-[0_10px_28px_-14px_rgba(34,42,85,0.14)] mw-card-hover hover:border-mw-cyan/60">
                  {/* Top Image Slot */}
                  <div className="aspect-[16/10] w-full overflow-hidden bg-mw-surface-alt">
                    {imageSrc ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={imageSrc}
                        alt={item.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={`${item.title} image placeholder`}
                        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-mw-surface via-[#EAF3FB] to-mw-surface-alt mw-grid-light px-4 text-center"
                      >
                        <ImageIcon
                          className="w-7 h-7 text-mw-cyan/70"
                          aria-hidden="true"
                        />
                        <span className="font-body text-[11px] font-semibold tracking-[0.06em] text-mw-subtle">
                          images/services/{item.imageSlug}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Overlapping Centered Circular Cyan-Blue Service Icon */}
                  <div className="-mt-8 mx-auto relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-mw-white border border-mw-border/90 text-mw-cyan shadow-[0_6px_18px_-6px_rgba(34,42,85,0.18)] transition-colors duration-200 group-hover:border-mw-cyan group-hover:bg-mw-cyan group-hover:text-mw-white">
                    <ServiceIcon icon={item.icon} className="w-7 h-7" />
                  </div>

                  {/* Centered Card Content */}
                  <div className="flex flex-1 flex-col items-center text-center px-5 sm:px-6 pt-4 pb-6 sm:pb-7">
                    <h3 className="mw-h3 font-bold text-mw-navy text-center">
                      {item.title}
                    </h3>

                    <p className="mt-3 w-full mw-paragraph text-mw-muted text-pretty line-clamp-4">
                      {item.description}
                    </p>

                    <Link
                      href={item.href}
                      className="mt-auto pt-5 pb-1 px-3 inline-flex min-h-[44px] items-center justify-center mw-btn-text text-mw-blue transition-colors duration-200 hover:text-mw-cyan underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan rounded-sm"
                    >
                      View Service
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
