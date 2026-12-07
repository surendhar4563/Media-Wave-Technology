"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Menu, Search } from "lucide-react";
import { ADMIN_NAV_ITEMS, getAdminPageMeta } from "@/lib/admin/navigation";
import type { AdminNotification, AdminProfile } from "@/types/admin";

interface AdminTopbarProps {
  admin: AdminProfile;
  initialNotifications: AdminNotification[];
  onOpenMobileMenu: () => void;
}

export function AdminTopbar({
  admin,
  initialNotifications,
  onOpenMobileMenu,
}: AdminTopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const meta = getAdminPageMeta(pathname);

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const notificationsRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setNotifications(initialNotifications);
  }, [initialNotifications]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ADMIN_NAV_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.href.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(target)
      ) {
        setNotificationsOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, unread: false }))
    );
  };

  return (
    <header className="sticky top-0 z-20 h-16 bg-admin-surface border-b border-admin-border px-4 md:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-admin-muted hover:bg-admin-surface-low"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
        <h1 className="text-[18px] leading-[26px] font-semibold text-admin-ink truncate">
          {meta.title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div ref={searchRef} className="hidden sm:block relative w-56 md:w-72">
          <label className="flex items-center relative">
            <span className="sr-only">Search admin sections</span>
            <Search
              className="w-4 h-4 text-admin-subtle absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              placeholder="Search sections..."
              className="w-full rounded-[8px] border border-admin-border bg-admin-surface-low pl-9 pr-3 py-1.5 text-[13px] leading-[20px] text-admin-ink placeholder:text-admin-subtle focus:bg-admin-surface focus:border-admin-primary focus:ring-1 focus:ring-admin-primary"
            />
          </label>

          {searchOpen && searchQuery.trim().length > 0 ? (
            <div className="absolute right-0 left-0 mt-1.5 rounded-[8px] bg-admin-surface border border-admin-border shadow-lg py-1.5 z-30">
              {searchResults.length > 0 ? (
                searchResults.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                      router.push(item.href);
                    }}
                    className="w-full px-3 py-2 text-left text-[13px] text-admin-ink hover:bg-admin-surface-low flex items-center justify-between"
                  >
                    <span className="font-medium">{item.label}</span>
                    <span className="text-[11px] text-admin-subtle">
                      {item.href}
                    </span>
                  </button>
                ))
              ) : (
                <p className="px-3 py-2 text-[12px] text-admin-subtle">
                  No matching admin section
                </p>
              )}
            </div>
          ) : null}
        </div>

        <div ref={notificationsRef} className="relative">
          <button
            type="button"
            onClick={() => setNotificationsOpen((prev) => !prev)}
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-[8px] text-admin-muted hover:bg-admin-surface-low hover:text-admin-ink transition-colors duration-100"
          >
            <Bell className="w-5 h-5" aria-hidden="true" />
            {unreadCount > 0 ? (
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-admin-cyan"
                aria-hidden="true"
              />
            ) : null}
          </button>

          {notificationsOpen ? (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-[12px] bg-admin-surface border border-admin-border shadow-lg p-4 z-30">
              <div className="flex items-center justify-between pb-2.5 border-b border-admin-border">
                <span className="text-[14px] leading-[20px] font-semibold text-admin-ink">
                  Notifications
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] leading-[16px] font-medium text-admin-primary">
                    {unreadCount} unread
                  </span>
                  {unreadCount > 0 ? (
                    <button
                      type="button"
                      onClick={markAllRead}
                      className="text-[11px] text-admin-muted hover:text-admin-ink underline"
                    >
                      Mark read
                    </button>
                  ) : null}
                </div>
              </div>
              {notifications.length > 0 ? (
                <div className="divide-y divide-admin-border mt-1">
                  {notifications.map((item) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setNotificationsOpen(false)}
                      className="block py-2.5 hover:bg-admin-surface-low rounded px-1.5 -mx-1.5 transition-colors"
                    >
                      <p className="text-[13px] leading-[18px] text-admin-ink font-medium">
                        {item.title}
                      </p>
                      <p className="text-[12px] leading-[18px] text-admin-muted mt-0.5">
                        {item.time}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="py-4 text-center text-[13px] text-admin-muted">
                  No new inquiries or applications right now.
                </p>
              )}
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-2.5 pl-2 border-l border-admin-border">
          <div
            className="w-8 h-8 rounded-full bg-admin-primary text-white flex items-center justify-center text-[12px] leading-[16px] font-medium shrink-0"
            aria-hidden="true"
          >
            {admin.initials}
          </div>
          <div className="hidden md:flex flex-col leading-tight">
            <span className="text-[12px] leading-[16px] font-medium text-admin-ink">
              {admin.name}
            </span>
            <span className="text-[12px] leading-[16px] text-admin-muted">
              {admin.role}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
