import type { Metadata } from "next";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getCurrentAdmin } from "@/lib/server/auth";
import { getAdminDashboardData } from "@/lib/server/dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Admin Panel — Media Wave",
    template: "%s — Media Wave Admin",
  },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const dashboard = await getAdminDashboardData();

  return (
    <AdminShell
      admin={{
        name: admin.name,
        role: admin.role,
        initials: admin.initials,
        email: admin.email,
      }}
      badges={{
        inquiries: dashboard.counts.newInquiries,
        applications: dashboard.counts.newApplications,
      }}
      notifications={dashboard.notifications}
    >
      {children}
    </AdminShell>
  );
}
