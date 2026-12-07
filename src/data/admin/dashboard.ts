import type {
  AdminNotification,
  AdminProfile,
  DashboardStat,
} from "@/types/admin";

export const SAMPLE_ADMIN_PROFILE: AdminProfile = {
  name: "Alex Morgan",
  role: "Site Admin (Sample)",
  initials: "AM",
};

export const SAMPLE_NOTIFICATIONS: AdminNotification[] = [
  {
    id: "notif-1",
    title: "New inquiry from Northstar Logistics (Sample)",
    time: "14 minutes ago",
    unread: true,
    href: "/admin/inquiries",
  },
  {
    id: "notif-2",
    title: "Elena Rostova applied for Senior Full-Stack Engineer (Sample)",
    time: "2 hours ago",
    unread: true,
    href: "/admin/careers/applications",
  },
];

export const SAMPLE_DASHBOARD_STATS: DashboardStat[] = [
  {
    id: "inquiries",
    label: "New Inquiries",
    value: "18",
    meta: "4 unread since yesterday (Sample)",
    href: "/admin/inquiries",
    actionLabel: "View queue",
    icon: "mail",
  },
  {
    id: "jobs",
    label: "Active Jobs",
    value: "6",
    meta: "Engineering, Design & Cloud (Sample)",
    href: "/admin/careers",
    actionLabel: "Manage jobs",
    icon: "work",
  },
  {
    id: "applications",
    label: "Applications",
    value: "34",
    meta: "12 awaiting initial review (Sample)",
    href: "/admin/careers/applications",
    actionLabel: "Review all",
    icon: "applications",
  },
];
