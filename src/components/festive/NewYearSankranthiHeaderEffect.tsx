"use client";

import React from "react";
import NewYearSankranthiBunting from "./NewYearSankranthiBunting";
import { Sparkles } from "lucide-react";

interface NewYearSankranthiHeaderEffectProps {
  isScrolled?: boolean;
  isHomePage?: boolean;
}

export default function NewYearSankranthiHeaderEffect({
  isScrolled = false,
  isHomePage = true,
}: NewYearSankranthiHeaderEffectProps) {
  return (
    <>
      {/* Radiant Golden Shimmer Border along bottom of Header */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] festive-golden-border z-20" />

      {/* Festive New Year & Sankranthi Bunting (Mango Leaves, Marigold, Kites & Starbursts) */}
      <NewYearSankranthiBunting />

      {/* Corner Festive Sparkles (Desktop) */}
      <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-6 items-center gap-1.5 pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
        <Sparkles className="w-3 h-3 text-[var(--brand-gold-1)] animate-pulse" />
      </div>

      <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-6 items-center gap-1.5 pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
        <Sparkles className="w-3 h-3 text-[var(--brand-gold-1)] animate-pulse" />
      </div>
    </>
  );
}
