import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import { requireAdminSession } from "@/lib/server/auth";
import {
  BadRequestError,
  NotFoundError,
  handleApiError,
} from "@/lib/server/http";
import {
  readResumeFile,
  sanitizeDownloadFilename,
} from "@/lib/server/storage";
import { JobApplication } from "@/models/JobApplication";

export const runtime = "nodejs";

export async function GET(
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
    const application = await JobApplication.findById(id)
      .select("resume")
      .lean();

    if (!application || !application.resume?.storedName) {
      throw new NotFoundError("Resume not found.");
    }

    let fileBuffer: Buffer;
    try {
      fileBuffer = await readResumeFile(application.resume.storedName);
    } catch {
      throw new NotFoundError("Stored resume file is unavailable.");
    }

    const safeName = sanitizeDownloadFilename(application.resume.originalName);

    return new NextResponse(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        "Content-Type":
          application.resume.mimeType || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${safeName}"`,
        "Content-Length": String(fileBuffer.byteLength),
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
