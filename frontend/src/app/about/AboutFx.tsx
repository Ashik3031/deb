"use client";

import * as React from "react";
import { Eye, HeartHandshake, Scale, ShieldCheck } from "lucide-react";

/* All photos are free to use under the Unsplash License.
   Swap any `image` for your own URL or a local path like "/images/x.jpg". */
const unsplash = (id: string) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`;

const PRINCIPLES = [
    {
        icon: ShieldCheck,
        title: "Confidentiality Without Compromise",
        text: "Every customer profile, message, and advisory assessment is handled discreetly through encrypted sessions and strict internal access boundaries.",
        image: unsplash("1775163024488-e88e4a71179f"), // Olena Kholina
    },
    {
        icon: Eye,
        title: "Clarity Over Complexity",
        text: "Financial commitments become overwhelming when information is fragmented. We organize every obligation into a calm, legible structure.",
        image: unsplash("1713461983836-de0a45009424"), // Jakub Żerdzicki
    },
    {
        icon: Scale,
        title: "Honest Expectations",
        text: "We never promise guaranteed discounts, instant bank approvals, or unrealistic shortcuts. Our advisory is grounded in transparent UAE realities.",
        image: unsplash("1549923746-c502d488b3ea"), // Sebastian Herrmann
    },
    {
        icon: HeartHandshake,
        title: "Human-Centered Support",
        text: "Behind every balance is a person, a career, and a family. We replace shame and fear-based messaging with steady, respectful guidance.",
        image: unsplash("1758686254493-d73c9c2a3049"), // Vitaly Gariev
    },
];

/* ---------- Expanding principles (hover / focus / tap) ---------- */

export function PrinciplesAccordion() {
    const [active, setActive] = React.useState(0);

    return (
        <div className="flex flex-col gap-3 lg:h-[32rem] lg:flex-row">
            {PRINCIPLES.map((p, i) => {
                const Icon = p.icon;
                const isActive = active === i;
                return (
                    <article
                        key={p.title}
                        tabIndex={0}
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                        aria-label={p.title}
                        className={`group relative h-[24rem] cursor-pointer overflow-hidden rounded-[28px] border border-[#64BEFF]/15 bg-[#07162D] outline-none transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)] focus-visible:ring-2 focus-visible:ring-[#78EEFF] motion-reduce:transition-none lg:h-auto ${isActive ? "lg:flex-[4]" : "lg:flex-[1]"
                            }`}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={p.image}
                            alt=""
                            loading="lazy"
                            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out motion-reduce:transition-none ${isActive ? "scale-100" : "lg:scale-110"
                                }`}
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#020B1C] via-[#020B1C]/60 to-[#020B1C]/25"
                        />
                        <div
                            aria-hidden="true"
                            className={`absolute inset-0 bg-[#020B1C] transition-opacity duration-700 motion-reduce:transition-none ${isActive ? "opacity-0" : "opacity-0 lg:opacity-50"
                                }`}
                        />

                        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-7">
                            <div className="flex items-start justify-between">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#64BEFF]/30 bg-[#07162D]/60 text-[#78EEFF] backdrop-blur-md">
                                    <Icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <span className="font-display text-sm tracking-[0.18em] text-[#D2E2F5]">
                                    0{i + 1}
                                </span>
                            </div>

                            <div className="relative">
                                {/* vertical label while collapsed (desktop) */}
                                <span
                                    aria-hidden="true"
                                    className={`absolute bottom-0 left-0 hidden origin-bottom-left whitespace-nowrap font-display text-lg font-medium tracking-[-0.02em] text-[#F7FAFF] transition-opacity duration-500 [writing-mode:vertical-rl] rotate-180 lg:block ${isActive ? "opacity-0" : "opacity-100"
                                        }`}
                                >
                                    {p.title}
                                </span>

                                <div
                                    className={`transition-all duration-500 motion-reduce:transition-none lg:w-[26rem] ${isActive
                                            ? "translate-y-0 opacity-100 lg:delay-300"
                                            : "lg:pointer-events-none lg:translate-y-3 lg:opacity-0"
                                        }`}
                                >
                                    <h3 className="font-display text-[clamp(1.4rem,2vw,1.9rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F7FAFF]">
                                        {p.title}
                                    </h3>
                                    <p className="mt-3 text-[15px] leading-relaxed text-[#D2E2F5]">
                                        {p.text}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

/* ---------- Statement that fills in word by word as you scroll ---------- */

export function ScrollFillText({
    text,
    className = "",
}: {
    text: string;
    className?: string;
}) {
    const ref = React.useRef<HTMLParagraphElement>(null);
    const words = React.useMemo(() => text.split(" "), [text]);
    const spans = React.useRef<(HTMLSpanElement | null)[]>([]);

    React.useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const n = words.length;
        let raf = 0;

        const paint = () => {
            raf = 0;
            if (reduce) {
                spans.current.forEach((s) => s && (s.style.opacity = "1"));
                return;
            }
            const r = el.getBoundingClientRect();
            const vh = window.innerHeight;
            const p = Math.min(
                Math.max((vh * 0.8 - r.top) / (r.height + vh * 0.25), 0),
                1,
            );
            spans.current.forEach((s, i) => {
                if (!s) return;
                const o = Math.min(Math.max(p * n * 1.15 - i, 0), 1);
                s.style.opacity = String(0.18 + 0.82 * o);
            });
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
        };
    }, [words]);

    return (
        <p ref={ref} className={className} aria-label={text}>
            {words.map((w, i) => (
                <React.Fragment key={`${w}-${i}`}>
                    <span
                        aria-hidden="true"
                        ref={(el) => {
                            spans.current[i] = el;
                        }}
                        className="transition-opacity duration-200"
                        style={{ opacity: 0.25 }}
                    >
                        {w}
                    </span>
                    {i < words.length - 1 ? " " : null}
                </React.Fragment>
            ))}
        </p>
    );
}