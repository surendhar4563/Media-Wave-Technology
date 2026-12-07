import { connectToDatabase } from "@/lib/db/mongoose";
import {
  formatRelativeTime,
  serializeApplication,
  serializeInquiry,
} from "@/lib/server/http";
import { CareerRole } from "@/models/CareerRole";
import { Inquiry } from "@/models/Inquiry";
import { JobApplication } from "@/models/JobApplication";
import type {
  AdminApplication,
  AdminInquiry,
  AdminNotification,
  DashboardStat,
} from "@/types/admin";

export interface AdminDashboardData {
  stats: DashboardStat[];
  counts: {
    totalInquiries: number;
    newInquiries: number;
    publishedRoles: number;
    draftRoles: number;
    totalApplications: number;
    newApplications: number;
  };
  recentInquiries: AdminInquiry[];
  recentApplications: AdminApplication[];
  notifications: AdminNotification[];
  dbError: string | null;
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  try {
    await connectToDatabase();

    const [
      totalInquiries,
      newInquiries,
      publishedRoles,
      draftRoles,
      totalApplications,
      newApplications,
      recentInquiryDocs,
      recentApplicationDocs,
    ] = await Promise.all([
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: "New" }),
      CareerRole.countDocuments({ status: "published" }),
      CareerRole.countDocuments({ status: "draft" }),
      JobApplication.countDocuments(),
      JobApplication.countDocuments({ status: "New" }),
      Inquiry.find().sort({ createdAt: -1 }).limit(4).lean(),
      JobApplication.find().sort({ createdAt: -1 }).limit(4).lean(),
    ]);

    const recentInquiries = recentInquiryDocs.map((doc) =>
      serializeInquiry(doc)
    );
    const recentApplications = recentApplicationDocs.map((doc) =>
      serializeApplication(doc)
    );

    const notifications: AdminNotification[] = [
      ...recentInquiryDocs
        .filter((doc) => doc.status === "New")
        .slice(0, 3)
        .map((doc) => ({
          id: `inq-${String(doc._id)}`,
          title: `New inquiry from ${doc.name} (${doc.serviceLabel})`,
          time: formatRelativeTime(doc.createdAt),
          unread: true,
          href: "/admin/inquiries",
        })),
      ...recentApplicationDocs
        .filter((doc) => doc.status === "New")
        .slice(0, 3)
        .map((doc) => ({
          id: `app-${String(doc._id)}`,
          title: `${doc.candidateName} applied for ${doc.roleTitle}`,
          time: formatRelativeTime(doc.createdAt),
          unread: true,
          href: "/admin/careers/applications",
        })),
    ].slice(0, 5);

    const stats: DashboardStat[] = [
      {
        id: "inquiries",
        label: "Contact Inquiries",
        value: String(totalInquiries),
        meta:
          newInquiries > 0
            ? `${newInquiries} awaiting response`
            : "All inquiries reviewed",
        href: "/admin/inquiries",
        actionLabel: "View queue",
        icon: "mail",
      },
      {
        id: "jobs",
        label: "Active Job Openings",
        value: String(publishedRoles),
        meta:
          draftRoles > 0
            ? `${draftRoles} draft role${draftRoles === 1 ? "" : "s"}`
            : "Live on /careers",
        href: "/admin/careers",
        actionLabel: "Manage jobs",
        icon: "work",
      },
      {
        id: "applications",
        label: "Applications",
        value: String(totalApplications),
        meta:
          newApplications > 0
            ? `${newApplications} awaiting review`
            : "All candidates reviewed",
        href: "/admin/careers/applications",
        actionLabel: "Review all",
        icon: "applications",
      },
    ];

    return {
      stats,
      counts: {
        totalInquiries,
        newInquiries,
        publishedRoles,
        draftRoles,
        totalApplications,
        newApplications,
      },
      recentInquiries,
      recentApplications,
      notifications,
      dbError: null,
    };
  } catch (error) {
    console.error("Failed to fetch admin dashboard data:", error);
    return {
      stats: [
        {
          id: "inquiries",
          label: "Contact Inquiries",
          value: "0",
          meta: "Database connection unavailable",
          href: "/admin/inquiries",
          actionLabel: "View queue",
          icon: "mail",
        },
        {
          id: "jobs",
          label: "Active Job Openings",
          value: "0",
          meta: "Database connection unavailable",
          href: "/admin/careers",
          actionLabel: "Manage jobs",
          icon: "work",
        },
        {
          id: "applications",
          label: "Applications",
          value: "0",
          meta: "Database connection unavailable",
          href: "/admin/careers/applications",
          actionLabel: "Review all",
          icon: "applications",
        },
      ],
      counts: {
        totalInquiries: 0,
        newInquiries: 0,
        publishedRoles: 0,
        draftRoles: 0,
        totalApplications: 0,
        newApplications: 0,
      },
      recentInquiries: [],
      recentApplications: [],
      notifications: [],
      dbError:
        "Unable to connect to MongoDB. Verify MONGODB_URI and ensure MongoDB is running.",
    };
  }
}
