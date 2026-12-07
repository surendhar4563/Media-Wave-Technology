import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import {
  NotFoundError,
  handleApiError,
  serializeCareerRoleForPublic,
} from "@/lib/server/http";
import { CareerRole } from "@/models/CareerRole";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    await connectToDatabase();

    const doc = await CareerRole.findOne({
      slug: slug.trim().toLowerCase(),
      status: "published",
    }).lean();

    if (!doc) {
      throw new NotFoundError("Job opening not found.");
    }

    return NextResponse.json({
      ok: true,
      role: serializeCareerRoleForPublic(doc),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
