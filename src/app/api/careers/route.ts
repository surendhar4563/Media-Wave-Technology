import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { handleApiError, serializeCareerRoleForPublic } from "@/lib/server/http";
import { CareerRole } from "@/models/CareerRole";

export const runtime = "nodejs";

export async function GET() {
  try {
    await connectToDatabase();
    const docs = await CareerRole.find({ status: "published" })
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({
      ok: true,
      roles: docs.map((doc) => serializeCareerRoleForPublic(doc)),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
