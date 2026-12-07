import { ExternalLink, Mail, MapPin, Navigation, Phone } from "lucide-react";

export interface TrichyOfficeMapProps {
  eyebrow: string;
  heading: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  openMapLabel: string;
  directionsLabel: string;
  iframeTitle: string;
}

export function TrichyOfficeMap({
  eyebrow,
  heading,
  address,
  phoneDisplay,
  phoneHref,
  email,
  openMapLabel,
  directionsLabel,
  iframeTitle,
}: TrichyOfficeMapProps) {
  const encodedAddress = encodeURIComponent(address);
  const embedUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;
  const openMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;

  return (
    <div className="rounded-xl border border-mw-border bg-mw-white shadow-[0_8px_24px_rgba(20,26,56,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
      {/* Trichy Address Details & Map Actions */}
      <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-mw-border">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 mw-label uppercase tracking-[0.1em] text-mw-blue">
            <MapPin className="w-4 h-4 text-mw-cyan shrink-0" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="mw-h3 font-bold uppercase text-mw-navy">
            {heading}
          </h2>

          <p className="mw-paragraph text-mw-muted text-pretty">
            {address}
          </p>

          <div className="pt-2 flex flex-col gap-1.5">
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2.5 py-1 font-body text-[15px] font-semibold text-mw-navy hover:text-mw-blue transition-colors w-fit rounded-sm"
            >
              <Phone className="w-4 h-4 text-mw-cyan shrink-0" aria-hidden="true" />
              <span>{phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2.5 py-1 font-body text-[15px] font-semibold text-mw-navy hover:text-mw-blue transition-colors w-fit rounded-sm break-all sm:break-normal"
            >
              <Mail className="w-4 h-4 text-mw-cyan shrink-0" aria-hidden="true" />
              <span>{email}</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 pt-4 border-t border-mw-border">
          <a
            href={openMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mw-cta-btn mw-btn-text inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-mw-cyan text-mw-cyan-ink hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy focus-visible:ring-offset-2"
          >
            <span>{openMapLabel}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mw-cta-btn mw-cta-btn-secondary mw-btn-text inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-mw-border-strong bg-mw-white text-mw-navy hover:border-mw-cyan hover:text-mw-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan focus-visible:ring-offset-2"
          >
            <span>{directionsLabel}</span>
            <Navigation className="w-4 h-4 text-mw-blue" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Interactive Image-Card Framed Map */}
      <div className="lg:col-span-7 p-4 sm:p-6 lg:p-8 bg-mw-surface/50 flex flex-col justify-center gap-3">
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-xl border border-mw-border bg-mw-surface-alt shadow-[0_10px_28px_rgba(20,26,56,0.10)] overflow-hidden">
          <iframe
            src={embedUrl}
            title={iframeTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0 block"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-1">
          <span className="mw-caption text-mw-subtle">
            Interactive map · Pinch or use controls to zoom
          </span>
          <a
            href={openMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mw-label font-semibold text-mw-blue hover:text-mw-navy transition-colors shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan focus-visible:ring-offset-2"
          >
            <span>Open in Maps</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
