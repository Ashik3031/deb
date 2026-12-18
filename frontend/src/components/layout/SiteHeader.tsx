"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowRight, ShieldCheck, LayoutDashboard } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/providers/AuthProvider";
import { cn } from "@/lib/utils";

const DESKTOP_NAV_LINKS = [
  { href: "/", label: "Home", exact: true },
  { href: "/solutions", label: "Our Solutions" },
  { href: "/about", label: "About Us" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

const MOBILE_NAV_LINKS = [
  { href: "/", label: "Home", exact: true },
  { href: "/solutions", label: "Our Solutions" },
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

  const drawerRef = React.useRef<HTMLDialogElement>(null);
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const sheetRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Wire up native <dialog> swipeable scroll-snap drawer per Modern Web Guidance
  React.useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = Math.max(0.002, 1 / Math.max(window.innerWidth, 320));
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
    if (drawerRef.current?.open) {
      drawerRef.current.close();
      setDrawerOpen(false);
    }
  }, [pathname]);

  const isLinkActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 pointer-events-none"
      >
        <div
          className={cn(
            "pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border px-4 py-2 sm:px-5 sm:py-2.5 transition-all duration-300 backdrop-blur-xl",
            scrolled
              ? "border-[#78EEFF]/25 bg-[#020B1C]/84 shadow-[0_14px_45px_rgba(2,11,28,0.75),0_0_24px_rgba(0,217,255,0.1)]"
              : "border-[#78EEFF]/20 bg-[#04122B]/52 shadow-[0_12px_38px_rgba(2,11,28,0.45),inset_0_1px_0_rgba(120,238,255,0.14)]"
          )}
        >
          {/* Left: Brand Logo */}
          <Link href="/" aria-label="DebZero Home" className="shrink-0 pl-0.5">
            <BrandLogo />
          </Link>

          {/* Center: Minimal Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {DESKTOP_NAV_LINKS.map((item) => {
              const active = isLinkActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200",
                    active
                      ? "text-[#F7FAFF]"
                      : "text-[#B6C7DC] hover:text-[#F7FAFF] hover:bg-white/[0.05]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#78EEFF] via-[#00D9FF] to-[#168BFF] shadow-[0_0_10px_#00D9FF]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Auth & Assessment CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {user ? (
              <Link
                href="/portal"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-gradient-to-r from-[#00D9FF] via-[#168BFF] to-[#00D9FF] bg-[length:200%_100%] px-5 text-xs font-display font-semibold text-[#020B1C] shadow-[0_0_22px_rgba(0,217,255,0.34)] transition-all duration-300 hover:bg-[position:100%_0] hover:shadow-[0_0_30px_rgba(0,217,255,0.52)]"
              >
                <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                Customer Portal
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-[#C5D5E8] hover:text-[#F7FAFF] transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-gradient-to-r from-[#00D9FF] via-[#168BFF] to-[#00D9FF] bg-[length:200%_100%] px-5 text-[13px] font-display font-semibold text-[#020B1C] shadow-[0_0_24px_rgba(0,217,255,0.38)] transition-all duration-300 hover:bg-[position:100%_0] hover:shadow-[0_0_32px_rgba(0,217,255,0.58)]"
                >
                  Free Assessment
                </Link>
              </>
            )}
          </div>

          {/* Compact Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href={user ? "/portal" : "/register"}
              className="inline-flex min-h-[38px] items-center rounded-full bg-gradient-to-r from-[#00D9FF] to-[#168BFF] px-3.5 text-xs font-display font-bold text-[#020B1C] shadow-[0_0_16px_rgba(0,217,255,0.3)]"
            >
              {user ? "Portal" : "Assessment"}
            </Link>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#64BEFF]/25 bg-[#07162D]/80 text-[#F7FAFF] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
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
                      "flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors",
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
            </div>

            <div className="border-t border-[#64BEFF]/15 p-5 pb-safe space-y-3">
              {user ? (
                <Link href="/portal" onClick={closeDrawer} className="block">
                  <Button className="w-full rounded-full" variant="primary">
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    Open Customer Portal
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/register" onClick={closeDrawer} className="block">
                    <Button className="w-full rounded-full" variant="primary">
                      Free Assessment
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Link>
                  <Link href="/login" onClick={closeDrawer} className="block">
                    <Button className="w-full rounded-full" variant="secondary">
                      Sign In
                    </Button>
                  </Link>
                </>
              )}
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
