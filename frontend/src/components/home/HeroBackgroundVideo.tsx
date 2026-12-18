"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface HeroBackgroundVideoProps {
  /** Desktop 16:9 video asset path */
  desktopSrc?: string;
  /** Mobile-optimized video asset path derived from IMG_6257.MP4 */
  mobileSrc?: string;
  /** Exact first-frame poster & reduced-motion fallback image */
  poster?: string;
  /** User-controlled pause state (WCAG 2.2.2) */
  paused: boolean;
  /** Optional className for container */
  className?: string;
  /** Optional className for media fit/positioning */
  mediaClassName?: string;
}

/**
 * Dedicated HTML5 background video component for the DebZero hero using IMG_6257.MP4.
 * - Uses full 4K IMG_6257.MP4 on desktop and a lightweight 720p encode on mobile
 * - Respects prefers-reduced-motion with an exact frame-0 static poster fallback
 * - Pauses automatically when scrolled out of the viewport to conserve GPU & battery
 */
export function HeroBackgroundVideo({
  desktopSrc = "/videos/IMG_6257.MP4",
  mobileSrc = "/videos/img-6257-mobile.mp4",
  poster = "/videos/img-6257-poster.jpg",
  paused,
  className,
  mediaClassName,
}: HeroBackgroundVideoProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isDesktop, setIsDesktop] = React.useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(true);
  const [videoReady, setVideoReady] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const mqWidth = window.matchMedia("(min-width: 1024px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setIsDesktop(mqWidth.matches);
      setReducedMotion(mqMotion.matches);
    };
    update();

    mqWidth.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqWidth.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeSrc = isDesktop === false ? mobileSrc : desktopSrc;

  React.useEffect(() => {
    setVideoReady(false);
  }, [activeSrc]);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion || paused || !isVisible) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Poster remains cleanly visible if browser blocks autoplay
        });
      }
    }
  }, [reducedMotion, paused, isVisible, activeSrc]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative h-full w-full overflow-hidden bg-[#020B1C]",
        className
      )}
    >
      {/* Exact frame-0 poster layer (instant LCP & reduced-motion fallback; hides cleanly once video is playing) */}
      <img
        src={poster}
        alt=""
        fetchPriority="high"
        decoding="async"
        className={cn(
          "h-full w-full object-cover object-center transition-opacity duration-500",
          videoReady && !reducedMotion ? "opacity-0" : "opacity-100",
          mediaClassName
        )}
      />

      {/* HTML5 looping background video */}
      {!reducedMotion && isDesktop !== null && (
        <video
          ref={videoRef}
          key={activeSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          onLoadedData={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ease-out",
            videoReady ? "opacity-100" : "opacity-0",
            mediaClassName
          )}
        >
          <source src={activeSrc} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
