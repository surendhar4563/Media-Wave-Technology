import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { BadRequestError, handleApiError } from "@/lib/server/http";
import {
  checkRateLimit,
  getClientIp,
  getPublicRateLimitConfig,
} from "@/lib/server/rateLimit";
import { deleteResumeFile, validateAndSaveResume } from "@/lib/server/storage";
import { jobApplicationFieldsSchema } from "@/lib/server/validation";
import { CareerRole } from "@/models/CareerRole";
import { JobApplication } from "@/models/JobApplication";

export const runtime = "nodejs";

function getTextField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  let savedResumeName: string | null = null;

  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(
      `application:${ip}`,
      getPublicRateLimitConfig()
    );

    if (!limit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many applications submitted. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(limit.retryAfterSeconds),
          },
        }
      );
    }

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      throw new BadRequestError(
        "Invalid form submission. Please submit multipart form data."
      );
    }

    const parsed = jobApplicationFieldsSchema.parse({
      roleSlug: getTextField(formData, "roleSlug"),
      candidateName: getTextField(formData, "candidateName"),
      email: getTextField(formData, "email"),
      phone: getTextField(formData, "phone"),
      experience: getTextField(formData, "experience"),
      portfolioUrl: getTextField(formData, "portfolioUrl"),
      coverNote: getTextField(formData, "coverNote"),
    });

    const resumeEntry = formData.get("resume");
    if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
      throw new BadRequestError("Please attach your resume (PDF, DOC, or DOCX).", {
        resume: "Please attach your resume (PDF, DOC, or DOCX).",
      });
    }

    await connectToDatabase();

    let roleId = null;
    let roleSlug = parsed.roleSlug.toLowerCase();
    let roleTitle = "Open Application";

    if (roleSlug !== "open-application") {
      const roleDoc = await CareerRole.findOne({
        slug: roleSlug,
        status: "published",
      })
        .select("_id slug title")
        .lean();

      if (!roleDoc) {
        throw new BadRequestError(
          "The selected job opening is no longer accepting applications.",
          { roleSlug: "Selected role is unavailable." }
        );
      }

      roleId = roleDoc._id;
      roleSlug = roleDoc.slug;
      roleTitle = roleDoc.title;
    }

    const resumeMeta = await validateAndSaveResume(resumeEntry);
    savedResumeName = resumeMeta.storedName;

    const created = await JobApplication.create({
      roleId,
      roleSlug,
      roleTitle,
      candidateName: parsed.candidateName,
      email: parsed.email,
      phone: parsed.phone,
      experience: parsed.experience,
      portfolioUrl: parsed.portfolioUrl,
      coverNote: parsed.coverNote,
      resume: resumeMeta,
      status: "New",
    });

    savedResumeName = null;

    return NextResponse.json(
      {
        ok: true,
        message: `Application submitted for ${roleTitle}. Our hiring team will review your resume and reach out if your profile matches.`,
        application: {
          id: String(created._id),
          roleSlug: created.roleSlug,
          roleTitle: created.roleTitle,
          candidateName: created.candidateName,
          resumeFile: created.resume.originalName,
          createdAt: created.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (savedResumeName) {
      await deleteResumeFile(savedResumeName);
    }
    return handleApiError(error);
  }
}
