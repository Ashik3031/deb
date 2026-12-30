"use client";

import * as React from "react";

// Preserved editorial background photo & stacking glass cards from existing website
const PHOTO =
  "https://images.unsplash.com/photo-1758686254493-d73c9c2a3049?auto=format&fit=crop&w=2000&q=75";

// Sample examples — each card carries a visible Sample badge
const ITEMS = [
  {
    title: "Sample headline one",
    text: "Placeholder for a real client’s words about how clear the process felt from the first assessment.",
    name: "Client A.",
    color: "#BFFFC0",
  },
  {
    title: "Sample headline two",
    text: "Placeholder for a short comment about the support team.",
    name: "Client B.",
    color: "#BFD4FF",
  },
  {
    title: "Sample headline three",
    text: "Placeholder for a longer story about organising several cards and loans into one view, and knowing what each next step would be.",
    name: "Client C.",
    color: "#F6FFB8",
  },
  {
    title: "Sample headline four",
    text: "Placeholder for a comment about privacy and being treated with respect.",
    name: "Client D.",
    color: "#FFBDEB",
  },
];

const GAP = 12;
const PEEK = 16;
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);

export function TestimonialsScroll() {
  const section = React.useRef<HTMLElement>(null);
  const photo = React.useRef<HTMLImageElement>(null);
  const track = React.useRef<HTMLDivElement>(null);
  const list = React.useRef<HTMLUListElement>(null);
  const cards = React.useRef<(HTMLLIElement | null)[]>([]);
  const [animate, setAnimate] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimate(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (!animate) return;
    let raf = 0;

    const paint = () => {
      raf = 0;
      const el = section.current;
      if (!el || !track.current || !list.current) return;
      const vh = window.innerHeight;
      const p = clamp(-el.getBoundingClientRect().top / (el.offsetHeight - vh));
      const t = clamp(p / 0.9) * (ITEMS.length - 1);

      let y = 0;
      let bottom = 0;
      let prevHeight = 0;
      let depth = 0;

      cards.current.forEach((card, i) => {
        if (!card) return;
        const h = card.offsetHeight;
        const open = i === 0 ? 1 : clamp(t - (i - 1));
        if (i > 0) {
          const stacked = y + prevHeight - h + PEEK;
          const spread = y + prevHeight + GAP;
          y = stacked + (spread - stacked) * open;
        }
        depth += 1 - open;
        card.style.transform = `translateY(${y}px) scale(${1 - Math.min(depth, 3) * 0.05})`;
        card.style.opacity = String(clamp(3 - depth));
        bottom = Math.max(bottom, y + h);
        prevHeight = h;
      });

      const shift = Math.max(0, list.current.offsetTop + bottom - vh * 0.92);
      track.current.style.transform = `translateY(${-shift}px)`;
      if (photo.current) photo.current.style.objectPosition = `50% ${p * 100}%`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      cards.current.forEach((c) => c?.removeAttribute("style"));
      track.current?.removeAttribute("style");
    };
  }, [animate]);

  return (
    <section
      ref={section}
      aria-labelledby="testimonials-title"
      className={`relative ${animate ? "h-[240vh]" : ""}`}
    >
      <div
        className={`overflow-clip ${animate ? "sticky top-0 h-screen" : "relative py-20"
          }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={photo}
          src={PHOTO}
          alt=""
          className="absolute inset-0 h-full w-full scale-105 object-cover object-top"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#020B1C]/50" />

        <div ref={track} className="relative px-4">
          <h2
            id="testimonials-title"
            className={`text-center font-display text-[clamp(2.25rem,5.5vw,5.25rem)] font-medium leading-[1.05] tracking-[-0.045em] text-[#F7FAFF] ${animate ? "pt-[12vh]" : ""
              }`}
          >
            Hear it from our clients
          </h2>

          <ul
            ref={list}
            className={`relative mx-auto w-full max-w-[26rem] ${animate ? "mt-[10vh]" : "mt-10 space-y-3"
              }`}
          >
            {ITEMS.map((item, i) => (
              <li
                key={item.name}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                style={{ zIndex: ITEMS.length - i }}
                className={`${animate
                    ? "absolute inset-x-0 top-0 origin-bottom will-change-transform"
                    : "relative"
                  } rounded-[22px] border border-white/12 bg-[#07162D]/65 p-5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-2xl`}
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#A78BFA]/50 bg-[#8B5CF6]/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E9D5FF]">
                    Sample
                  </span>
                  <span className="text-[11px] text-[#A7B8CC]">
                    Illustrative example
                  </span>
                </div>
                <h3 className="text-lg font-medium text-[#F7FAFF]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[16px] leading-relaxed text-[#D2E2F5]">
                  {item.text}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-full font-medium text-[#07162D]"
                    style={{ background: item.color }}
                  >
                    {item.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span className="font-medium text-[#F7FAFF]">
                    {item.name}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}