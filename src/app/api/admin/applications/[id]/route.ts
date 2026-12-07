import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { requireAdminSession } from "@/lib/server/auth";
import {
  BadRequestError,
  NotFoundError,
  handleApiError,
  serializeApplication,
} from "@/lib/server/http";
import { deleteResumeFile } from "@/lib/server/storage";
import { applicationUpdateSchema } from "@/lib/server/validation";
import { JobApplication } from "@/models/JobApplication";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      throw new BadRequestError("Invalid application ID.");
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new BadRequestError("Invalid JSON request payload.");
    }

    const parsed = applicationUpdateSchema.parse(body);

    await connectToDatabase();
    const updated = await JobApplication.findByIdAndUpdate(
      id,
      { $set: { status: parsed.status } },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      throw new NotFoundError("Application not found.");
    }

    return NextResponse.json({
      ok: true,
      application: serializeApplication(updated),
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
      throw new BadRequestError("Invalid application ID.");
    }

    await connectToDatabase();
    const deleted = await JobApplication.findByIdAndDelete(id).lean();
    if (!deleted) {
      throw new NotFoundError("Application not found.");
    }

    if (deleted.resume?.storedName) {
      await deleteResumeFile(deleted.resume.storedName);
    }

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    return handleApiError(error);
  }
}
