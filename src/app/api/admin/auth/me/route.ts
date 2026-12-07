import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/server/auth";
import { handleApiError } from "@/lib/server/http";

export const runtime = "nodejs";

export async function GET() {
  try {
    const admin = await requireAdminSession();
    return NextResponse.json({ ok: true, admin });
  } catch (error) {
    return handleApiError(error);
  }
}
