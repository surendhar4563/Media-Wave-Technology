"use client";

import { useState, type ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import type { AdminNotification, AdminProfile } from "@/types/admin";

interface AdminShellProps {
  admin: AdminProfile;
  badges: {
    inquiries: number;
    applications: number;
  };
  notifications: AdminNotification[];
  children: ReactNode;
}

export function AdminShell({
  admin,
  badges,
  notifications,
  children,
}: AdminShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-admin-bg text-admin-ink font-body">
      <AdminSidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        badges={badges}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopbar
          admin={admin}
          initialNotifications={notifications}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto flex flex-col gap-6">
          {children}
        </main>
      </div>
    </div>
  );
}
