import type { AdminJobOpening } from "@/types/admin";

// Sample UI data for Careers management
export const INITIAL_JOB_OPENINGS: AdminJobOpening[] = [
  {
    id: "job-1",
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Remote / Hybrid",
    applicants: 14,
    status: "published",
    summary:
      "Lead end-to-end delivery of enterprise web platforms using TypeScript, React, and cloud-native APIs.",
  },
  {
    id: "job-2",
    title: "Cloud DevOps Architect",
    department: "Cloud & Infra",
    location: "Chennai, India",
    applicants: 8,
    status: "published",
    summary:
      "Architect CI/CD automation, Kubernetes clusters, and resilient cloud environments.",
  },
  {
    id: "job-3",
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    applicants: 9,
    status: "published",
    summary:
      "Craft accessible enterprise user flows, design systems, and high-clarity product interfaces.",
  },
  {
    id: "job-4",
    title: "QA Automation Lead",
    department: "Engineering",
    location: "Trichy, India",
    applicants: 3,
    status: "published",
    summary:
      "Build reliable end-to-end test suites and quality gates across web and mobile releases.",
  },
  {
    id: "job-5",
    title: "Technical SEO Specialist",
    department: "Growth",
    location: "Remote",
    applicants: 0,
    status: "draft",
    summary:
      "Run technical site audits, structured data reviews, and Core Web Vitals optimization programs.",
  },
  {
    id: "job-6",
    title: "iOS Mobile Engineer",
    department: "Mobile",
    location: "Chennai, India",
    applicants: 19,
    status: "closed",
    summary:
      "Develop performant Swift and cross-platform mobile applications with offline-first architecture.",
  },
];
