import type { AdminApplication } from "@/types/admin";

// Sample UI data for Recruitment Applications
export const INITIAL_APPLICATIONS: AdminApplication[] = [
  {
    id: "app-1",
    candidateName: "Elena Rostova",
    email: "elena.rostova@mail.example",
    role: "Senior Full-Stack Engineer",
    submitted: "Dec 4, 2026",
    status: "New",
    resumeFile: "Elena_Rostova_CV.pdf",
    resumeSize: "420 KB",
    coverNote:
      "7+ years building TypeScript, Node.js, and React platforms for B2B SaaS teams. Led cloud migration to Kubernetes at previous role.",
  },
  {
    id: "app-2",
    candidateName: "Devon Brooks",
    email: "d.brooks@mail.example",
    role: "Cloud DevOps Architect",
    submitted: "Dec 3, 2026",
    status: "Reviewing",
    resumeFile: "Devon_Brooks_Resume.pdf",
    resumeSize: "385 KB",
    coverNote:
      "Infrastructure architect focused on Terraform, observability pipelines, and zero-downtime deployment workflows.",
  },
  {
    id: "app-3",
    candidateName: "Sofia Alvarez",
    email: "sofia.alvarez@mail.example",
    role: "Product Designer",
    submitted: "Dec 2, 2026",
    status: "Shortlisted",
    resumeFile: "Sofia_Alvarez_Portfolio.pdf",
    resumeSize: "1.4 MB",
    coverNote:
      "Design systems lead specializing in WCAG AA enterprise dashboards, prototyping, and usability testing.",
  },
  {
    id: "app-4",
    candidateName: "Liam Takahashi",
    email: "liam.t@mail.example",
    role: "QA Automation Lead",
    submitted: "Dec 1, 2026",
    status: "New",
    resumeFile: "Liam_Takahashi_QA.pdf",
    resumeSize: "310 KB",
    coverNote:
      "Experienced with Playwright, API contract testing, and CI parallelization for multi-product engineering teams.",
  },
  {
    id: "app-5",
    candidateName: "Noah Patel",
    email: "noah.patel@mail.example",
    role: "Senior Full-Stack Engineer",
    submitted: "Nov 29, 2026",
    status: "Reviewing",
    resumeFile: "Noah_Patel_CV.pdf",
    resumeSize: "360 KB",
    coverNote:
      "Full-stack TypeScript engineer experienced with Next.js App Router, PostgreSQL, and high-throughput APIs.",
  },
];
