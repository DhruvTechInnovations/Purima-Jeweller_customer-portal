"use client";

import React from "react";

interface SacredDeepamProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  withGlow?: boolean;
  withPetals?: boolean;
  animated?: boolean;
}

const sizeMap = {
  xs: "w-6 h-6",
  sm: "w-9 h-9",
  md: "w-14 h-14",
  lg: "w-20 h-20",
  xl: "w-28 h-28",
};

export default function SacredDeepam({
  className = "",
  size = "md",
  withGlow = true,
  withPetals = true,
  animated = true,
}: SacredDeepamProps) {
  const sizeClass = sizeMap[size] || sizeMap.md;
  const idPrefix = React.useId().replace(/:/g, "");

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      {/* Divine Radiant Halo */}
      {withGlow && (
        <div
          className={`absolute -top-3 w-full h-full rounded-full pointer-events-none transition-opacity duration-700 ${
            animated ? "animate-pulse" : "opacity-80"
          }`}
          style={{
            background:
              "radial-gradient(circle, rgba(251, 191, 36, 0.5) 0%, rgba(245, 158, 11, 0.25) 45%, rgba(217, 119, 6, 0.08) 75%, transparent 90%)",
            filter: "blur(6px)",
            transform: "translateY(-18%) scale(1.2)",
          }}
        />
      )}

      <svg
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-md"
      >
        <defs>
          {/* Flame Gradients */}
          <radialGradient
            id={`${idPrefix}-deepam-flame`}
            cx="50%"
            cy="70%"
            r="60%"
            fx="50%"
            fy="65%"
          >
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="85%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0.8" />
          </radialGradient>

          {/* Brass Temple Gold Gradient */}
          <linearGradient
            id={`${idPrefix}-brass-gold`}
            x1="12"
            y1="24"
            x2="60"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="20%" stopColor="#fde047" />
            <stop offset="45%" stopColor="#efcb4d" />
            <stop offset="70%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          {/* Rim Highlight */}
          <linearGradient
            id={`${idPrefix}-gold-rim`}
            x1="12"
            y1="36"
            x2="60"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        {/* --- PETAL RING AT BASE (if enabled) --- */}
        {withPetals && (
          <g opacity="0.95">
            {/* Orange Marigold Petals Base */}
            <circle cx="16" cy="62" r="4.5" fill="#f97316" />
            <circle cx="24" cy="64" r="4.5" fill="#f59e0b" />
            <circle cx="32" cy="65" r="5" fill="#f97316" />
            <circle cx="40" cy="65" r="5" fill="#fbbf24" />
            <circle cx="48" cy="64" r="4.5" fill="#f97316" />
            <circle cx="56" cy="62" r="4.5" fill="#f59e0b" />
            {/* Red Rose Petal Accents */}
            <circle cx="20" cy="61" r="3" fill="#dc2626" />
            <circle cx="36" cy="63" r="3.5" fill="#dc2626" />
            <circle cx="52" cy="61" r="3" fill="#dc2626" />
          </g>
        )}

        {/* Ground Shadow */}
        <ellipse cx="36" cy="63" rx="24" ry="4" fill="#000000" opacity="0.3" />

        {/* --- DEEPAM STAND (TEMPLE KUTHU VILAKKU BASE) --- */}
        {/* Tier 1: Wide Base Plate */}
        <ellipse
          cx="36"
          cy="60"
          rx="22"
          ry="4.5"
          fill={`url(#${idPrefix}-brass-gold)`}
          stroke="#efcb4d"
          strokeWidth="0.8"
        />

        {/* Tier 2: Fluted Stand Pillar */}
        <path
          d="M 30 59 L 32 46 L 40 46 L 42 59 Z"
          fill={`url(#${idPrefix}-brass-gold)`}
          stroke="#b45309"
          strokeWidth="0.6"
        />
        {/* Pillar Ring Bead */}
        <ellipse
          cx="36"
          cy="52"
          rx="6"
          ry="2"
          fill="#fef08a"
          stroke="#92400e"
          strokeWidth="0.5"
        />

        {/* Tier 3: Cup Holder / Diya Bowl */}
        <path
          d="M 14 38 C 14 50, 24 53, 36 53 C 48 53, 58 40, 58 38 C 48 42, 24 42, 14 38 Z"
          fill={`url(#${idPrefix}-brass-gold)`}
          stroke="#fde047"
          strokeWidth="1"
        />

        {/* Diya Bowl Top Rim */}
        <ellipse
          cx="36"
          cy="38"
          rx="22"
          ry="5.5"
          fill={`url(#${idPrefix}-gold-rim)`}
          stroke="#efcb4d"
          strokeWidth="1.2"
        />

        {/* Inner Oil Well */}
        <ellipse cx="36" cy="38.5" rx="17" ry="3.8" fill="#78350f" opacity="0.9" />
        {/* Sacred Ghee Reflection */}
        <ellipse cx="36" cy="38.5" rx="13" ry="2.2" fill="#fef08a" opacity="0.6" />

        {/* Traditional Engravings on Bowl */}
        <path
          d="M 22 44 Q 36 49 50 44"
          stroke="#fef08a"
          strokeWidth="0.8"
          strokeDasharray="2 2"
          fill="none"
        />

        {/* --- SACRED AKHANDA JYOTI FLAME --- */}
        <g
          className={animated ? "diya-flame-motion" : ""}
          style={{ transformOrigin: "36px 36px" }}
        >
          {/* Flame Ambient Glow */}
          <ellipse
            cx="36"
            cy="21"
            rx="12"
            ry="16"
            fill={`url(#${idPrefix}-deepam-flame)`}
            style={{ opacity: 0.85, filter: "blur(2px)" }}
          />

          {/* Outer Teardrop Sacred Flame */}
          <path
            d="M 36 4 C 33 13, 23 21, 23 29 C 23 36.5, 28.5 40, 36 40 C 43.5 40, 49 36.5, 49 29 C 49 21, 39 13, 36 4 Z"
            fill={`url(#${idPrefix}-deepam-flame)`}
            filter="drop-shadow(0 0 6px #f59e0b) drop-shadow(0 0 12px #ea580c)"
          />

          {/* Inner Golden White Core Flame */}
          <path
            d="M 36 11 C 34.5 17, 28.5 22, 28.5 28 C 28.5 32.5, 31.8 35, 36 35 C 40.2 35, 43.5 32.5, 43.5 28 C 43.5 22, 37.5 17, 36 11 Z"
            fill="#fffbeb"
          />

          {/* Pure Light Spark Center */}
          <ellipse cx="36" cy="27" rx="2.5" ry="5" fill="#ffffff" />

          {/* Cotton Wick (Vatthi) */}
          <line
            x1="36"
            y1="33"
            x2="36"
            y2="38.5"
            stroke="#451a03"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
