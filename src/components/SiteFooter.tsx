import Link from "next/link";
import { AtSign, MapPin, Phone } from "lucide-react";
import { getFooterLogoSrc } from "@/lib/mediaDiscovery";
import { Reveal } from "@/components/Reveal";

const FOOTER_SERVICES = [
  { label: "Web Design", href: "/services#web-design" },
  { label: "Web Development", href: "/services#web-development" },
  { label: "Software Solutions", href: "/services#software-solutions" },
  { label: "E-Commerce", href: "/services#e-commerce" },
  { label: "Mobile App Development", href: "/services#mobile-app-development" },
  { label: "Digital Marketing", href: "/services#digital-marketing" },
] as const;

interface SocialItem {
  id: "facebook" | "twitter" | "linkedin" | "instagram";
  label: string;
  href: string | null;
}

const FOOTER_SOCIALS: readonly SocialItem[] = [
  { id: "facebook", label: "Facebook", href: null },
  { id: "twitter", label: "Twitter", href: null },
  { id: "linkedin", label: "LinkedIn", href: null },
  { id: "instagram", label: "Instagram", href: null },
];

function SocialSvg({ id }: { id: SocialItem["id"] }) {
  switch (id) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M21.5 6.6c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.6.8-2.4.9-.7-.8-1.7-1.2-2.8-1.2-2.1 0-3.8 1.7-3.8 3.8 0 .3 0 .6.1.9-3.2-.2-6-1.7-7.9-4-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.5 1.7 3.2-.6 0-1.2-.2-1.7-.5v.1c0 1.8 1.3 3.4 3.1 3.7-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.6 3.6 2.7-1.3 1-3 1.6-4.8 1.6-.3 0-.6 0-.9-.1 1.7 1.1 3.7 1.7 5.9 1.7 7.1 0 10.9-5.9 10.9-10.9v-.5c.7-.6 1.4-1.2 1.9-2z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M6.9 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM5.2 19.3V10h3.4v9.3H5.2zm5.6 0V10h3.3v1.3h.1c.5-.9 1.6-1.6 3.2-1.6 3.4 0 4.1 2.2 4.1 5.1v4.5h-3.4v-4c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1v4.1h-3.3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 stroke-current fill-none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      );
  }
}

export function SiteFooter() {
  const logoSrc = getFooterLogoSrc();

  return (
    <footer className="w-full bg-mw-navy-deep text-slate-300 border-t border-white/10">
      <div className="w-full px-[5vw] py-12 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Column 1: Logo, Company Description, Social Icons */}
          <Reveal delayMs={0} className="min-w-0 flex flex-col items-start">
            <Link
              href="/"
              aria-label="Media Wave Technologies — Home"
              className="inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoSrc}
                alt="Media Wave Technologies"
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 mw-paragraph text-slate-300/85 max-w-[290px] text-pretty">
              Founded in 2009, Media Wave is a provider of IT consulting and
              software development services.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {FOOTER_SOCIALS.map((social) => {
                const badgeClass =
                  "h-11 w-11 rounded-full bg-mw-blue-mid text-white flex items-center justify-center transition-colors duration-200 hover:bg-mw-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan-light focus-visible:ring-offset-2 focus-visible:ring-offset-mw-navy-deep";

                return social.href ? (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={badgeClass}
                  >
                    <SocialSvg id={social.id} />
                  </a>
                ) : (
                  <span
                    key={social.id}
                    role="img"
                    aria-label={social.label}
                    className={badgeClass}
                  >
                    <SocialSvg id={social.id} />
                  </span>
                );
              })}
            </div>
          </Reveal>

          {/* Column 2: Services Links */}
          <Reveal delayMs={70} className="min-w-0">
            <h2 className="mw-h4 uppercase tracking-[0.06em] text-white">
              SERVICES
            </h2>
            <ul className="mt-4 flex flex-col gap-1.5">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="font-body text-[15px] lg:text-[16px] font-medium text-slate-300/85 hover:text-mw-cyan-light transition-colors duration-150 inline-flex items-center py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan rounded-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Column 3: Trichy Branch */}
          <Reveal delayMs={140} className="min-w-0">
            <h2 className="mw-h4 uppercase tracking-[0.06em] text-white">
              TRICHY BRANCH
            </h2>
            <ul className="mt-5 flex flex-col gap-4 font-body text-[15px] lg:text-[16px] font-normal leading-[1.65] text-slate-300/85">
              <li className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 shrink-0 text-slate-300/90 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  WD-54, Anandha bhavan complex, Second floor, 17/52, Puthur High
                  Rd, Tiruchirappalli, Tamil Nadu - 620017
                </span>
              </li>
              <li>
                <a
                  href="tel:+918072649505"
                  className="inline-flex items-center gap-3 py-1 hover:text-mw-cyan-light transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan rounded-sm"
                >
                  <Phone
                    className="w-5 h-5 shrink-0 text-slate-300/90"
                    aria-hidden="true"
                  />
                  <span>+91 8072649505</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@mediawavetech.com"
                  className="inline-flex items-center gap-3 py-1 hover:text-mw-cyan-light transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan rounded-sm break-all sm:break-normal"
                >
                  <AtSign
                    className="w-5 h-5 shrink-0 text-slate-300/90"
                    aria-hidden="true"
                  />
                  <span>info@mediawavetech.com</span>
                </a>
              </li>
            </ul>
          </Reveal>

          {/* Column 4: Chennai Branch */}
          <Reveal delayMs={210} className="min-w-0">
            <h2 className="mw-h4 uppercase tracking-[0.06em] text-white">
              CHENNAI BRANCH
            </h2>
            <ul className="mt-5 flex flex-col gap-4 font-body text-[15px] lg:text-[16px] font-normal leading-[1.65] text-slate-300/85">
              <li className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 shrink-0 text-slate-300/90 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  No.5A, First Floor, North Side, Kannabiran Koil St, Jeeva Nagar
                  Extension, Pallikaranai, Chennai, Tamil Nadu 600100
                </span>
              </li>
              <li>
                <a
                  href="tel:+916369153235"
                  className="inline-flex items-center gap-3 py-1 hover:text-mw-cyan-light transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan rounded-sm"
                >
                  <Phone
                    className="w-5 h-5 shrink-0 text-slate-300/90"
                    aria-hidden="true"
                  />
                  <span>+91 63691 53235</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@mediawavetech.com"
                  className="inline-flex items-center gap-3 py-1 hover:text-mw-cyan-light transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan rounded-sm break-all sm:break-normal"
                >
                  <AtSign
                    className="w-5 h-5 shrink-0 text-slate-300/90"
                    aria-hidden="true"
                  />
                  <span>info@mediawavetech.com</span>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>

      {/* Thin Divider + Centered Copyright */}
      <div className="border-t border-white/10">
        <div className="w-full px-[5vw] py-6 text-center">
          <Reveal delayMs={60}>
            <p className="mw-caption text-slate-400">
              Copyrights 2026 © Media Wave Technologies. All Rights Reserved.
            </p>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
