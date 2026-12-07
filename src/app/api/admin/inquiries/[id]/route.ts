import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { requireAdminSession } from "@/lib/server/auth";
import {
  BadRequestError,
  NotFoundError,
  handleApiError,
  serializeInquiry,
} from "@/lib/server/http";
import { inquiryUpdateSchema } from "@/lib/server/validation";
import { Inquiry } from "@/models/Inquiry";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      throw new BadRequestError("Invalid inquiry ID.");
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new BadRequestError("Invalid JSON request payload.");
    }

    const parsed = inquiryUpdateSchema.parse(body);

    await connectToDatabase();
    const updated = await Inquiry.findByIdAndUpdate(
      id,
      { $set: parsed },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      throw new NotFoundError("Inquiry not found.");
    }

    return NextResponse.json({
      ok: true,
      inquiry: serializeInquiry(updated),
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      throw new BadRequestError("Invalid inquiry ID.");
    }

    await connectToDatabase();
    const deleted = await Inquiry.findByIdAndDelete(id).lean();
    if (!deleted) {
      throw new NotFoundError("Inquiry not found.");
    }

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    return handleApiError(error);
  }
}
