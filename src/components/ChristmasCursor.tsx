"use client";

import { useEffect, useRef } from "react";

interface DustSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  isGold: boolean;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [tabindex]:not([tabindex="-1"])';

/**
 * Bespoke Bethlehem Star Custom Cursor (Desktop fine-pointer only):
 * - Zero-lag crisp 4-point silver-gold star tip
 * - Smooth spring-lagged frosted halo ring that blooms gold on interactive hover
 * - Delicate micro-stardust glints trailing gently while moving
 */
export default function ChristmasCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFinePointer || prefersReduced) return;

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext("2d") : null;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      if (canvas && ctx) {
        // 1x DPR for tiny 2px stardust sparks cuts GPU fillrate by 4x with zero visual loss
        canvas.width = width;
        canvas.height = height;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      }
    };
    resize();

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let visible = false;
    let hovering = false;
    let pressing = false;
    let activeClassAdded = false;
    let canvasDirty = false;
    let running = false;
    let rafId = 0;
    let prevNow = performance.now();

    const sparks: DustSpark[] = [];

    const wakeLoop = () => {
      if (running) return;
      running = true;
      prevNow = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const setCursorVisibility = (show: boolean) => {
      visible = show;
      const op = show ? "1" : "0";
      if (starRef.current) starRef.current.style.opacity = op;
      if (ringRef.current) ringRef.current.style.opacity = op;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      if (!activeClassAdded) {
        document.documentElement.classList.add("christmas-cursor-active");
        activeClassAdded = true;
      }

      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        lastSpawnX = mouseX;
        lastSpawnY = mouseY;
        setCursorVisibility(true);
      }

      const target = e.target as Element | null;
      hovering = Boolean(target && target.closest(INTERACTIVE_SELECTOR));

      // Instant zero-lag star tip positioning
      if (starRef.current) {
        const starScale = pressing ? 0.78 : hovering ? 1.24 : 1;
        const starRot = hovering ? 45 : 0;
        starRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) rotate(${starRot}deg) scale(${starScale})`;
      }

      // Emit tiny silver-gold stardust only when cursor actually travels
      const dist = Math.hypot(mouseX - lastSpawnX, mouseY - lastSpawnY);
      if (dist > 16 && sparks.length < 22) {
        lastSpawnX = mouseX;
        lastSpawnY = mouseY;
        sparks.push({
          x: mouseX + (Math.random() - 0.5) * 4,
          y: mouseY + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.45,
          vy: 0.22 + Math.random() * 0.45,
          r: 0.9 + Math.random() * 1.4,
          life: 0,
          maxLife: 20 + Math.random() * 14,
          isGold: hovering || Math.random() < 0.55,
        });
      }
      wakeLoop();
    };

    const onPointerDown = () => {
      pressing = true;
      if (visible && sparks.length < 28) {
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
          sparks.push({
            x: mouseX,
            y: mouseY,
            vx: Math.cos(a) * (0.9 + Math.random() * 0.9),
            vy: Math.sin(a) * (0.9 + Math.random() * 0.9),
            r: 1.1 + Math.random() * 1.3,
            life: 0,
            maxLife: 18 + Math.random() * 12,
            isGold: true,
          });
        }
      }
      wakeLoop();
    };

    const onPointerUp = () => {
      pressing = false;
      wakeLoop();
    };

    const onMouseLeave = () => {
      setCursorVisibility(false);
    };

    const tick = (now: number) => {
      const dtScale = Math.min(2, Math.max(0.25, (now - prevNow) / 16.667));
      prevNow = now;

      let ringSettled = true;
      if (visible && ringRef.current) {
        const lerp = 1 - Math.pow(0.8, dtScale);
        ringX += (mouseX - ringX) * lerp;
        ringY += (mouseY - ringY) * lerp;
        ringSettled =
          Math.abs(mouseX - ringX) < 0.25 && Math.abs(mouseY - ringY) < 0.25;
        if (ringSettled) {
          ringX = mouseX;
          ringY = mouseY;
        }

        const ringScale = pressing ? 0.8 : hovering ? 1.55 : 1;
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        ringRef.current.style.borderColor = hovering
          ? "rgba(252, 231, 178, 0.82)"
          : "rgba(220, 238, 255, 0.45)";
        ringRef.current.style.boxShadow = hovering
          ? "0 0 18px rgba(252, 231, 178, 0.42), inset 0 0 8px rgba(252, 231, 178, 0.18)"
          : "0 0 12px rgba(210, 236, 255, 0.25)";
      }

      if (ctx && (sparks.length > 0 || canvasDirty)) {
        ctx.clearRect(0, 0, width, height);
        canvasDirty = sparks.length > 0;
        if (sparks.length > 0) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          for (let i = sparks.length - 1; i >= 0; i--) {
            const sp = sparks[i];
            sp.x += sp.vx * dtScale;
            sp.y += sp.vy * dtScale;
            sp.life += dtScale;
            const ratio = 1 - sp.life / sp.maxLife;
            if (ratio <= 0) {
              sparks.splice(i, 1);
              continue;
            }
            const a = ratio * 0.85;
            ctx.fillStyle = sp.isGold
              ? `rgba(252, 231, 178, ${a})`
              : `rgba(224, 242, 255, ${a})`;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.r * ratio + 0.35, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (!ringSettled || sparks.length > 0 || canvasDirty) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
        rafId = 0;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      running = false;
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.classList.remove("christmas-cursor-active");
    };
  }, []);

  return (
    <>
      {/* Subtle Stardust Trail Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] h-full w-full"
      />

      {/* Trailing Frosted Silver-Gold Halo Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[95] h-7 w-7 rounded-full border border-[#dceaf6]/45 opacity-0 transition-[opacity,border-color] duration-200 will-change-transform"
      />

      {/* Crisp Zero-Lag 4-Point Bethlehem Star Pointer Tip */}
      <div
        ref={starRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[100] h-5 w-5 opacity-0 transition-opacity duration-150 will-change-transform"
      >
        <svg
          viewBox="0 0 24 24"
          className="block h-full w-full drop-shadow-[0_0_6px_rgba(252,231,178,0.95)]"
          fill="none"
        >
          <path
            d="M12 1 L13.8 10.2 L23 12 L13.8 13.8 L12 23 L10.2 13.8 L1 12 L10.2 10.2 Z"
            fill="#fff9e8"
          />
          <circle cx="12" cy="12" r="2.2" fill="#fce7b2" />
        </svg>
      </div>
    </>
  );
}
