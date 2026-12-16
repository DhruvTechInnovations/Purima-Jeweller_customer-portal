"use client";

import React from "react";

interface SankranthiSunEmblemProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeMap = {
  sm: "w-10 h-10",
  md: "w-14 h-14",
  lg: "w-20 h-20",
  xl: "w-28 h-28",
};

export default function SankranthiSunEmblem({
  className = "",
  size = "lg",
}: SankranthiSunEmblemProps) {
  const sizeClass = sizeMap[size] || sizeMap.lg;
  const idPrefix = React.useId().replace(/:/g, "");

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      {/* Radiant Golden Solar Halo */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none animate-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(253, 224, 71, 0.55) 0%, rgba(245, 158, 11, 0.25) 50%, transparent 82%)",
          filter: "blur(6px)",
          transform: "scale(1.25)",
        }}
      />

      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-md"
      >
        <defs>
          <radialGradient id={`${idPrefix}-sun-core`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#fef08a" />
            <stop offset="75%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </radialGradient>
        </defs>

        {/* Outer Alternating Rays */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30;
          const isMajor = i % 2 === 0;
          return (
            <g key={i} transform={`rotate(${angle} 40 40)`}>
              <polygon
                points={isMajor ? "40,4 44,18 36,18" : "40,9 43,19 37,19"}
                fill={isMajor ? "#fde047" : "#f59e0b"}
                opacity={isMajor ? "0.95" : "0.8"}
              />
            </g>
          );
        })}

        {/* Ornate Ring */}
        <circle
          cx="40"
          cy="40"
          r="21"
          fill={`url(#${idPrefix}-sun-core)`}
          stroke="#68182E"
          strokeWidth="1.5"
        />
        <circle
          cx="40"
          cy="40"
          r="16.5"
          fill="none"
          stroke="#fef08a"
          strokeWidth="0.9"
          strokeDasharray="2 2"
        />

        {/* Central New Year Starburst / Kumkum Bindu */}
        <path
          d="M 40 28 L 42.5 37.5 L 52 40 L 42.5 42.5 L 40 52 L 37.5 42.5 L 28 40 L 37.5 37.5 Z"
          fill="#68182E"
          opacity="0.9"
        />
        <circle cx="40" cy="40" r="3.2" fill="#fef08a" />
      </svg>
    </div>
  );
}
