"use client";

import React from "react";

interface KalyanaKalashProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  withPetals?: boolean;
}

const sizeMap = {
  sm: "w-9 h-11",
  md: "w-14 h-16",
  lg: "w-20 h-24",
  xl: "w-28 h-32",
};

export default function KalyanaKalash({
  className = "",
  size = "md",
  withPetals = true,
}: KalyanaKalashProps) {
  const sizeClass = sizeMap[size] || sizeMap.md;
  const idPrefix = React.useId().replace(/:/g, "");

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-md"
      >
        <defs>
          {/* Brass Pot Gradient */}
          <linearGradient
            id={`${idPrefix}-kalash-pot`}
            x1="12"
            y1="36"
            x2="52"
            y2="72"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="25%" stopColor="#efcb4d" />
            <stop offset="60%" stopColor="#d97706" />
            <stop offset="90%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          {/* Mango Leaves Gradient */}
          <linearGradient
            id={`${idPrefix}-mango-leaf`}
            x1="10"
            y1="10"
            x2="50"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="30%" stopColor="#22c55e" />
            <stop offset="70%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>

          {/* Coconut Gradient */}
          <linearGradient
            id={`${idPrefix}-coconut`}
            x1="22"
            y1="8"
            x2="42"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="40%" stopColor="#92400e" />
            <stop offset="85%" stopColor="#713f12" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* Petals Ring Base */}
        {withPetals && (
          <g opacity="0.95">
            <circle cx="16" cy="72" r="4" fill="#f97316" />
            <circle cx="24" cy="74" r="4" fill="#fbbf24" />
            <circle cx="32" cy="75" r="4.5" fill="#f97316" />
            <circle cx="40" cy="75" r="4.5" fill="#fbbf24" />
            <circle cx="48" cy="74" r="4" fill="#f97316" />
            {/* Red Rose Petal Touches */}
            <circle cx="20" cy="71" r="3" fill="#dc2626" />
            <circle cx="32" cy="72" r="3.2" fill="#dc2626" />
            <circle cx="44" cy="71" r="3" fill="#dc2626" />
          </g>
        )}

        {/* Ground Shadow */}
        <ellipse cx="32" cy="73" rx="18" ry="3.5" fill="#000000" opacity="0.3" />

        {/* --- MANGO LEAVES (AMRAPALI / MAVILAI) --- */}
        {/* Left Leaf */}
        <path
          d="M 32 30 C 22 28, 10 20, 8 10 C 14 12, 24 20, 32 30 Z"
          fill={`url(#${idPrefix}-mango-leaf)`}
          stroke="#166534"
          strokeWidth="0.8"
        />
        {/* Left-Center Leaf */}
        <path
          d="M 32 30 C 26 22, 18 10, 18 2 C 24 6, 28 16, 32 30 Z"
          fill={`url(#${idPrefix}-mango-leaf)`}
          stroke="#166534"
          strokeWidth="0.8"
        />
        {/* Right-Center Leaf */}
        <path
          d="M 32 30 C 38 22, 46 10, 46 2 C 40 6, 36 16, 32 30 Z"
          fill={`url(#${idPrefix}-mango-leaf)`}
          stroke="#166534"
          strokeWidth="0.8"
        />
        {/* Right Leaf */}
        <path
          d="M 32 30 C 42 28, 54 20, 56 10 C 50 12, 40 20, 32 30 Z"
          fill={`url(#${idPrefix}-mango-leaf)`}
          stroke="#166534"
          strokeWidth="0.8"
        />

        {/* --- SACRED COCONUT (NARIYAL) --- */}
        <ellipse
          cx="32"
          cy="20"
          rx="9"
          ry="12"
          fill={`url(#${idPrefix}-coconut)`}
          stroke="#451a03"
          strokeWidth="0.8"
        />
        {/* Coconut Tuft fibers */}
        <path
          d="M 30 8 C 32 5, 33 4, 32 2 C 34 5, 34 7, 34 8 Z"
          fill="#78350f"
        />
        {/* Auspicious Kumkum Tilak on Coconut */}
        <circle cx="32" cy="18" r="3" fill="#dc2626" />
        <circle cx="32" cy="18" r="1.2" fill="#fbbf24" />

        {/* --- BRASS KALASH POT --- */}
        {/* Neck / Collar */}
        <path
          d="M 23 32 C 23 30, 41 30, 41 32 L 39 37 L 25 37 Z"
          fill={`url(#${idPrefix}-kalash-pot)`}
          stroke="#b45309"
          strokeWidth="0.8"
        />
        {/* Red Sacred Thread (Mauli) tied around neck */}
        <rect x="23" y="34" width="18" height="2.5" rx="1" fill="#dc2626" />
        <line x1="24" y1="35.2" x2="40" y2="35.2" stroke="#fef08a" strokeWidth="0.6" strokeDasharray="1.5 1.5" />

        {/* Rounded Belly */}
        <path
          d="M 25 37 C 14 42, 12 60, 20 68 C 24 72, 40 72, 44 68 C 52 60, 50 42, 39 37 Z"
          fill={`url(#${idPrefix}-kalash-pot)`}
          stroke="#fde047"
          strokeWidth="1"
        />

        {/* Pedestal Foot */}
        <ellipse
          cx="32"
          cy="69"
          rx="12"
          ry="3"
          fill={`url(#${idPrefix}-kalash-pot)`}
          stroke="#b45309"
          strokeWidth="0.8"
        />

        {/* Auspicious Swastika / Mangala symbol on Kalash */}
        <g stroke="#b45309" strokeWidth="1.2" strokeLinecap="round" opacity="0.85">
          <line x1="32" y1="48" x2="32" y2="58" />
          <line x1="27" y1="53" x2="37" y2="53" />
          <line x1="32" y1="48" x2="36" y2="48" />
          <line x1="32" y1="58" x2="28" y2="58" />
          <line x1="27" y1="53" x2="27" y2="49" />
          <line x1="37" y1="53" x2="37" y2="57" />
        </g>
      </svg>
    </div>
  );
}
