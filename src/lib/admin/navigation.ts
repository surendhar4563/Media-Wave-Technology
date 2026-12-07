import type { AdminNavItem } from "@/types/admin";

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: "dashboard",
    exact: true,
  },
  {
    label: "Careers",
    href: "/admin/careers",
    icon: "careers",
    exact: true,
  },
  {
    label: "Applications",
    href: "/admin/careers/applications",
    icon: "applications",
    badgeTone: "primary",
  },
  {
    label: "Contact Inquiries",
    href: "/admin/inquiries",
    icon: "inquiries",
    badgeTone: "tint",
  },
];

export interface AdminPageMeta {
  title: string;
  description: string;
}

const PAGE_META_BY_PATH: Record<string, AdminPageMeta> = {
  "/admin": {
    title: "Dashboard",
    description: "Overview of inquiries, open positions, and candidate submissions.",
  },
  "/admin/content": {
    title: "Page Content",
    description: "Edit headings, paragraphs, and CTA copy across public pages.",
  },
  "/admin/services": {
    title: "Services",
    description: "Manage the service cards shown on the Media Wave website.",
  },
  "/admin/media": {
    title: "Image Library",
    description: "Browse and organize website imagery across pages and services.",
  },
  "/admin/careers": {
    title: "Careers",
    description: "Review open roles, drafts, and closed job listings.",
  },
  "/admin/careers/applications": {
    title: "Applications",
    description: "Internal candidate pipeline and resume previews.",
  },
  "/admin/inquiries": {
    title: "Contact Inquiries",
    description: "Incoming project inquiries from the public contact page.",
  },
  "/admin/settings": {
    title: "Site Settings",
    description: "Configure SEO metadata and live search snippet previews.",
  },
};

export function getAdminPageMeta(pathname: string): AdminPageMeta {
  if (PAGE_META_BY_PATH[pathname]) {
    return PAGE_META_BY_PATH[pathname];
  }

  const matched = Object.entries(PAGE_META_BY_PATH).find(
    ([path]) => path !== "/admin" && pathname.startsWith(`${path}/`)
  );

  return (
    matched?.[1] ?? {
      title: "Admin Panel",
      description: "Media Wave admin workspace.",
    }
  );
}

export function isAdminNavActive(pathname: string, item: AdminNavItem): boolean {
  if (item.exact) {
    return pathname === item.href;
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}
