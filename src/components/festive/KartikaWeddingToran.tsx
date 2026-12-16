"use client";

import React from "react";
import SacredDeepam from "./SacredDeepam";

interface KartikaWeddingToranProps {
  className?: string;
}

export default function KartikaWeddingToran({
  className = "",
}: KartikaWeddingToranProps) {
  // Staggered hanging elements on desktop
  const desktopDrops = [
    { left: "5%", type: "deepam" as const, chain: 44, sway: "left" },
    { left: "15%", type: "bell" as const, chain: 32, sway: "right" },
    { left: "27%", type: "deepam" as const, chain: 50, sway: "left" },
    { left: "39%", type: "bell" as const, chain: 36, sway: "right" },
    { left: "50%", type: "deepam" as const, chain: 56, sway: "left" },
    { left: "61%", type: "bell" as const, chain: 34, sway: "right" },
    { left: "73%", type: "deepam" as const, chain: 48, sway: "left" },
    { left: "85%", type: "bell" as const, chain: 32, sway: "right" },
    { left: "95%", type: "deepam" as const, chain: 42, sway: "left" },
  ];

  // Mobile subtle accents
  const mobileDrops = [
    { left: "7%", type: "deepam" as const, chain: 32, sway: "left" },
    { left: "93%", type: "deepam" as const, chain: 32, sway: "right" },
  ];

  return (
    <div
      className={`absolute inset-x-0 bottom-0 pointer-events-none select-none z-10 ${className}`}
      aria-hidden="true"
    >
      {/* Auspicious Scalloped Garland (Mango Leaves, Marigold & Pearls) */}
      <svg
        className="w-full h-5 text-[var(--brand-gold-1)]/50 overflow-visible"
        preserveAspectRatio="none"
        viewBox="0 0 1200 24"
        fill="none"
      >
        <defs>
          <linearGradient id="kalyana-toran-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#efcb4d" stopOpacity="0.4" />
            <stop offset="25%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="75%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#efcb4d" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Draped golden beaded string */}
        <path
          d="M 0 0 Q 75 16, 150 0 Q 225 16, 300 0 Q 375 16, 450 0 Q 525 16, 600 0 Q 675 16, 750 0 Q 825 16, 900 0 Q 975 16, 1050 0 Q 1125 16, 1200 0"
          stroke="url(#kalyana-toran-gold)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Marigold and Mango Leaf motifs along the curve */}
        {Array.from({ length: 9 }).map((_, i) => {
          const cx = i * 150 + 75;
          return (
            <g key={i}>
              {/* Fresh Mango Leaf Motif hanging at apex */}
              <path
                d={`M ${cx - 4} 16 C ${cx - 7} 23, ${cx} 26, ${cx} 27 C ${cx} 26, ${cx + 7} 23, ${cx + 4} 16 Z`}
                fill="#15803d"
                opacity="0.9"
              />
              {/* Marigold Flower dot */}
              <circle cx={cx} cy={16} r="3" fill="#f97316" />
              <circle cx={cx} cy={16} r="1.5" fill="#fde047" />
            </g>
          );
        })}
      </svg>

      {/* Desktop Hanging Temple Bells & Sacred Deepams */}
      <div className="hidden sm:block">
        {desktopDrops.map((item, idx) => (
          <div
            key={`drop-${idx}`}
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
            style={{ left: item.left }}
          >
            <div
              className={`flex flex-col items-center origin-top ${
                item.sway === "left"
                  ? "animate-diya-sway-left"
                  : "animate-diya-sway-right"
              }`}
            >
              {/* Golden chain with pearl beads */}
              <svg
                width="6"
                height={item.chain}
                viewBox={`0 0 6 ${item.chain}`}
                fill="none"
              >
                <line
                  x1="3"
                  y1="0"
                  x2="3"
                  y2={item.chain}
                  stroke="#efcb4d"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                {Array.from({ length: Math.floor(item.chain / 12) }).map(
                  (_, bIdx) => (
                    <circle
                      key={bIdx}
                      cx="3"
                      cy={(bIdx + 1) * 11}
                      r="1.4"
                      fill="#fffbeb"
                      stroke="#d97706"
                      strokeWidth="0.5"
                    />
                  )
                )}
              </svg>

              {/* Suspended Item: Deepam or Auspicious Temple Bell */}
              {item.type === "deepam" ? (
                <div className="-mt-1">
                  <SacredDeepam
                    size="xs"
                    withGlow={true}
                    withPetals={false}
                    animated={true}
                  />
                </div>
              ) : (
                /* Temple Brass Bell */
                <div className="-mt-1">
                  <svg
                    width="14"
                    height="16"
                    viewBox="0 0 16 18"
                    fill="none"
                    className="overflow-visible drop-shadow-sm"
                  >
                    <path
                      d="M 8 2 C 5 2, 4 6, 3 11 C 2 13, 1 14, 1 15 L 15 15 C 15 14, 14 13, 13 11 C 12 6, 11 2, 8 2 Z"
                      fill="#efcb4d"
                      stroke="#b45309"
                      strokeWidth="0.8"
                    />
                    <ellipse cx="8" cy="15" rx="7" ry="1.8" fill="#d97706" />
                    {/* Clapper / Bell Tongue */}
                    <circle cx="8" cy="16.5" r="1.5" fill="#fde047" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Subtle Corner Deepams */}
      <div className="block sm:hidden">
        {mobileDrops.map((item, idx) => (
          <div
            key={`mob-drop-${idx}`}
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
            style={{ left: item.left }}
          >
            <div
              className={`flex flex-col items-center origin-top ${
                item.sway === "left"
                  ? "animate-diya-sway-left"
                  : "animate-diya-sway-right"
              }`}
            >
              <svg width="4" height={item.chain} viewBox={`0 0 4 ${item.chain}`}>
                <line
                  x1="2"
                  y1="0"
                  x2="2"
                  y2={item.chain}
                  stroke="#efcb4d"
                  strokeWidth="1"
                />
              </svg>
              <div className="-mt-1">
                <SacredDeepam
                  size="xs"
                  withGlow={true}
                  withPetals={false}
                  animated={true}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
