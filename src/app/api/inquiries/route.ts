import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { BadRequestError, handleApiError } from "@/lib/server/http";
import {
  checkRateLimit,
  getClientIp,
  getPublicRateLimitConfig,
} from "@/lib/server/rateLimit";
import {
  inquiryCreateSchema,
  resolveServiceLabel,
} from "@/lib/server/validation";
import { Inquiry } from "@/models/Inquiry";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(
      `inquiry:${ip}`,
      getPublicRateLimitConfig()
    );

    if (!limit.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many inquiry submissions. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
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

    const parsed = inquiryCreateSchema.parse(body);
    const serviceLabel = resolveServiceLabel(parsed.service);
    const subject = parsed.budget
      ? `${serviceLabel} (${parsed.budget})`
      : serviceLabel;

    await connectToDatabase();

    const created = await Inquiry.create({
      name: parsed.name,
      email: parsed.email,
      phone: parsed.phone,
      company: parsed.company,
      service: parsed.service,
      serviceLabel,
      budget: parsed.budget,
      subject,
      message: parsed.message,
      status: "New",
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Your inquiry has been received and saved. Our team will get back to you shortly.",
        inquiry: {
          id: String(created._id),
          name: created.name,
          email: created.email,
          phone: created.phone,
          service: created.service,
          serviceLabel: created.serviceLabel,
          budget: created.budget,
          message: created.message,
          createdAt: created.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
