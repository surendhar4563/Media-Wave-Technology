import type { AdminServiceItem } from "@/types/admin";

export const SERVICE_IMAGE_OPTIONS: { label: string; src: string }[] = [
  { label: "web-design.jpeg", src: "/images/hero/images/web-design.jpeg" },
  { label: "web-dev.jpeg", src: "/images/hero/images/web-dev.jpeg" },
  { label: "software.jpeg", src: "/images/hero/images/software.jpeg" },
  { label: "mobile.jpeg", src: "/images/hero/images/mobile.jpeg" },
  { label: "e-com.jpeg", src: "/images/hero/images/e-com.jpeg" },
  { label: "marketing.jpeg", src: "/images/hero/images/marketing.jpeg" },
];

// Sample UI data mapped to verified local assets in public/images/
export const INITIAL_ADMIN_SERVICES: AdminServiceItem[] = [
  {
    id: "srv-web-design",
    title: "UI/UX & Web Design",
    slug: "/services/web-design",
    description:
      "User research, interactive prototypes, and responsive brand websites tailored to your business.",
    image: "/images/hero/images/web-design.jpeg",
    imageLabel: "web-design.jpeg",
  },
  {
    id: "srv-web-dev",
    title: "Custom Web Development",
    slug: "/services/web-development",
    description:
      "Full-stack enterprise web applications, APIs, and customer portals engineered for speed.",
    image: "/images/hero/images/web-dev.jpeg",
    imageLabel: "web-dev.jpeg",
  },
  {
    id: "srv-software",
    title: "Software Solutions",
    slug: "/services/software-solutions",
    description:
      "Bespoke desktop, cloud-connected SaaS, and enterprise workflow systems built for scale.",
    image: "/images/hero/images/software.jpeg",
    imageLabel: "software.jpeg",
  },
  {
    id: "srv-mobile",
    title: "Mobile App Development",
    slug: "/services/mobile-apps",
    description:
      "Native iOS, Android, and Flutter mobile experiences with offline sync and push alerts.",
    image: "/images/hero/images/mobile.jpeg",
    imageLabel: "mobile.jpeg",
  },
  {
    id: "srv-ecom",
    title: "E-Commerce Platforms",
    slug: "/services/ecommerce",
    description:
      "High-converting online storefronts with secure payments, inventory sync, and smooth checkout.",
    image: "/images/hero/images/e-com.jpeg",
    imageLabel: "e-com.jpeg",
  },
  {
    id: "srv-marketing",
    title: "Digital Growth & SEO",
    slug: "/services/digital-marketing",
    description:
      "Technical SEO audits, conversion optimization, and data-backed performance marketing campaigns.",
    image: "/images/hero/images/marketing.jpeg",
    imageLabel: "marketing.jpeg",
  },
];
