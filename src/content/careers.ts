export type RoleCategoryId =
  | "all"
  | "backend"
  | "frontend"
  | "mobile"
  | "part-time";

export type RoleCategoryTag = Exclude<RoleCategoryId, "all">;

export interface CareerRoleFilter {
  id: RoleCategoryId;
  label: string;
  mobileLabel: string;
}

export interface CareerRoleRequirements {
  technicalSkills: string[];
  softSkills: string[];
  relevantExperience?: string;
  qualifications?: string;
  otherRequirements?: string[];
}

export interface CareerRole {
  id: string;
  code: string;
  title: string;
  location: string;
  employmentType: string;
  department: string;
  locationSchedule: string;
  categories: RoleCategoryTag[];
  keywords: string[];
  description: string;
  detailNote: string;
  requirements: CareerRoleRequirements;
}

export interface EngineeringStoryCard {
  id: string;
  icon: "forum" | "schedule" | "code" | "landmark";
  title: string;
  description: string;
}

export const careersContent = {
  hero: {
    eyebrowLeft: "CHENNAI & TRICHY · EST. 2009",
    headline: "Build production software with teams who ship directly.",
    description:
      "Join Media Wave Technologies in Chennai and Tiruchirappalli—working on Laravel backends, React interfaces, Flutter apps, and Node.js services.",
    primaryCtaLabel: "Explore Roles",
    primaryCtaHref: "#open-roles",
    secondaryCtaLabel: "How We Work",
    secondaryCtaHref: "#engineering-story",
    imageAlt: "Media Wave Technologies studio workspace",
    imagePlaceholderLabel: "Studio Workspace Photo Placeholder",
    imagePlaceholderHint: "Add studio.jpg (or hero.jpg) in public/images/careers/",
    captionLeft: "PALLIKARANAI STUDIO · CHENNAI",
    captionRight: "PUTHUR STUDIO · TRICHY",
  },
  story: {
    eyebrow: "HOW WE WORK",
    headline: "Small teams, clear ownership, practical engineering.",
    description:
      "Founded in 2009, Media Wave Technologies builds websites, software applications, and mobile products across our Chennai and Tiruchirappalli offices.",
    imageAlt: "Media Wave Technologies engineering collaboration",
    imagePlaceholderLabel: "Engineering Team Photo Placeholder",
    imagePlaceholderHint: "Add team.jpg (or story.jpg) in public/images/careers/",
    cards: [
      {
        id: "direct-collaboration",
        icon: "forum",
        title: "Direct Collaboration",
        description:
          "Work directly with product stakeholders and engineering peers on architecture, code reviews, and sprint priorities.",
      },
      {
        id: "flexible-engagement",
        icon: "schedule",
        title: "Flexible Engagement",
        description:
          "Full-time studio roles in Chennai and Trichy, plus part-time options where listed on open positions.",
      },
      {
        id: "modern-stack-discipline",
        icon: "code",
        title: "Modern Stack Discipline",
        description:
          "Clean Git/Bitbucket workflows, unit testing, and practical code reviews across Laravel, React, Flutter, and Node.js.",
      },
      {
        id: "established-since-2009",
        icon: "landmark",
        title: "Established Since 2009",
        description:
          "Founded in 2009 with offices in Chennai and Tiruchirappalli focused on IT consulting and software development.",
      },
    ] satisfies EngineeringStoryCard[],
  },
  openRoles: {
    eyebrow: "OPEN POSITIONS",
    headline: "Find your role at Media Wave",
    openApplication: {
      eyebrow: "OPEN APPLICATION",
      headline: "Don’t see your exact role listed?",
      description:
        "Send your portfolio or resume to our hiring team in Chennai and Trichy.",
      ctaLabel: "Apply Now",
      ctaHref: "/contact?subject=careers",
    },
    searchLabel: "Search roles or stack",
    searchPlaceholder: "Laravel, React, Flutter, Node...",
    emptyHeading: "No matching roles found",
    emptyDescription:
      "Try clearing your search query or switching back to all open positions.",
    resetLabel: "Reset All Filters",
    filters: [
      { id: "all", label: "All Open Roles", mobileLabel: "All" },
      { id: "backend", label: "Backend & APIs", mobileLabel: "Backend" },
      { id: "frontend", label: "Frontend & SPA", mobileLabel: "Frontend" },
      { id: "mobile", label: "Mobile Apps", mobileLabel: "Mobile" },
      { id: "part-time", label: "Part-Time Eligible", mobileLabel: "Part-Time" },
    ] satisfies CareerRoleFilter[],
    roles: [
      {
        id: "reactjs-developer",
        code: "MW-FE-02",
        title: "React.js Developer",
        location: "Chennai",
        employmentType: "Full-time",
        department: "Engineering",
        locationSchedule: "CHENNAI · FULL TIME",
        categories: ["frontend"],
        keywords: [
          "react",
          "reactjs",
          "redux",
          "vuejs",
          "javascript",
          "spa",
          "unit testing",
          "frontend",
          "chennai",
        ],
        description:
          "Build responsive single-page applications, reusable UI component architectures, and unit-tested React + Redux workflows.",
        detailNote:
          "Full role requirements and hiring details can be edited in src/content/careers.ts, or reach out directly via our Careers application form.",
        requirements: {
          technicalSkills: [
            "React.js, Redux, and JavaScript for responsive single-page applications (SPAs)",
            "Reusable UI component architecture and frontend engineering",
            "Unit testing and clean Git/Bitbucket code review workflows",
            "Familiarity with Vue.js",
          ],
          softSkills: [
            "Direct collaboration with product stakeholders and engineering peers on architecture, code reviews, and sprint priorities",
            "Clear ownership and practical engineering habits in small teams",
          ],
          // Set `relevantExperience` and `qualifications` below when confirmed for this role.
          otherRequirements: ["Location & schedule: Chennai · Full-time"],
        },
      },
      {
        id: "flutter-app-developer",
        code: "MW-MOB-03",
        title: "Flutter App Developer",
        location: "Chennai",
        employmentType: "Full-time",
        department: "Mobile",
        locationSchedule: "CHENNAI · FULL TIME",
        categories: ["mobile"],
        keywords: [
          "flutter",
          "dart",
          "mobile",
          "ios",
          "android",
          "remote",
          "chennai",
        ],
        description:
          "Craft high-performance cross-platform mobile applications with smooth 60fps animations and clean state management.",
        detailNote:
          "Full role requirements and hiring details can be edited in src/content/careers.ts, or reach out directly via our Careers application form.",
        requirements: {
          technicalSkills: [
            "Flutter and Dart cross-platform mobile development for iOS and Android",
            "High-performance UI with smooth 60fps animations and clean state management",
            "Clean Git/Bitbucket workflows, unit testing, and practical code reviews",
          ],
          softSkills: [
            "Direct collaboration with product stakeholders and engineering peers on architecture, code reviews, and sprint priorities",
            "Clear ownership and practical engineering habits in small teams",
          ],
          // Set `relevantExperience` and `qualifications` below when confirmed for this role.
          otherRequirements: [
            "Location & schedule: Chennai · Full-time",
            "Remote collaboration readiness as listed in role scope",
          ],
        },
      },
      {
        id: "nodejs-developer",
        code: "MW-API-04",
        title: "Node.js Developer",
        location: "Chennai",
        employmentType: "Full-time",
        department: "Engineering",
        locationSchedule: "CHENNAI · FULL TIME",
        categories: ["backend"],
        keywords: [
          "node",
          "nodejs",
          "microservices",
          "saas",
          "rest",
          "api",
          "backend",
          "chennai",
        ],
        description:
          "Design and maintain Node.js microservices for SaaS platforms, clean data models, and high-throughput REST APIs.",
        detailNote:
          "Full role requirements and hiring details can be edited in src/content/careers.ts, or reach out directly via our Careers application form.",
        requirements: {
          technicalSkills: [
            "Node.js backend development and microservices architecture for SaaS platforms",
            "High-throughput REST API design and clean data modeling",
            "Clean Git/Bitbucket workflows, unit testing, and practical code reviews",
          ],
          softSkills: [
            "Direct collaboration with product stakeholders and engineering peers on architecture, code reviews, and sprint priorities",
            "Clear ownership and practical engineering habits in small teams",
          ],
          // Set `relevantExperience` and `qualifications` below when confirmed for this role.
          otherRequirements: ["Location & schedule: Chennai · Full-time"],
        },
      },
    ] satisfies CareerRole[],
  },
};

export const allCareerRoles: readonly CareerRole[] = [
  {
    id: "laravel-developer",
    code: "MW-PHP-01",
    title: "Laravel Developer",
    location: "Chennai",
    employmentType: "Full-time",
    department: "Engineering",
    locationSchedule: "CHENNAI · FULL TIME",
    categories: ["backend", "part-time"],
    keywords: [
      "laravel",
      "php",
      "mysql",
      "api",
      "git",
      "bitbucket",
      "html",
      "css",
      "chennai",
    ],
    description:
      "Build and maintain reliable PHP/Laravel backend services, APIs, and web applications for client engagements.",
    detailNote:
      "Full role requirements and hiring details can be edited in src/content/careers.ts, or reach out directly via our Careers application form.",
    requirements: {
      technicalSkills: [
        "PHP and Laravel backend service and web application development",
        "MySQL relational schemas and third-party API integrations",
        "HTML, CSS, and clean Git/Bitbucket code review workflows",
      ],
      softSkills: [
        "Direct collaboration with product stakeholders and engineering peers on architecture, code reviews, and sprint priorities",
        "Clear ownership and practical engineering habits in small teams",
      ],
      // Set `relevantExperience` and `qualifications` below when confirmed for this role.
      otherRequirements: [
        "Location & schedule: Chennai · Full-time / Part-time eligible",
      ],
    },
  },
  ...careersContent.openRoles.roles,
];

export function getCareerRoleBySlug(slug: string): CareerRole | undefined {
  return allCareerRoles.find((role) => role.id === slug);
}
