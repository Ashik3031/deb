"use client";

import * as React from "react";
import Link from "next/link";
import { BTN_GHOST, FloatCard, HAIR } from "./sectionPrimitives";

export type StrategyStage = {
    key: string;
    number: string;
    title: string;
    description: string;
};

/**
 * Drop your own photos here, keyed by stage.key, e.g.
 * { discovery: "/images/strategy-1.jpg" }
 * Stages without a photo get the generated gradient visual.
 */
const STAGE_IMAGES: Record<string, string> = {};

/** Must match the `top-28` class on the sticky wrapper (7rem = 112px). */
const STICKY_TOP = 112;

/** Holds each slide for a moment, then glides to the next. */
function dwell(p: number) {
    const i = Math.floor(p);
    const f = p - i;
    const t = Math.min(Math.max((f - 0.3) / 0.4, 0), 1);
    return i + t * t * (3 - 2 * t);
}

const GRID_LINES =
    "linear-gradient(rgba(100,190,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(100,190,255,0.10) 1px, transparent 1px)";

/** Layers 1..n-1 start fully below the card and rise over the previous one. */
const startTransform = (i: number) =>
    i === 0 ? undefined : "translate3d(0, 100%, 0)";

function StageVisual({ stage }: { stage: StrategyStage }) {
    const image = STAGE_IMAGES[stage.key];

    return (
        <div
            className={`relative h-full w-full overflow-hidden rounded-[20px] border ${HAIR}`}
            style={{
                backgroundImage:
                    "radial-gradient(80% 70% at 70% 15%, rgba(22,139,255,0.35), transparent 70%), radial-gradient(60% 50% at 10% 100%, rgba(0,217,255,0.18), transparent 70%), linear-gradient(160deg, #0B2D5C 0%, #07162D 55%, #020B1C 100%)",
            }}
        >
            {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                />
            ) : (
                <>
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-70"
                        style={{
                            backgroundImage: GRID_LINES,
                            backgroundSize: "44px 44px",
                            WebkitMaskImage:
                                "radial-gradient(70% 70% at 60% 40%, black, transparent 80%)",
                            maskImage:
                                "radial-gradient(70% 70% at 60% 40%, black, transparent 80%)",
                        }}
                    />
                    <svg
                        viewBox="0 0 200 200"
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 h-[125%] w-auto -translate-x-1/2 -translate-y-1/2"
                    >
                        {[40, 64, 88, 112].map((r) => (
                            <circle
                                key={r}
                                cx="100"
                                cy="100"
                                r={r}
                                fill="none"
                                stroke="#64BEFF"
                                strokeOpacity="0.14"
                            />
                        ))}
                        <circle
                            cx="100"
                            cy="100"
                            r="64"
                            fill="none"
                            stroke="#00D9FF"
                            strokeOpacity="0.5"
                            strokeDasharray="3 7"
                        />
                        <circle cx="100" cy="36" r="3.5" fill="#00D9FF" />
                    </svg>
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-8 -right-2 select-none font-display text-[clamp(10rem,22vw,16rem)] font-medium leading-none tracking-[-0.06em] text-[#78EEFF]/10"
                    >
                        {stage.number}
                    </span>
                </>
            )}
        </div>
    );
}

export function StrategyScroll({
    stages,
    ctaHref = "/how-it-works",
    ctaLabel = "View the full process",
}: {
    stages: StrategyStage[];
    ctaHref?: string;
    ctaLabel?: string;
}) {
    const n = stages.length;
    const outerRef = React.useRef<HTMLDivElement>(null);
    const stickyRef = React.useRef<HTMLDivElement>(null);
    const leftLayers = React.useRef<(HTMLDivElement | null)[]>([]);
    const rightLayers = React.useRef<(HTMLDivElement | null)[]>([]);
    const [active, setActive] = React.useState(0);

    React.useEffect(() => {
        const outer = outerRef.current;
        const sticky = stickyRef.current;
        if (!outer || !sticky || n < 2) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let target = 0;
        let current = 0;
        let raf = 0;
        let running = false;
        let activeIdx = 0;

        const apply = () => {
            // Layer i rises from the bottom over layer i-1, which stays put.
            for (let i = 1; i < n; i++) {
                const off = Math.min(Math.max(i - current, 0), 1);
                const t = `translate3d(0, ${off * 100}%, 0)`;
                const l = leftLayers.current[i];
                const r = rightLayers.current[i];
                if (l) l.style.transform = t;
                if (r) r.style.transform = t;
            }
            const idx = Math.round(current);
            if (idx !== activeIdx) {
                activeIdx = idx;
                setActive(idx);
            }
        };

        const tick = () => {
            current += (target - current) * (reduce ? 1 : 0.14);
            if (Math.abs(target - current) < 0.0005) current = target;
            apply();
            if (current !== target) {
                raf = requestAnimationFrame(tick);
            } else {
                running = false;
            }
        };

        const measure = () => {
            const rect = outer.getBoundingClientRect();
            const dist = Math.max(rect.height - sticky.offsetHeight, 1);
            const progress = Math.min(
                Math.max((STICKY_TOP - rect.top) / dist, 0),
                1,
            );
            target = dwell(progress * (n - 1));
            if (!running) {
                running = true;
                raf = requestAnimationFrame(tick);
            }
        };

        measure();
        window.addEventListener("scroll", measure, { passive: true });
        window.addEventListener("resize", measure);
        return () => {
            window.removeEventListener("scroll", measure);
            window.removeEventListener("resize", measure);
            cancelAnimationFrame(raf);
        };
    }, [n]);

    return (
        <div
            ref={outerRef}
            style={{ height: `${100 + (n - 1) * 60}svh` }}
            className="mt-10"
        >
            <div ref={stickyRef} className="sticky top-28">
                <div
                    className={`relative flex h-[min(42rem,calc(100svh-8rem))] flex-col overflow-hidden rounded-[32px] border ${HAIR} bg-[#051226] p-4 shadow-[inset_0_1px_0_rgba(247,250,255,0.08)] sm:p-5 lg:grid lg:h-[34rem] lg:grid-cols-12 lg:gap-6`}
                >
                    {/* Left: text layers, each one rises over the previous */}
                    <div className="relative h-[16rem] shrink-0 overflow-hidden lg:col-span-5 lg:h-auto">
                        {stages.map((stage, i) => (
                            <div
                                key={stage.key}
                                ref={(el) => {
                                    leftLayers.current[i] = el;
                                }}
                                className="absolute inset-0 flex flex-col justify-center bg-[#051226] px-3 will-change-transform sm:px-6 lg:pl-10 lg:pr-2"
                                style={{ zIndex: i + 1, transform: startTransform(i) }}
                            >
                                <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-[#78EEFF]">
                                    Stage {stage.number}
                                </p>
                                <h3 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#F7FAFF]">
                                    {stage.title}
                                </h3>
                                <p className="mt-3 line-clamp-3 max-w-sm text-[15px] leading-relaxed text-[#A7B8CC] lg:line-clamp-none">
                                    {stage.description}
                                </p>
                                <Link
                                    href={ctaHref}
                                    tabIndex={i === active ? 0 : -1}
                                    className={`${BTN_GHOST} mt-6 w-fit`}
                                >
                                    {ctaLabel}
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* Right: visual layers + floating widget */}
                    <div className="relative mt-5 min-h-0 flex-1 lg:col-span-7 lg:mt-0">
                        {/* Window starts at the card's top edge; each layer's top padding
                leaves the gap between the cut-off card and the incoming one */}
                        <div className="absolute inset-x-0 -top-5 bottom-0 overflow-hidden">
                            {stages.map((stage, i) => (
                                <div
                                    key={stage.key}
                                    ref={(el) => {
                                        rightLayers.current[i] = el;
                                    }}
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-[#051226] pt-5 will-change-transform"
                                    style={{ zIndex: i + 1, transform: startTransform(i) }}
                                >
                                    <StageVisual stage={stage} />
                                </div>
                            ))}
                        </div>

                        {/* Widget overlapping the visual's bottom-left edge */}
                        <div className="pointer-events-none absolute -left-2 bottom-6 z-[20] h-[5.5rem] w-[16rem] lg:-left-14">
                            {stages.map((stage, i) => (
                                <div
                                    key={stage.key}
                                    aria-hidden={i !== active}
                                    className={`absolute inset-x-0 bottom-0 transition-all duration-500 ease-out motion-reduce:transition-none ${i === active
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-4 opacity-0"
                                        }`}
                                >
                                    <FloatCard className="px-5 py-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]">
                                        <span className="block text-xs text-[#5B6B80]">
                                            Stage {stage.number} of {String(n).padStart(2, "0")}
                                        </span>
                                        <span className="mt-0.5 block truncate text-[15px] font-medium">
                                            {stage.title}
                                        </span>
                                        <span
                                            className="mt-3 flex items-center gap-1.5"
                                            aria-hidden="true"
                                        >
                                            {stages.map((s, d) => (
                                                <span
                                                    key={s.key}
                                                    className={`h-1.5 rounded-full transition-all duration-500 ${d <= i
                                                        ? "w-5 bg-[#168BFF]"
                                                        : "w-1.5 bg-[#07162D]/15"
                                                        }`}
                                                />
                                            ))}
                                        </span>
                                    </FloatCard>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}