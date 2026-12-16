"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import Diya from "./Diya";
import { Sparkles, Flame, Rocket as RocketIcon } from "lucide-react";

interface SparkleParticle {
  type: "circle" | "star" | "ember";
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  maxOpacity: number;
  fadeSpeed: number;
  color: string;
  twinklePhase: number;
  twinkleSpeed: number;
}

interface CrackerParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  decay: number;
  gravity: number;
  friction: number;
  crackle: boolean;
  hasCrackled?: boolean;
  sparkle?: boolean;
}

interface CrackerRocket {
  x: number;
  y: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  trail: { x: number; y: number; alpha: number; size: number }[];
  burstType: "peony" | "willow" | "ring" | "crackle" | "multishot";
}

interface ActiveFountain {
  x: number;
  y: number;
  remainingFrames: number;
  color: string;
}

interface ActiveChakri {
  x: number;
  y: number;
  rotation: number;
  remainingFrames: number;
}

export default function DiwaliHeroEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // References to mutable canvas state
  const rocketsRef = useRef<CrackerRocket[]>([]);
  const crackerParticlesRef = useRef<CrackerParticle[]>([]);
  const fountainsRef = useRef<ActiveFountain[]>([]);
  const chakrisRef = useRef<ActiveChakri[]>([]);
  const canvasDimsRef = useRef({ width: 0, height: 0 });

  // UI Interactive States
  const [anarActive, setAnarActive] = useState(false);
  const [chakriActive, setChakriActive] = useState(false);
  const [celebrated, setCelebrated] = useState(false);

  // Vibrant festive color palettes for crackers
  const crackerColors = [
    "#efcb4d", // royal gold 1
    "#f9db72", // royal gold 2
    "#ff4444", // ruby crimson
    "#ff7a00", // festive fiery orange
    "#10b981", // auspicious emerald green
    "#38bdf8", // electric diamond blue
    "#c084fc", // regal violet
    "#ffffff", // pure white flash
  ];

  // Helper: Create an explosion at (x, y)
  const createExplosion = useCallback(
    (
      x: number,
      y: number,
      burstType: "peony" | "willow" | "ring" | "crackle" | "multishot" = "peony",
      customColor?: string
    ) => {
      const baseColor =
        customColor ||
        crackerColors[Math.floor(Math.random() * crackerColors.length)];
      const particles = crackerParticlesRef.current;
      const count =
        burstType === "willow" ? 55 : burstType === "ring" ? 40 : 50;

      if (burstType === "ring") {
        const ringRadiusSpeed = 3.5;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * ringRadiusSpeed,
            vy: Math.sin(angle) * ringRadiusSpeed,
            alpha: 1,
            color: baseColor,
            size: Math.random() * 2 + 1.5,
            decay: 0.016,
            gravity: 0.04,
            friction: 0.97,
            crackle: Math.random() < 0.35,
          });
        }
      } else if (burstType === "willow") {
        // Long drooping golden sparkling trails
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 3.5 + 0.8;
          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            color: Math.random() < 0.8 ? "#efcb4d" : "#fef08a",
            size: Math.random() * 2.2 + 1,
            decay: 0.009, // stays longer
            gravity: 0.065, // droops down like weeping willow
            friction: 0.96,
            crackle: false,
            sparkle: true,
          });
        }
      } else {
        // Peony / Multi-color / Crackle
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 4.2 + 1.2;
          const pColor =
            burstType === "multishot"
              ? crackerColors[Math.floor(Math.random() * crackerColors.length)]
              : baseColor;

          particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            color: pColor,
            size: Math.random() * 2.5 + 1.2,
            decay: Math.random() * 0.018 + 0.012,
            gravity: 0.05,
            friction: 0.96,
            crackle: burstType === "crackle" || Math.random() < 0.3,
          });
        }
      }
    },
    []
  );

  // Helper: Launch a rocket towards (targetX, targetY)
  const launchRocket = useCallback(
    (targetX?: number, targetY?: number) => {
      const { width, height } = canvasDimsRef.current;
      if (width === 0 || height === 0) return;

      const startX = targetX !== undefined ? targetX : Math.random() * (width * 0.8) + width * 0.1;
      const startY = height + 10;
      const destY = targetY !== undefined ? targetY : Math.random() * (height * 0.45) + height * 0.12;

      // Rocket speed and angle
      const dx = (targetX !== undefined ? targetX : startX + (Math.random() - 0.5) * 80) - startX;
      const dy = destY - startY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const speed = Math.random() * 2.5 + 8.5; // fast upward thrust

      const burstTypes: CrackerRocket["burstType"][] = [
        "peony",
        "willow",
        "ring",
        "crackle",
        "multishot",
      ];
      const burstType = burstTypes[Math.floor(Math.random() * burstTypes.length)];
      const color = crackerColors[Math.floor(Math.random() * crackerColors.length)];

      rocketsRef.current.push({
        x: startX,
        y: startY,
        targetY: destY,
        vx: (dx / distance) * speed,
        vy: (dy / distance) * speed,
        color,
        trail: [],
        burstType,
      });
    },
    []
  );

  // Helper: Trigger Anar (Flower Pot Fountain)
  const triggerAnar = useCallback((xPos?: number) => {
    const { width, height } = canvasDimsRef.current;
    if (width === 0 || height === 0) return;

    setAnarActive(true);
    setTimeout(() => setAnarActive(false), 3500);

    const positions =
      xPos !== undefined
        ? [xPos]
        : [width * 0.18, width * 0.82]; // both flanks

    positions.forEach((x) => {
      fountainsRef.current.push({
        x,
        y: height - 12,
        remainingFrames: 180, // ~3 seconds at 60fps
        color: "#fef08a",
      });
    });
  }, []);

  // Helper: Trigger Ground Chakri (Spinner)
  const triggerChakri = useCallback(() => {
    const { width, height } = canvasDimsRef.current;
    if (width === 0 || height === 0) return;

    setChakriActive(true);
    setTimeout(() => setChakriActive(false), 3000);

    chakrisRef.current.push({
      x: width * 0.5,
      y: height - 20,
      rotation: 0,
      remainingFrames: 160,
    });
  }, []);

  // Grand Diwali Cracker & Confetti Celebration
  const triggerGrandCelebration = useCallback(() => {
    setCelebrated(true);
    setTimeout(() => setCelebrated(false), 3000);

    const { width, height } = canvasDimsRef.current;

    // Launch 4 staggered rockets across screen
    launchRocket(width * 0.25, height * 0.22);
    setTimeout(() => launchRocket(width * 0.75, height * 0.25), 250);
    setTimeout(() => launchRocket(width * 0.5, height * 0.18), 500);
    setTimeout(() => launchRocket(width * 0.35, height * 0.3), 750);

    // Ignite Anar fountain on flanks
    triggerAnar();

    // Trigger golden celebratory sparkler bursts
    const festiveColors = ["#efcb4d", "#f9db72", "#f59e0b", "#fbbf24", "#ea580c", "#ffffff"];
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { x: 0.2, y: 0.65 },
      colors: festiveColors,
      shapes: ["circle", "star"],
      scalar: 0.9,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { x: 0.8, y: 0.65 },
      colors: festiveColors,
      shapes: ["circle", "star"],
      scalar: 0.9,
      disableForReducedMotion: true,
    });
  }, [launchRocket, triggerAnar]);

  // Click on hero canvas: Launch interactive cracker rocket to click spot!
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Launch rocket targeted at user's click!
    launchRocket(clickX, clickY);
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

    // Warm ambient floating stardust & embers
    const ambientColors = [
      "rgba(239, 203, 77, ",
      "rgba(249, 219, 114, ",
      "rgba(251, 191, 36, ",
      "rgba(245, 158, 11, ",
      "rgba(254, 240, 138, ",
      "rgba(255, 255, 255, ",
    ];

    const particleCount = typeof window !== "undefined" && window.innerWidth < 768 ? 20 : 35;
    const ambientParticles: SparkleParticle[] = [];

    const createAmbientParticle = (yInitial?: number): SparkleParticle => {
      const typeRand = Math.random();
      const type: SparkleParticle["type"] =
        typeRand < 0.6 ? "circle" : typeRand < 0.85 ? "star" : "ember";

      return {
        type,
        x: Math.random() * canvasDimsRef.current.width,
        y: yInitial !== undefined ? yInitial : Math.random() * canvasDimsRef.current.height,
        size: type === "star" ? Math.random() * 2 + 1.8 : Math.random() * 2 + 0.8,
        speedY: -(Math.random() * 0.4 + 0.15),
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.4,
        maxOpacity: Math.random() * 0.6 + 0.25,
        fadeSpeed: Math.random() * 0.008 + 0.004,
        color: ambientColors[Math.floor(Math.random() * ambientColors.length)],
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.04 + 0.02,
      };
    };

    for (let i = 0; i < particleCount; i++) {
      ambientParticles.push(createAmbientParticle());
    }

    // Auto-launch rockets periodically (every 3 - 5 seconds)
    let lastAutoRocketTime = Date.now();

    // Star drawing utility
    const drawStar = (
      c: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      spikes: number,
      outerRadius: number,
      innerRadius: number
    ) => {
      let rot = (Math.PI / 2) * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      c.beginPath();
      c.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        c.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        c.lineTo(x, y);
        rot += step;
      }
      c.lineTo(cx, cy - outerRadius);
      c.closePath();
      c.fill();
    };

    // Intersection observer to pause when scrolled out of view
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    // MAIN RENDER LOOP
    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const { width, height } = canvasDimsRef.current;
      ctx.clearRect(0, 0, width, height);

      // Periodic auto cracker rocket launch
      const now = Date.now();
      if (now - lastAutoRocketTime > 3800 && Math.random() < 0.04) {
        launchRocket();
        lastAutoRocketTime = now;
      }

      // 1. RENDER AMBIENT DIWALI STARDUST & FLOATING EMBERS
      for (let i = 0; i < ambientParticles.length; i++) {
        const p = ambientParticles[i];
        p.y += p.speedY;
        p.x += p.speedX;
        p.twinklePhase += p.twinkleSpeed;

        const currentOpacity =
          p.maxOpacity * (0.6 + 0.4 * Math.sin(p.twinklePhase));

        if (p.y < -10 || p.x < -10 || p.x > width + 10) {
          ambientParticles[i] = createAmbientParticle(height + 5);
          continue;
        }

        ctx.fillStyle = `${p.color}${Math.max(0, Math.min(1, currentOpacity))})`;
        if (p.type === "star") {
          ctx.shadowColor = "#fde047";
          ctx.shadowBlur = 4;
          drawStar(ctx, p.x, p.y, 4, p.size * 1.4, p.size * 0.5);
          ctx.shadowBlur = 0;
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. RENDER ACTIVE ANAR (FLOWER POT FOUNTAIN)
      for (let i = fountainsRef.current.length - 1; i >= 0; i--) {
        const f = fountainsRef.current[i];
        f.remainingFrames--;

        if (f.remainingFrames <= 0) {
          fountainsRef.current.splice(i, 1);
          continue;
        }

        // Emit 5-8 golden sparks per frame shooting upward in a cone
        const sparkCount = Math.floor(Math.random() * 4) + 4;
        for (let s = 0; s < sparkCount; s++) {
          // Angle centered upwards (-PI/2) with spread
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.55;
          const speed = Math.random() * 8.5 + 4.5;
          const isWhiteHot = Math.random() < 0.35;

          crackerParticlesRef.current.push({
            x: f.x + (Math.random() - 0.5) * 6,
            y: f.y - 10,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            color: isWhiteHot ? "#ffffff" : Math.random() < 0.6 ? "#efcb4d" : "#f59e0b",
            size: Math.random() * 2.2 + 1.2,
            decay: Math.random() * 0.022 + 0.016,
            gravity: 0.22, // falls back down gracefully
            friction: 0.98,
            crackle: Math.random() < 0.25,
          });
        }

        // Draw intense glowing fountain nozzle
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.shadowColor = "#f59e0b";
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(f.x, f.y - 10, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 3. RENDER ACTIVE CHAKRI (GROUND SPINNER)
      for (let i = chakrisRef.current.length - 1; i >= 0; i--) {
        const c = chakrisRef.current[i];
        c.remainingFrames--;
        c.rotation += 0.45; // rapid spin

        if (c.remainingFrames <= 0) {
          chakrisRef.current.splice(i, 1);
          continue;
        }

        // Emit tangential sparks around perimeter
        for (let s = 0; s < 4; s++) {
          const sparkAngle = c.rotation + (s * Math.PI) / 2;
          const speed = Math.random() * 4.5 + 2.5;

          crackerParticlesRef.current.push({
            x: c.x + Math.cos(sparkAngle) * 14,
            y: c.y + Math.sin(sparkAngle) * 5,
            vx: Math.cos(sparkAngle + Math.PI / 2) * speed,
            vy: Math.sin(sparkAngle + Math.PI / 2) * (speed * 0.4) - 1,
            alpha: 1,
            color: Math.random() < 0.5 ? "#efcb4d" : Math.random() < 0.8 ? "#f97316" : "#ffffff",
            size: Math.random() * 2 + 1,
            decay: 0.028,
            gravity: 0.1,
            friction: 0.96,
            crackle: Math.random() < 0.2,
          });
        }

        // Draw glowing spinning center
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.shadowColor = "#efcb4d";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.shadowBlur = 0;
      }

      // 4. RENDER & UPDATE CRACKER ROCKETS
      const rockets = rocketsRef.current;
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];

        // Store trail
        r.trail.push({
          x: r.x,
          y: r.y,
          alpha: 1,
          size: Math.random() * 2.5 + 1.2,
        });
        if (r.trail.length > 12) r.trail.shift();

        // Move rocket
        r.x += r.vx;
        r.y += r.vy;

        // Draw trail sparks with fiery glow
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          pt.alpha -= 0.08;
          ctx.fillStyle = `rgba(255, 235, 150, ${Math.max(0, pt.alpha)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size * (t / r.trail.length), 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw bright fiery rocket head
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Check if rocket has reached peak or target
        if (r.y <= r.targetY || r.vy >= -0.5) {
          // EXPLODE!
          createExplosion(r.x, r.y, r.burstType, r.color);

          // Small flash of light at detonation
          ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
          ctx.beginPath();
          ctx.arc(r.x, r.y, 24, 0, Math.PI * 2);
          ctx.fill();

          rockets.splice(i, 1);
        }
      }

      // 5. RENDER & UPDATE CRACKER EXPLOSION PARTICLES
      const cp = crackerParticlesRef.current;
      for (let i = cp.length - 1; i >= 0; i--) {
        const p = cp[i];

        p.vx *= p.friction;
        p.vy *= p.friction;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        // Secondary crackle micro-burst (pop-pop patakha effect)
        if (p.crackle && !p.hasCrackled && p.alpha < 0.35 && Math.random() < 0.15) {
          p.hasCrackled = true;
          // Spawn 3 tiny micro sparks
          for (let m = 0; m < 3; m++) {
            const mAngle = Math.random() * Math.PI * 2;
            const mSpeed = Math.random() * 2 + 0.8;
            cp.push({
              x: p.x,
              y: p.y,
              vx: Math.cos(mAngle) * mSpeed,
              vy: Math.sin(mAngle) * mSpeed,
              alpha: 0.85,
              color: "#ffffff",
              size: 1.2,
              decay: 0.045,
              gravity: 0.08,
              friction: 0.94,
              crackle: false,
            });
          }
        }

        if (p.alpha <= 0) {
          cp.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.fillStyle = p.color;

        if (p.sparkle && Math.random() < 0.4) {
          // Twinkling golden willow spark
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = "#fef08a";
          ctx.shadowBlur = 6;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, [createExplosion, launchRocket]);

  return (
    <div
      ref={containerRef}
      onClick={handleCanvasClick}
      className="absolute inset-0 pointer-events-auto z-10 overflow-hidden cursor-crosshair select-none"
      title="Click anywhere to launch Diwali crackers!"
    >
      {/* Dynamic Fireworks & Crackers Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Warm Ambient Golden Light Gradients on bottom */}
      <div
        className="absolute bottom-0 inset-x-0 h-36 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(104, 24, 46, 0.5) 0%, rgba(239, 203, 77, 0.1) 45%, transparent 100%)",
        }}
      />

      {/* --- DESKTOP CRACKER GROUND PROPS --- */}

      {/* Bottom Left: Traditional Diya & Anar (Flowerpot Cracker) */}
      <div className="hidden sm:flex absolute bottom-4 left-6 lg:left-12 items-end gap-3.5 z-20 pointer-events-auto">
        {/* Glowing Diya */}
        {/* <div
          className="group relative cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            launchRocket();
          }}
          title="Click to launch Sky Rocket 🚀"
        >
          <Diya size="lg" variant="brass" withGlow={true} animated={true} />
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] uppercase font-semibold tracking-wider text-[var(--brand-gold-1)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--brand-maroon)]/90 px-2 py-0.5 rounded-full border border-[var(--brand-gold-1)]/40 pointer-events-none">
            🚀 Sky Shot
          </span>
        </div> */}

        {/* Traditional Indian Anar (Flower Pot Cracker) Prop */}
        <div
          className="group relative cursor-pointer flex flex-col items-center"
          onClick={(e) => {
            e.stopPropagation();
            triggerAnar();
          }}
          title="Click to light Anar (Flower Pot Fountain)! 🎆"
        >
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] uppercase font-semibold tracking-wider text-[var(--brand-gold-1)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--brand-maroon)]/90 px-2 py-0.5 rounded-full border border-[var(--brand-gold-1)]/40 pointer-events-none">
            🎆 Light Anar
          </span>

          {/* Anar SVG */}
          <div className="relative w-10 h-12 transition-transform duration-200 group-hover:scale-110">
            {/* Spark nozzle if active */}
            {anarActive && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-yellow-200 animate-ping opacity-90" />
            )}
            <svg
              viewBox="0 0 40 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-md"
            >
              {/* Burning Fuse Tip */}
              <line
                x1="20"
                y1="3"
                x2="20"
                y2="9"
                stroke="#d97706"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="20"
                cy="3"
                r="2.5"
                fill="#fbbf24"
                className="animate-pulse"
              />

              {/* Anar Cone Body */}
              <path
                d="M 18 9 L 22 9 L 34 44 C 34 46, 6 46, 6 44 Z"
                fill="url(#anar-grad)"
                stroke="#d97706"
                strokeWidth="1"
              />

              {/* Decorative Festive Bands */}
              <path
                d="M 15 22 L 25 22"
                stroke="#fde047"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 11 34 L 29 34"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              <defs>
                <linearGradient
                  id="anar-grad"
                  x1="6"
                  y1="9"
                  x2="34"
                  y2="46"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#efcb4d" />
                  <stop offset="35%" stopColor="#dc2626" />
                  <stop offset="70%" stopColor="#7f1d1d" />
                  <stop offset="100%" stopColor="#450a0a" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="text-[10px] font-bold text-[var(--brand-gold-1)]/90 tracking-wider mt-0.5">
            ANAR
          </span>
        </div>
      </div>

      {/* Bottom Center: Ground Chakri (Spinner) */}
      <div className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center z-20 pointer-events-auto">
        <div
          className="group relative cursor-pointer flex flex-col items-center"
          onClick={(e) => {
            e.stopPropagation();
            triggerChakri();
          }}
          title="Click to spin Chakri (Ground Spinner)! 🌀"
        >
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] uppercase font-semibold tracking-wider text-[var(--brand-gold-1)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--brand-maroon)]/90 px-2 py-0.5 rounded-full border border-[var(--brand-gold-1)]/40 pointer-events-none">
            🌀 Spin Chakri
          </span>

          <div
            className={`w-10 h-10 transition-transform ${chakriActive ? "animate-spin" : "group-hover:rotate-45"
              }`}
          >
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-md"
            >
              {/* Circular Spiral Chakri Body */}
              <circle
                cx="24"
                cy="24"
                r="22"
                fill="#b91c1c"
                stroke="#efcb4d"
                strokeWidth="2"
              />
              <path
                d="M 24 2 A 22 22 0 0 1 46 24 L 24 24 Z"
                fill="#efcb4d"
                opacity="0.9"
              />
              <path
                d="M 24 46 A 22 22 0 0 1 2 24 L 24 24 Z"
                fill="#15803d"
                opacity="0.9"
              />
              <circle
                cx="24"
                cy="24"
                r="10"
                fill="#7f1d1d"
                stroke="#fde047"
                strokeWidth="1.5"
              />
              <circle cx="24" cy="24" r="3.5" fill="#ffffff" />
            </svg>
          </div>
          <span className="text-[10px] font-bold text-[var(--brand-gold-1)]/90 tracking-wider mt-0.5">
            CHAKRI
          </span>
        </div>
      </div>

      {/* Bottom Right: Traditional Rocket in Bottle & Diya */}
      <div className="hidden sm:flex absolute bottom-4 right-6 lg:right-12 items-end gap-3.5 z-20 pointer-events-auto">
        {/* Traditional Rocket Cracker Prop */}
        <div
          className="group relative cursor-pointer flex flex-col items-center"
          onClick={(e) => {
            e.stopPropagation();
            launchRocket();
          }}
          title="Click to launch Diwali Rocket! 🚀"
        >
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] uppercase font-semibold tracking-wider text-[var(--brand-gold-1)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--brand-maroon)]/90 px-2 py-0.5 rounded-full border border-[var(--brand-gold-1)]/40 pointer-events-none">
            🚀 Launch Rocket
          </span>

          <div className="relative w-8 h-12 transition-transform duration-200 group-hover:-translate-y-1">
            <svg
              viewBox="0 0 32 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-md"
            >
              {/* Rocket Wooden Stick */}
              <line
                x1="16"
                y1="18"
                x2="16"
                y2="46"
                stroke="#d97706"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Rocket Body */}
              <rect
                x="12"
                y="12"
                width="8"
                height="16"
                rx="1"
                fill="#dc2626"
                stroke="#efcb4d"
                strokeWidth="1"
              />
              {/* Conical Nose */}
              <polygon points="12,12 16,3 20,12" fill="#efcb4d" />
              {/* Festive Stripes */}
              <line
                x1="12"
                y1="17"
                x2="20"
                y2="17"
                stroke="#ffffff"
                strokeWidth="1.2"
              />
              <line
                x1="12"
                y1="22"
                x2="20"
                y2="22"
                stroke="#15803d"
                strokeWidth="1.2"
              />
            </svg>
          </div>
          <span className="text-[10px] font-bold text-[var(--brand-gold-1)]/90 tracking-wider mt-0.5">
            ROCKET
          </span>
        </div>

        {/* Diya */}
        {/* <div
          className="group relative cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            triggerGrandCelebration();
          }}
          title="Click for Grand Diwali Crackers! ✨"
        >
          <Diya size="lg" variant="brass" withGlow={true} animated={true} />
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] uppercase font-semibold tracking-wider text-[var(--brand-gold-1)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[var(--brand-maroon)]/90 px-2 py-0.5 rounded-full border border-[var(--brand-gold-1)]/40 pointer-events-none">
            ✨ Celebrate All
          </span>
        </div> */}
      </div>

      {/* --- MOBILE VIEW CRACKER PROPS --- */}
      <div className="sm:hidden absolute bottom-2 left-3 flex items-center gap-2 z-20 pointer-events-auto">
        <div
          onClick={(e) => {
            e.stopPropagation();
            launchRocket();
          }}
          className="flex items-center gap-1 bg-[var(--brand-maroon)]/85 px-2.5 py-1 rounded-full border border-[var(--brand-gold-1)]/40 text-[10px] font-bold text-[var(--brand-gold-1)] active:scale-95"
        >
          <span>🚀</span>
          <span>Rocket</span>
        </div>
        <div
          onClick={(e) => {
            e.stopPropagation();
            triggerAnar();
          }}
          className="flex items-center gap-1 bg-[var(--brand-maroon)]/85 px-2.5 py-1 rounded-full border border-[var(--brand-gold-1)]/40 text-[10px] font-bold text-[var(--brand-gold-1)] active:scale-95"
        >
          <span>🎆</span>
          <span>Anar</span>
        </div>
      </div>

      <div className="sm:hidden absolute bottom-2 right-3 z-20 pointer-events-auto">
        <div
          onClick={(e) => {
            e.stopPropagation();
            triggerGrandCelebration();
          }}
          className="flex items-center gap-1 bg-[var(--brand-maroon)]/85 px-2.5 py-1 rounded-full border border-[var(--brand-gold-1)]/40 text-[10px] font-bold text-[var(--brand-gold-1)] active:scale-95"
        >
          <span>✨</span>
          <span>Burst All</span>
        </div>
      </div>

      {/* Interactive Floating Diwali Festive Controls (Desktop Top Right of Hero) */}
      <div className="hidden lg:flex items-center gap-2 absolute top-6 right-8 z-20 pointer-events-auto">
        <button
          onClick={(e) => {
            e.stopPropagation();
            launchRocket();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--brand-maroon)]/85 hover:bg-[var(--brand-maroon)] text-[var(--brand-gold-1)] text-xs font-semibold border border-[var(--brand-gold-1)]/40 shadow-md backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Launch Sky Shot Rocket"
        >
          <RocketIcon className="w-3.5 h-3.5" />
          <span>Launch Rocket</span>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            triggerAnar();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--brand-maroon)]/85 hover:bg-[var(--brand-maroon)] text-[var(--brand-gold-1)] text-xs font-semibold border border-[var(--brand-gold-1)]/40 shadow-md backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Ignite Anar Fountain"
        >
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          <span>Light Anar</span>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            triggerGrandCelebration();
          }}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[var(--brand-maroon)] via-[#8b1538] to-[var(--brand-maroon)] hover:scale-105 active:scale-95 text-[var(--brand-gold-1)] text-xs font-bold border border-[var(--brand-gold-1)]/60 shadow-lg backdrop-blur-sm transition-all cursor-pointer animate-blink"
          title="Celebrate Diwali Fireworks Finale!"
        >
          <Sparkles className="w-4 h-4 text-[var(--brand-gold-1)]" />
          <span>{celebrated ? "Happy Diwali! 🪔" : "Burst Crackers 🎆"}</span>
        </button>
      </div>
    </div>
  );
}
