"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { servicesList } from "@/content/services";

export function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (servicesOpen) {
          setServicesOpen(false);
          servicesButtonRef.current?.focus();
        }
        setMobileOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openServices = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setServicesOpen(true);
  };

  const scheduleCloseServices = () => {
    closeTimerRef.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const handleServicesBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!servicesDropdownRef.current?.contains(e.relatedTarget as Node | null)) {
      setServicesOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full mw-nav-height bg-mw-white/95 backdrop-blur-md border-b border-mw-border transition-[height] duration-200 ease-out motion-reduce:transition-none">
        <div className="relative w-full h-full px-4 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Left: Brand Logo */}
          <div className="justify-self-start flex items-center min-w-0">
            <Link
              href="/"
              aria-label={`${siteConfig.brand.fullName} — Home`}
              className="inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-mw-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.brand.logoLightBg}
                alt={siteConfig.brand.fullName}
                className="block h-8 sm:h-9 lg:h-[44px] max-w-[190px] sm:max-w-none w-auto object-contain transition-[height] duration-200 ease-out motion-reduce:transition-none"
              />
            </Link>
          </div>

          {/* Center: Desktop Navigation Links with 6-Item Services Dropdown */}
          <nav
            aria-label="Primary navigation"
            className="mw-nav-desktop-links justify-self-center items-center gap-2 xl:gap-3"
          >
            {siteConfig.navLinks.map((item) => {
              const isActive =
                item.href === "/services"
                  ? pathname === "/services" ||
                    pathname.startsWith("/services/")
                  : item.href === "/careers"
                  ? pathname === "/careers" ||
                    pathname.startsWith("/careers/")
                  : pathname === item.href;

              if (item.href === "/services") {
                return (
                  <div
                    key={item.href}
                    ref={servicesDropdownRef}
                    className="relative"
                    onMouseEnter={openServices}
                    onMouseLeave={scheduleCloseServices}
                    onFocus={openServices}
                    onBlur={handleServicesBlur}
                  >
                    <button
                      ref={servicesButtonRef}
                      type="button"
                      data-active={isActive ? "true" : undefined}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      aria-controls="desktop-services-dropdown"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`mw-nav-link mw-nav-text inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 xl:px-4 py-2.5 rounded-DEFAULT transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan ${
                        isActive || servicesOpen
                          ? "text-mw-blue"
                          : "text-mw-navy/85 hover:text-mw-blue"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          servicesOpen ? "rotate-180 text-mw-cyan" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id="desktop-services-dropdown"
                      aria-hidden={!servicesOpen}
                      className={`absolute left-0 top-full pt-2 transition-all duration-150 ${
                        servicesOpen
                          ? "pointer-events-auto visible translate-y-0 opacity-100"
                          : "pointer-events-none invisible -translate-y-1.5 opacity-0"
                      }`}
                    >
                      <ul
                        role="list"
                        className="w-[280px] rounded-md bg-white border border-mw-border p-2.5 flex flex-col gap-1.5 shadow-[0_14px_34px_-12px_rgba(20,26,56,0.16)]"
                      >
                        {servicesList.map((service) => {
                          const serviceHref = `/services/${service.id}`;
                          const isServiceActive = pathname === serviceHref;
                          return (
                            <li key={service.id}>
                              <Link
                                href={serviceHref}
                                aria-current={
                                  isServiceActive ? "page" : undefined
                                }
                                tabIndex={servicesOpen ? 0 : -1}
                                onClick={() => setServicesOpen(false)}
                                className={`block rounded-DEFAULT px-4 py-2.5 whitespace-nowrap font-body text-[16px] font-medium transition-colors duration-150 focus-visible:bg-mw-cyan-tint focus-visible:text-mw-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan ${
                                  isServiceActive
                                    ? "bg-mw-cyan-tint text-mw-blue"
                                    : "text-mw-navy-deep hover:bg-mw-cyan-tint hover:text-mw-blue"
                                }`}
                              >
                                {service.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={isActive ? "true" : undefined}
                  aria-current={isActive ? "page" : undefined}
                  className={`mw-nav-link mw-nav-text inline-flex items-center whitespace-nowrap px-3.5 xl:px-4 py-2.5 rounded-DEFAULT transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan ${
                    isActive
                      ? "text-mw-blue"
                      : "text-mw-navy/85 hover:text-mw-blue"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Request Quote CTA + Tablet/Mobile Hamburger Trigger */}
          <div className="justify-self-end relative flex items-center justify-end shrink-0">
            <div className="mw-nav-desktop-cta items-center">
              <Link
                href={siteConfig.primaryCta.href}
                className="mw-cta-btn mw-nav-quote-btn mw-btn-text inline-flex items-center justify-center text-center whitespace-nowrap py-[16px] px-[25px] rounded-tl-[10px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-none bg-mw-cyan text-mw-cyan-ink hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy focus-visible:ring-offset-2 focus-visible:ring-offset-mw-white"
              >
                <span>{siteConfig.primaryCta.label}</span>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="mw-nav-mobile-trigger items-center justify-center w-11 h-11 rounded-md bg-mw-surface text-mw-navy border border-mw-border hover:bg-mw-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-mw-white"
            >
              <Menu className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Tablet & Mobile Hamburger Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-nav-title"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 overflow-hidden lg:hidden transition-opacity duration-surface-enter ease-surface-enter motion-reduce:transition-none ${
          mobileOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-mw-navy-deep/60 backdrop-blur-[2px]"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-mw-white border-l border-mw-border text-mw-navy p-5 sm:p-gutter-xl flex flex-col shadow-2xl transition-transform duration-surface-enter ease-surface-enter motion-reduce:transition-none overflow-y-auto ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between gap-gutter-md pb-gutter-lg border-b border-mw-border">
            <h2
              id="mobile-nav-title"
              className="mw-h4 uppercase tracking-wide text-mw-navy"
            >
              Navigation
            </h2>
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-mw-surface text-mw-navy border border-mw-border hover:bg-mw-surface-alt transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-2 pt-gutter-lg"
          >
            {siteConfig.navLinks.map((item) => {
              const isActive =
                item.href === "/services"
                  ? pathname === "/services" ||
                    pathname.startsWith("/services/")
                  : item.href === "/careers"
                  ? pathname === "/careers" ||
                    pathname.startsWith("/careers/")
                  : pathname === item.href;

              if (item.href === "/services") {
                return (
                  <div key={item.href} className="flex flex-col">
                    <button
                      type="button"
                      tabIndex={mobileOpen ? 0 : -1}
                      aria-expanded={mobileServicesOpen}
                      aria-controls="mobile-services-submenu"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={`w-full flex items-center justify-between py-3 px-4 rounded-md font-body text-[17px] tracking-[0.005em] leading-snug transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan ${
                        isActive
                          ? "bg-mw-cyan-tint font-semibold text-mw-blue border-l-[3px] border-mw-cyan"
                          : mobileServicesOpen
                          ? "bg-mw-surface font-semibold text-mw-blue"
                          : "font-semibold text-mw-navy hover:bg-mw-surface"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-150 ${
                          mobileServicesOpen
                            ? "rotate-180 text-mw-cyan"
                            : "text-mw-muted"
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {mobileServicesOpen && (
                      <ul
                        id="mobile-services-submenu"
                        role="list"
                        className="ml-4 mt-1 flex flex-col gap-1.5 border-l-2 border-mw-cyan/50 pl-3"
                      >
                        {servicesList.map((service) => {
                          const serviceHref = `/services/${service.id}`;
                          const isServiceActive = pathname === serviceHref;
                          return (
                            <li key={service.id}>
                              <Link
                                href={serviceHref}
                                aria-current={
                                  isServiceActive ? "page" : undefined
                                }
                                tabIndex={mobileOpen ? 0 : -1}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setMobileServicesOpen(false);
                                }}
                                className={`block py-2.5 px-3.5 rounded-DEFAULT font-body text-[16px] font-medium transition-colors duration-150 focus-visible:bg-mw-cyan-tint focus-visible:text-mw-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan ${
                                  isServiceActive
                                    ? "bg-mw-cyan-tint text-mw-blue"
                                    : "text-mw-navy-deep hover:bg-mw-cyan-tint hover:text-mw-blue"
                                }`}
                              >
                                {service.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={
                    isActive
                      ? "py-3 px-4 rounded-md bg-mw-cyan-tint font-body text-[17px] font-semibold tracking-[0.005em] leading-snug text-mw-blue border-l-[3px] border-mw-cyan"
                      : "py-3 px-4 rounded-md font-body text-[17px] font-semibold tracking-[0.005em] leading-snug text-mw-navy hover:bg-mw-surface transition-colors duration-150"
                  }
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-gutter-md">
              <Link
                href={siteConfig.primaryCta.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="mw-cta-btn mw-nav-quote-btn mw-btn-text w-full inline-flex items-center justify-center text-center whitespace-nowrap py-[16px] px-[25px] rounded-tl-[10px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-none bg-mw-cyan text-mw-cyan-ink hover:bg-mw-cyan-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy focus-visible:ring-offset-2 focus-visible:ring-offset-mw-white"
              >
                <span>{siteConfig.primaryCta.label}</span>
              </Link>
            </div>
          </nav>
        </aside>
      </div>
    </>
  );
}
