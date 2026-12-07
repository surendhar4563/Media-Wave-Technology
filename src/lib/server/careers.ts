import type { CareerRole as CareerRolePublic } from "@/content/careers";
import { connectToDatabase } from "@/lib/db/mongoose";
import { serializeCareerRoleForPublic } from "@/lib/server/http";
import { CareerRole } from "@/models/CareerRole";

export async function getPublishedCareerRoles(): Promise<{
  roles: CareerRolePublic[];
  error: string | null;
}> {
  try {
    await connectToDatabase();
    const docs = await CareerRole.find({ status: "published" })
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean();

    return {
      roles: docs.map((doc) => serializeCareerRoleForPublic(doc)),
      error: null,
    };
  } catch (error) {
    console.error("Unable to load active career roles:", error);
    return {
      roles: [],
      error:
        "Active job openings are temporarily unavailable. Please try again later or reach out via our contact page.",
    };
  }
}

export async function getPublishedCareerRoleBySlug(
  slug: string
): Promise<CareerRolePublic | null> {
  try {
    await connectToDatabase();
    const normalizedSlug = slug.trim().toLowerCase();
    const doc = await CareerRole.findOne({
      slug: normalizedSlug,
      status: "published",
    }).lean();

    if (!doc) {
      return null;
    }

    return serializeCareerRoleForPublic(doc);
  } catch (error) {
    console.error("Unable to load career role by slug:", error);
    return null;
  }
}
