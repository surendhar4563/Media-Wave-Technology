import type { MediaSlotContent } from "./site";

export interface EditorialServiceCard {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  href: string;
  imageSrc?: string;
  imageAlt: string;
  placeholderLabel: string;
}

export const homeContent = {
  capabilitiesBand: {
    eyebrow: "Structured design & dependable delivery",
    headline: "CORE DIGITAL SERVICES",
    viewAllLabel: "View All Services",
    viewAllHref: "/services",
    cards: [
      {
        id: "web-design",
        number: "01",
        category: "UI / UX · Systems",
        title: "Web Design",
        description: "Responsive interfaces and accessible design systems.",
        href: "/services#web-design",
        imageSrc: undefined,
        imageAlt: "Web Design visual placeholder",
        placeholderLabel: "Service Image 01 (3:4)",
      },
      {
        id: "web-development",
        number: "02",
        category: "Frontend · Full-Stack",
        title: "Web Development",
        description: "Fast, maintainable websites and modern web apps.",
        href: "/services#web-development",
        imageSrc: undefined,
        imageAlt: "Web Development visual placeholder",
        placeholderLabel: "Service Image 02 (3:4)",
      },
      {
        id: "software-solutions",
        number: "03",
        category: "Custom Systems · APIs",
        title: "Software Solutions",
        description: "Bespoke enterprise tools and workflow integrations.",
        href: "/services#software-solutions",
        imageSrc: undefined,
        imageAlt: "Software Solutions visual placeholder",
        placeholderLabel: "Service Image 03 (3:4)",
      },
      {
        id: "mobile-app-development",
        number: "04",
        category: "iOS · Android · Flutter",
        title: "Mobile App Development",
        description: "Dependable native and cross-platform mobile apps.",
        href: "/services#mobile-app-development",
        imageSrc: undefined,
        imageAlt: "Mobile App Development visual placeholder",
        placeholderLabel: "Service Image 04 (3:4)",
      },
      {
        id: "e-commerce",
        number: "05",
        category: "Storefronts · Payments",
        title: "E-Commerce",
        description: "Conversion-ready catalogs and secure checkout flows.",
        href: "/services#e-commerce",
        imageSrc: undefined,
        imageAlt: "E-Commerce visual placeholder",
        placeholderLabel: "Service Image 05 (3:4)",
      },
      {
        id: "digital-marketing",
        number: "06",
        category: "SEO · Campaigns",
        title: "Digital Marketing",
        description: "Search visibility and measurable audience growth.",
        href: "/services#digital-marketing",
        imageSrc: undefined,
        imageAlt: "Digital Marketing visual placeholder",
        placeholderLabel: "Service Image 06 (3:4)",
      },
    ] satisfies EditorialServiceCard[],
  },
  cinematicBand: {
    headlineLine1: "ENGINEERED BEYOND",
    headlineLine2: "THE ORDINARY",
    actionLabel: "Explore our studio",
    actionHref: "/about",
    supportingCopy:
      "Partner directly with Media Wave Technologies’ Chennai and Tiruchirappalli teams—from initial architecture and UI craft through launch and long-term support.",
    backgroundImageSrc: undefined as string | undefined,
    backgroundImageAlt:
      "Media Wave Technologies studio atmospheric backdrop placeholder",
    backgroundPlaceholderNote:
      "Secondary Cinematic Backdrop Slot — Replace in src/content/home.ts",
    supportingImages: [
      {
        src: undefined,
        alt: "Studio workspace and team collaboration placeholder",
        placeholderLabel: "Studio Photo Placeholder 01 (16:10)",
        placeholderHint:
          "Replace with verified Chennai or Trichy workspace photography.",
        aspectClass: "aspect-[16/10]",
        icon: "groups",
      },
      {
        src: undefined,
        alt: "Product and software interface showcase placeholder",
        placeholderLabel: "Project Showcase Placeholder 02 (16:10)",
        placeholderHint:
          "Replace with verified web, software, or mobile project visual.",
        aspectClass: "aspect-[16/10]",
        icon: "devices",
      },
    ] satisfies MediaSlotContent[],
  },
  ctaBand: {
    eyebrow: "Start a Conversation",
    headline: "READY TO SCOPE YOUR NEXT DIGITAL PRODUCT?",
    description:
      "Reach our Chennai or Trichy studios directly to discuss scope, architecture, and delivery timelines.",
    buttonLabel: "Start a Project",
    buttonHref: "/contact",
  },
};
