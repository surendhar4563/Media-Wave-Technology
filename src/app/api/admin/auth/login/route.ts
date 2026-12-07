import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import {
  createAdminSession,
  getAdminInitials,
  setSessionCookie,
} from "@/lib/server/auth";
import { BadRequestError, handleApiError } from "@/lib/server/http";
import { verifyPassword } from "@/lib/server/password";
import {
  checkRateLimit,
  getAdminLoginRateLimitConfig,
  getClientIp,
} from "@/lib/server/rateLimit";
import { adminLoginSchema } from "@/lib/server/validation";
import { AdminUser } from "@/models/AdminUser";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(
      `admin-login:${ip}`,
      getAdminLoginRateLimitConfig()
    );

    if (!limit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many sign-in attempts. Please wait ${limit.retryAfterSeconds} seconds before retrying.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(limit.retryAfterSeconds),
          },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new BadRequestError("Invalid JSON request payload.");
    }

    const parsed = adminLoginSchema.parse(body);

    await connectToDatabase();

    const admin = await AdminUser.findOne({
      email: parsed.email.toLowerCase(),
      isActive: true,
    });

    if (!admin || !verifyPassword(parsed.password, admin.passwordHash)) {
      return NextResponse.json(
        { ok: false, error: "Invalid email or password." },
        { status: 401 }
      );
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const { rawToken, expiresAt } = await createAdminSession(admin._id, {
      userAgent: request.headers.get("user-agent") ?? "",
      ipAddress: ip,
    });

    const response = NextResponse.json({
      ok: true,
      admin: {
        id: String(admin._id),
        name: admin.name,
        email: admin.email,
        role: admin.role || "Administrator",
        initials: getAdminInitials(admin.name),
      },
    });

    setSessionCookie(response, rawToken, expiresAt);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
}
