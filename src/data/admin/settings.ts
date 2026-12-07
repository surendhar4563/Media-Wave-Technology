import type { AdminSeoPageConfig, SeoPageKey } from "@/types/admin";

// Sample UI data for Site Settings & SEO metadata preview
export const INITIAL_SEO_SETTINGS: Record<SeoPageKey, AdminSeoPageConfig> = {
  home: {
    key: "home",
    label: "Home (/)",
    path: "/",
    url: "https://mediawave.tech",
    metaTitle: "Media Wave Technologies | Enterprise Web & Cloud",
    metaDescription:
      "Media Wave Technologies delivers custom web development, cloud DevOps, UI/UX design, and IT consulting for modern enterprise teams.",
    previewHeading: "Digital Engineering for Modern Enterprises",
    previewSummary:
      "Media Wave Technologies builds scalable web platforms, cloud infrastructure, and intuitive digital products for growing organizations.",
    previewImage: "/images/hero/The Rise of Managed Services Worldwide.jpeg",
    previewAlt: "Home page hero preview",
  },
  about: {
    key: "about",
    label: "About (/about)",
    path: "/about",
    url: "https://mediawave.tech/about",
    metaTitle: "About Media Wave Technologies | Since 2009",
    metaDescription:
      "Learn about Media Wave Technologies, our software engineering teams in Chennai and Trichy, and our commitment to practical delivery.",
    previewHeading: "Engineering clarity since 2009",
    previewSummary:
      "Partnering with growing businesses and enterprises to design, engineer, and support mission-critical web and mobile software.",
    previewImage: "/images/hero/images/welcome.jpeg",
    previewAlt: "About page preview",
  },
  services: {
    key: "services",
    label: "Services (/services)",
    path: "/services",
    url: "https://mediawave.tech/services",
    metaTitle: "Our IT & Software Services | Media Wave Technologies",
    metaDescription:
      "Explore custom web development, UI/UX design, software solutions, mobile apps, e-commerce, and digital marketing.",
    previewHeading: "Smart Business Solutions",
    previewSummary:
      "Six specialized service practices spanning product design, web platforms, mobile apps, e-commerce, and growth.",
    previewImage: "/images/hero/images/web-dev.jpeg",
    previewAlt: "Services page preview",
  },
  careers: {
    key: "careers",
    label: "Careers (/careers)",
    path: "/careers",
    url: "https://mediawave.tech/careers",
    metaTitle: "Careers at Media Wave Technologies",
    metaDescription:
      "Join our software engineering and design studios in Chennai and Tiruchirappalli. View open full-stack, mobile, and backend roles.",
    previewHeading: "Small teams, clear ownership, practical engineering.",
    previewSummary:
      "Explore open roles across React.js, Flutter, Node.js, and software delivery.",
    previewImage: "/images/banners/bg-banner.png",
    previewAlt: "Careers page preview",
  },
  contact: {
    key: "contact",
    label: "Contact (/contact)",
    path: "/contact",
    url: "https://mediawave.tech/contact",
    metaTitle: "Contact Media Wave Technologies | Request Quote",
    metaDescription:
      "Get in touch with Media Wave Technologies in Chennai or Trichy to discuss your web, mobile, or cloud project.",
    previewHeading: "Start a conversation with our team",
    previewSummary:
      "Share your project timeline and engineering goals with our Chennai or Tiruchirappalli studio.",
    previewImage: "/images/hero/images/software.jpeg",
    previewAlt: "Contact page preview",
  },
};
