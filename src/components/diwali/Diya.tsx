"use client";

import React from "react";

interface DiyaProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?: "brass" | "clay";
  withGlow?: boolean;
  animated?: boolean;
}

const sizeMap = {
  xs: "w-6 h-6",
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
  xl: "w-24 h-24",
};

export default function Diya({
  className = "",
  size = "md",
  variant = "brass",
  withGlow = true,
  animated = true,
}: DiyaProps) {
  const sizeClass = sizeMap[size] || sizeMap.md;
  const idPrefix = React.useId().replace(/:/g, "");

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      {/* Ambient Pulsing Warm Halo Glow */}
      {withGlow && (
        <div
          className={`absolute -top-3 w-10/12 h-10/12 rounded-full pointer-events-none transition-opacity duration-700 ${
            animated ? "animate-pulse" : "opacity-75"
          }`}
          style={{
            background:
              "radial-gradient(circle, rgba(251, 191, 36, 0.45) 0%, rgba(245, 158, 11, 0.25) 45%, rgba(234, 88, 12, 0.08) 70%, transparent 85%)",
            filter: "blur(4px)",
            transform: "translateY(-15%)",
          }}
        />
      )}

      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-md"
      >
        <defs>
          {/* Flame Gradients */}
          <radialGradient
            id={`${idPrefix}-flame-outer`}
            cx="50%"
            cy="70%"
            r="60%"
            fx="50%"
            fy="65%"
          >
            <stop offset="0%" stopColor="#fff7ed" />
            <stop offset="25%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#f59e0b" />
            <stop offset="85%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0.8" />
          </radialGradient>

          <linearGradient
            id={`${idPrefix}-flame-core`}
            x1="32"
            y1="8"
            x2="32"
            y2="30"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#fef9c3" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>

          {/* Diya Body: Brass Gold Gradient */}
          <linearGradient
            id={`${idPrefix}-brass-body`}
            x1="10"
            y1="30"
            x2="54"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="20%" stopColor="#efcb4d" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="80%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          {/* Diya Rim Highlight */}
          <linearGradient
            id={`${idPrefix}-brass-rim`}
            x1="10"
            y1="34"
            x2="54"
            y2="34"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#fffbeb" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          {/* Clay Terracotta Gradients */}
          <linearGradient
            id={`${idPrefix}-clay-body`}
            x1="12"
            y1="30"
            x2="52"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fdba74" />
            <stop offset="35%" stopColor="#ea580c" />
            <stop offset="70%" stopColor="#9a3412" />
            <stop offset="100%" stopColor="#431407" />
          </linearGradient>
        </defs>

        {/* --- FLAME SECTION --- */}
        <g
          className={animated ? "diya-flame-motion" : ""}
          style={{ transformOrigin: "32px 32px" }}
        >
          {/* Flame outer glow aura */}
          <ellipse
            cx="32"
            cy="21"
            rx="11"
            ry="14"
            fill="url(#"
            style={{
              fill: `url(#${idPrefix}-flame-outer)`,
              opacity: 0.85,
              filter: "blur(1.5px)",
            }}
          />

          {/* Outer Teardrop Flame */}
          <path
            d="M 32 6 C 30 14, 21 21, 21 28 C 21 34.5, 25.8 38, 32 38 C 38.2 38, 43 34.5, 43 28 C 43 21, 34 14, 32 6 Z"
            fill={`url(#${idPrefix}-flame-outer)`}
            filter="drop-shadow(0 0 4px #f59e0b) drop-shadow(0 0 8px #ea580c)"
          />

          {/* Inner Bright Flame Core */}
          <path
            d="M 32 12 C 31 17, 26 22, 26 27 C 26 31, 28.6 33.5, 32 33.5 C 35.4 33.5, 38 31, 38 27 C 38 22, 33 17, 32 12 Z"
            fill={`url(#${idPrefix}-flame-core)`}
          />

          {/* White Center Wick Highlight */}
          <ellipse cx="32" cy="27" rx="2" ry="4" fill="#ffffff" opacity="0.9" />

          {/* Cotton Wick Base */}
          <line
            x1="32"
            y1="31"
            x2="32"
            y2="36"
            stroke="#451a03"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* --- DIYA BODY SECTION --- */}
        {/* Shadow under Diya */}
        <ellipse cx="32" cy="56" rx="20" ry="3.5" fill="#000000" opacity="0.25" />

        {/* Pedestal Foot */}
        <path
          d="M 23 52 C 23 52, 25 56, 32 56 C 39 56, 41 52, 41 52 Z"
          fill={variant === "brass" ? `url(#${idPrefix}-brass-body)` : `url(#${idPrefix}-clay-body)`}
          stroke="#78350f"
          strokeWidth="0.8"
        />

        {/* Diya Bowl Outer Curve */}
        <path
          d="M 10 36 C 10 49, 21 54, 32 54 C 43 54, 54 49, 54 36 C 45 40, 19 40, 10 36 Z"
          fill={variant === "brass" ? `url(#${idPrefix}-brass-body)` : `url(#${idPrefix}-clay-body)`}
          stroke={variant === "brass" ? "#efcb4d" : "#fdba74"}
          strokeWidth="1"
        />

        {/* Diya Lip / Top Rim Oval */}
        <ellipse
          cx="32"
          cy="36"
          rx="22"
          ry="5.5"
          fill={variant === "brass" ? `url(#${idPrefix}-brass-rim)` : `url(#${idPrefix}-clay-body)`}
          stroke={variant === "brass" ? "#fef08a" : "#ea580c"}
          strokeWidth="1.2"
        />

        {/* Inner Oil Well */}
        <ellipse
          cx="32"
          cy="36.5"
          rx="18"
          ry="3.5"
          fill={variant === "brass" ? "#78350f" : "#431407"}
          opacity="0.85"
        />
        {/* Golden Ghee / Oil Reflection */}
        <ellipse
          cx="32"
          cy="36.5"
          rx="14"
          ry="2"
          fill="#fef08a"
          opacity="0.5"
        />

        {/* Decorative Traditional Etching on Diya Body */}
        <path
          d="M 18 42 Q 32 48 46 42"
          stroke={variant === "brass" ? "#fef08a" : "#fed7aa"}
          strokeWidth="1"
          strokeDasharray="2 2"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M 22 46 Q 32 51 42 46"
          stroke={variant === "brass" ? "#efcb4d" : "#fdba74"}
          strokeWidth="0.8"
          fill="none"
          opacity="0.6"
        />
        {/* Tiny golden dots on rim */}
        <circle cx="20" cy="37" r="1" fill="#fff" opacity="0.8" />
        <circle cx="32" cy="39" r="1.2" fill="#fff" opacity="0.9" />
        <circle cx="44" cy="37" r="1" fill="#fff" opacity="0.8" />
      </svg>
    </div>
  );
}

