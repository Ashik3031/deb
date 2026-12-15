import * as React from "react";

/**
 * Lightweight, crisp architectural portal + Dubai skyline visual for mobile screens,
 * reduced-motion preferences, and instant first paint prior to desktop 3D hydration.
 */
export function HeroStaticBackdrop({ brighten = 0 }: { brighten?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Atmospheric horizon gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(62% 52% at 50% 48%, rgba(0,217,255,0.22) 0%, rgba(22,139,255,0.12) 40%, rgba(2,11,28,0.96) 78%)",
          opacity: 0.85 + brighten * 0.15,
        }}
      />

      <svg
        viewBox="0 0 1200 760"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-90"
      >
        <defs>
          <radialGradient id="portalGlow" cx="50%" cy="46%" r="36%">
            <stop offset="0%" stopColor="#78EEFF" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#00D9FF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#020B1C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pathGrad" x1="50%" y1="54%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#78EEFF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#00D9FF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#168BFF" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#78EEFF" />
            <stop offset="55%" stopColor="#00D9FF" />
            <stop offset="100%" stopColor="#168BFF" />
          </linearGradient>
        </defs>

        <rect width="1200" height="760" fill="url(#portalGlow)" />

        {/* Stylized Dubai skyline inside the portal horizon */}
        <g fill="#0A274A" stroke="#00D9FF" strokeOpacity="0.28" strokeWidth="1">
          <rect x="470" y="340" width="24" height="120" />
          <rect x="502" y="310" width="28" height="150" />
          <rect x="538" y="332" width="22" height="128" />
          {/* Central Burj-inspired spire */}
          <polygon points="600,205 604,265 612,340 622,460 578,460 588,340 596,265" fill="#0D3461" />
          <line x1="600" y1="185" x2="600" y2="210" stroke="#78EEFF" strokeWidth="2" />
          <rect x="634" y="324" width="24" height="136" />
          <rect x="666" y="302" width="30" height="158" />
          <rect x="704" y="346" width="24" height="114" />
        </g>

        {/* Illuminated architectural portal rings */}
        <circle
          cx="600"
          cy="355"
          r="192"
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth="3.5"
          strokeOpacity="0.88"
        />
        <circle
          cx="600"
          cy="355"
          r="218"
          fill="none"
          stroke="#168BFF"
          strokeWidth="1.5"
          strokeOpacity="0.45"
          strokeDasharray="12 10"
        />

        {/* Perspective glowing pathway */}
        <polygon points="562,458 638,458 845,760 355,760" fill="url(#pathGrad)" />
        <line x1="562" y1="458" x2="355" y2="760" stroke="#00D9FF" strokeWidth="2.2" strokeOpacity="0.8" />
        <line x1="638" y1="458" x2="845" y2="760" stroke="#00D9FF" strokeWidth="2.2" strokeOpacity="0.8" />

        {/* Human silhouette moving toward illuminated horizon */}
        <g fill="#030D20" stroke="#00D9FF" strokeOpacity="0.5" strokeWidth="1.2">
          <circle cx="600" cy="512" r="10" />
          <path d="M589 528c0-4 5-6 11-6s11 2 11 6l3 34h-28l3-34Z" />
          <path d="M593 562l-6 44h8l5-34 6 34h8l-7-44Z" />
        </g>
      </svg>
    </div>
  );
}
