"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  ExternalLink,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Palette,
  Settings,
  UserCheck,
  X,
} from "lucide-react";
import { ADMIN_NAV_ITEMS, isAdminNavActive } from "@/lib/admin/navigation";
import type { AdminNavIconKey } from "@/types/admin";

interface AdminSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  badges: {
    inquiries: number;
    applications: number;
  };
}

function renderNavIcon(icon: AdminNavIconKey) {
  const props = { className: "w-5 h-5 shrink-0", "aria-hidden": true as const };
  switch (icon) {
    case "dashboard":
      return <LayoutDashboard {...props} />;
    case "content":
      return <FileText {...props} />;
    case "services":
      return <Palette {...props} />;
    case "media":
      return <Images {...props} />;
    case "careers":
      return <Briefcase {...props} />;
    case "applications":
      return <UserCheck {...props} />;
    case "inquiries":
      return <Inbox {...props} />;
    case "settings":
      return <Settings {...props} />;
  }
}

function SidebarContent({
  badges,
  onNavigate,
}: {
  badges: { inquiries: number; applications: number };
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      onNavigate?.();
      router.push("/admin/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <>
      <nav
        aria-label="Admin navigation"
        className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto"
      >
        {ADMIN_NAV_ITEMS.map((item) => {
          const active = isAdminNavActive(pathname, item);
          const badgeCount =
            item.icon === "applications"
              ? badges.applications
              : item.icon === "inquiries"
                ? badges.inquiries
                : 0;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex items-center justify-between px-3 py-2.5 rounded-[8px] text-[14px] leading-[20px] font-medium transition-colors duration-100 ${
                active
                  ? "bg-admin-tint text-admin-primary"
                  : "text-admin-muted hover:bg-admin-surface-low hover:text-admin-ink"
              }`}
            >
              <span className="flex items-center gap-3">
                {renderNavIcon(item.icon)}
                <span>{item.label}</span>
              </span>
              {badgeCount > 0 ? (
                <span
                  className={`inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full tabular-nums text-[12px] leading-[16px] font-medium ${
                    item.badgeTone === "primary"
                      ? "bg-admin-primary text-white"
                      : "bg-admin-tint text-admin-primary"
                  }`}
                >
                  {badgeCount}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-admin-border flex flex-col gap-2">
        <div className="flex items-center gap-2 px-3 py-2 rounded-[8px] bg-admin-surface-low text-admin-muted">
          <Lock className="w-4 h-4 text-admin-primary shrink-0" aria-hidden="true" />
          <span className="text-[13px] leading-[18px]">
            Private admin workspace
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 px-1 pt-1 text-[12px] leading-[16px] font-medium">
          <Link
            href="/"
            onClick={onNavigate}
            className="inline-flex items-center gap-1 text-admin-muted hover:text-admin-primary transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Public Site</span>
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="inline-flex items-center gap-1 text-admin-primary hover:underline disabled:opacity-60"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{signingOut ? "Signing out..." : "Sign Out"}</span>
          </button>
        </div>
      </div>
    </>
  );
}

export function AdminSidebar({
  mobileOpen,
  onCloseMobile,
  badges,
}: AdminSidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseMobile();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  return (
    <>
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-admin-surface border-r border-admin-border min-h-screen sticky top-0 h-screen">
        <div className="h-16 px-5 flex items-center justify-between border-b border-admin-border shrink-0">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-[8px] bg-admin-primary flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 15C5.5 15 6.5 9 9 9C11.5 9 12.5 15 15 15C17.5 15 18.5 9 21 9"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 19C5.5 19 6.5 14 9 14C11.5 14 12.5 19 15 19C17.5 19 18.5 14 21 14"
                  stroke="#93CCFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[14px] leading-[20px] font-semibold text-admin-ink">
                Media Wave
              </span>
              <span className="text-[12px] leading-[16px] font-medium text-admin-primary">
                Admin Panel
              </span>
            </span>
          </Link>
        </div>
        <SidebarContent badges={badges} />
      </aside>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-admin-nav-title"
        >
          <div
            className="fixed inset-0 bg-admin-ink/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw] bg-admin-surface border-r border-admin-border min-h-screen flex flex-col shadow-xl">
            <header className="h-16 px-5 flex items-center justify-between border-b border-admin-border shrink-0">
              <span
                id="mobile-admin-nav-title"
                className="text-[16px] leading-[24px] font-semibold text-admin-ink"
              >
                Media Wave Admin
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="w-8 h-8 rounded-[8px] flex items-center justify-center text-admin-muted hover:bg-admin-surface-low"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>
            <SidebarContent badges={badges} onNavigate={onCloseMobile} />
          </div>
        </div>
      ) : null}
    </>
  );
}
