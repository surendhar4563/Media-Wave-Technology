import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { requireAdminSession } from "@/lib/server/auth";
import {
  BadRequestError,
  ConflictError,
  handleApiError,
  serializeCareerRoleForAdmin,
} from "@/lib/server/http";
import {
  careerRoleCreateSchema,
  generateRoleCode,
  slugify,
} from "@/lib/server/validation";
import { CareerRole } from "@/models/CareerRole";
import { JobApplication } from "@/models/JobApplication";

export const runtime = "nodejs";

export async function GET() {
  try {
    await requireAdminSession();
    await connectToDatabase();

    const [roles, counts] = await Promise.all([
      CareerRole.find().sort({ sortOrder: 1, createdAt: -1 }).lean(),
      JobApplication.aggregate<{ _id: string; count: number }>([
        { $group: { _id: "$roleSlug", count: { $sum: 1 } } },
      ]),
    ]);

    const countBySlug = new Map<string, number>();
    for (const entry of counts) {
      countBySlug.set(entry._id, entry.count);
    }

    return NextResponse.json({
      ok: true,
      jobs: roles.map((role) =>
        serializeCareerRoleForAdmin(role, countBySlug.get(role.slug) ?? 0)
      ),
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdminSession();

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new BadRequestError("Invalid JSON request payload.");
    }

    const parsed = careerRoleCreateSchema.parse(body);
    const baseSlug = slugify(parsed.slug || parsed.title);
    if (!baseSlug || baseSlug === "open-application") {
      throw new BadRequestError("Please enter a valid role title.");
    }

    await connectToDatabase();

    let uniqueSlug = baseSlug;
    const existingSlug = await CareerRole.exists({ slug: uniqueSlug });
    if (existingSlug) {
      if (parsed.slug) {
        throw new ConflictError("A job opening with this slug already exists.");
      }
      uniqueSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
    }

    const code = parsed.code?.trim() || generateRoleCode(parsed.department);
    const locationSchedule = `${parsed.location.toUpperCase()} · ${parsed.employmentType.toUpperCase()}`;

    const created = await CareerRole.create({
      slug: uniqueSlug,
      code,
      title: parsed.title,
      department: parsed.department,
      location: parsed.location,
      employmentType: parsed.employmentType,
      locationSchedule,
      summary: parsed.summary,
      categories: parsed.categories,
      keywords: parsed.keywords,
      requirements: {
        technicalSkills: parsed.requirements.technicalSkills,
        softSkills: parsed.requirements.softSkills,
        relevantExperience: parsed.requirements.relevantExperience,
        qualifications: parsed.requirements.qualifications,
        otherRequirements: parsed.requirements.otherRequirements,
      },
      status: parsed.status,
      sortOrder: 0,
    });

    return NextResponse.json(
      {
        ok: true,
        job: serializeCareerRoleForAdmin(created, 0),
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
