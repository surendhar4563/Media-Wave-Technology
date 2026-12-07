import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";
import {
  getClientLogoImages,
  getWelcomeAboutImage,
} from "@/lib/mediaDiscovery";

const CLIENT_LOGO_SLOT_COUNT = 4;

export function WelcomeAboutSection() {
  const aboutImage =
    getWelcomeAboutImage() ?? "/images/hero/images/welcome.jpeg";
  const clientLogos = getClientLogoImages();

  return (
    <section
      id="welcome-about"
      aria-labelledby="welcome-about-heading"
      className="bg-mw-white border-b border-mw-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-14 sm:py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">
          {/* Left column: About image slot + contained bottom-left Media Wave chevron emblem */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-square w-full max-w-[520px] mx-auto lg:mx-0 overflow-hidden rounded-lg border border-mw-border bg-mw-surface-alt">
              {aboutImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={aboutImage}
                  alt="Media Wave Technologies workspace"
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="h-full w-full mw-grid-light flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-12 h-12 rounded-md border border-mw-border bg-mw-white flex items-center justify-center text-mw-cyan mb-3">
                    <ImageIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-mw-navy">
                    About Section Image
                  </p>
                  <p className="mt-1 text-xs text-mw-subtle">
                    public/images/about/welcome
                  </p>
                </div>
              )}

              {/* Contained Media Wave geometric chevron emblem */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 76"
                preserveAspectRatio="xMinYMax meet"
                fill="none"
                className="pointer-events-none absolute bottom-0 left-0 z-10 w-24 sm:w-32 md:w-36 max-w-[40%] max-h-[45%] h-auto"
              >
                <polygon
                  points="0,76 34,16 68,76 50,76 34,46 18,76"
                  fill="#83D6FC"
                />
                <polygon
                  points="28,76 68,8 108,76 89,76 68,40 47,76"
                  fill="#00ACFD"
                />
                <polygon
                  points="52,76 76,34 100,76 85,76 76,58 67,76"
                  fill="#0074B7"
                />
              </svg>
            </div>
          </Reveal>

          {/* Right column: Heading with cyan bar, copy, and CTA */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <Reveal delayMs={40}>
              <h2
                id="welcome-about-heading"
                className="mt-0 mw-h2 text-mw-navy"
              >
                <span className="block">Welcome to</span>
                <span className="block mt-1">
                  <span className="relative inline-block pb-1.5">
                    Media Wave
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[5px] bg-mw-cyan rounded-sm"
                    />
                  </span>{" "}
                  Technologies
                </span>
              </h2>
            </Reveal>

            <Reveal delayMs={110}>
              <p className="mt-5 sm:mt-6 mw-paragraph font-medium text-mw-muted max-w-xl">
                Founded in 2009, Media Wave is a provider of IT consulting and
                software development services. Having started as a small AI
                product company, we switched to IT services in 2015 and ever since
                we have helped non-IT organizations and software product companies
                improve business performance and quickly win new customers.
              </p>
            </Reveal>

            <Reveal delayMs={180} className="mt-7 sm:mt-8">
              <Link
                href="/about"
                className="mw-cta-btn mw-btn-text inline-flex items-center justify-center rounded-md bg-mw-cyan px-7 py-3.5 uppercase tracking-[0.06em] text-white"
              >
                READ MORE
              </Link>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Our Clients section */}
      <div className="w-full border-t border-mw-border/60 py-10 md:py-12 px-[5vw] md:px-[6vw] lg:px-[10vw]">
        <Reveal>
          <ClientLogoMarquee
            logos={clientLogos.slice(0, CLIENT_LOGO_SLOT_COUNT)}
          />
        </Reveal>
      </div>
    </section>
  );
}
