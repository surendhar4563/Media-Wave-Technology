import { Reveal } from "@/components/Reveal";
import { getClientLogoImages } from "@/lib/mediaDiscovery";
import { stitchClientNames } from "@/content/servicePages";

export function ServiceClientsStrip() {
  const discoveredLogos = getClientLogoImages();

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pb-14 sm:pb-16 md:pb-20">
      <Reveal>
        <h2 className="mw-h2 text-mw-navy mb-8">
          The <span className="border-b-4 border-mw-cyan pb-1">Best</span> Clients
        </h2>
      </Reveal>

      {discoveredLogos.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6 items-center py-4">
          {discoveredLogos.slice(0, 4).map((logo, index) => (
            <Reveal key={logo.src} delayMs={index * 70} className="min-w-0">
              <div className="flex h-16 sm:h-20 items-center justify-center rounded-md bg-mw-navy-deep border border-mw-navy shadow-sm p-3.5 sm:p-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-9 sm:max-h-10 max-w-full w-auto object-contain"
                />
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6 items-center text-center py-4">
          {stitchClientNames.map((name, index) => (
            <Reveal key={name} delayMs={index * 70}>
              <div className="p-5 rounded-md bg-mw-navy-deep border border-mw-navy shadow-sm">
                <span
                  className={`font-body text-lg font-bold text-white ${
                    name === "IBM" ? "tracking-widest" : ""
                  }`}
                >
                  {name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
