import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { requireAdminSession } from "@/lib/server/auth";
import { handleApiError, serializeApplication } from "@/lib/server/http";
import { JobApplication } from "@/models/JobApplication";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    await requireAdminSession();
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status")?.trim();
    const roleSlug = searchParams.get("roleSlug")?.trim().toLowerCase();
    const q = searchParams.get("q")?.trim();

    const filter: Record<string, unknown> = {};
    if (
      status &&
      (status === "New" ||
        status === "Reviewing" ||
        status === "Shortlisted" ||
        status === "Rejected")
    ) {
      filter.status = status;
    }

    if (roleSlug) {
      filter.roleSlug = roleSlug;
    }

    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [
        { candidateName: regex },
        { email: regex },
        { roleTitle: regex },
      ];
    }

    const docs = await JobApplication.find(filter).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      ok: true,
      applications: docs.map((doc) => serializeApplication(doc)),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
