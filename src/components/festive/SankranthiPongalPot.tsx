"use client";

import React from "react";

interface SankranthiPongalPotProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  withPetals?: boolean;
}

const sizeMap = {
  sm: "w-10 h-11",
  md: "w-14 h-16",
  lg: "w-20 h-24",
  xl: "w-28 h-32",
};

export default function SankranthiPongalPot({
  className = "",
  size = "lg",
  withPetals = true,
}: SankranthiPongalPotProps) {
  const sizeClass = sizeMap[size] || sizeMap.lg;
  const idPrefix = React.useId().replace(/:/g, "");

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      {/* Subtle warm harvest glow */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none opacity-75 animate-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(251, 191, 36, 0.35) 0%, rgba(249, 115, 22, 0.12) 60%, transparent 85%)",
          filter: "blur(6px)",
          transform: "scale(1.15)",
        }}
      />

      <svg
        viewBox="0 0 80 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-md"
      >
        <defs>
          <linearGradient id={`${idPrefix}-pot-grad`} x1="18" y1="34" x2="62" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="25%" stopColor="#efcb4d" />
            <stop offset="65%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          <linearGradient id={`${idPrefix}-cane-grad`} x1="0" y1="10" x2="0" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="50%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
        </defs>

        {/* Sugarcane Stalks behind the pot */}
        <g opacity="0.95">
          {/* Left Sugarcane */}
          <path d="M 16 74 L 11 16" stroke={`url(#${idPrefix}-cane-grad)`} strokeWidth="4" strokeLinecap="round" />
          <line x1="10.5" y1="30" x2="14.5" y2="30" stroke="#bbf7d0" strokeWidth="1.1" />
          <line x1="11.5" y1="45" x2="15.5" y2="45" stroke="#bbf7d0" strokeWidth="1.1" />
          <line x1="12.5" y1="60" x2="16.5" y2="60" stroke="#bbf7d0" strokeWidth="1.1" />
          {/* Cane leaves */}
          <path d="M 11 16 Q 3 10 1 18" stroke="#22c55e" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M 11 16 Q 17 8 22 13" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Right Sugarcane */}
          <path d="M 64 74 L 69 16" stroke={`url(#${idPrefix}-cane-grad)`} strokeWidth="4" strokeLinecap="round" />
          <line x1="65.5" y1="30" x2="69.5" y2="30" stroke="#bbf7d0" strokeWidth="1.1" />
          <line x1="64.5" y1="45" x2="68.5" y2="45" stroke="#bbf7d0" strokeWidth="1.1" />
          <line x1="63.5" y1="60" x2="67.5" y2="60" stroke="#bbf7d0" strokeWidth="1.1" />
          <path d="M 69 16 Q 77 10 79 18" stroke="#22c55e" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M 69 16 Q 63 8 58 13" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>

        {/* Ground Petals & Turmeric/Marigold base */}
        {withPetals && (
          <g opacity="0.95">
            <circle cx="22" cy="75" r="3.8" fill="#f97316" />
            <circle cx="31" cy="77" r="4" fill="#fbbf24" />
            <circle cx="40" cy="78" r="4.5" fill="#f97316" />
            <circle cx="49" cy="77" r="4" fill="#fbbf24" />
            <circle cx="58" cy="75" r="3.8" fill="#f97316" />
            <circle cx="27" cy="74" r="2.8" fill="#dc2626" />
            <circle cx="40" cy="75" r="3" fill="#dc2626" />
            <circle cx="53" cy="74" r="2.8" fill="#dc2626" />
          </g>
        )}

        {/* Brass/Terracotta Pongal Pot Body */}
        <path
          d="M 27 36 C 18 42, 16 56, 22 68 C 26 74, 54 74, 58 68 C 64 56, 62 42, 53 36 Z"
          fill={`url(#${idPrefix}-pot-grad)`}
          stroke="#92400e"
          strokeWidth="1.2"
        />

        {/* Decorative Kumkum & Turmeric bands on Pot */}
        <path d="M 21 53 Q 40 58 59 53" stroke="#68182E" strokeWidth="2.4" fill="none" />
        <path d="M 22 57 Q 40 62 58 57" stroke="#fef08a" strokeWidth="1.4" fill="none" />
        {/* Sacred Tilak dots */}
        <circle cx="40" cy="49" r="2.5" fill="#dc2626" />
        <circle cx="40" cy="49" r="1" fill="#fef08a" />

        {/* Pot Neck & Rim */}
        <ellipse cx="40" cy="35" rx="15" ry="4" fill="#b45309" stroke="#fef08a" strokeWidth="1" />

        {/* Overflowing Auspicious Pongal Foam */}
        <g>
          <circle cx="32" cy="31" r="4.5" fill="#fffbeb" />
          <circle cx="40" cy="28" r="5.5" fill="#ffffff" />
          <circle cx="48" cy="31" r="4.5" fill="#fffbeb" />
          <circle cx="36" cy="34" r="4" fill="#fef3c7" />
          <circle cx="44" cy="34" r="4" fill="#fef3c7" />
          {/* Overflow drip */}
          <path
            d="M 29 35 C 28 40, 31 44, 33 38 C 35 42, 38 40, 39 36"
            fill="#fffbeb"
          />
          <path
            d="M 45 36 C 46 42, 50 43, 51 35"
            fill="#fffbeb"
          />
        </g>

        {/* Rising Steam Sparkles */}
        <circle cx="35" cy="18" r="1.4" fill="#fef08a" className="animate-ping" />
        <circle cx="45" cy="14" r="1.2" fill="#fde047" className="animate-pulse" />
      </svg>
    </div>
  );
}
