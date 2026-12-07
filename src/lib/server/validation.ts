import { z } from "zod";
import { servicesList } from "@/content/services";

export const BUDGET_OPTIONS = [
  "Not sure yet",
  "Under ₹1L",
  "₹1L – ₹3L",
  "₹3L – ₹10L",
  "₹10L+",
] as const;

const SERVICE_LABEL_MAP = new Map<string, string>([
  ...servicesList.map((service): [string, string] => [service.id, service.title]),
  ["careers", "Careers / Open Application"],
  ["general", "General Inquiry"],
]);

export function resolveServiceLabel(serviceKey: string): string {
  return SERVICE_LABEL_MAP.get(serviceKey) ?? serviceKey;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

export function generateRoleCode(department: string): string {
  const prefix =
    department
      .trim()
      .toUpperCase()
      .replace(/[^A-Z]/g, "")
      .slice(0, 3) || "GEN";
  const suffix = String(Math.floor(10 + Math.random() * 89));
  return `MW-${prefix}-${suffix}`;
}

const optionalPhoneSchema = z
  .string()
  .trim()
  .max(30, "Phone number must be 30 characters or fewer.")
  .refine(
    (val) =>
      val === "" ||
      (val.replace(/[^\d]/g, "").length >= 7 && /^[+\d\s().-]+$/.test(val)),
    "Please enter a valid phone number or leave this field blank."
  );

export const inquiryCreateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address (e.g., name@company.com).")
    .max(254, "Email address is too long."),
  phone: optionalPhoneSchema.optional().default(""),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .default(""),
  service: z
    .string()
    .trim()
    .min(1, "Please select a service or topic.")
    .max(80, "Selected service is invalid."),
  budget: z
    .string()
    .trim()
    .max(80, "Budget range must be 80 characters or fewer.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please include at least 10 characters so our team has context.")
    .max(5000, "Message must be 5,000 characters or fewer."),
});

export const inquiryUpdateSchema = z
  .object({
    status: z.enum(["New", "In Progress", "Replied"]).optional(),
    notes: z
      .string()
      .trim()
      .max(2000, "Notes must be 2,000 characters or fewer.")
      .optional(),
  })
  .refine(
    (val) => val.status !== undefined || val.notes !== undefined,
    "Provide at least one field to update."
  );

const requirementListSchema = z.array(z.string().trim().min(1).max(300)).max(25);

export const careerRoleCreateSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Role title must be at least 2 characters.")
    .max(140, "Role title must be 140 characters or fewer."),
  slug: z.string().trim().max(100).optional(),
  code: z.string().trim().max(30).optional(),
  department: z
    .string()
    .trim()
    .min(2, "Department is required.")
    .max(80)
    .default("Engineering"),
  location: z
    .string()
    .trim()
    .min(2, "Location is required.")
    .max(100)
    .default("Chennai"),
  employmentType: z
    .string()
    .trim()
    .min(2, "Employment type is required.")
    .max(60)
    .default("Full-time"),
  summary: z
    .string()
    .trim()
    .min(10, "Role summary must be at least 10 characters.")
    .max(1500),
  status: z.enum(["published", "draft", "closed"]).default("draft"),
  categories: z
    .array(z.enum(["backend", "frontend", "mobile", "part-time"]))
    .optional()
    .default([]),
  keywords: z.array(z.string().trim().min(1).max(50)).max(20).optional().default([]),
  requirements: z
    .object({
      technicalSkills: requirementListSchema.optional().default([]),
      softSkills: requirementListSchema.optional().default([]),
      relevantExperience: z.string().trim().max(400).optional().default(""),
      qualifications: z.string().trim().max(400).optional().default(""),
      otherRequirements: requirementListSchema.optional().default([]),
    })
    .optional()
    .default({
      technicalSkills: [],
      softSkills: [],
      relevantExperience: "",
      qualifications: "",
      otherRequirements: [],
    }),
});

export const careerRoleUpdateSchema = careerRoleCreateSchema.partial().refine(
  (val) => Object.keys(val).length > 0,
  "Provide at least one field to update."
);

export const jobApplicationFieldsSchema = z.object({
  roleSlug: z
    .string()
    .trim()
    .min(1, "Selected role is required.")
    .max(100, "Invalid role selection."),
  candidateName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Full name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30, "Phone number must be 30 characters or fewer.")
    .refine(
      (val) =>
        val.replace(/[^\d]/g, "").length >= 7 && /^[+\d\s().-]+$/.test(val),
      "Please enter a valid phone number."
    ),
  experience: z
    .string()
    .trim()
    .max(100, "Experience field must be 100 characters or fewer.")
    .optional()
    .default(""),
  portfolioUrl: z
    .string()
    .trim()
    .max(500, "Portfolio URL must be 500 characters or fewer.")
    .refine(
      (val) =>
        val === "" ||
        val.startsWith("https://") ||
        val.startsWith("http://"),
      "Portfolio URL must start with http:// or https://."
    )
    .optional()
    .default(""),
  coverNote: z
    .string()
    .trim()
    .max(4000, "Cover note must be 4,000 characters or fewer.")
    .optional()
    .default(""),
});

export const applicationUpdateSchema = z.object({
  status: z.enum(["New", "Reviewing", "Shortlisted", "Rejected"]),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid work email."),
  password: z.string().min(1, "Please enter your password."),
});

export function formatZodError(error: z.ZodError): {
  message: string;
  fieldErrors: Record<string, string>;
} {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  const firstMessage =
    error.issues[0]?.message ?? "Please review the submitted fields.";
  return {
    message: firstMessage,
    fieldErrors,
  };
}
