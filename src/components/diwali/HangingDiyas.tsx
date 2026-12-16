"use client";

import React from "react";
import Diya from "./Diya";

interface HangingDiyasProps {
  className?: string;
  isCompact?: boolean;
}

export default function HangingDiyas({
  className = "",
  isCompact = false,
}: HangingDiyasProps) {
  // Desktop items spaced across the header
  const desktopDiyas = [
    { left: "4%", chainLength: 55, sway: "left", delay: "0s", size: "sm" as const },
    { left: "14%", chainLength: 35, sway: "right", delay: "0.8s", size: "xs" as const },
    { left: "26%", chainLength: 60, sway: "left", delay: "1.4s", size: "sm" as const },
    { left: "38%", chainLength: 40, sway: "right", delay: "0.4s", size: "xs" as const },
    { left: "50%", chainLength: 65, sway: "left", delay: "1.8s", size: "sm" as const },
    { left: "62%", chainLength: 42, sway: "right", delay: "1.1s", size: "xs" as const },
    { left: "74%", chainLength: 58, sway: "left", delay: "0.6s", size: "sm" as const },
    { left: "86%", chainLength: 38, sway: "right", delay: "1.5s", size: "xs" as const },
    { left: "96%", chainLength: 52, sway: "left", delay: "0.2s", size: "sm" as const },
  ];

  // Mobile items: subtle corner accents
  const mobileDiyas = [
    { left: "6%", chainLength: 38, sway: "left", delay: "0s", size: "xs" as const },
    { left: "94%", chainLength: 38, sway: "right", delay: "0.7s", size: "xs" as const },
  ];

  return (
    <div
      className={`absolute inset-x-0 bottom-0 pointer-events-none select-none z-10 ${className}`}
      aria-hidden="true"
    >
      {/* Golden Festive Toran Garland Arch / Draped String */}
      <svg
        className="w-full h-4 sm:h-5 text-[var(--brand-gold-1)]/40 overflow-visible"
        preserveAspectRatio="none"
        viewBox="0 0 1200 20"
        fill="none"
      >
        <path
          d="M 0 0 Q 75 14, 150 0 Q 225 14, 300 0 Q 375 14, 450 0 Q 525 14, 600 0 Q 675 14, 750 0 Q 825 14, 900 0 Q 975 14, 1050 0 Q 1125 14, 1200 0"
          stroke="url(#toran-gold-grad)"
          strokeWidth="1.2"
          strokeDasharray="4 2"
          fill="none"
        />
        <defs>
          <linearGradient id="toran-gold-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#efcb4d" stopOpacity="0.3" />
            <stop offset="25%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#efcb4d" stopOpacity="0.5" />
            <stop offset="75%" stopColor="#fef08a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#efcb4d" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      {/* Desktop Hanging Diyas */}
      <div className="hidden sm:block">
        {desktopDiyas.map((item, idx) => (
          <div
            key={`desktop-diya-${idx}`}
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
            style={{
              left: item.left,
              animationDelay: item.delay,
            }}
          >
            <div
              className={`flex flex-col items-center origin-top ${
                item.sway === "left"
                  ? "animate-diya-sway-left"
                  : "animate-diya-sway-right"
              }`}
              style={{ animationDelay: item.delay }}
            >
              {/* Golden Chain with beads */}
              <svg
                width="6"
                height={item.chainLength}
                viewBox={`0 0 6 ${item.chainLength}`}
                fill="none"
                className="overflow-visible"
              >
                {/* Thin golden cord */}
                <line
                  x1="3"
                  y1="0"
                  x2="3"
                  y2={item.chainLength}
                  stroke="#efcb4d"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                {/* Golden beads/rings along chain */}
                {Array.from({ length: Math.floor(item.chainLength / 12) }).map(
                  (_, bIdx) => (
                    <circle
                      key={bIdx}
                      cx="3"
                      cy={(bIdx + 1) * 11}
                      r="1.6"
                      fill="#fef08a"
                      stroke="#d97706"
                      strokeWidth="0.6"
                    />
                  )
                )}
                {/* Little Bell / Cap at end of chain */}
                <path
                  d={`M 1 ${item.chainLength - 2} Q 3 ${item.chainLength - 5} 5 ${item.chainLength - 2} L 5 ${item.chainLength} L 1 ${item.chainLength} Z`}
                  fill="#efcb4d"
                  stroke="#b45309"
                  strokeWidth="0.5"
                />
              </svg>

              {/* Hanging Diya */}
              <div className="-mt-1">
                <Diya
                  size={item.size}
                  variant="brass"
                  withGlow={true}
                  animated={true}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Hanging Diyas (subtle, non-obtrusive) */}
      <div className="block sm:hidden">
        {mobileDiyas.map((item, idx) => (
          <div
            key={`mobile-diya-${idx}`}
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
            style={{ left: item.left }}
          >
            <div
              className={`flex flex-col items-center origin-top ${
                item.sway === "left"
                  ? "animate-diya-sway-left"
                  : "animate-diya-sway-right"
              }`}
              style={{ animationDelay: item.delay }}
            >
              <svg
                width="4"
                height={item.chainLength}
                viewBox={`0 0 4 ${item.chainLength}`}
                fill="none"
              >
                <line
                  x1="2"
                  y1="0"
                  x2="2"
                  y2={item.chainLength}
                  stroke="#efcb4d"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle cx="2" cy="12" r="1.3" fill="#fef08a" />
                <circle cx="2" cy="24" r="1.3" fill="#fef08a" />
              </svg>
              <div className="-mt-1">
                <Diya
                  size={item.size}
                  variant="brass"
                  withGlow={true}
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

