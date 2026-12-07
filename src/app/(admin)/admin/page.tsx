import type { Metadata } from "next";
import Link from "next/link";
import { AdminBadge } from "@/components/admin/AdminBadge";
import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { StatCard } from "@/components/admin/StatCard";
import { getAdminDashboardData } from "@/lib/server/dashboard";
import type { AdminApplication, AdminInquiry } from "@/types/admin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
};

const INQUIRY_COLUMNS: DataTableColumn<AdminInquiry>[] = [
  {
    key: "sender",
    header: "Sender",
    cell: (row) => (
      <span className="text-[14px] leading-[22px] font-medium text-admin-ink">
        {row.sender}
      </span>
    ),
  },
  {
    key: "topic",
    header: "Service",
    cell: (row) => (
      <span className="text-[13px] leading-[20px] text-admin-muted">
        {row.topic}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (row) => <AdminBadge status={row.status} />,
  },
  {
    key: "received",
    header: "Received",
    cell: (row) => (
      <span className="text-[13px] leading-[20px] text-admin-muted tabular-nums whitespace-nowrap">
        {row.received}
      </span>
    ),
  },
];

const APPLICATION_COLUMNS: DataTableColumn<AdminApplication>[] = [
  {
    key: "applicant",
    header: "Applicant",
    cell: (row) => (
      <span className="text-[14px] leading-[22px] font-medium text-admin-ink">
        {row.candidateName}
      </span>
    ),
  },
  {
    key: "role",
    header: "Role",
    cell: (row) => (
      <span className="text-[13px] leading-[20px] text-admin-muted">
        {row.role}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (row) => <AdminBadge status={row.status} />,
  },
  {
    key: "submitted",
    header: "Submitted",
    cell: (row) => (
      <span className="text-[13px] leading-[20px] text-admin-muted tabular-nums whitespace-nowrap">
        {row.submitted}
      </span>
    ),
  },
];

export default async function AdminDashboardPage() {
  const { stats, counts, recentInquiries, recentApplications, dbError } =
    await getAdminDashboardData();

  return (
    <>
      {dbError ? (
        <div
          role="alert"
          className="px-4 py-3 rounded-[12px] bg-admin-error-bg text-admin-error-ink text-[13px] leading-[20px]"
        >
          {dbError}
        </div>
      ) : null}

      {/* KPI Summary Cards */}
      <section
        aria-label="Key metrics"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
      >
        {stats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>

      {/* Recent Inquiries & Recent Applications */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] leading-[26px] font-semibold text-admin-ink">
              Recent Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="text-[14px] leading-[20px] font-medium text-admin-primary hover:underline"
            >
              See all {counts.totalInquiries}
            </Link>
          </div>
          <DataTable
            columns={INQUIRY_COLUMNS}
            rows={recentInquiries}
            getRowKey={(row) => row.id}
            emptyMessage="No inquiries submitted yet."
          />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] leading-[26px] font-semibold text-admin-ink">
              Recent Applications
            </h2>
            <Link
              href="/admin/careers/applications"
              className="text-[14px] leading-[20px] font-medium text-admin-primary hover:underline"
            >
              See all {counts.totalApplications}
            </Link>
          </div>
          <DataTable
            columns={APPLICATION_COLUMNS}
            rows={recentApplications}
            getRowKey={(row) => row.id}
            emptyMessage="No job applications submitted yet."
          />
        </div>
      </section>
    </>
  );
}
