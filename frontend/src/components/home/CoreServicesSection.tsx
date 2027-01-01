"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CORE_SERVICES } from "@/lib/content";
import { CONTAINER, PANEL_BG } from "./sectionPrimitives";
import { Reveal } from "./ScrollFx";

const PINNED_QUERY =
  "(min-width: 1024px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)";
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const SLIDES = [
  ...CORE_SERVICES.map((s) => ({
    key: s.slug,
    href: `/services/${s.slug}`,
    label: s.title,
    eyebrow: s.audience,
    title: s.title,
    text: s.tagline,
    cta: "View service details",
    featured: false,
  })),
  {
    key: "workflow",
    href: "/how-it-works",
    label: "How it works",
    eyebrow: "01 Intake → 05 Rebuild",
    title: "How the 5-stage workflow works",
    text: "Explore all five advisory stages as expandable cards on our dedicated How It Works page.",
    cta: "Open How It Works",
    featured: true,
  },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function CoreServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const media = window.matchMedia(PINNED_QUERY);
    const sync = () => setPinned(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!pinned || !el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const progress = clamp(-top / (height - window.innerHeight));
      // CSS variables update every frame without re-rendering React
      el.style.setProperty("--progress", String(progress));
      el.style.setProperty("--enter", String(clamp(1 - top / window.innerHeight)));
      setActive(Math.min(SLIDES.length - 1, Math.floor(progress * SLIDES.length)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned]);

  const goTo = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const { top, height } = el.getBoundingClientRect();
    const travel = height - window.innerHeight;
    window.scrollTo({
      top: window.scrollY + top + travel * ((index + 0.5) / SLIDES.length),
      behavior: "smooth",
    });
  };

  const header = (
    <div className="max-w-3xl">
      <h2
        id="core-services-heading"
        className="font-display text-[clamp(2rem,min(4vw,6.5vh),3.5rem)] font-medium leading-[1.05] tracking-[-0.04em] text-[#F7FAFF]"
      >
        Five core advisory services.
      </h2>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#A7B8CC]">
        Structured UAE debt advisory for individuals and SMEs. All applicable
        service charges are communicated clearly during your consultation before
        you proceed.
      </p>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="core-services-heading"
      className="relative bg-gradient-to-b from-[#07162D] to-[#020B1C]"
      style={pinned ? { height: `${100 + SLIDES.length * 60}vh` } : undefined}
    >
      {pinned ? (
        <div className="sticky top-0 flex h-screen flex-col justify-center pt-24">
          <div className={CONTAINER}>
            {header}

            <div className="mt-[clamp(1.25rem,4vh,2.5rem)] grid grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12">
              {/* Service index with scroll progress */}
              <nav aria-label="Core services" className="relative self-center pl-6">
                <span className="absolute inset-y-0 left-0 w-px bg-white/10" />
                <span
                  className="absolute inset-y-0 left-0 w-px origin-top bg-[#00D9FF]"
                  style={{ transform: "scaleY(var(--progress, 0))" }}
                />
                <ul className="space-y-1">
                  {SLIDES.map((slide, i) => (
                    <li key={slide.key}>
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-current={i === active ? "step" : undefined}
                        className={`py-[clamp(0.25rem,1vh,0.5rem)] text-left text-[15px] transition-colors duration-300 ${i === active
                            ? "text-[#F7FAFF]"
                            : "text-[#A7B8CC]/70 hover:text-[#D2E2F5]"
                          }`}
                      >
                        {slide.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Stage: grows into place as the section scrolls in */}
              <div
                className="relative h-[clamp(290px,calc(100vh-330px),440px)] will-change-transform"
                style={{
                  transform: "scale(calc(0.9 + 0.1 * var(--enter, 0)))",
                  opacity: "var(--enter, 0)",
                }}
              >
                {SLIDES.map((slide, i) => {
                  const isActive = i === active;
                  return (
                    <Link
                      key={slide.key}
                      href={slide.href}
                      className={`group absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#64BEFF]/15 bg-[#07162D] p-[clamp(1.5rem,4.5vh,2.5rem)] transition-all duration-700 ${EASE} ${isActive
                          ? "visible translate-y-0 scale-100 opacity-100"
                          : i < active
                            ? "invisible -translate-y-6 scale-[0.96] opacity-0"
                            : "invisible translate-y-16 scale-100 opacity-0"
                        }`}
                      style={
                        slide.featured
                          ? PANEL_BG
                          : {
                            backgroundImage:
                              "radial-gradient(70% 80% at 100% 0%, rgba(0,217,255,0.14), transparent 70%)",
                          }
                      }
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute right-8 top-6 font-display text-[220px] font-medium leading-none tracking-[-0.06em] text-[#64BEFF]/[0.07] transition-transform delay-100 duration-1000 ${EASE} ${isActive ? "translate-y-0" : "translate-y-12"
                          }`}
                      >
                        {slide.featured ? "→" : `0${i + 1}`}
                      </span>

                      <span className="relative text-sm font-medium text-[#78EEFF]">
                        {slide.eyebrow}
                      </span>

                      <div
                        className={`relative max-w-xl transition-all delay-150 duration-700 ${EASE} ${isActive ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                          }`}
                      >
                        <h3 className="font-display text-[clamp(1.5rem,min(3vw,5vh),2.75rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                          {slide.title}
                        </h3>
                        <p className="mt-3 text-[clamp(0.9375rem,2.4vh,1.125rem)] leading-relaxed text-[#A7B8CC]">
                          {slide.text}
                        </p>
                        <span className="mt-[clamp(1rem,3vh,1.75rem)] inline-flex items-center gap-2 text-[15px] font-medium text-[#00D9FF]">
                          {slide.cta}
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mobile, short screens and reduced motion: simple list */
        <div className={`${CONTAINER} py-16 lg:py-24`}>
          <Reveal>{header}</Reveal>
          <ul className="mt-10 border-t border-white/10">
            {SLIDES.map((slide, i) => (
              <li key={slide.key} className="border-b border-white/10">
                <Reveal delay={i * 50}>
                  <Link href={slide.href} className="group block py-7">
                    <span className="text-xs font-medium text-[#78EEFF]">
                      {slide.eyebrow}
                    </span>
                    <span className="mt-2 flex items-center justify-between gap-4">
                      <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-[#F7FAFF]">
                        {slide.title}
                      </h3>
                      <ArrowRight className="h-5 w-5 shrink-0 text-[#00D9FF]" aria-hidden="true" />
                    </span>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#A7B8CC]">
                      {slide.text}
                    </p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}