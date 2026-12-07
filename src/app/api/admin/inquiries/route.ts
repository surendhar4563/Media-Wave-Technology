import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { requireAdminSession } from "@/lib/server/auth";
import { handleApiError, serializeInquiry } from "@/lib/server/http";
import { Inquiry } from "@/models/Inquiry";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    await requireAdminSession();
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status")?.trim();
    const q = searchParams.get("q")?.trim();

    const filter: Record<string, unknown> = {};
    if (
      status &&
      (status === "New" || status === "In Progress" || status === "Replied")
    ) {
      filter.status = status;
    }

    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [
        { name: regex },
        { email: regex },
        { company: regex },
        { serviceLabel: regex },
        { message: regex },
      ];
    }

    const docs = await Inquiry.find(filter).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      ok: true,
      inquiries: docs.map((doc) => serializeInquiry(doc)),
    });
  } catch (error) {
    return handleApiError(error);
  }
}
