"use client";

import React from "react";
import HangingDiyas from "./HangingDiyas";
import Diya from "./Diya";
import { Sparkles } from "lucide-react";

interface DiwaliHeaderEffectProps {
  isScrolled?: boolean;
  isHomePage?: boolean;
}

export default function DiwaliHeaderEffect({
  isScrolled = false,
  isHomePage = true,
}: DiwaliHeaderEffectProps) {
  return (
    <>
      {/* Radiant Golden Shimmer Border along bottom of Header */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] festive-golden-border z-20" />

      {/* Hanging Diyas & Festive Garland suspended from Header bottom */}
      <HangingDiyas />

      {/* Floating Stardust / Sparkle accents on header corners (desktop) */}
      {/* <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-6 items-center gap-1.5 pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
        <Sparkles className="w-3 h-3 text-[var(--brand-gold-1)] animate-pulse" />
      </div> */}

      {/* <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-6 items-center gap-1.5 pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
        <Sparkles className="w-3 h-3 text-[var(--brand-gold-1)] animate-pulse" />
      </div> */}
    </>
  );
}

