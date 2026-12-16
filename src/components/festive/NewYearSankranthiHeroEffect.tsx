"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import SankranthiSunEmblem from "./SankranthiSunEmblem";
import SankranthiPongalPot from "./SankranthiPongalPot";
import { Sparkles, PartyPopper, Wind } from "lucide-react";
import Link from "next/link";

interface FestiveParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  swayPhase: number;
  color: string;
  secondaryColor: string;
  type: "kite" | "marigold" | "confetti";
  opacity: number;
}

interface NewYearSparkle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  maxOpacity: number;
  twinklePhase: number;
  twinkleSpeed: number;
  color: string;
}

export default function NewYearSankranthiHeroEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const particlesRef = useRef<FestiveParticle[]>([]);
  const sparklesRef = useRef<NewYearSparkle[]>([]);
  const canvasDimsRef = useRef({ width: 0, height: 0 });

  const [celebrated, setCelebrated] = useState(false);
  const [kitesLaunched, setKitesLaunched] = useState(false);

  // Trigger New Year Fireworks & Celebration Burst
  const triggerNewYearFireworks = useCallback((originX = 0.5, originY = 0.4) => {
    setCelebrated(true);
    setTimeout(() => setCelebrated(false), 2500);

    const festiveColors = [
      "#efcb4d", // royal gold
      "#fde047", // bright champagne
      "#e11d48", // festive crimson
      "#f97316", // sankranthi marigold orange
      "#10b981", // emerald kite green
      "#ffffff", // sparkling white
    ];

    confetti({
      particleCount: 55,
      spread: 85,
      origin: { x: originX, y: originY },
      colors: festiveColors,
      shapes: ["star", "circle"],
      scalar: 1,
      disableForReducedMotion: true,
    });
  }, []);

  // Launch Sankranthi Kites & Marigold Breeze
  const triggerSankranthiKites = useCallback((originX = 0.5, originY = 0.5) => {
    setKitesLaunched(true);
    setTimeout(() => setKitesLaunched(false), 2500);

    const kitePairs = [
      { primary: "#e11d48", secondary: "#f59e0b" },
      { primary: "#059669", secondary: "#fde047" },
      { primary: "#7c3aed", secondary: "#ec4899" },
      { primary: "#f59e0b", secondary: "#68182E" },
    ];

    confetti({
      particleCount: 35,
      spread: 70,
      origin: { x: originX, y: originY },
      colors: ["#f97316", "#fde047", "#16a34a", "#e11d48", "#efcb4d"],
      shapes: ["circle", "star"],
      scalar: 0.9,
      disableForReducedMotion: true,
    });

    const { width, height } = canvasDimsRef.current;
    if (width > 0) {
      const spawnX = originX * width;
      const spawnY = originY * height;
      for (let i = 0; i < 16; i++) {
        const pair = kitePairs[i % kitePairs.length];
        particlesRef.current.push({
          x: spawnX + (Math.random() - 0.5) * 160,
          y: spawnY + (Math.random() - 0.5) * 80,
          size: Math.random() * 5 + 9,
          speedY: -(Math.random() * 1.1 + 0.8),
          speedX: (Math.random() - 0.5) * 1.6,
          rotation: (Math.random() - 0.5) * 0.5,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
          swayPhase: Math.random() * Math.PI * 2,
          color: pair.primary,
          secondaryColor: pair.secondary,
          type: i % 3 === 0 ? "marigold" : "kite",
          opacity: 0.95,
        });
      }
    }
  }, []);

  // Click anywhere on hero canvas: trigger New Year celebration burst
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    triggerNewYearFireworks(nx, ny);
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

    const kitePalettes = [
      { primary: "#e11d48", secondary: "#f59e0b" },
      { primary: "#059669", secondary: "#fde047" },
      { primary: "#f59e0b", secondary: "#68182E" },
      { primary: "#7c3aed", secondary: "#ec4899" },
      { primary: "#ea580c", secondary: "#fef08a" },
    ];

    const baseParticleCount = typeof window !== "undefined" && window.innerWidth < 768 ? 16 : 30;
    const particles: FestiveParticle[] = [];

    const createParticle = (yInitial?: number): FestiveParticle => {
      const rand = Math.random();
      const type: FestiveParticle["type"] =
        rand < 0.42 ? "kite" : rand < 0.78 ? "marigold" : "confetti";
      const palette = kitePalettes[Math.floor(Math.random() * kitePalettes.length)];
      const isKite = type === "kite";

      return {
        type,
        x: Math.random() * canvasDimsRef.current.width,
        y:
          yInitial !== undefined
            ? yInitial
            : Math.random() * canvasDimsRef.current.height,
        size: isKite ? Math.random() * 4 + 8 : Math.random() * 4 + 5,
        // Kites drift gently upward/diagonally; petals & confetti drift down
        speedY: isKite ? -(Math.random() * 0.55 + 0.35) : Math.random() * 0.8 + 0.45,
        speedX: isKite ? (Math.random() - 0.35) * 0.65 : (Math.random() - 0.5) * 0.5,
        rotation: isKite ? (Math.random() - 0.5) * 0.45 : Math.random() * Math.PI * 2,
        rotationSpeed: isKite ? (Math.random() - 0.5) * 0.01 : (Math.random() - 0.5) * 0.03,
        swayPhase: Math.random() * Math.PI * 2,
        color: type === "marigold" ? "#f97316" : palette.primary,
        secondaryColor: type === "marigold" ? "#fde047" : palette.secondary,
        opacity: Math.random() * 0.3 + 0.65,
      };
    };

    for (let i = 0; i < baseParticleCount; i++) {
      particles.push(createParticle());
    }
    particlesRef.current = particles;

    // New Year Rising Golden & Champagne Sparkles
    const sparkleCount = typeof window !== "undefined" && window.innerWidth < 768 ? 18 : 34;
    const sparkles: NewYearSparkle[] = [];
    const sparkleColors = ["239, 203, 77", "254, 240, 138", "255, 255, 255"];

    const createSparkle = (yInitial?: number): NewYearSparkle => ({
      x: Math.random() * canvasDimsRef.current.width,
      y: yInitial !== undefined ? yInitial : Math.random() * canvasDimsRef.current.height,
      size: Math.random() * 2.2 + 1.1,
      speedY: -(Math.random() * 0.45 + 0.2),
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5,
      maxOpacity: Math.random() * 0.55 + 0.3,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.05 + 0.02,
      color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)],
    });

    for (let i = 0; i < sparkleCount; i++) {
      sparkles.push(createSparkle());
    }
    sparklesRef.current = sparkles;

    const drawMiniKite = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      primary: string,
      secondary: string,
      alpha: number
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.globalAlpha = alpha;

      // Top diamond half
      c.fillStyle = primary;
      c.beginPath();
      c.moveTo(0, -size);
      c.lineTo(size * 0.85, 0);
      c.lineTo(0, size * 0.18);
      c.lineTo(-size * 0.85, 0);
      c.closePath();
      c.fill();

      // Bottom diamond half
      c.fillStyle = secondary;
      c.beginPath();
      c.moveTo(-size * 0.85, 0);
      c.lineTo(0, size * 0.18);
      c.lineTo(size * 0.85, 0);
      c.lineTo(0, size);
      c.closePath();
      c.fill();

      // Golden border
      c.strokeStyle = "#fde047";
      c.lineWidth = 0.8;
      c.beginPath();
      c.moveTo(0, -size);
      c.lineTo(size * 0.85, 0);
      c.lineTo(0, size);
      c.lineTo(-size * 0.85, 0);
      c.closePath();
      c.stroke();

      // Tail triangle & string
      c.fillStyle = "#efcb4d";
      c.beginPath();
      c.moveTo(0, size);
      c.lineTo(-size * 0.25, size * 1.4);
      c.lineTo(size * 0.25, size * 1.4);
      c.closePath();
      c.fill();

      c.strokeStyle = "rgba(254, 240, 138, 0.7)";
      c.lineWidth = 0.7;
      c.beginPath();
      c.moveTo(0, size * 1.4);
      c.quadraticCurveTo(size * 0.3, size * 1.8, -size * 0.15, size * 2.1);
      c.stroke();

      c.restore();
    };

    const drawMarigoldPetal = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      primary: string,
      secondary: string,
      alpha: number
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.globalAlpha = alpha;

      c.fillStyle = primary;
      c.beginPath();
      c.ellipse(0, 0, size * 0.65, size * 0.38, 0, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = secondary;
      c.beginPath();
      c.arc(0, 0, size * 0.22, 0, Math.PI * 2);
      c.fill();

      c.restore();
    };

    const drawStarConfetti = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      color: string,
      alpha: number
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.globalAlpha = alpha;
      c.fillStyle = color;

      c.beginPath();
      c.moveTo(0, -size * 0.65);
      c.lineTo(size * 0.2, -size * 0.2);
      c.lineTo(size * 0.65, 0);
      c.lineTo(size * 0.2, size * 0.2);
      c.lineTo(0, size * 0.65);
      c.lineTo(-size * 0.2, size * 0.2);
      c.lineTo(-size * 0.65, 0);
      c.lineTo(-size * 0.2, -size * 0.2);
      c.closePath();
      c.fill();

      c.restore();
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const { width, height } = canvasDimsRef.current;
      ctx.clearRect(0, 0, width, height);

      // 1. New Year Rising Champagne & Gold Sparkles
      const stars = sparklesRef.current;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y += s.speedY;
        s.x += s.speedX;
        s.twinklePhase += s.twinkleSpeed;

        const currentOpacity = s.maxOpacity * (0.55 + 0.45 * Math.sin(s.twinklePhase));

        if (s.y < -10 || s.x < -10 || s.x > width + 10) {
          stars[i] = createSparkle(height + 5);
          continue;
        }

        ctx.fillStyle = `rgba(${s.color}, ${Math.max(0, Math.min(1, currentOpacity))})`;
        ctx.shadowColor = "#fde047";
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 2. Drifting Sankranthi Kites, Marigolds & Festive Stars
      const pts = particlesRef.current;
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];
        p.swayPhase += 0.03;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.swayPhase) * 0.45;
        p.rotation += p.rotationSpeed;

        const outOfBounds =
          p.type === "kite" ? p.y < -40 || p.x < -40 || p.x > width + 40 : p.y > height + 30;

        if (outOfBounds) {
          if (pts.length > baseParticleCount) {
            pts.splice(i, 1);
            continue;
          } else {
            pts[i] = createParticle(p.type === "kite" ? height + 25 : -15);
            continue;
          }
        }

        if (p.type === "kite") {
          drawMiniKite(
            ctx,
            p.x,
            p.y,
            p.size,
            p.rotation + Math.sin(p.swayPhase) * 0.12,
            p.color,
            p.secondaryColor,
            p.opacity
          );
        } else if (p.type === "marigold") {
          drawMarigoldPetal(
            ctx,
            p.x,
            p.y,
            p.size,
            p.rotation,
            p.color,
            p.secondaryColor,
            p.opacity
          );
        } else {
          drawStarConfetti(ctx, p.x, p.y, p.size, p.rotation, p.secondaryColor, p.opacity);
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
      title="Click anywhere for a New Year & Sankranthi Celebration Burst! 🎆"
    >
      {/* Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Warm Maroon & Golden Sunrise Gradient along bottom */}
      <div
        className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(104, 24, 46, 0.55) 0%, rgba(239, 203, 77, 0.14) 45%, transparent 100%)",
        }}
      />

      {/* --- DESKTOP PROPS: UTTARAYANA SUN & SANKRANTHI PONGAL POT --- */}

      {/* Bottom Left: Uttarayana Sun & New Year Starburst */}
      <div className="hidden sm:flex absolute bottom-4 left-6 lg:left-12 items-end gap-3.5 z-20 pointer-events-auto">
        <div
          className="group relative cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            triggerNewYearFireworks(0.15, 0.75);
          }}
          title="Click for New Year Golden Fireworks! 🎆"
        >
          <SankranthiSunEmblem size="lg" />
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] uppercase font-semibold tracking-wider text-[var(--brand-gold-1)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--brand-maroon)]/90 px-2 py-0.5 rounded-full border border-[var(--brand-gold-1)]/40 pointer-events-none">
            ☀️ Uttarayana & New Year
          </span>
        </div>
      </div>

      {/* Bottom Right: Auspicious Sankranthi Pongal Pot & Sugarcane */}
      <div className="hidden sm:flex absolute bottom-4 right-6 lg:right-12 items-end gap-3.5 z-20 pointer-events-auto">
        <div
          className="group relative cursor-pointer flex flex-col items-center"
          onClick={(e) => {
            e.stopPropagation();
            triggerSankranthiKites(0.85, 0.7);
          }}
          title="Click for Sankranthi Harvest & Kite Blessings! 🪁"
        >
          <SankranthiPongalPot size="lg" withPetals={true} />
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] uppercase font-semibold tracking-wider text-[var(--brand-gold-1)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--brand-maroon)]/90 px-2 py-0.5 rounded-full border border-[var(--brand-gold-1)]/40 pointer-events-none">
            🌾 Sankranthi Blessings
          </span>
        </div>
      </div>

      {/* --- MOBILE VIEW PROPS --- */}
      <div className="sm:hidden absolute bottom-2 left-3 flex items-center gap-2 z-20 pointer-events-auto">
        <div
          onClick={(e) => {
            e.stopPropagation();
            triggerNewYearFireworks(0.25, 0.75);
          }}
          className="flex items-center gap-1 bg-[var(--brand-maroon)]/85 px-2.5 py-1 rounded-full border border-[var(--brand-gold-1)]/40 text-[10px] font-bold text-[var(--brand-gold-1)] active:scale-95 shadow-sm"
        >
          <span>🎆</span>
          <span>New Year Burst</span>
        </div>
      </div>

      <div className="sm:hidden absolute bottom-2 right-3 z-20 pointer-events-auto">
        <div
          onClick={(e) => {
            e.stopPropagation();
            triggerSankranthiKites(0.75, 0.75);
          }}
          className="flex items-center gap-1 bg-[var(--brand-maroon)]/85 px-2.5 py-1 rounded-full border border-[var(--brand-gold-1)]/40 text-[10px] font-bold text-[var(--brand-gold-1)] active:scale-95 shadow-sm"
        >
          <span>🪁</span>
          <span>Fly Kites</span>
        </div>
      </div>

      {/* Interactive Floating New Year & Sankranthi Action Bar (Top Right of Hero on Desktop) */}
      <div className="hidden lg:flex items-center gap-2 absolute top-6 right-8 z-20 pointer-events-auto">
        <button
          onClick={(e) => {
            e.stopPropagation();
            triggerNewYearFireworks(0.5, 0.4);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--brand-maroon)]/85 hover:bg-[var(--brand-maroon)] text-[var(--brand-gold-1)] text-xs font-semibold border border-[var(--brand-gold-1)]/40 shadow-md backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Celebrate Happy New Year with Golden Fireworks"
        >
          <PartyPopper className="w-3.5 h-3.5 text-amber-300" />
          <span>{celebrated ? "Happy New Year! 🎆" : "Fireworks 🎆"}</span>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            triggerSankranthiKites(0.5, 0.65);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--brand-maroon)]/85 hover:bg-[var(--brand-maroon)] text-[var(--brand-gold-1)] text-xs font-semibold border border-[var(--brand-gold-1)]/40 shadow-md backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Launch Colorful Makar Sankranthi Kites"
        >
          <Wind className="w-3.5 h-3.5 text-emerald-300" />
          <span>{kitesLaunched ? "Kites Soaring! 🪁" : "Fly Kites 🪁"}</span>
        </button>

        <Link
          href="/catalogue"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[var(--brand-maroon)] via-[#8b1538] to-[var(--brand-maroon)] hover:scale-105 active:scale-95 text-[var(--brand-gold-1)] text-xs font-bold border border-[var(--brand-gold-1)]/60 shadow-lg backdrop-blur-sm transition-all animate-blink"
          title="Explore New Year & Sankranthi Jewellery Specials"
        >
          <Sparkles className="w-4 h-4 text-[var(--brand-gold-1)]" />
          <span>Festive Specials ✨</span>
        </Link>
      </div>
    </div>
  );
}
