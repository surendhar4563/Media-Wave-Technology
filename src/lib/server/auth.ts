import { createHmac, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import type { Types } from "mongoose";
import { connectToDatabase } from "@/lib/db/mongoose";
import { AdminSession } from "@/models/AdminSession";
import { AdminUser } from "@/models/AdminUser";

export class AuthConfigError extends Error {
  constructor(
    message = "Authentication session secret is not configured. Set SESSION_SECRET in your environment."
  ) {
    super(message);
    this.name = "AuthConfigError";
  }
}

export class UnauthorizedError extends Error {
  constructor(message = "Authentication required.") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export interface AuthenticatedAdmin {
  id: string;
  name: string;
  email: string;
  role: string;
  initials: string;
}

const DEFAULT_COOKIE_NAME = "mw_admin_session";
const DEFAULT_TTL_HOURS = 24;

export function getSessionCookieName(): string {
  return process.env.ADMIN_SESSION_COOKIE_NAME?.trim() || DEFAULT_COOKIE_NAME;
}

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET?.trim();
  if (!secret || secret.length < 16) {
    throw new AuthConfigError();
  }
  return secret;
}

function getSessionTtlMs(): number {
  const rawHours = Number(process.env.ADMIN_SESSION_TTL_HOURS);
  const hours =
    Number.isFinite(rawHours) && rawHours > 0 ? rawHours : DEFAULT_TTL_HOURS;
  return hours * 60 * 60 * 1000;
}

export function hashSessionToken(rawToken: string): string {
  const secret = getSessionSecret();
  return createHmac("sha256", secret).update(rawToken).digest("hex");
}

export function getAdminInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "AD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export async function createAdminSession(
  adminUserId: Types.ObjectId | string,
  meta: { userAgent?: string; ipAddress?: string } = {}
): Promise<{ rawToken: string; expiresAt: Date }> {
  await connectToDatabase();
  const rawToken = randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + getSessionTtlMs());

  await AdminSession.create({
    tokenHash,
    adminUserId,
    expiresAt,
    userAgent: (meta.userAgent ?? "").slice(0, 250),
    ipAddress: (meta.ipAddress ?? "").slice(0, 64),
  });

  return { rawToken, expiresAt };
}

export function setSessionCookie(
  response: NextResponse,
  rawToken: string,
  expiresAt: Date
): void {
  response.cookies.set({
    name: getSessionCookieName(),
    value: rawToken,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set({
    name: getSessionCookieName(),
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(0),
    maxAge: 0,
  });
}

export async function getCurrentAdmin(): Promise<AuthenticatedAdmin | null> {
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(getSessionCookieName())?.value?.trim();
    if (!rawToken) {
      return null;
    }

    const tokenHash = hashSessionToken(rawToken);
    await connectToDatabase();

    const session = await AdminSession.findOne({
      tokenHash,
      expiresAt: { $gt: new Date() },
    })
      .select("adminUserId expiresAt")
      .lean();

    if (!session) {
      return null;
    }

    const admin = await AdminUser.findById(session.adminUserId)
      .select("name email role isActive")
      .lean();

    if (!admin || !admin.isActive) {
      return null;
    }

    return {
      id: String(admin._id),
      name: admin.name,
      email: admin.email,
      role: admin.role || "Administrator",
      initials: getAdminInitials(admin.name),
    };
  } catch {
    return null;
  }
}

export async function requireAdminSession(): Promise<AuthenticatedAdmin> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(getSessionCookieName())?.value?.trim();
  if (!rawToken) {
    throw new UnauthorizedError();
  }

  const tokenHash = hashSessionToken(rawToken);
  await connectToDatabase();

  const session = await AdminSession.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
  })
    .select("adminUserId")
    .lean();

  if (!session) {
    throw new UnauthorizedError();
  }

  const admin = await AdminUser.findById(session.adminUserId)
    .select("name email role isActive")
    .lean();

  if (!admin || !admin.isActive) {
    throw new UnauthorizedError();
  }

  return {
    id: String(admin._id),
    name: admin.name,
    email: admin.email,
    role: admin.role || "Administrator",
    initials: getAdminInitials(admin.name),
  };
}

export async function revokeCurrentSession(): Promise<void> {
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(getSessionCookieName())?.value?.trim();
    if (!rawToken) {
      return;
    }

    const tokenHash = hashSessionToken(rawToken);
    await connectToDatabase();
    await AdminSession.deleteOne({ tokenHash });
  } catch {
    // Ignore errors during logout so cookie clearing always completes.
  }
}
