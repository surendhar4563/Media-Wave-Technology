export type AdminNavIconKey =
  | "dashboard"
  | "content"
  | "services"
  | "media"
  | "careers"
  | "applications"
  | "inquiries"
  | "settings";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: AdminNavIconKey;
  badge?: number;
  badgeTone?: "primary" | "tint";
  exact?: boolean;
}

export interface AdminNotification {
  id: string;
  title: string;
  time: string;
  unread: boolean;
  href: string;
}

export interface AdminProfile {
  name: string;
  role: string;
  initials: string;
  email?: string;
}

export type StatIconKey = "mail" | "work" | "applications";

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  meta: string;
  href: string;
  actionLabel: string;
  icon: StatIconKey;
}

export type PageContentTabKey = "home" | "about" | "contact";

export interface PageContentState {
  homeHero: {
    heading: string;
    paragraph: string;
    buttonText: string;
    buttonHref: string;
  };
  homeConsultation: {
    heading: string;
    ctaText: string;
  };
  aboutStory: {
    heading: string;
    mission: string;
    ctaText: string;
  };
  contactHeader: {
    heading: string;
    intro: string;
    submitLabel: string;
  };
}

export interface AdminServiceItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  imageLabel: string;
}

export type AdminMediaFolder = "Services" | "Pages";

export interface AdminMediaItem {
  id: string;
  filename: string;
  folder: AdminMediaFolder;
  dimensions: string;
  size: string;
  src: string;
  alt: string;
}

export type JobStatus = "published" | "draft" | "closed";

export interface AdminJobRequirements {
  technicalSkills: string[];
  softSkills: string[];
  relevantExperience: string;
  qualifications: string;
  otherRequirements: string[];
}

export interface AdminJobOpening {
  id: string;
  slug?: string;
  code?: string;
  title: string;
  department: string;
  location: string;
  employmentType?: string;
  applicants: number;
  status: JobStatus;
  summary: string;
  requirements?: AdminJobRequirements;
}

export type ApplicationStatus =
  | "New"
  | "Reviewing"
  | "Shortlisted"
  | "Rejected";

export interface AdminApplication {
  id: string;
  candidateName: string;
  email: string;
  phone?: string;
  role: string;
  roleSlug?: string;
  experience?: string;
  portfolioUrl?: string;
  submitted: string;
  status: ApplicationStatus;
  resumeFile: string;
  resumeSize: string;
  resumeDownloadUrl?: string;
  coverNote: string;
}

export type InquiryStatus = "New" | "In Progress" | "Replied";

export interface AdminInquiry {
  id: string;
  sender: string;
  company: string;
  email: string;
  phone?: string;
  topic: string;
  service?: string;
  budget?: string;
  subject: string;
  message: string;
  received: string;
  status: InquiryStatus;
  notes?: string;
}

export type SeoPageKey =
  | "home"
  | "about"
  | "services"
  | "careers"
  | "contact";

export interface AdminSeoPageConfig {
  key: SeoPageKey;
  label: string;
  path: string;
  url: string;
  metaTitle: string;
  metaDescription: string;
  previewHeading: string;
  previewSummary: string;
  previewImage: string;
  previewAlt: string;
}
