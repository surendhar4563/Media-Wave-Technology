import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/server/auth";
import { getAdminDashboardData } from "@/lib/server/dashboard";
import { handleApiError } from "@/lib/server/http";

export const runtime = "nodejs";

export async function GET() {
  try {
    const admin = await requireAdminSession();
    const dashboard = await getAdminDashboardData();
    return NextResponse.json({
      ok: true,
      admin,
      ...dashboard,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
