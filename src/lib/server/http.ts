import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { DatabaseConfigError } from "@/lib/db/mongoose";
import { AuthConfigError, UnauthorizedError } from "@/lib/server/auth";
import { FileValidationError, StorageConfigError } from "@/lib/server/storage";
import { formatZodError } from "@/lib/server/validation";
import type { CareerRole } from "@/content/careers";
import type { CareerRoleDocument } from "@/models/CareerRole";
import type { InquiryDocument } from "@/models/Inquiry";
import type { JobApplicationDocument } from "@/models/JobApplication";
import type {
  AdminApplication,
  AdminInquiry,
  AdminJobOpening,
} from "@/types/admin";

export class ApiError extends Error {
  statusCode: number;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    statusCode = 400,
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.fieldErrors = fieldErrors;
  }
}

export class BadRequestError extends ApiError {
  constructor(message: string, fieldErrors?: Record<string, string>) {
    super(message, 400, fieldErrors);
    this.name = "BadRequestError";
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Requested resource was not found.") {
    super(message, 404);
    this.name = "NotFoundError";
  }
}

export class ConflictError extends ApiError {
  constructor(message = "A conflicting record already exists.") {
    super(message, 409);
    this.name = "ConflictError";
  }
}

export function handleApiError(error: unknown): NextResponse {
  if (error instanceof ApiError) {
    return NextResponse.json(
      {
        ok: false,
        error: error.message,
        ...(error.fieldErrors ? { fieldErrors: error.fieldErrors } : {}),
      },
      { status: error.statusCode }
    );
  }

  if (error instanceof ZodError) {
    const formatted = formatZodError(error);
    return NextResponse.json(
      {
        ok: false,
        error: formatted.message,
        fieldErrors: formatted.fieldErrors,
      },
      { status: 400 }
    );
  }

  if (error instanceof FileValidationError) {
    return NextResponse.json(
      {
        ok: false,
        error: error.message,
        fieldErrors: { resume: error.message },
      },
      { status: 400 }
    );
  }

  if (error instanceof UnauthorizedError) {
    return NextResponse.json(
      { ok: false, error: error.message },
      { status: 401 }
    );
  }

  if (
    error instanceof DatabaseConfigError ||
    error instanceof AuthConfigError ||
    error instanceof StorageConfigError
  ) {
    return NextResponse.json(
      { ok: false, error: error.message },
      { status: 503 }
    );
  }

  const errObj = error as { name?: string; code?: number };
  if (errObj?.code === 11000) {
    return NextResponse.json(
      { ok: false, error: "A record with that unique value already exists." },
      { status: 409 }
    );
  }

  if (
    errObj?.name === "MongooseServerSelectionError" ||
    errObj?.name === "MongoServerSelectionError"
  ) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Database is currently unreachable. Please verify MongoDB is running and MONGODB_URI is configured.",
      },
      { status: 503 }
    );
  }

  console.error("Unhandled API error:", error);
  return NextResponse.json(
    { ok: false, error: "An unexpected server error occurred." },
    { status: 500 }
  );
}

export function formatDisplayDate(dateInput: Date | string): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) {
    return "Just now";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatRelativeTime(dateInput: Date | string): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  const diffMs = Date.now() - date.getTime();
  if (Number.isNaN(diffMs) || diffMs < 60_000) {
    return "Just now";
  }
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDisplayDate(date);
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

export function serializeInquiry(
  doc: Pick<
    InquiryDocument,
    | "_id"
    | "name"
    | "company"
    | "email"
    | "phone"
    | "service"
    | "serviceLabel"
    | "budget"
    | "subject"
    | "message"
    | "status"
    | "notes"
    | "createdAt"
  >
): AdminInquiry {
  return {
    id: String(doc._id),
    sender: doc.name,
    company: doc.company || "Direct Inquiry",
    email: doc.email,
    phone: doc.phone || "",
    topic: doc.serviceLabel,
    service: doc.service,
    budget: doc.budget || "",
    subject: doc.subject || `${doc.serviceLabel}${doc.budget ? ` (${doc.budget})` : ""}`,
    message: doc.message,
    received: formatDisplayDate(doc.createdAt),
    status: doc.status,
    notes: doc.notes || "",
  };
}

export function serializeCareerRoleForAdmin(
  doc: Pick<
    CareerRoleDocument,
    | "_id"
    | "slug"
    | "code"
    | "title"
    | "department"
    | "location"
    | "employmentType"
    | "status"
    | "summary"
    | "requirements"
  >,
  applicantCount = 0
): AdminJobOpening {
  return {
    id: String(doc._id),
    slug: doc.slug,
    code: doc.code,
    title: doc.title,
    department: doc.department,
    location: doc.location,
    employmentType: doc.employmentType,
    applicants: applicantCount,
    status: doc.status,
    summary: doc.summary,
    requirements: {
      technicalSkills: doc.requirements?.technicalSkills ?? [],
      softSkills: doc.requirements?.softSkills ?? [],
      relevantExperience: doc.requirements?.relevantExperience ?? "",
      qualifications: doc.requirements?.qualifications ?? "",
      otherRequirements: doc.requirements?.otherRequirements ?? [],
    },
  };
}

export function serializeCareerRoleForPublic(
  doc: Pick<
    CareerRoleDocument,
    | "slug"
    | "code"
    | "title"
    | "location"
    | "employmentType"
    | "department"
    | "locationSchedule"
    | "categories"
    | "keywords"
    | "summary"
    | "requirements"
  >
): CareerRole {
  const schedule =
    doc.locationSchedule ||
    `${doc.location.toUpperCase()} · ${doc.employmentType.toUpperCase()}`;

  return {
    id: doc.slug,
    code: doc.code,
    title: doc.title,
    location: doc.location,
    employmentType: doc.employmentType,
    department: doc.department,
    locationSchedule: schedule,
    categories: doc.categories ?? [],
    keywords:
      doc.keywords && doc.keywords.length > 0
        ? doc.keywords
        : [doc.department.toLowerCase(), doc.location.toLowerCase()],
    description: doc.summary,
    detailNote: "",
    requirements: {
      technicalSkills: doc.requirements?.technicalSkills ?? [],
      softSkills: doc.requirements?.softSkills ?? [],
      relevantExperience: doc.requirements?.relevantExperience || undefined,
      qualifications: doc.requirements?.qualifications || undefined,
      otherRequirements: doc.requirements?.otherRequirements ?? [],
    },
  };
}

export function serializeApplication(
  doc: Pick<
    JobApplicationDocument,
    | "_id"
    | "candidateName"
    | "email"
    | "phone"
    | "roleTitle"
    | "roleSlug"
    | "experience"
    | "portfolioUrl"
    | "coverNote"
    | "resume"
    | "status"
    | "createdAt"
  >
): AdminApplication {
  const id = String(doc._id);
  return {
    id,
    candidateName: doc.candidateName,
    email: doc.email,
    phone: doc.phone,
    role: doc.roleTitle,
    roleSlug: doc.roleSlug,
    experience: doc.experience || "",
    portfolioUrl: doc.portfolioUrl || "",
    submitted: formatDisplayDate(doc.createdAt),
    status: doc.status,
    resumeFile: doc.resume.originalName,
    resumeSize: formatFileSize(doc.resume.sizeBytes),
    resumeDownloadUrl: `/api/admin/applications/${id}/resume`,
    coverNote: doc.coverNote || "",
  };
}
