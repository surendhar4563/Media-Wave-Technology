import type { PageContentState } from "@/types/admin";

// Sample UI data aligned with Stitch page content design
export const INITIAL_PAGE_CONTENT: PageContentState = {
  homeHero: {
    heading: "Digital Engineering for Modern Enterprises",
    paragraph:
      "Media Wave Technologies builds scalable web platforms, cloud infrastructure, and intuitive digital products for growing organizations.",
    buttonText: "Explore Our Services",
    buttonHref: "/services",
  },
  homeConsultation: {
    heading: "Ready to modernize your stack?",
    ctaText: "Schedule a Discovery Call",
  },
  aboutStory: {
    heading: "Engineering clarity since 2009",
    mission:
      "Our multidisciplinary team of engineers, cloud architects, and product designers partners with enterprise leaders to ship reliable software.",
    ctaText: "View Open Roles",
  },
  contactHeader: {
    heading: "Start a conversation with our team",
    intro:
      "Tell us about your timeline and technical goals. Our solutions team responds within one business day.",
    submitLabel: "Send Inquiry",
  },
};
