"use client";

import React from "react";
import KartikaWeddingToran from "./KartikaWeddingToran";
import { Sparkles } from "lucide-react";

interface KartikaWeddingHeaderEffectProps {
  isScrolled?: boolean;
  isHomePage?: boolean;
}

export default function KartikaWeddingHeaderEffect({
  isScrolled = false,
  isHomePage = true,
}: KartikaWeddingHeaderEffectProps) {
  return (
    <>
      {/* Radiant Golden Shimmer Border along bottom of Header */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] festive-golden-border z-20" />

      {/* Auspicious Wedding & Kartika Toran (Mango Leaves, Marigold, Temple Bells & Deepams) */}
      <KartikaWeddingToran />

      {/* Corner Holy Sparkles (Desktop) */}
      <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-6 items-center gap-1.5 pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
        <Sparkles className="w-3 h-3 text-[var(--brand-gold-1)] animate-pulse" />
      </div>

      <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-6 items-center gap-1.5 pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
        <Sparkles className="w-3 h-3 text-[var(--brand-gold-1)] animate-pulse" />
      </div>
    </>
  );
}
