import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { requireAdminSession } from "@/lib/server/auth";
import {
  BadRequestError,
  NotFoundError,
  handleApiError,
  serializeCareerRoleForAdmin,
} from "@/lib/server/http";
import { careerRoleUpdateSchema } from "@/lib/server/validation";
import { CareerRole } from "@/models/CareerRole";
import { JobApplication } from "@/models/JobApplication";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      throw new BadRequestError("Invalid job opening ID.");
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new BadRequestError("Invalid JSON request payload.");
    }

    const parsed = careerRoleUpdateSchema.parse(body);

    await connectToDatabase();
    const existing = await CareerRole.findById(id);
    if (!existing) {
      throw new NotFoundError("Job opening not found.");
    }

    if (parsed.title !== undefined) existing.title = parsed.title;
    if (parsed.code !== undefined && parsed.code.trim()) {
      existing.code = parsed.code.trim();
    }
    if (parsed.department !== undefined) existing.department = parsed.department;
    if (parsed.location !== undefined) existing.location = parsed.location;
    if (parsed.employmentType !== undefined) {
      existing.employmentType = parsed.employmentType;
    }
    if (parsed.summary !== undefined) existing.summary = parsed.summary;
    if (parsed.status !== undefined) existing.status = parsed.status;
    if (parsed.categories !== undefined) existing.categories = parsed.categories;
    if (parsed.keywords !== undefined) existing.keywords = parsed.keywords;
    if (parsed.requirements !== undefined) {
      existing.requirements = {
        technicalSkills:
          parsed.requirements.technicalSkills ??
          existing.requirements.technicalSkills,
        softSkills:
          parsed.requirements.softSkills ?? existing.requirements.softSkills,
        relevantExperience:
          parsed.requirements.relevantExperience ??
          existing.requirements.relevantExperience,
        qualifications:
          parsed.requirements.qualifications ??
          existing.requirements.qualifications,
        otherRequirements:
          parsed.requirements.otherRequirements ??
          existing.requirements.otherRequirements,
      };
    }

    existing.locationSchedule = `${existing.location.toUpperCase()} · ${existing.employmentType.toUpperCase()}`;

    await existing.save();

    const applicantCount = await JobApplication.countDocuments({
      roleSlug: existing.slug,
    });

    return NextResponse.json({
      ok: true,
      job: serializeCareerRoleForAdmin(existing, applicantCount),
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      throw new BadRequestError("Invalid job opening ID.");
    }

    await connectToDatabase();
    const deleted = await CareerRole.findByIdAndDelete(id).lean();
    if (!deleted) {
      throw new NotFoundError("Job opening not found.");
    }

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    return handleApiError(error);
  }
}
