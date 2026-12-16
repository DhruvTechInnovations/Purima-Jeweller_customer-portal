"use client";

import React from "react";
import SankranthiKite from "./SankranthiKite";

interface NewYearSankranthiBuntingProps {
  className?: string;
}

export default function NewYearSankranthiBunting({
  className = "",
}: NewYearSankranthiBuntingProps) {
  // Staggered hanging elements on desktop: alternating Sankranthi Kites & New Year Starbursts
  const desktopDrops = [
    { left: "5%", type: "kite" as const, variant: "crimson" as const, chain: 36, sway: "left" },
    { left: "15%", type: "star" as const, chain: 28, sway: "right" },
    { left: "27%", type: "kite" as const, variant: "gold" as const, chain: 42, sway: "left" },
    { left: "39%", type: "star" as const, chain: 30, sway: "right" },
    { left: "50%", type: "kite" as const, variant: "emerald" as const, chain: 46, sway: "left" },
    { left: "61%", type: "star" as const, chain: 30, sway: "right" },
    { left: "73%", type: "kite" as const, variant: "royal" as const, chain: 40, sway: "left" },
    { left: "85%", type: "star" as const, chain: 28, sway: "right" },
    { left: "95%", type: "kite" as const, variant: "crimson" as const, chain: 36, sway: "left" },
  ];

  // Mobile subtle corner kites
  const mobileDrops = [
    { left: "7%", variant: "crimson" as const, chain: 26, sway: "left" },
    { left: "93%", variant: "gold" as const, chain: 26, sway: "right" },
  ];

  return (
    <div
      className={`absolute inset-x-0 bottom-0 pointer-events-none select-none z-10 ${className}`}
      aria-hidden="true"
    >
      {/* Sankranthi Mango Leaf & Marigold Festoon String */}
      <svg
        className="w-full h-5 text-[var(--brand-gold-1)]/50 overflow-visible"
        preserveAspectRatio="none"
        viewBox="0 0 1200 24"
        fill="none"
      >
        <defs>
          <linearGradient id="sankranthi-toran-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#efcb4d" stopOpacity="0.4" />
            <stop offset="25%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="75%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#efcb4d" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Draped golden string */}
        <path
          d="M 0 0 Q 75 16, 150 0 Q 225 16, 300 0 Q 375 16, 450 0 Q 525 16, 600 0 Q 675 16, 750 0 Q 825 16, 900 0 Q 975 16, 1050 0 Q 1125 16, 1200 0"
          stroke="url(#sankranthi-toran-gold)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Fresh Mango Leaves & Marigold motifs along the curve */}
        {Array.from({ length: 8 }).map((_, i) => {
          const cx = i * 150 + 75;
          return (
            <g key={i}>
              <path
                d={`M ${cx - 4} 16 C ${cx - 7} 23, ${cx} 26, ${cx} 27 C ${cx} 26, ${cx + 7} 23, ${cx + 4} 16 Z`}
                fill="#15803d"
                opacity="0.9"
              />
              <circle cx={cx} cy={16} r="3" fill="#f97316" />
              <circle cx={cx} cy={16} r="1.5" fill="#fde047" />
            </g>
          );
        })}
      </svg>

      {/* Desktop Hanging Sankranthi Kites & New Year Starbursts */}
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
              {/* Golden Kite Thread */}
              <svg width="6" height={item.chain} viewBox={`0 0 6 ${item.chain}`} fill="none">
                <line
                  x1="3"
                  y1="0"
                  x2="3"
                  y2={item.chain}
                  stroke="#efcb4d"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                {Array.from({ length: Math.floor(item.chain / 14) }).map((_, bIdx) => (
                  <circle
                    key={bIdx}
                    cx="3"
                    cy={(bIdx + 1) * 12}
                    r="1.3"
                    fill="#fffbeb"
                    stroke="#d97706"
                    strokeWidth="0.5"
                  />
                ))}
              </svg>

              {item.type === "kite" ? (
                <div className="-mt-1">
                  <SankranthiKite size="xs" variant={item.variant} />
                </div>
              ) : (
                /* New Year Golden Starburst */
                <div className="-mt-1">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="overflow-visible drop-shadow-sm"
                  >
                    <path
                      d="M 9 1 L 11 7 L 17 9 L 11 11 L 9 17 L 7 11 L 1 9 L 7 7 Z"
                      fill="#fde047"
                      stroke="#b45309"
                      strokeWidth="0.8"
                    />
                    <circle cx="9" cy="9" r="2" fill="#68182E" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Subtle Corner Kites */}
      <div className="sm:hidden">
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
              <svg width="4" height={item.chain} viewBox={`0 0 4 ${item.chain}`} fill="none">
                <line
                  x1="2"
                  y1="0"
                  x2="2"
                  y2={item.chain}
                  stroke="#efcb4d"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
              </svg>
              <div className="-mt-1">
                <SankranthiKite size="xs" variant={item.variant} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
