"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface SiteShellProps {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

/**
 * Isolates public site chrome (header, main wrapper, footer) from `/admin/*` routes.
 */
export function SiteShell({ header, footer, children }: SiteShellProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-DEFAULT focus:bg-mw-cyan focus:text-mw-cyan-ink focus:font-body focus:text-label-lg"
      >
        Skip to main content
      </a>
      {header}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {footer}
    </div>
  );
}
