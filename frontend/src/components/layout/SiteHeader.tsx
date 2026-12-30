"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  LayoutDashboard,
  ChevronDown,
  User,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/providers/AuthProvider";
import { CORE_SERVICES } from "@/lib/content";
import { cn } from "@/lib/utils";

const DESKTOP_NAV_LINKS = [
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/solutions", label: "Solutions" },
  { href: "/debzero-360", label: "DebZero 360°" },
  { href: "/about", label: "About Us" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

const MOBILE_NAV_LINKS = [
  { href: "/", label: "Home", exact: true },
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/debzero-360", label: "DebZero 360°" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { user } = useAuth();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);

  const drawerRef = React.useRef<HTMLDialogElement>(null);
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const sheetRef = React.useRef<HTMLElement>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!servicesOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  React.useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = Math.max(
      0.002,
      1 / Math.max(window.innerWidth, 320)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 0.99] }
    );
    observer.observe(sheet);

    const handleScrollFallback = () => {
      if (!CSS.supports("animation-timeline: scroll()")) {
        const width = sheet.offsetWidth || 300;
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      }
    };
    scroller.addEventListener("scroll", handleScrollFallback, { passive: true });

    const handleCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
      }
    };
    drawer.addEventListener("cancel", handleCancel);

    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", handleScrollFallback);
      drawer.removeEventListener("cancel", handleCancel);
    };
  }, []);

  const openDrawer = React.useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    drawer.showModal();
    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({
        left: scroller.offsetWidth,
        behavior: "instant" as ScrollBehavior,
      });
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r))
      );
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  const closeDrawer = React.useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }, []);

  React.useEffect(() => {
    setServicesOpen(false);
    if (drawerRef.current?.open) {
      drawerRef.current.close();
      setDrawerOpen(false);
    }
  }, [pathname]);

  const isLinkActive = (href: string, exact?: boolean) =>
    exact
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <div
          className={cn(
            "pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-2.5 rounded-full border px-3.5 py-2 sm:px-5 sm:py-2.5 transition-all duration-300 backdrop-blur-xl",
            scrolled
              ? "border-[#78EEFF]/25 bg-[#020B1C]/88 shadow-[0_14px_45px_rgba(2,11,28,0.75),0_0_24px_rgba(0,217,255,0.1)]"
              : "border-[#78EEFF]/20 bg-[#04122B]/56 shadow-[0_12px_38px_rgba(2,11,28,0.45),inset_0_1px_0_rgba(120,238,255,0.14)]"
          )}
        >
          {/* Left: Brand Logo */}
          <Link href="/" aria-label="DebZero Home" className="shrink-0 pl-0.5">
            <BrandLogo />
          </Link>

          {/* Center: Desktop Navigation with Services Dropdown (no prices) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {DESKTOP_NAV_LINKS.map((item) => {
              const active = isLinkActive(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="menu"
                      onClick={() => setServicesOpen((o) => !o)}
                      className={cn(
                        "relative inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors duration-200 cursor-pointer",
                        active || servicesOpen
                          ? "text-[#F7FAFF]"
                          : "text-[#B6C7DC] hover:text-[#F7FAFF] hover:bg-white/[0.05]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 text-[#78EEFF] transition-transform duration-200",
                          servicesOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#78EEFF] via-[#00D9FF] to-[#168BFF] shadow-[0_0_10px_#00D9FF]"
                        />
                      )}
                    </button>

                    {servicesOpen && (
                      <div className="absolute left-1/2 top-full z-50 w-[330px] -translate-x-1/2 pt-3">
                        <div
                          role="menu"
                          className="dz-glass-elevated rounded-2xl p-2 shadow-[0_24px_60px_rgba(2,11,28,0.85)]"
                        >
                          <div className="space-y-0.5">
                            {CORE_SERVICES.map((svc) => (
                              <Link
                                key={svc.slug}
                                role="menuitem"
                                href={`/services/${svc.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors hover:bg-[#00D9FF]/12"
                              >
                                <span className="font-medium text-[#F7FAFF]">
                                  {svc.title}
                                </span>
                                <span className="shrink-0 text-[11px] font-medium text-[#A7B8CC]">
                                  {svc.audience}
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-1.5 border-t border-[#64BEFF]/15 pt-1.5">
                            <Link
                              role="menuitem"
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-[#78EEFF] hover:bg-[#00D9FF]/12"
                            >
                              <span>Explore All Services</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors duration-200",
                    active
                      ? "text-[#F7FAFF]"
                      : "text-[#B6C7DC] hover:text-[#F7FAFF] hover:bg-white/[0.05]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#78EEFF] via-[#00D9FF] to-[#168BFF] shadow-[0_0_10px_#00D9FF]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right (Desktop): High-Contrast Sign In + Free Assessment */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            <Link
              href={user ? "/portal" : "/login"}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F7FAFF]/55 bg-[#07162D]/80 px-4 text-[13px] font-medium text-[#F7FAFF] transition-colors hover:border-[#00D9FF] hover:text-[#78EEFF]"
            >
              {user ? (
                <>
                  <LayoutDashboard className="h-3.5 w-3.5 text-[#78EEFF]" aria-hidden="true" />
                  Portal
                </>
              ) : (
                <>
                  <User className="h-3.5 w-3.5 text-[#78EEFF]" aria-hidden="true" />
                  Sign In
                </>
              )}
            </Link>
            <Link
              href="/free-assessment"
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#00D9FF] px-5 text-[13px] font-display font-semibold text-[#020B1C] shadow-[0_0_24px_rgba(0,217,255,0.34)] transition-colors duration-200 hover:bg-[#78EEFF]"
            >
              Free Assessment
            </Link>
          </div>

          {/* Mobile / Tablet Controls: Sign In with user icon ALWAYS visible beside Menu Icon */}
          <div className="flex items-center gap-2 xl:hidden">
            <Link
              href={user ? "/portal" : "/login"}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F7FAFF]/60 bg-[#07162D]/88 px-3 text-xs font-semibold text-[#F7FAFF] transition-colors hover:border-[#00D9FF] hover:text-[#78EEFF] sm:px-3.5 sm:text-[13px]"
            >
              {user ? (
                <>
                  <LayoutDashboard className="h-3.5 w-3.5 shrink-0 text-[#78EEFF]" aria-hidden="true" />
                  <span>Portal</span>
                </>
              ) : (
                <>
                  <User className="h-3.5 w-3.5 shrink-0 text-[#78EEFF]" aria-hidden="true" />
                  <span>Sign In</span>
                </>
              )}
            </Link>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#07162D]/80 text-[#F7FAFF] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Responsive Swipe-to-Dismiss Native <dialog> Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation menu"
        className="dz-drawer"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="dz-drawer-scroller">
          <nav ref={sheetRef} className="dz-drawer-sheet">
            <div className="flex items-center justify-between border-b border-[#64BEFF]/15 px-5 py-4 pt-safe">
              <Link href="/" onClick={closeDrawer}>
                <BrandLogo />
              </Link>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close menu"
                autoFocus
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#64BEFF]/20 bg-[#0B1E38]/70 text-[#A7B8CC] hover:text-[#F7FAFF] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-1 px-4 py-5">
              {MOBILE_NAV_LINKS.map((item) => {
                const active = isLinkActive(item.href, item.exact);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeDrawer}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-[46px] items-center justify-between rounded-xl px-4 text-[15px] font-medium transition-colors",
                      active
                        ? "bg-[#00D9FF]/14 text-[#78EEFF]"
                        : "text-[#F7FAFF] hover:bg-[#0B1E38]/80"
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]"
                      />
                    )}
                  </Link>
                );
              })}

              {/* Core Services quick links (no advisory prices) */}
              <div className="mt-3 rounded-2xl border border-[#64BEFF]/15 bg-[#020B1C]/55 p-3">
                <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78EEFF]">
                  Five Core Services
                </p>
                <div className="space-y-0.5">
                  {CORE_SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      onClick={closeDrawer}
                      className="flex items-center justify-between rounded-lg px-2 py-2 text-xs text-[#D2E2F5] hover:bg-[#0B1E38]/80"
                    >
                      <span>{svc.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#78EEFF]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#64BEFF]/15 p-5 pb-safe">
              <Link href="/free-assessment" onClick={closeDrawer} className="block">
                <Button className="w-full rounded-full" variant="primary">
                  Get My Free Assessment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link
                href={user ? "/portal" : "/login"}
                onClick={closeDrawer}
                className="block"
              >
                <Button className="w-full rounded-full" variant="secondary">
                  {user ? (
                    <>
                      <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                      Open Customer Portal
                    </>
                  ) : (
                    <>
                      <User className="h-4 w-4" aria-hidden="true" />
                      Sign In
                    </>
                  )}
                </Button>
              </Link>
              <p className="flex items-center justify-center gap-1.5 pt-1 text-xs text-[#A7B8CC]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                Confidential UAE Debt Advisory
              </p>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
