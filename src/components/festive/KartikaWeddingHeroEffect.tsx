"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import SacredDeepam from "./SacredDeepam";
import KalyanaKalash from "./KalyanaKalash";
import { Sparkles, Flower2, Flame } from "lucide-react";
import Link from "next/link";

interface PetalParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  flip: number;
  flipSpeed: number;
  color: string;
  type: "rose" | "jasmine" | "goldLeaf";
  opacity: number;
}

interface GoldStardustParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  maxOpacity: number;
  twinklePhase: number;
  twinkleSpeed: number;
}

export default function KartikaWeddingHeroEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const petalsRef = useRef<PetalParticle[]>([]);
  const stardustRef = useRef<GoldStardustParticle[]>([]);
  const canvasDimsRef = useRef({ width: 0, height: 0 });

  const [showered, setShowered] = useState(false);
  const [deepamLit, setDeepamLit] = useState(false);

  // Trigger wedding Pushpa Vrishti (rose petal & golden confetti shower)
  const triggerPushpaVrishti = useCallback((originX = 0.5, originY = 0.4) => {
    setShowered(true);
    setTimeout(() => setShowered(false), 2500);

    const weddingColors = [
      "#dc2626", // rose red
      "#b91c1c", // deep crimson
      "#f43f5e", // bridal rose pink
      "#efcb4d", // royal gold
      "#f9db72", // soft champagne gold
      "#ffffff", // pure jasmine white
    ];

    confetti({
      particleCount: 50,
      spread: 80,
      origin: { x: originX, y: originY },
      colors: weddingColors,
      shapes: ["circle", "star"],
      scalar: 1,
      disableForReducedMotion: true,
    });

    // Spawn a shower of 30 extra rose petals into the canvas loop
    const { width, height } = canvasDimsRef.current;
    if (width > 0) {
      const clickX = originX * width;
      const clickY = originY * height;
      for (let i = 0; i < 25; i++) {
        petalsRef.current.push({
          x: clickX + (Math.random() - 0.5) * 120,
          y: clickY + (Math.random() - 0.5) * 60,
          size: Math.random() * 7 + 8,
          speedY: Math.random() * 1.5 + 1.2,
          speedX: (Math.random() - 0.5) * 2,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.05,
          flip: Math.random() * Math.PI,
          flipSpeed: Math.random() * 0.06 + 0.02,
          color: Math.random() < 0.6 ? "#e11d48" : Math.random() < 0.85 ? "#be123c" : "#ffffff",
          type: Math.random() < 0.7 ? "rose" : "jasmine",
          opacity: 0.95,
        });
      }
    }
  }, []);

  // Light Sacred Deepam interaction
  const triggerLightDeepam = useCallback(() => {
    setDeepamLit(true);
    setTimeout(() => setDeepamLit(false), 3000);

    // Warm golden celebration
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { x: 0.15, y: 0.75 },
      colors: ["#efcb4d", "#f9db72", "#fbbf24", "#f59e0b", "#fffbeb"],
      shapes: ["circle", "star"],
      scalar: 0.85,
      disableForReducedMotion: true,
    });
  }, []);

  // Click on hero canvas: Trigger Pushpa Vrishti at clicked location!
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    triggerPushpaVrishti(nx, ny);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;

    const handleResize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const w = (canvas.width = rect.width);
      const h = (canvas.height = rect.height);
      canvasDimsRef.current = { width: w, height: h };
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const { width, height } = canvasDimsRef.current;

    // Palette for wedding petals (Rose reds, pinks, jasmine white, gold flakes)
    const roseColors = [
      "#e11d48", // rose 600
      "#be123c", // rose 700
      "#9f1239", // rose 800
      "#fb7185", // rose 400
    ];

    // Initial ambient falling petals count
    const petalCount = typeof window !== "undefined" && window.innerWidth < 768 ? 20 : 38;
    const petals: PetalParticle[] = [];

    const createPetal = (yInitial?: number): PetalParticle => {
      const typeRand = Math.random();
      const type: PetalParticle["type"] =
        typeRand < 0.65 ? "rose" : typeRand < 0.85 ? "jasmine" : "goldLeaf";

      const color =
        type === "rose"
          ? roseColors[Math.floor(Math.random() * roseColors.length)]
          : type === "jasmine"
          ? "#fffbeb"
          : "#efcb4d";

      return {
        type,
        x: Math.random() * canvasDimsRef.current.width,
        y: yInitial !== undefined ? yInitial : Math.random() * canvasDimsRef.current.height,
        size: type === "jasmine" ? Math.random() * 4 + 5 : Math.random() * 6 + 7,
        speedY: Math.random() * 0.9 + 0.6,
        speedX: (Math.random() - 0.5) * 0.7,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        flip: Math.random() * Math.PI,
        flipSpeed: Math.random() * 0.04 + 0.02,
        color,
        opacity: Math.random() * 0.35 + 0.6,
      };
    };

    for (let i = 0; i < petalCount; i++) {
      petals.push(createPetal());
    }
    petalsRef.current = petals;

    // Golden divine temple stardust rising upwards
    const stardustCount = typeof window !== "undefined" && window.innerWidth < 768 ? 16 : 30;
    const stardust: GoldStardustParticle[] = [];

    const createStardust = (yInitial?: number): GoldStardustParticle => {
      return {
        x: Math.random() * canvasDimsRef.current.width,
        y: yInitial !== undefined ? yInitial : Math.random() * canvasDimsRef.current.height,
        size: Math.random() * 2 + 1,
        speedY: -(Math.random() * 0.4 + 0.2),
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.4,
        maxOpacity: Math.random() * 0.5 + 0.3,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.04 + 0.02,
      };
    };

    for (let i = 0; i < stardustCount; i++) {
      stardust.push(createStardust());
    }
    stardustRef.current = stardust;

    // Helper: Draw 3D-tumbling rose petal
    const drawRosePetal = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      flip: number,
      color: string,
      alpha: number
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.scale(Math.cos(flip), 1); // 3D tumbling effect
      c.globalAlpha = alpha;
      c.fillStyle = color;

      // Curved organic petal path
      c.beginPath();
      c.moveTo(0, -size);
      c.bezierCurveTo(size * 0.8, -size * 0.6, size * 0.9, size * 0.4, 0, size);
      c.bezierCurveTo(-size * 0.9, size * 0.4, -size * 0.8, -size * 0.6, 0, -size);
      c.closePath();
      c.fill();

      // Subtle petal midrib line
      c.strokeStyle = "rgba(255, 255, 255, 0.25)";
      c.lineWidth = 0.8;
      c.beginPath();
      c.moveTo(0, -size * 0.7);
      c.lineTo(0, size * 0.6);
      c.stroke();

      c.restore();
    };

    // Helper: Draw Jasmine blossom
    const drawJasmine = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      flip: number,
      alpha: number
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.scale(Math.cos(flip), 1);
      c.globalAlpha = alpha;

      // 4 Jasmine petals
      c.fillStyle = "#ffffff";
      for (let p = 0; p < 4; p++) {
        c.rotate(Math.PI / 2);
        c.beginPath();
        c.ellipse(0, size * 0.6, size * 0.35, size * 0.55, 0, 0, Math.PI * 2);
        c.fill();
      }
      // Yellow center
      c.fillStyle = "#fef08a";
      c.beginPath();
      c.arc(0, 0, size * 0.25, 0, Math.PI * 2);
      c.fill();

      c.restore();
    };

    // Intersection observer to pause when scrolled out of view
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    // MAIN ANIMATION LOOP
    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const { width, height } = canvasDimsRef.current;
      ctx.clearRect(0, 0, width, height);

      // 1. RENDER & UPDATE GOLDEN TEMPLE STARDUST (Rising Upward)
      const stars = stardustRef.current;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y += s.speedY;
        s.x += s.speedX;
        s.twinklePhase += s.twinkleSpeed;

        const currentOpacity =
          s.maxOpacity * (0.6 + 0.4 * Math.sin(s.twinklePhase));

        if (s.y < -10 || s.x < -10 || s.x > width + 10) {
          stars[i] = createStardust(height + 5);
          continue;
        }

        ctx.fillStyle = `rgba(239, 203, 77, ${Math.max(0, Math.min(1, currentOpacity))})`;
        ctx.shadowColor = "#fde047";
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 2. RENDER & UPDATE FALLING WEDDING PETALS (Pushpa Vrishti)
      const pts = petalsRef.current;
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];

        p.y += p.speedY;
        // Sway gently left and right
        p.x += p.speedX + Math.sin(p.y * 0.02) * 0.6;
        p.rotation += p.rotationSpeed;
        p.flip += p.flipSpeed;

        // Reset if bottom reached
        if (p.y > height + 20) {
          if (pts.length > petalCount) {
            // Burst petals expire
            pts.splice(i, 1);
            continue;
          } else {
            pts[i] = createPetal(-15);
            continue;
          }
        }

        if (p.type === "jasmine") {
          drawJasmine(ctx, p.x, p.y, p.size, p.rotation, p.flip, p.opacity);
        } else {
          drawRosePetal(
            ctx,
            p.x,
            p.y,
            p.size,
            p.rotation,
            p.flip,
            p.color,
            p.opacity
          );
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onClick={handleCanvasClick}
      className="absolute inset-0 pointer-events-auto z-10 overflow-hidden cursor-pointer select-none"
      title="Click to shower sacred wedding blessings (Pushpa Vrishti)! 🌸"
    >
      {/* Falling Petals & Holy Stardust Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Warm Sacred Amber & Kumkum Gradients on bottom */}
      <div
        className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(104, 24, 46, 0.55) 0%, rgba(239, 203, 77, 0.12) 45%, transparent 100%)",
        }}
      />

      {/* --- DESKTOP PROPS: SACRED KARTHIKA DEEPAM & KALYANA KALASH --- */}

      {/* Bottom Left: Sacred Tiered Brass Karthika Deepam with Rose & Marigold Bed */}
      <div className="hidden sm:flex absolute bottom-4 left-6 lg:left-12 items-end gap-3.5 z-20 pointer-events-auto">
        <div
          className="group relative cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            triggerLightDeepam();
          }}
          title="Click to light sacred Kartika Deepam! 🪔"
        >
          <SacredDeepam size="lg" withGlow={true} withPetals={true} animated={true} />
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] uppercase font-semibold tracking-wider text-[var(--brand-gold-1)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--brand-maroon)]/90 px-2 py-0.5 rounded-full border border-[var(--brand-gold-1)]/40 pointer-events-none">
            🪔 Kartika Deepam
          </span>
        </div>
      </div>

      {/* Bottom Right: Auspicious Kalyana Kalash (Mango Leaves & Coconut) */}
      <div className="hidden sm:flex absolute bottom-4 right-6 lg:right-12 items-end gap-3.5 z-20 pointer-events-auto">
        <div
          className="group relative cursor-pointer flex flex-col items-center"
          onClick={(e) => {
            e.stopPropagation();
            triggerPushpaVrishti(0.85, 0.7);
          }}
          title="Click for Kalyana Blessings (Pushpa Vrishti)! 🌸"
        >
          <KalyanaKalash size="lg" withPetals={true} />
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] uppercase font-semibold tracking-wider text-[var(--brand-gold-1)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--brand-maroon)]/90 px-2 py-0.5 rounded-full border border-[var(--brand-gold-1)]/40 pointer-events-none">
            🌸 Kalyana Blessings
          </span>
        </div>
      </div>

      {/* --- MOBILE VIEW PROPS --- */}
      <div className="sm:hidden absolute bottom-2 left-3 flex items-center gap-2 z-20 pointer-events-auto">
        <div
          onClick={(e) => {
            e.stopPropagation();
            triggerLightDeepam();
          }}
          className="flex items-center gap-1 bg-[var(--brand-maroon)]/85 px-2.5 py-1 rounded-full border border-[var(--brand-gold-1)]/40 text-[10px] font-bold text-[var(--brand-gold-1)] active:scale-95 shadow-sm"
        >
          <span>🪔</span>
          <span>Kartika Deepam</span>
        </div>
      </div>

      <div className="sm:hidden absolute bottom-2 right-3 z-20 pointer-events-auto">
        <div
          onClick={(e) => {
            e.stopPropagation();
            triggerPushpaVrishti(0.5, 0.5);
          }}
          className="flex items-center gap-1 bg-[var(--brand-maroon)]/85 px-2.5 py-1 rounded-full border border-[var(--brand-gold-1)]/40 text-[10px] font-bold text-[var(--brand-gold-1)] active:scale-95 shadow-sm"
        >
          <span>🌸</span>
          <span>Pushpa Vrishti</span>
        </div>
      </div>

      {/* Interactive Floating Wedding & Kartika Action Bar (Top Right of Hero on Desktop) */}
      <div className="hidden lg:flex items-center gap-2 absolute top-6 right-8 z-20 pointer-events-auto">
        <button
          onClick={(e) => {
            e.stopPropagation();
            triggerPushpaVrishti(0.5, 0.4);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--brand-maroon)]/85 hover:bg-[var(--brand-maroon)] text-[var(--brand-gold-1)] text-xs font-semibold border border-[var(--brand-gold-1)]/40 shadow-md backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Shower Wedding Rose Petals & Jasmine"
        >
          <Flower2 className="w-3.5 h-3.5 text-rose-300" />
          <span>{showered ? "Blessed! 🌸" : "Shower Petals 🌸"}</span>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            triggerLightDeepam();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--brand-maroon)]/85 hover:bg-[var(--brand-maroon)] text-[var(--brand-gold-1)] text-xs font-semibold border border-[var(--brand-gold-1)]/40 shadow-md backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Light Sacred Kartika Deepam"
        >
          <Flame className="w-3.5 h-3.5 text-amber-300" />
          <span>{deepamLit ? "Deepam Glowing 🪔" : "Light Deepam 🪔"}</span>
        </button>

        <Link
          href="/catalogue"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[var(--brand-maroon)] via-[#8b1538] to-[var(--brand-maroon)] hover:scale-105 active:scale-95 text-[var(--brand-gold-1)] text-xs font-bold border border-[var(--brand-gold-1)]/60 shadow-lg backdrop-blur-sm transition-all animate-blink"
          title="Explore Bridal Jewellery Collection"
        >
          <Sparkles className="w-4 h-4 text-[var(--brand-gold-1)]" />
          <span>Bridal Specials 💍</span>
        </Link>
      </div>
    </div>
  );
}
