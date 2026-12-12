"use client";

import { useEffect, useRef } from "react";

interface RealisticCandleFlameProps {
  isLit: boolean;
  seed: number;
  /** Shared gentle horizontal breeze (-1..1) from pointer / ambient draft */
  breezeRef: React.MutableRefObject<number>;
  /** Scale multiplier for taller/shorter candles */
  flameScale?: number;
}

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  curlPhase: number;
  curlFreq: number;
}

/**
 * Draws a fluid organic candle flame teardrop anchored firmly at (bx, by)
 * with smooth horizontal tip sway and natural narrow upper taper.
 */
function traceFlamePath(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  width: number,
  height: number,
  swayX: number,
  bellyShiftX: number
) {
  const tipX = bx + swayX;
  const tipY = by - height;

  ctx.beginPath();
  ctx.moveTo(bx, by + width * 0.14);

  ctx.bezierCurveTo(
    bx + width * 0.72,
    by + width * 0.08,
    bx + width * 0.62 + bellyShiftX * 0.45,
    by - height * 0.44,
    tipX,
    tipY
  );

  ctx.bezierCurveTo(
    bx - width * 0.62 + bellyShiftX * 0.45,
    by - height * 0.44,
    bx - width * 0.72,
    by + width * 0.08,
    bx,
    by + width * 0.14
  );

  ctx.closePath();
}

/**
 * Ultra-fast 100% GPU-friendly photorealistic HTML5 Canvas candle flame:
 * - Zero expensive software ctx.filter blurs (uses soft multi-layer radial/linear gradients)
 * - Auto-pauses when scrolled off-screen (IntersectionObserver) or when completely unlit/idle
 * - Authentic multi-zone blackbody fire optics (cobalt-blue base, white-hot inner heart,
 *   golden-amber outer plume, glowing wick ember, ignition flare & blow-out smoke)
 */
export default function RealisticCandleFlame({
  isLit,
  seed,
  breezeRef,
  flameScale = 1,
}: RealisticCandleFlameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isLitRef = useRef(isLit);
  const prevLitRef = useRef(isLit);
  const wakeRef = useRef<(() => void) | null>(null);

  const stateRef = useRef({
    intensity: isLit ? 1 : 0,
    flareBoost: 0,
    emberHeat: 0,
    smokeEmitTimer: 0,
    smoothSway: 0,
    smoothStretch: 1,
  });

  useEffect(() => {
    const wasLit = prevLitRef.current;
    isLitRef.current = isLit;
    prevLitRef.current = isLit;

    if (!wasLit && isLit) {
      stateRef.current.flareBoost = 0.28;
      stateRef.current.smokeEmitTimer = 0;
    } else if (wasLit && !isLit) {
      stateRef.current.emberHeat = 1.0;
      stateRef.current.smokeEmitTimer = 0.85;
    }
    wakeRef.current?.();
  }, [isLit]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cssW = 116;
    const cssH = 152;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const baseX = cssW * 0.5;
    const wickTipY = cssH * 0.82;

    const smokes: SmokeParticle[] = [];
    let rafId = 0;
    let running = false;
    let inViewport = true;
    let prevNow = performance.now();
    let smokeAccum = 0;
    let gustValue = 0;
    let gustTarget = 0;
    let nextGustTime = prevNow + 1200 + (seed % 3) * 900;

    const isActiveWork = () => {
      const st = stateRef.current;
      return (
        isLitRef.current ||
        st.intensity > 0.005 ||
        st.emberHeat > 0.01 ||
        st.smokeEmitTimer > 0 ||
        smokes.length > 0
      );
    };

    const startLoop = () => {
      if (running || !inViewport || !isActiveWork()) return;
      running = true;
      prevNow = performance.now();
      rafId = requestAnimationFrame(render);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      running = false;
    };

    wakeRef.current = startLoop;

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inViewport = entries[0]?.isIntersecting ?? true;
              if (inViewport) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { rootMargin: "120px" }
          )
        : null;
    io?.observe(canvas);

    const render = (now: number) => {
      if (!inViewport) {
        running = false;
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.004, (now - prevNow) / 1000));
      prevNow = now;
      const t = now * 0.001 + seed * 4.3;

      const st = stateRef.current;
      const lit = isLitRef.current;

      // 1. Update smooth ignition / extinguish intensity
      if (lit) {
        const speed = st.intensity < 0.35 ? 3.8 : 2.9;
        st.intensity = Math.min(1, st.intensity + dt * speed);
        st.flareBoost = Math.max(0, st.flareBoost - dt * 0.55);
        st.emberHeat = Math.max(0, st.emberHeat - dt * 2.5);
      } else {
        st.intensity = Math.max(0, st.intensity - dt * 5.2);
        st.flareBoost = 0;
        st.emberHeat = Math.max(0, st.emberHeat - dt * 0.65);
      }

      // 2. Occasional subtle sanctuary draft gust
      if (now >= nextGustTime) {
        gustTarget = (Math.random() - 0.5) * 1.15;
        nextGustTime = now + 900 + Math.random() * 2400;
      }
      gustValue += (gustTarget - gustValue) * Math.min(1, dt * 2.6);
      gustTarget *= Math.pow(0.45, dt);

      // 3. Emit delicate curling smoke particles right after extinguishing
      if (st.smokeEmitTimer > 0) {
        st.smokeEmitTimer = Math.max(0, st.smokeEmitTimer - dt);
        smokeAccum += dt * 28;
        while (smokeAccum >= 1) {
          smokeAccum -= 1;
          smokes.push({
            x: baseX + (Math.random() - 0.5) * 1.8,
            y: wickTipY - 2,
            vx:
              (breezeRef.current * 14 + gustValue * 8) * 0.35 +
              (Math.random() - 0.5) * 3,
            vy: -(24 + Math.random() * 14),
            radius: 1.6 + Math.random() * 1.2,
            alpha: 0.28 + Math.random() * 0.14,
            life: 0,
            maxLife: 1.7 + Math.random() * 1.1,
            curlPhase: Math.random() * Math.PI * 2,
            curlFreq: 2.2 + Math.random() * 1.8,
          });
        }
      }

      ctx.clearRect(0, 0, cssW, cssH);

      // 4. Draw rising curling smoke wisp when blown out
      if (smokes.length > 0) {
        ctx.save();
        for (let i = smokes.length - 1; i >= 0; i--) {
          const p = smokes[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            smokes.splice(i, 1);
            continue;
          }
          const prog = p.life / p.maxLife;
          const curl =
            Math.sin(t * p.curlFreq + p.curlPhase + prog * 5.2) *
            (6 + prog * 14);
          p.x += (p.vx + breezeRef.current * 16 + curl * 0.6) * dt;
          p.y += p.vy * (1 - prog * 0.35) * dt;
          p.radius += dt * (4.2 + prog * 4.5);

          const fade = Math.sin(prog * Math.PI) * (1 - prog * 0.45);
          const a = p.alpha * Math.max(0, fade);

          const grad = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.radius
          );
          grad.addColorStop(0, `rgba(218, 232, 248, ${a.toFixed(3)})`);
          grad.addColorStop(
            0.55,
            `rgba(176, 198, 224, ${(a * 0.48).toFixed(3)})`
          );
          grad.addColorStop(1, "rgba(150, 175, 210, 0)");

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 5. Draw dying red-orange ember on wick right after blow-out
      if (st.emberHeat > 0.01 && st.intensity < 0.2) {
        const pulse = 0.8 + 0.2 * Math.sin(t * 14);
        const ea = st.emberHeat * pulse;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const emberHalo = ctx.createRadialGradient(
          baseX,
          wickTipY,
          0,
          baseX,
          wickTipY,
          9
        );
        emberHalo.addColorStop(
          0,
          `rgba(255, 132, 46, ${(ea * 0.95).toFixed(3)})`
        );
        emberHalo.addColorStop(
          0.4,
          `rgba(220, 56, 16, ${(ea * 0.45).toFixed(3)})`
        );
        emberHalo.addColorStop(1, "rgba(180, 30, 0, 0)");
        ctx.fillStyle = emberHalo;
        ctx.beginPath();
        ctx.arc(baseX, wickTipY, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 214, 140, ${(ea * 0.9).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(baseX, wickTipY, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6. Render full multi-layered photorealistic live flame (100% blur-free soft gradients!)
      if (st.intensity > 0.005) {
        const wave1 = Math.sin(t * 2.15) * 0.52;
        const wave2 = Math.sin(t * 4.83 + 1.3) * 0.28;
        const wave3 = Math.sin(t * 8.91 + 2.7) * 0.14;
        const microFlutter = Math.sin(t * 15.7 + seed) * 0.06;

        const breeze = breezeRef.current * 6.5 + gustValue * 4.8;
        const targetSway = (wave1 + wave2 + wave3 + microFlutter) * 3.8 + breeze;
        st.smoothSway += (targetSway - st.smoothSway) * Math.min(1, dt * 11);

        const stretchWave =
          1 +
          Math.sin(t * 3.41 + 0.6) * 0.065 +
          Math.sin(t * 7.63 + 2.1) * 0.038 +
          Math.abs(gustValue) * 0.06;
        st.smoothStretch +=
          (stretchWave - st.smoothStretch) * Math.min(1, dt * 10);

        const easeInt =
          1 - Math.pow(1 - st.intensity, 3) + st.flareBoost * st.intensity;
        const lumFlicker =
          0.93 +
          0.07 * Math.sin(t * 6.2 + seed) +
          0.035 * Math.sin(t * 13.4);

        const flameH = 36 * flameScale * easeInt * st.smoothStretch;
        const flameW =
          (12.2 * flameScale * Math.pow(Math.min(1.08, easeInt), 0.72)) /
          Math.sqrt(Math.max(0.85, st.smoothStretch));

        const swayX = st.smoothSway * Math.min(1.2, easeInt);
        const bellyShiftX = swayX * 0.45;
        const centerY = wickTipY - flameH * 0.42;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        // Layer A: Tight, clean photographic golden corona (zero muddy wide fog!)
        const auraR = Math.max(
          4,
          28 * flameScale * Math.min(1.08, easeInt) * lumFlicker
        );
        const aura = ctx.createRadialGradient(
          baseX + swayX * 0.2,
          centerY,
          1,
          baseX + swayX * 0.14,
          centerY,
          auraR
        );
        aura.addColorStop(
          0,
          `rgba(255, 214, 128, ${(0.2 * st.intensity * lumFlicker).toFixed(3)})`
        );
        aura.addColorStop(
          0.42,
          `rgba(255, 152, 42, ${(0.075 * st.intensity * lumFlicker).toFixed(3)})`
        );
        aura.addColorStop(
          0.78,
          `rgba(224, 96, 18, ${(0.015 * st.intensity).toFixed(3)})`
        );
        aura.addColorStop(1, "rgba(200, 70, 0, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(baseX + swayX * 0.14, centerY, auraR, 0, Math.PI * 2);
        ctx.fill();

        // Layer B: Tight inner luminance rim hugging the teardrop silhouette
        const softHaloR = Math.max(3, flameH * 0.52);
        const softHalo = ctx.createRadialGradient(
          baseX + swayX * 0.22,
          wickTipY - flameH * 0.44,
          1,
          baseX + swayX * 0.18,
          wickTipY - flameH * 0.46,
          softHaloR
        );
        softHalo.addColorStop(
          0,
          `rgba(255, 212, 108, ${(0.26 * st.intensity).toFixed(3)})`
        );
        softHalo.addColorStop(
          0.55,
          `rgba(255, 140, 28, ${(0.08 * st.intensity).toFixed(3)})`
        );
        softHalo.addColorStop(1, "rgba(255, 95, 12, 0)");
        ctx.fillStyle = softHalo;
        ctx.beginPath();
        ctx.ellipse(
          baseX + swayX * 0.2,
          wickTipY - flameH * 0.45,
          flameW * 0.96,
          flameH * 0.56,
          swayX * 0.016,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Layer C: Crisp, sharp-edged golden-amber flame teardrop
        ctx.globalCompositeOperation = "source-over";
        traceFlamePath(
          ctx,
          baseX,
          wickTipY + 0.4,
          flameW * 0.94,
          flameH,
          swayX,
          bellyShiftX
        );
        const outerGrad = ctx.createLinearGradient(
          baseX,
          wickTipY + 1,
          baseX + swayX,
          wickTipY - flameH
        );
        outerGrad.addColorStop(
          0,
          `rgba(255, 178, 66, ${(0.45 * st.intensity).toFixed(3)})`
        );
        outerGrad.addColorStop(
          0.22,
          `rgba(255, 232, 146, ${(0.97 * st.intensity).toFixed(3)})`
        );
        outerGrad.addColorStop(
          0.6,
          `rgba(255, 186, 56, ${(0.98 * st.intensity).toFixed(3)})`
        );
        outerGrad.addColorStop(
          0.86,
          `rgba(255, 124, 24, ${(0.88 * st.intensity).toFixed(3)})`
        );
        outerGrad.addColorStop(
          1,
          `rgba(255, 88, 12, ${(0.22 * st.intensity).toFixed(3)})`
        );
        ctx.fillStyle = outerGrad;
        ctx.fill();

        // Layer D: Razor-bright incandescent white-hot inner flame core
        ctx.globalCompositeOperation = "lighter";
        traceFlamePath(
          ctx,
          baseX + swayX * 0.08,
          wickTipY - flameH * 0.09,
          flameW * 0.56,
          flameH * 0.72,
          swayX * 0.72,
          bellyShiftX * 0.65
        );
        const coreGrad = ctx.createLinearGradient(
          baseX,
          wickTipY - flameH * 0.06,
          baseX + swayX * 0.72,
          wickTipY - flameH * 0.82
        );
        coreGrad.addColorStop(
          0,
          `rgba(255, 248, 212, ${(0.65 * st.intensity).toFixed(3)})`
        );
        coreGrad.addColorStop(
          0.3,
          `rgba(255, 255, 252, ${(1.0 * st.intensity).toFixed(3)})`
        );
        coreGrad.addColorStop(
          0.74,
          `rgba(255, 248, 212, ${(0.94 * st.intensity).toFixed(3)})`
        );
        coreGrad.addColorStop(
          1,
          `rgba(255, 218, 122, ${(0.18 * st.intensity).toFixed(3)})`
        );
        ctx.fillStyle = coreGrad;
        ctx.fill();

        // Layer E: Crisp delicate cobalt-blue combustion cup hugging the base
        const blueH = Math.max(2, flameH * 0.21);
        const blueW = Math.max(2, flameW * 0.66);
        const blueGrad = ctx.createRadialGradient(
          baseX,
          wickTipY + 1,
          blueW * 0.14,
          baseX,
          wickTipY - blueH * 0.18,
          blueW * 0.88
        );
        blueGrad.addColorStop(0, "rgba(30, 88, 220, 0)");
        blueGrad.addColorStop(
          0.48,
          `rgba(56, 138, 255, ${(0.44 * st.intensity).toFixed(3)})`
        );
        blueGrad.addColorStop(
          0.8,
          `rgba(104, 178, 255, ${(0.22 * st.intensity).toFixed(3)})`
        );
        blueGrad.addColorStop(1, "rgba(80, 160, 255, 0)");
        ctx.fillStyle = blueGrad;
        ctx.beginPath();
        ctx.ellipse(
          baseX + swayX * 0.04,
          wickTipY - blueH * 0.14,
          blueW * 0.66,
          blueH * 0.56,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Layer F: Dark fuel zone + pinpoint glowing wick tip ember
        ctx.globalCompositeOperation = "source-over";
        const darkR = Math.max(1.5, flameW * 0.28);
        const darkZone = ctx.createRadialGradient(
          baseX,
          wickTipY - 1.5,
          0.4,
          baseX,
          wickTipY - 2,
          darkR
        );
        darkZone.addColorStop(
          0,
          `rgba(42, 22, 10, ${(0.42 * st.intensity).toFixed(3)})`
        );
        darkZone.addColorStop(1, "rgba(42, 22, 10, 0)");
        ctx.fillStyle = darkZone;
        ctx.beginPath();
        ctx.ellipse(
          baseX,
          wickTipY - 2,
          flameW * 0.22,
          flameH * 0.12,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        ctx.globalCompositeOperation = "lighter";
        const ember = ctx.createRadialGradient(
          baseX,
          wickTipY,
          0,
          baseX,
          wickTipY,
          4.2
        );
        ember.addColorStop(
          0,
          `rgba(255, 240, 185, ${(0.95 * st.intensity).toFixed(3)})`
        );
        ember.addColorStop(
          0.5,
          `rgba(255, 138, 36, ${(0.75 * st.intensity).toFixed(3)})`
        );
        ember.addColorStop(1, "rgba(255, 90, 0, 0)");
        ctx.fillStyle = ember;
        ctx.beginPath();
        ctx.arc(baseX, wickTipY, 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      if (isActiveWork()) {
        rafId = requestAnimationFrame(render);
      } else {
        running = false;
        rafId = 0;
      }
    };

    startLoop();
    return () => {
      stopLoop();
      io?.disconnect();
      wakeRef.current = null;
    };
  }, [seed, breezeRef, flameScale]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none block h-[152px] w-[116px] mix-blend-screen"
    />
  );
}
