"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ShieldCheck, LayoutDashboard } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/providers/AuthProvider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/solutions", label: "Solutions" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [scrolled, setScrolled] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const drawerRef = React.useRef<HTMLDialogElement>(null);
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const sheetRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" as ScrollBehavior });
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

  // Close drawer on route change
  React.useEffect(() => {
    if (drawerRef.current?.open) {
      drawerRef.current.close();
      setDrawerOpen(false);
    }
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-[#64BEFF]/18 bg-[#020B1C]/86 backdrop-blur-xl py-2.5 shadow-[0_10px_40px_rgba(2,11,28,0.65)]"
            : "bg-gradient-to-b from-[#020B1C]/80 to-transparent py-4"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="DebZero Home" className="shrink-0">
            <BrandLogo />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#00D9FF]/12 text-[#78EEFF]"
                      : "text-[#A7B8CC] hover:text-[#F7FAFF] hover:bg-[#0B1E38]/55"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <Link href="/portal">
                <Button size="sm" variant="primary">
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Customer Portal
                </Button>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#A7B8CC] hover:text-[#F7FAFF] transition-colors"
                >
                  Sign In
                </Link>
                <Link href="/register">
                  <Button size="sm" variant="primary">
                    Start Your Journey
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Link href={user ? "/portal" : "/register"}>
              <Button size="sm" variant="primary" className="px-3.5 text-xs">
                {user ? "Portal" : "Get Started"}
              </Button>
            </Link>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#64BEFF]/25 bg-[#0B1E38]/80 text-[#F7FAFF] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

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
              <Link
                href="/"
                onClick={closeDrawer}
                className={cn(
                  "flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-colors",
                  pathname === "/"
                    ? "bg-[#00D9FF]/15 text-[#78EEFF]"
                    : "text-[#F7FAFF] hover:bg-[#0B1E38]/80"
                )}
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeDrawer}
                    className={cn(
                      "flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-colors",
                      active
                        ? "bg-[#00D9FF]/15 text-[#78EEFF]"
                        : "text-[#F7FAFF] hover:bg-[#0B1E38]/80"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-[#64BEFF]/15 p-5 pb-safe space-y-3">
              {user ? (
                <Link href="/portal" onClick={closeDrawer} className="block">
                  <Button className="w-full" variant="primary">
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    Open Customer Portal
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/register" onClick={closeDrawer} className="block">
                    <Button className="w-full" variant="primary">
                      Start Your Journey
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Link>
                  <Link href="/login" onClick={closeDrawer} className="block">
                    <Button className="w-full" variant="secondary">
                      Customer Sign In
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
