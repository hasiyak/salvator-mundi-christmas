"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface SleighPreloaderProps {
  visible: boolean;
  onFinish: () => void;
}

interface SparkleDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  twinkle: number;
}

interface PreloaderFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  swayPhase: number;
  swaySpeed: number;
  alpha: number;
}

/**
 * Compact, Silky 60/120fps Christmas Preloader:
 * - A little walking Santa Claus ("podi naththal siya") & the loading bar share
 *   the exact same luminous Bethlehem champagne-gold color (#fce7b2 -> #e6b450)
 * - The Christmas tree starts faint & muted in a cool dim midnight tone
 * - As loading reaches 100% and Little Santa arrives in front of the tree,
 *   the exact loading gold color flows upward into the tree and lights up its star!
 */
export default function SleighPreloader({
  visible,
  onFinish,
}: SleighPreloaderProps) {
  const [isParting, setIsParting] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const innerTubeRef = useRef<HTMLDivElement | null>(null);
  const fillWrapRef = useRef<HTMLDivElement | null>(null);
  const starFlareRef = useRef<HTMLDivElement | null>(null);
  const santaRef = useRef<HTMLDivElement | null>(null);
  const leftLegRef = useRef<HTMLImageElement | null>(null);
  const rightLegRef = useRef<HTMLImageElement | null>(null);
  const treeRef = useRef<HTMLDivElement | null>(null);
  const treeLitClipRef = useRef<HTMLDivElement | null>(null);
  const treeGlowRef = useRef<HTMLDivElement | null>(null);
  const treeStarFlareRef = useRef<HTMLDivElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!visible) {
      setIsParting(false);
      return;
    }

    setIsParting(false);
    if (pctTextRef.current) {
      pctTextRef.current.textContent = "0%";
    }

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext("2d") : null;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Cached layout metrics (measured only on mount/resize — NEVER inside RAF)
    let trackLeft = 0;
    let trackTop = 0;
    let trackWidth = 440;
    let innerWidth = 428;
    let santaWidth = 44;
    let treeWidth = 42;
    let treeHeight = 68;
    let treeRightOffset = 14;

    const measure = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas && ctx) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      if (trackRef.current) {
        const rect = trackRef.current.getBoundingClientRect();
        trackLeft = rect.left;
        trackTop = rect.top;
        trackWidth = rect.width;
      }
      if (innerTubeRef.current) {
        innerWidth = innerTubeRef.current.clientWidth;
      }
      if (santaRef.current) {
        santaWidth = santaRef.current.offsetWidth || 44;
      }
      if (treeRef.current) {
        treeWidth = treeRef.current.offsetWidth || 42;
        treeHeight = treeRef.current.offsetHeight || 68;
        const rightStyle = window.getComputedStyle(treeRef.current).right;
        treeRightOffset = Number.parseFloat(rightStyle) || 14;
      }
    };

    measure();
    window.addEventListener("resize", measure);

    const resizeObserver =
      typeof ResizeObserver !== "undefined" && trackRef.current
        ? new ResizeObserver(() => measure())
        : null;
    if (resizeObserver && trackRef.current) {
      resizeObserver.observe(trackRef.current);
    }

    const sparkles: SparkleDot[] = [];
    const flakeCount = width < 640 ? 48 : 78;
    const flakes: PreloaderFlake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      vy: 0.45 + Math.random() * 0.95,
      vx: -0.18 + Math.random() * 0.36,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.018,
      alpha: 0.28 + Math.random() * 0.56,
    }));
    const duration = 3200;
    const holdAtFullMs = 460;
    const partingDurationMs = 1320;
    const startTime = performance.now();
    let prevNow = startTime;
    let lastPct = -1;
    let walkPhase = 0;
    let sparkleAcc = 0;
    let treeSparkleBurstDone = false;
    let rafId = 0;
    let finishTimer: ReturnType<typeof setTimeout> | null = null;
    let partingStarted = false;
    let finished = false;

    const triggerPartingReveal = () => {
      if (partingStarted) return;
      partingStarted = true;
      setIsParting(true);
      finishTimer = setTimeout(() => {
        if (finished) return;
        finished = true;
        onFinish();
      }, partingDurationMs);
    };

    // Safety fallback in case requestAnimationFrame is throttled in a background tab
    const safetyTimer = setTimeout(triggerPartingReveal, duration + holdAtFullMs + 1400);

    const frame = (now: number) => {
      const dtMs = Math.min(34, Math.max(4, now - prevNow));
      const dtScale = dtMs / 16.667;
      prevNow = now;

      const elapsed = Math.max(0, now - startTime);
      const raw = Math.min(1, elapsed / duration);
      // Silky cosine-in-out curve for effortless acceleration & gentle arrival
      const ease = 0.5 - 0.5 * Math.cos(raw * Math.PI);
      // Instantaneous walk velocity (0 at start & 0 at finish -> natural stride slow-down)
      const walkSpeed = Math.sin(raw * Math.PI);

      const pct = Math.min(100, Math.round(ease * 100));
      if (pct !== lastPct) {
        lastPct = pct;
        if (pctTextRef.current) {
          pctTextRef.current.textContent = `${pct}%`;
        }
      }

      // 1. GPU-composited matching golden loading bar fill
      const fillScale = 0.04 + ease * 0.96;
      if (fillWrapRef.current) {
        fillWrapRef.current.style.transform = `scaleX(${fillScale.toFixed(5)})`;
      }

      // Crisp 4-point golden leading star flare
      if (starFlareRef.current) {
        const flareX = Math.max(8, fillScale * innerWidth);
        starFlareRef.current.style.transform = `translate3d(${flareX.toFixed(2)}px, -50%, 0)`;
      }

      // 2. Walk Little Santa smoothly across the bar, stopping closely in front of the tree
      const startX = 10;
      // Offset accounts for ~13% transparent margin on right of santa-body.png so visual gap stays cozy (~6-8px)
      const safeGapBeforeTree = width < 640 ? -6 : -8;
      const endX = Math.max(
        startX,
        trackWidth - treeRightOffset - treeWidth - santaWidth - safeGapBeforeTree
      );
      const santaX = startX + ease * (endX - startX);

      // Advance natural walking stride proportional to Santa's real movement speed
      walkPhase += dtScale * (0.28 * walkSpeed);
      const strideSin = Math.sin(walkPhase);
      const stride = strideSin * 20 * Math.min(1, walkSpeed * 1.45);
      const leftLift = Math.max(0, strideSin) * -1.8 * walkSpeed;
      const rightLift = Math.max(0, -strideSin) * -1.8 * walkSpeed;
      const stepBobY = -Math.abs(strideSin) * 2.4 * walkSpeed;
      const leanDeg = 2.8 * walkSpeed + Math.cos(walkPhase) * 1.3 * walkSpeed;

      if (santaRef.current) {
        santaRef.current.style.transform = `translate3d(${santaX.toFixed(2)}px, ${stepBobY.toFixed(2)}px, 0) rotate(${leanDeg.toFixed(2)}deg)`;
      }
      if (leftLegRef.current) {
        leftLegRef.current.style.transform = `translate3d(0, ${leftLift.toFixed(2)}px, 0) rotate(${stride.toFixed(2)}deg)`;
      }
      if (rightLegRef.current) {
        rightLegRef.current.style.transform = `translate3d(0, ${rightLift.toFixed(2)}px, 0) rotate(${(-stride).toFixed(2)}deg)`;
      }

      // 3. Transfer the exact loading gold color UPWARD into the dim Christmas tree (68% -> 100%)
      const colorFill = Math.max(0, Math.min(1, (ease - 0.68) / 0.32));
      const smoothTreeFill =
        colorFill * colorFill * (3 - 2 * colorFill); // smoothstep 0..1

      if (treeLitClipRef.current) {
        const topClipPct = (1 - smoothTreeFill) * 100;
        treeLitClipRef.current.style.clipPath = `inset(${topClipPct.toFixed(2)}% 0 0 0)`;
        treeLitClipRef.current.style.opacity =
          colorFill > 0.005 ? (0.35 + smoothTreeFill * 0.65).toFixed(3) : "0";
      }

      if (treeGlowRef.current) {
        treeGlowRef.current.style.opacity = (smoothTreeFill * 0.92).toFixed(3);
        treeGlowRef.current.style.transform = `scale(${(0.75 + smoothTreeFill * 0.3).toFixed(3)})`;
      }

      if (treeStarFlareRef.current) {
        const starReveal = Math.max(0, (smoothTreeFill - 0.72) / 0.28);
        treeStarFlareRef.current.style.opacity = starReveal.toFixed(3);
        treeStarFlareRef.current.style.transform = `translate(-50%, -50%) scale(${(0.4 + starReveal * 0.7).toFixed(3)})`;
      }

      // 4. Draw gentle falling snowflakes + golden stardust behind Little Santa + tree burst!
      if (ctx) {
        ctx.clearRect(0, 0, width, height);

        // Gentle crystalline snow falling across the loading screen
        ctx.save();
        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.swayPhase += f.swaySpeed * dtScale;
          f.x += (f.vx + Math.sin(f.swayPhase) * 0.28) * dtScale;
          f.y += f.vy * dtScale;
          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x < -8) f.x = width + 8;
          if (f.x > width + 8) f.x = -8;

          ctx.fillStyle = `rgba(232, 244, 255, ${f.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();

          // Tiny delicate crystal cross sparkle on larger flakes
          if (f.r > 2.15) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${(f.alpha * 0.55).toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(f.x - f.r * 1.45, f.y);
            ctx.lineTo(f.x + f.r * 1.45, f.y);
            ctx.moveTo(f.x, f.y - f.r * 1.45);
            ctx.lineTo(f.x, f.y + f.r * 1.45);
            ctx.stroke();
          }
        }
        ctx.restore();

        if (raw < 0.96) {
          sparkleAcc += dtScale * (1.2 + walkSpeed * 0.9);
          const emitCount = Math.floor(sparkleAcc);
          sparkleAcc -= emitCount;

          const trailX = trackLeft + santaX + santaWidth * 0.25;
          const trailY = trackTop - 6;

          for (let i = 0; i < emitCount; i++) {
            sparkles.push({
              x: trailX + (Math.random() - 0.5) * 18,
              y: trailY + (Math.random() - 0.5) * 14,
              vx: -(0.35 + Math.random() * 0.85),
              vy: -(0.1 + Math.random() * 0.45),
              r: 0.9 + Math.random() * 1.6,
              life: 0,
              maxLife: 30 + Math.random() * 26,
              twinkle: Math.random() * Math.PI * 2,
            });
          }
        }

        // Celebratory golden magic shimmer around the Christmas tree as it hits full golden light
        if (smoothTreeFill >= 0.92 && !treeSparkleBurstDone) {
          treeSparkleBurstDone = true;
          const treeCenterX =
            trackLeft + trackWidth - treeRightOffset - treeWidth * 0.5;
          const treeCenterY = trackTop - treeHeight * 0.52;

          for (let i = 0; i < 22; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 0.45 + Math.random() * 1.35;
            sparkles.push({
              x: treeCenterX + (Math.random() - 0.5) * treeWidth * 0.8,
              y: treeCenterY + (Math.random() - 0.5) * treeHeight * 0.85,
              vx: Math.cos(angle) * speed * 0.75,
              vy: Math.sin(angle) * speed * 0.65 - 0.45,
              r: 1.1 + Math.random() * 1.9,
              life: 0,
              maxLife: 34 + Math.random() * 28,
              twinkle: Math.random() * Math.PI * 2,
            });
          }
        }

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (let i = sparkles.length - 1; i >= 0; i--) {
          const sp = sparkles[i];
          sp.x += sp.vx * dtScale;
          sp.y += sp.vy * dtScale;
          sp.life += dtScale;
          const ratio = 1 - sp.life / sp.maxLife;
          if (ratio <= 0) {
            sparkles.splice(i, 1);
            continue;
          }
          const tw = 0.5 + 0.5 * Math.sin(now * 0.015 + sp.twinkle);
          const a = ratio * tw * 0.92;

          // Warm Bethlehem champagne-gold sparkle matching Santa, bar & tree
          ctx.fillStyle = `rgba(252, 231, 178, ${a})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();

          if (sp.r > 1.7) {
            ctx.strokeStyle = `rgba(255, 248, 224, ${a * 0.88})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(sp.x - sp.r * 2.1, sp.y);
            ctx.lineTo(sp.x + sp.r * 2.1, sp.y);
            ctx.moveTo(sp.x, sp.y - sp.r * 2.1);
            ctx.lineTo(sp.x, sp.y + sp.r * 2.1);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      if (elapsed < duration + holdAtFullMs) {
        rafId = requestAnimationFrame(frame);
      } else {
        triggerPartingReveal();
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      if (finishTimer) clearTimeout(finishTimer);
      clearTimeout(safetyTimer);
      window.removeEventListener("resize", measure);
      resizeObserver?.disconnect();
    };
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sleigh-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-5 sm:px-6 select-none"
        >
          {/* Royal Velvet Theatre Curtain Valance & Golden Rod Along Top Edge (Appears as Curtains Part) */}
          <motion.div
            aria-hidden="true"
            initial={{ y: "-100%", opacity: 0 }}
            animate={
              isParting
                ? { y: ["0%", "0%", "-120%"], opacity: [0, 1, 0] }
                : { y: "-100%", opacity: 0 }
            }
            transition={{ duration: 1.15, times: [0, 0.25, 1], ease: [0.65, 0, 0.22, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-5 sm:h-7"
            style={{
              background:
                "linear-gradient(180deg, #030712 0%, #0b1c3a 62%, #183666 86%, #d9b066 93%, #fff4cf 97%, #9c7432 100%)",
              boxShadow: "0 8px 26px rgba(2, 6, 16, 0.85)",
            }}
          />

          {/* Left Midnight Jerusalem Sky Panel -> Sweeps Open Like Pleated Velvet Curtain at 100% */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "0%", scaleX: 1, skewX: "0deg" }}
            animate={
              isParting
                ? { x: "-102%", scaleX: 0.34, skewX: "-4deg" }
                : { x: "0%", scaleX: 1, skewX: "0deg" }
            }
            transition={{ duration: 1.24, delay: 0.12, ease: [0.68, 0, 0.22, 1] }}
            style={{ transformOrigin: "0% 0%" }}
            className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[#040c1a] will-change-transform ${
              isParting ? "shadow-[14px_0_42px_rgba(0,0,0,0.9)]" : ""
            }`}
          >
            {/* Seamless Single-Image Jerusalem Night Sky (Exact 200% of 50% = 100% — Zero Center Split!) */}
            <div
              className="absolute inset-y-0 left-0 w-[200%] bg-cover bg-center bg-no-repeat scale-105"
              style={{
                backgroundImage: 'url("/images/jerusalem-night-bg.jpg")',
              }}
            />
            <div
              className="absolute inset-y-0 left-0 w-[200%]"
              style={{
                background:
                  "radial-gradient(ellipse 75% 68% at 50% 48%, rgba(6, 18, 38, 0.44) 0%, rgba(4, 11, 24, 0.74) 65%, rgba(3, 8, 18, 0.9) 100%)",
              }}
            />
            {/* Pleated Velvet Curtain Fold Sheen (Fades In Smoothly Only as Curtain Sweeps Open!) */}
            <div
              className={`absolute inset-0 transition-opacity duration-300 ${
                isParting ? "opacity-80" : "opacity-0"
              }`}
              style={{
                background:
                  "repeating-linear-gradient(90deg, rgba(2, 7, 18, 0.88) 0px, rgba(16, 42, 84, 0.45) 30px, rgba(34, 72, 126, 0.32) 48px, rgba(6, 18, 40, 0.82) 76px, rgba(2, 6, 15, 0.92) 98px)",
              }}
            />
            {/* Golden Braided Theatre Curtain Inner Trim (Illuminates as Curtain Parts) */}
            <div
              className={`absolute inset-y-0 right-0 w-[4px] sm:w-[6px] transition-opacity duration-300 ${
                isParting ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background:
                  "linear-gradient(90deg, rgba(168, 122, 48, 0.35) 0%, rgba(235, 194, 114, 0.9) 48%, rgba(255, 248, 224, 0.98) 70%, rgba(154, 108, 38, 0.85) 100%)",
                boxShadow: "-4px 0 24px rgba(252, 231, 178, 0.8)",
              }}
            />
          </motion.div>

          {/* Right Midnight Jerusalem Sky Panel -> Sweeps Open Like Pleated Velvet Curtain at 100% */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "0%", scaleX: 1, skewX: "0deg" }}
            animate={
              isParting
                ? { x: "102%", scaleX: 0.34, skewX: "4deg" }
                : { x: "0%", scaleX: 1, skewX: "0deg" }
            }
            transition={{ duration: 1.24, delay: 0.12, ease: [0.68, 0, 0.22, 1] }}
            style={{ transformOrigin: "100% 0%" }}
            className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[#040c1a] will-change-transform ${
              isParting ? "shadow-[-14px_0_42px_rgba(0,0,0,0.9)]" : ""
            }`}
          >
            {/* Seamless Single-Image Jerusalem Night Sky (Exact 200% of 50% = 100% — Zero Center Split!) */}
            <div
              className="absolute inset-y-0 right-0 w-[200%] bg-cover bg-center bg-no-repeat scale-105"
              style={{
                backgroundImage: 'url("/images/jerusalem-night-bg.jpg")',
              }}
            />
            <div
              className="absolute inset-y-0 right-0 w-[200%]"
              style={{
                background:
                  "radial-gradient(ellipse 75% 68% at 50% 48%, rgba(6, 18, 38, 0.44) 0%, rgba(4, 11, 24, 0.74) 65%, rgba(3, 8, 18, 0.9) 100%)",
              }}
            />
            {/* Pleated Velvet Curtain Fold Sheen (Fades In Smoothly Only as Curtain Sweeps Open!) */}
            <div
              className={`absolute inset-0 transition-opacity duration-300 ${
                isParting ? "opacity-80" : "opacity-0"
              }`}
              style={{
                background:
                  "repeating-linear-gradient(270deg, rgba(2, 7, 18, 0.88) 0px, rgba(16, 42, 84, 0.45) 30px, rgba(34, 72, 126, 0.32) 48px, rgba(6, 18, 40, 0.82) 76px, rgba(2, 6, 15, 0.92) 98px)",
              }}
            />
            {/* Golden Braided Theatre Curtain Inner Trim (Illuminates as Curtain Parts) */}
            <div
              className={`absolute inset-y-0 left-0 w-[4px] sm:w-[6px] transition-opacity duration-300 ${
                isParting ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background:
                  "linear-gradient(270deg, rgba(168, 122, 48, 0.35) 0%, rgba(235, 194, 114, 0.9) 48%, rgba(255, 248, 224, 0.98) 70%, rgba(154, 108, 38, 0.85) 100%)",
                boxShadow: "4px 0 24px rgba(252, 231, 178, 0.8)",
              }}
            />
          </motion.div>

          {/* Warm Vertical Stage Light Seam Blooming as the Velvet Curtains Part */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0.2 }}
            animate={
              isParting
                ? { opacity: [0, 0.9, 0], scaleX: [0.2, 2.2, 4.5] }
                : { opacity: 0, scaleX: 0.2 }
            }
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-24 -translate-x-1/2"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(252, 231, 178, 0.35) 35%, rgba(255, 252, 238, 0.85) 50%, rgba(252, 231, 178, 0.35) 65%, transparent 100%)",
              filter: "blur(12px)",
            }}
          />

          {/* Warm Golden Stardust Trail & Tree Celebration Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-500 ${
              isParting ? "opacity-0" : "opacity-100"
            }`}
          />

          <motion.div
            initial={{ opacity: 1, scale: 1, y: 0 }}
            animate={
              isParting
                ? { opacity: 0, scale: 1.07, y: -12 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex w-full max-w-2xl flex-col items-center text-center"
          >
            {/* Centered Hero "Salvator Mundi" Logo Artwork */}
            <div className="w-[min(78vw,360px)] sm:w-[min(52vw,400px)] aspect-[864/560]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/salvator-mundi-hero.png"
                alt="Salvator Mundi"
                width={864}
                height={560}
                className="block h-full w-full object-contain drop-shadow-[0_8px_24px_rgba(2,6,16,0.9)]"
              />
            </div>

            {/* COMPACT LOADING STAGE: Little Santa + Matching Golden Bar + Color-Receiving Tree */}
            <div className="mt-16 sm:mt-20 w-full max-w-[330px] sm:max-w-[460px]">
              <div ref={trackRef} className="relative w-full">
                {/* Vintage Victorian Father Christmas Color-Matched to Exact Loading Bethlehem Gold */}
                <div
                  ref={santaRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-0 z-20 -mb-[4px] sm:-mb-[6px] w-14 sm:w-[76px] aspect-[345/342] origin-bottom will-change-transform drop-shadow-[0_0_10px_rgba(252,231,178,0.72)]"
                  style={{ transform: "translate3d(10px, 0, 0)" }}
                >
                  {/* Back Articulated Boot (color-matched to exact loading gold) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={leftLegRef}
                    src="/images/santa-leg-back.png"
                    alt=""
                    draggable={false}
                    className="absolute inset-0 z-10 h-full w-full object-contain will-change-transform"
                    style={{
                      transformOrigin: "47% 79%",
                      filter:
                        "grayscale(1) brightness(1.42) contrast(1.06) sepia(1) saturate(1.9) hue-rotate(-6deg)",
                    }}
                  />

                  {/* Front Articulated Boot (color-matched to exact loading gold) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    ref={rightLegRef}
                    src="/images/santa-leg-front.png"
                    alt=""
                    draggable={false}
                    className="absolute inset-0 z-10 h-full w-full object-contain will-change-transform"
                    style={{
                      transformOrigin: "63% 77%",
                      filter:
                        "grayscale(1) brightness(1.42) contrast(1.06) sepia(1) saturate(1.9) hue-rotate(-6deg)",
                    }}
                  />

                  {/* Father Christmas Body, Fur Coat, Burlap Sack & Pine Branch (exact loading gold hue) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/santa-body.png"
                    alt="Walking Victorian Father Christmas"
                    draggable={false}
                    className="relative z-20 block h-full w-full object-contain"
                    style={{
                      filter:
                        "grayscale(1) brightness(1.36) contrast(1.06) sepia(1) saturate(1.85) hue-rotate(-6deg)",
                    }}
                  />
                </div>

                {/* Christmas Tree: Starts Dim/Muted Cool Blue -> Receives Exact Loading Gold at 100%! */}
                <div
                  ref={treeRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 sm:right-4 bottom-full z-20 -mb-[1px] w-9 sm:w-11"
                >
                  {/* Warm Golden Illumination Bloom Behind Tree (0% -> blooms at 100%) */}
                  <div
                    ref={treeGlowRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-full opacity-0 will-change-transform"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255, 236, 178, 0.78) 0%, rgba(242, 188, 86, 0.32) 48%, transparent 76%)",
                      filter: "blur(7px)",
                    }}
                  />

                  {/* Layer 1: Faint, Dim Muted Unlit Tree ("wensa lawata") */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/christmas-tree-white.png"
                    alt="Christmas tree"
                    className="relative z-10 block w-full h-auto opacity-[0.36]"
                    style={{
                      filter:
                        "brightness(0.54) contrast(1.06) sepia(0.28) hue-rotate(182deg) saturate(1.35)",
                    }}
                  />

                  {/* Layer 2: Luminous Matching Gold Tree Sweeping Upward from Bottom to Star at 68% -> 100% */}
                  <div
                    ref={treeLitClipRef}
                    className="pointer-events-none absolute inset-0 z-20 opacity-0"
                    style={{ clipPath: "inset(100% 0 0 0)" }}
                  >
                    {/* Detailed photographic tree tinted to exact Bethlehem gold */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/christmas-tree-white.png"
                      alt=""
                      className="block w-full h-auto drop-shadow-[0_0_10px_rgba(252,231,178,0.85)]"
                      style={{
                        filter:
                          "sepia(1) saturate(1.9) hue-rotate(-5deg) brightness(1.08) contrast(1.04)",
                      }}
                    />
                    {/* Exact loading-bar gold gradient masked cleanly to the tree silhouette for 100% hue lock */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 mix-blend-color opacity-80"
                      style={{
                        background:
                          "linear-gradient(180deg, #fff8e3 0%, #fce7b2 50%, #e4b14d 100%)",
                        WebkitMaskImage: 'url("/images/christmas-tree-white.png")',
                        maskImage: 'url("/images/christmas-tree-white.png")',
                        WebkitMaskSize: "100% 100%",
                        maskSize: "100% 100%",
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                      }}
                    />
                  </div>

                  {/* Twinkling Golden Star Topper Flare Lighting Up Right at 100% */}
                  <div
                    ref={treeStarFlareRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[6%] left-1/2 z-30 h-6 w-6 opacity-0 will-change-transform"
                    style={{ transform: "translate(-50%, -50%) scale(0.4)" }}
                  >
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(255,252,235,1) 0%, rgba(252,231,178,0.65) 45%, transparent 78%)",
                      }}
                    />
                    <svg
                      viewBox="0 0 32 32"
                      className="relative h-full w-full"
                      fill="#fff8e3"
                    >
                      <path d="M16 1 L17.8 14.2 L31 16 L17.8 17.8 L16 31 L14.2 17.8 L1 16 L14.2 14.2 Z" />
                    </svg>
                  </div>
                </div>

                {/* Compact Outer Translucent Frosted-Gold Glass Capsule Track */}
                <div className="relative h-6 sm:h-7 w-full rounded-full border border-[#fce7b2]/55 bg-[#081934]/55 p-1 shadow-[0_0_22px_rgba(252,231,178,0.22),inset_0_1px_6px_rgba(255,246,220,0.18),inset_0_-2px_8px_rgba(2,8,20,0.85)] backdrop-blur-md">
                  {/* Inner Recessed Glass Tube */}
                  <div
                    ref={innerTubeRef}
                    className="relative h-full w-full overflow-hidden rounded-full border border-[#fce7b2]/25 bg-[#040d1e]/70 shadow-[inset_0_2px_6px_rgba(0,0,0,0.7)]"
                  >
                    {/* Luminous Bethlehem Gold Progress Fill (Exact Same Color as Little Santa & Lit Tree) */}
                    <div
                      ref={fillWrapRef}
                      className="relative h-full w-full origin-left rounded-full will-change-transform"
                      style={{
                        transform: "scaleX(0.04)",
                        background:
                          "linear-gradient(180deg, #fff8e3 0%, #fce7b2 48%, #e2ae4c 100%)",
                        boxShadow:
                          "0 0 18px rgba(252, 231, 178, 0.9), inset 0 1px 1px rgba(255, 255, 255, 0.95)",
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-2 top-0.5 h-1 rounded-full bg-white/65 blur-[0.5px]"
                      />
                    </div>

                    {/* Crisp Unstretched 4-Point Leading Golden Star Flare */}
                    <div
                      ref={starFlareRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-0 -ml-3 h-6 w-6 will-change-transform"
                      style={{ transform: "translate3d(16px, -50%, 0)" }}
                    >
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(255,252,238,1) 0%, rgba(252,231,178,0.65) 42%, transparent 74%)",
                        }}
                      />
                      <svg
                        viewBox="0 0 32 32"
                        className="relative h-full w-full"
                        fill="#fff8e3"
                      >
                        <path d="M16 2 L17.6 14.4 L30 16 L17.6 17.6 L16 30 L14.4 17.6 L2 16 L14.4 14.4 Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Centered LOADING... Caption Below the Capsule */}
              <p className="mt-4 font-display text-xs sm:text-sm font-medium uppercase tracking-[0.26em] text-[#fce7b2] drop-shadow-[0_2px_12px_rgba(2,6,16,0.95)]">
                LOADING...{" "}
                <span ref={pctTextRef} className="ml-1.5 tabular-nums text-[#fff8e3]">
                  0%
                </span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
