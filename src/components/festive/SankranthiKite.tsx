"use client";

import React from "react";

interface SankranthiKiteProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg";
  variant?: "crimson" | "gold" | "emerald" | "royal";
}

const sizeMap = {
  xs: "w-5 h-7",
  sm: "w-8 h-10",
  md: "w-12 h-14",
  lg: "w-16 h-20",
};

const paletteMap = {
  crimson: {
    top: "#e11d48",
    bottom: "#f59e0b",
    tail: "#efcb4d",
    accent: "#fef08a",
  },
  gold: {
    top: "#f59e0b",
    bottom: "#68182E",
    tail: "#fef08a",
    accent: "#ffffff",
  },
  emerald: {
    top: "#059669",
    bottom: "#f97316",
    tail: "#fde047",
    accent: "#ffffff",
  },
  royal: {
    top: "#7c3aed",
    bottom: "#ec4899",
    tail: "#efcb4d",
    accent: "#fef08a",
  },
};

export default function SankranthiKite({
  className = "",
  size = "sm",
  variant = "crimson",
}: SankranthiKiteProps) {
  const sizeClass = sizeMap[size] || sizeMap.sm;
  const colors = paletteMap[variant] || paletteMap.crimson;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 48 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-md"
      >
        {/* Top half of diamond */}
        <polygon
          points="24,4 42,22 24,26 6,22"
          fill={colors.top}
          stroke="#efcb4d"
          strokeWidth="1.4"
        />
        {/* Bottom half of diamond */}
        <polygon
          points="6,22 24,26 42,22 24,44"
          fill={colors.bottom}
          stroke="#efcb4d"
          strokeWidth="1.4"
        />
        {/* Bamboo spine & curved cross spar */}
        <line x1="24" y1="4" x2="24" y2="44" stroke={colors.accent} strokeWidth="1" opacity="0.85" />
        <path
          d="M 6 22 Q 24 14 42 22"
          stroke={colors.accent}
          strokeWidth="1"
          fill="none"
          opacity="0.85"
        />
        {/* Center sparkle dot */}
        <circle cx="24" cy="22" r="2.2" fill="#fef08a" />

        {/* Triangular tail */}
        <polygon
          points="24,44 19,53 29,53"
          fill={colors.tail}
          stroke="#b45309"
          strokeWidth="0.9"
        />
        {/* Flowing tail ribbon */}
        <path
          d="M 24 53 Q 20 57 25 60 Q 29 62 24 64"
          stroke="#fde047"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
