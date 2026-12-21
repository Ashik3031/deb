"use client";

import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type ElementType,
    type ReactNode,
} from "react";

function prefersReducedMotion() {
    return (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

/** Flips to true once the element scrolls into view (fires once). */
function useInView<T extends Element>(threshold = 0.2) {
    const ref = useRef<T>(null);
    const [seen, setSeen] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
            setSeen(true);
            return;
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setSeen(true);
                    io.disconnect();
                }
            },
            { threshold, rootMargin: "0px 0px -8% 0px" },
        );
        io.observe(el);
        return () => io.disconnect();
    }, [threshold]);

    return [ref, seen] as const;
}

type RevealProps = {
    as?: ElementType;
    from?: "up" | "left" | "right";
    delay?: number;
    className?: string;
    style?: CSSProperties;
    children: ReactNode;
};

const HIDDEN: Record<NonNullable<RevealProps["from"]>, string> = {
    up: "translate-y-12",
    left: "-translate-x-12",
    right: "translate-x-12",
};

/** Fade + slide + un-blur + slight scale when scrolled into view. */
export function Reveal({
    as,
    from = "up",
    delay = 0,
    className = "",
    style,
    children,
}: RevealProps) {
    const Tag = (as ?? "div") as ElementType;
    const [ref, seen] = useInView<HTMLElement>();

    return (
        <Tag
            ref={ref}
            className={`transition-all duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${seen
                    ? "translate-x-0 translate-y-0 scale-100 opacity-100 blur-0"
                    : `${HIDDEN[from]} scale-[0.97] opacity-0 blur-[6px]`
                } ${className}`}
            style={{ transitionDelay: `${delay}ms`, ...style }}
        >
            {children}
        </Tag>
    );
}

/** Counts from 0 up to `to` when scrolled into view. */
export function CountUp({
    to,
    suffix = "%",
    duration = 1400,
    delay = 0,
}: {
    to: number;
    suffix?: string;
    duration?: number;
    delay?: number;
}) {
    const [ref, seen] = useInView<HTMLSpanElement>(0.3);
    const [n, setN] = useState(0);

    useEffect(() => {
        if (!seen) return;
        if (prefersReducedMotion()) {
            setN(to);
            return;
        }
        let raf = 0;
        const t0 = performance.now() + delay;
        const tick = (now: number) => {
            const p = Math.min(Math.max((now - t0) / duration, 0), 1);
            setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); // ease-out cubic
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [seen, to, duration, delay]);

    return (
        <span ref={ref} className="tabular-nums">
            {n}
            {suffix}
        </span>
    );
}

/** Progress track whose bar fills to `pct` when scrolled into view. */
export function Meter({
    pct,
    delay = 0,
    trackClassName = "",
    barClassName = "",
}: {
    pct: number;
    delay?: number;
    trackClassName?: string;
    barClassName?: string;
}) {
    const [ref, seen] = useInView<HTMLDivElement>(0.3);

    return (
        <div ref={ref} className={trackClassName} role="presentation">
            <div
                className={`${barClassName} transition-[width] duration-[1400ms] ease-out motion-reduce:transition-none`}
                style={{
                    width: seen ? `${pct}%` : "0%",
                    transitionDelay: `${delay}ms`,
                }}
            />
        </div>
    );
}

type RevealWordsProps = {
    as?: ElementType;
    text: string;
    delay?: number;
    stagger?: number;
    accentFrom?: number;
    accentClassName?: string;
    className?: string;
};

/** Reveals text word-by-word with stagger when scrolled into view. */
export function RevealWords({
    as,
    text,
    delay = 0,
    stagger = 70,
    accentFrom,
    accentClassName = "",
    className = "",
}: RevealWordsProps) {
    const Tag = (as ?? "h2") as ElementType;
    const [ref, seen] = useInView<HTMLElement>();
    const words = text.trim().split(/\s+/);

    return (
        <Tag ref={ref} className={className}>
            {words.map((word, idx) => {
                const isAccented = accentFrom !== undefined && idx >= accentFrom;
                return (
                    <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
                        <span
                            className={`inline-block transition-all duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${
                                seen
                                    ? "translate-y-0 opacity-100 blur-0"
                                    : "translate-y-full opacity-0 blur-[4px]"
                            } ${isAccented ? accentClassName : ""}`}
                            style={{ transitionDelay: `${delay + idx * stagger}ms` }}
                        >
                            {word}
                        </span>
                        {idx < words.length - 1 ? "\u00A0" : ""}
                    </span>
                );
            })}
        </Tag>
    );
}