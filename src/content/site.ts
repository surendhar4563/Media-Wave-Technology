export interface NavLinkItem {
  label: string;
  href: string;
}

export interface OfficeLocation {
  id: "chennai" | "trichy";
  badge: string;
  name: string;
  shortAddress: string;
  fullAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
}

export interface MediaSlotContent {
  /**
   * Drop an image into `/public/images/...` and set `src` (e.g. "/images/hero.jpg")
   * to replace this placeholder automatically.
   */
  src?: string;
  alt: string;
  placeholderLabel: string;
  placeholderHint: string;
  aspectClass: string;
  icon: "image" | "web" | "devices" | "groups" | "person" | "diversity" | "map";
}

export const siteConfig = {
  brand: {
    shortName: "Media Wave",
    subName: "Technologies",
    fullName: "Media Wave Technologies",
    monogram: "MW",
    logoLightBg: "/images/logo/media-wave-logo.png",
    logoDarkBg: "/images/logo/media-wave-logo-light.png",
    referenceUrl: "https://mediawavetech.com/",
    tagline: "Digital Engineering & Software Studio",
    footerDescription:
      "IT consulting and software development studio in Chennai and Tiruchirappalli delivering web platforms, custom software, mobile applications, e-commerce, and digital marketing.",
    copyright: "© Media Wave Technologies. All rights reserved.",
    footerNote: "Chennai & Tiruchirappalli, Tamil Nadu",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLinkItem[],
  primaryCta: {
    label: "REQUEST QUOTE",
    href: "/contact",
  },
  offices: [
    {
      id: "chennai",
      badge: "Chennai Branch",
      name: "Chennai Office",
      shortAddress: "Pallikaranai, Chennai, Tamil Nadu – 600100",
      fullAddress:
        "No. 5A, First Floor, North Side, Kannabiran Koil St, Jeeva Nagar Extension, Pallikaranai, Chennai, Tamil Nadu – 600100",
      phoneDisplay: "+91 63691 53235",
      phoneHref: "tel:+916369153235",
      email: "info@mediawavetech.com",
    },
    {
      id: "trichy",
      badge: "Trichy Branch",
      name: "Trichy Office",
      shortAddress: "Puthur High Rd, Tiruchirappalli, Tamil Nadu – 620017",
      fullAddress:
        "WD-54, Anandha Bhavan Complex, Second Floor, 17/52, Puthur High Rd, Tiruchirappalli, Tamil Nadu – 620017",
      phoneDisplay: "+91 80726 49505",
      phoneHref: "tel:+918072649505",
      email: "info@mediawavetech.com",
    },
  ] satisfies OfficeLocation[],
  generalEmail: "info@mediawavetech.com",
};
