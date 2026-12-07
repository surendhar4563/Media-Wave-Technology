export interface AboutMetric {
  id: string;
  value: string;
  label: string;
  placeholderNote?: string;
}

export interface AboutPillar {
  id: string;
  icon: "globe" | "code" | "trending";
  title: string;
  description: string;
}

export const aboutContent = {
  hero: {
    breadcrumbHomeLabel: "Home",
    breadcrumbCurrent: "About Us",
    headlinePrefix: "We Create",
    headlineAccent: "Intelligent Products",
    headlineSuffix: "for Growing Businesses",
    subtitle:
      "Founded in 2009, Media Wave Technologies is a provider of IT consulting and software development services with offices in Chennai and Tiruchirappalli.",
    bannerAlt: "Media Wave Technologies team and workspace",
    bannerPlaceholderLabel: "Team & Studio Photo Placeholder",
    bannerPlaceholderHint:
      "Add team.jpg (or banner.jpg) in public/images/about/ to replace this image.",
  },
  milestones: [
    {
      id: "founded",
      value: "2009",
      label: "Year Founded",
    },
    {
      id: "offices",
      value: "3",
      label: "Branches",
    },
    {
      id: "projects",
      value: "100+",
      label: "Projects Delivered",
    },
    {
      id: "team-clients",
      value: "50+",
      label: "Clients",
    },
  ] satisfies AboutMetric[],
  story: {
    eyebrow: "Media Wave Technologies",
    headlinePrefix: "Web & Software Development",
    headlineHighlight: "Company",
    paragraphs: [
      "Founded in 2009, Media Wave Technologies provides IT consulting, web design, web development, custom software solutions, mobile app development, e-commerce, and digital marketing services.",
      "Working from our Chennai and Tiruchirappalli offices, our team collaborates with organizations to build responsive websites, dependable software applications, and practical digital experiences tailored to their goals.",
    ],
  },
  pillars: [
    {
      id: "websites-designed",
      icon: "globe",
      title: "Websites Designed",
      description:
        "Responsive, accessible websites crafted around each client's brand and user experience.",
    },
    {
      id: "web-applications",
      icon: "code",
      title: "Web Applications",
      description:
        "Custom software solutions, e-commerce platforms, and web portals built for everyday operations.",
    },
    {
      id: "search-growth",
      icon: "trending",
      title: "Search & Growth",
      description:
        "Search-friendly engineering and digital marketing focused on helping businesses grow online visibility.",
    },
  ] satisfies AboutPillar[],
  partners: {
    eyebrow: "Partners & Clients",
    headlinePrefix: "Our",
    headlineAccent: "Client",
    headlineSuffix: "Partners",
    placeholderCount: 4,
    placeholderHint: "Add verified client logos in public/images/clients/",
  },
  cta: {
    headline: "Ready to start a conversation with our team?",
    description:
      "Reach out to our Chennai or Tiruchirappalli branch to discuss your website, software, or digital project.",
    buttonLabel: "CONTACT US",
    buttonHref: "/contact",
  },
};
