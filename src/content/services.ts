export type ServiceIconKey =
  | "palette"
  | "code"
  | "dns"
  | "smartphone"
  | "shopping_bag"
  | "campaign";

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  tags: string;
  icon: ServiceIconKey;
}

export const servicesPageContent = {
  eyebrow: "Services",
  headline: "End-to-end digital capabilities built for reliability.",
  intro:
    "Six focused practices—from interface design and custom software engineering to e-commerce and digital marketing.",
  cta: {
    eyebrow: "Project Inquiry",
    headline: "Need a tailored combination of services?",
    description:
      "Share your objectives and our Chennai and Trichy leads will prepare a clear scope and timeline.",
    buttonLabel: "Start a Project",
    buttonHref: "/contact",
  },
};

export const servicesList: ServiceItem[] = [
  {
    id: "web-design",
    title: "Web Design",
    shortDescription:
      "Responsive interfaces, design systems, and accessible user journeys tailored to your brand.",
    fullDescription:
      "User-centered interface systems, responsive layouts, and clear information architecture crafted to represent your business cleanly across desktop and mobile devices.",
    tags: "UI/UX · Design Systems",
    icon: "palette",
  },
  {
    id: "web-development",
    title: "Web Development",
    shortDescription:
      "Modern full-stack web applications built for speed, reliability, and clean maintainability.",
    fullDescription:
      "Production-grade websites, modern frontend engineering, and scalable backend architectures built for dependable performance, security, and long-term maintainability.",
    tags: "Frontend · Full-Stack",
    icon: "code",
  },
  {
    id: "software-solutions",
    title: "Software Solutions",
    shortDescription:
      "Custom internal tools, workflow automation, and enterprise integrations built around operations.",
    fullDescription:
      "Bespoke business software, operational portals, and scalable system integrations tailored directly to how your teams and customers work.",
    tags: "Custom Systems · APIs",
    icon: "dns",
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription:
      "Native and cross-platform iOS and Android applications engineered for daily usability.",
    fullDescription:
      "Dependable Android, iOS, and cross-platform mobile applications designed for intuitive everyday use, responsive performance, and seamless backend connectivity.",
    tags: "iOS · Android · Cross-Platform",
    icon: "smartphone",
  },
  {
    id: "e-commerce",
    title: "E-Commerce",
    shortDescription:
      "Conversion-focused storefronts, catalog architectures, and secure payment integrations.",
    fullDescription:
      "End-to-end online storefronts, structured product catalogs, order workflows, and secure checkout integrations built for smooth customer conversion.",
    tags: "Storefronts · Payments",
    icon: "shopping_bag",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortDescription:
      "Search visibility, performance campaigns, and measurable audience growth strategies.",
    fullDescription:
      "Search engine optimization (SEO), search and social marketing campaigns, and structured online branding aligned to sustainable business growth.",
    tags: "SEO · Growth · Analytics",
    icon: "campaign",
  },
];
