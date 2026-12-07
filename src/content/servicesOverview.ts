import type { ServiceIconKey } from "./services";

export interface ServicesOverviewItem {
  id: string;
  imageSlug: string;
  imageSrc?: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  href: string;
}

export const servicesOverviewContent: {
  heading: string;
  items: ServicesOverviewItem[];
} = {
  heading: "Smart Business Solutions",
  items: [
    {
      id: "web-design",
      imageSlug: "web-design",
      imageSrc: "/images/hero/images/web-design.jpeg",
      title: "Web Design",
      description:
        "Top-Rated Website Design Company in Chennai, India. Our Professional & Expert website designers create the custom website for your business at an affordable cost.",
      icon: "palette",
      href: "/services/web-design",
    },
    {
      id: "web-development",
      imageSlug: "web-development",
      imageSrc: "/images/hero/images/web-dev.jpeg",
      title: "Web Development",
      description:
        "Media Wave Web India is Services like PHP Web Development and PHP website Development Company in Chennai, India. We offer professional web site that will save your money.",
      icon: "code",
      href: "/services/web-development",
    },
    {
      id: "software-solutions",
      imageSlug: "software-solutions",
      imageSrc: "/images/hero/images/software.jpeg",
      title: "Software Solutions",
      description:
        "You want your organization to be as efficient as possible. Replacing manual tasks with labour-saving software is a great way to get there. Thing is, you can’t always",
      icon: "dns",
      href: "/services/software-solutions",
    },
    {
      id: "mobile-app-development",
      imageSlug: "mobile-app-development",
      imageSrc: "/images/hero/images/mobile.jpeg",
      title: "Mobile App Developemnt",
      description:
        "Medai Wave a website that works well both on mobile devices (of varying screen resolutions) and desktop computers does incur additional costs, but the cost of lost opportunity far outweighs",
      icon: "smartphone",
      href: "/services/mobile-app-development",
    },
    {
      id: "e-commerce",
      imageSlug: "e-commerce",
      imageSrc: "/images/hero/images/e-com.jpeg",
      title: "E-Commerce",
      description:
        "Media Wave Web India is one of the Ecommerce Website Solution, Ecommerce Web Development and Ecommerce Website Designing in Chennai. We offer ecommerce design process to ensure",
      icon: "shopping_bag",
      href: "/services/e-commerce",
    },
    {
      id: "digital-marketing",
      imageSlug: "digital-marketing",
      imageSrc: "/images/hero/images/marketing.jpeg",
      title: "Digital Marketing",
      description:
        "Handled SEO(Search Engine Optimization), SEM(Search Engine Marketing), SMO(Social Media Optimization), SMM(Social Media Marketing), E-Mail Marketing, Lead Generation",
      icon: "campaign",
      href: "/services/digital-marketing",
    },
  ],
};
