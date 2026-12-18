"use client";

import { useEffect, useRef } from "react";

export type SnowMode = "gentle" | "blizzard" | "off";

interface CrystalSnowfallProps {
  mode: SnowMode;
}

interface Flake {
  x: number;
  y: number;
  depth: number; // 0 = far mist/stardust, 1 = mid-far small crystal, 2 = mid-near crisp hero crystal, 3 = near bokeh macro crystal
  size: number;
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  tiltPhase: number;
  tiltSpeed: number;
  swayAmp: number;
  swayPhase: number;
  swaySpeed: number;
  glintPhase: number;
  glintSpeed: number;
  alpha: number;
  spriteIdx: number;
  isStardust: boolean;
}

/**
 * Draws 6 distinct ultra-high-resolution macro-photography snowflake crystals
 * with cool sapphire-ice translucent refraction + brilliant white frost facets.
 */
function createCrystalSprite(
  variant: number,
  pixelSize: number,
  blurPx: number
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const pad = Math.ceil(blurPx * 2.6) + 6;
  canvas.width = pixelSize + pad * 2;
  canvas.height = pixelSize + pad * 2;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const r = pixelSize * 0.44;

  ctx.save();
  if (blurPx > 0) {
    ctx.filter = `blur(${blurPx}px)`;
  }
  ctx.translate(cx, cy);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Soft translucent crystal aura
  const halo = ctx.createRadialGradient(0, 0, r * 0.04, 0, 0, r * 1.08);
  halo.addColorStop(0, "rgba(240, 250, 255, 0.34)");
  halo.addColorStop(0.45, "rgba(182, 222, 252, 0.14)");
  halo.addColorStop(1, "rgba(182, 222, 252, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.08, 0, Math.PI * 2);
  ctx.fill();

  const armCount = 6;
  const baseLine = Math.max(1.0, pixelSize * 0.02);

  // Inner faceted crystalline hex plate (translucent ice + bright rim)
  const plateR = r * (variant === 2 ? 0.34 : variant === 4 ? 0.28 : 0.19);
  ctx.beginPath();
  for (let i = 0; i < armCount; i++) {
    const a = (Math.PI / 3) * i;
    const px = Math.cos(a) * plateR;
    const py = Math.sin(a) * plateR;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle =
    variant === 2 ? "rgba(210, 238, 255, 0.28)" : "rgba(235, 248, 255, 0.22)";
  ctx.fill();
  ctx.strokeStyle = "rgba(235, 248, 255, 0.85)";
  ctx.lineWidth = baseLine * 0.85;
  ctx.stroke();

  // Optional secondary concentric lace hex ring (variants 2 & 4)
  if (variant === 2 || variant === 4) {
    const ringR = r * 0.48;
    ctx.beginPath();
    for (let i = 0; i < armCount; i++) {
      const a = (Math.PI / 3) * i;
      const px = Math.cos(a) * ringR;
      const py = Math.sin(a) * ringR;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = "rgba(196, 230, 255, 0.58)";
    ctx.lineWidth = baseLine * 0.65;
    ctx.stroke();
  }

  // 6 Symmetrical Dendritic Arms
  for (let i = 0; i < armCount; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);

    // Subtle cool icy-blue under-stroke for backlit crystal refraction
    ctx.strokeStyle = "rgba(155, 210, 252, 0.52)";
    ctx.lineWidth = baseLine * 2.1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r * 0.96, 0);
    ctx.stroke();

    // Crisp bright white central crystalline spine
    const spineGrad = ctx.createLinearGradient(0, 0, r, 0);
    spineGrad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
    spineGrad.addColorStop(0.55, "rgba(232, 246, 255, 0.92)");
    spineGrad.addColorStop(1, "rgba(210, 236, 255, 0.78)");

    ctx.strokeStyle = spineGrad;
    ctx.lineWidth = baseLine * 1.05;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r, 0);
    ctx.stroke();

    // Variant-specific natural dendrite branching
    const branchSets =
      variant === 0
        ? [
            { pos: 0.3, len: 0.34, angle: 1.0 },
            { pos: 0.54, len: 0.38, angle: 0.94 },
            { pos: 0.76, len: 0.24, angle: 0.88 },
          ]
        : variant === 1
          ? [
              { pos: 0.26, len: 0.28, angle: 1.04 },
              { pos: 0.44, len: 0.42, angle: 0.96 },
              { pos: 0.64, len: 0.34, angle: 0.92 },
              { pos: 0.82, len: 0.19, angle: 0.86 },
            ]
          : variant === 2
            ? [
                { pos: 0.48, len: 0.3, angle: 1.02 },
                { pos: 0.72, len: 0.22, angle: 0.95 },
              ]
            : variant === 3
              ? [
                  { pos: 0.34, len: 0.36, angle: 0.98 },
                  { pos: 0.62, len: 0.28, angle: 0.92 },
                  { pos: 0.84, len: 0.15, angle: 0.88 },
                ]
              : variant === 4
                ? [
                    { pos: 0.32, len: 0.24, angle: 1.05 },
                    { pos: 0.56, len: 0.36, angle: 0.95 },
                    { pos: 0.78, len: 0.22, angle: 0.9 },
                  ]
                : [
                    { pos: 0.24, len: 0.26, angle: 1.02 },
                    { pos: 0.52, len: 0.34, angle: 0.96 },
                    { pos: 0.74, len: 0.24, angle: 0.92 },
                  ];

    for (const b of branchSets) {
      const bx = r * b.pos;
      const bLen = r * b.len;

      for (const side of [-1, 1]) {
        const dx = Math.cos(b.angle) * bLen;
        const dy = side * Math.sin(b.angle) * bLen;

        // Soft ice blue glow beneath branch
        ctx.strokeStyle = "rgba(165, 215, 255, 0.42)";
        ctx.lineWidth = baseLine * 1.45;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + dx, dy);
        ctx.stroke();

        // Crisp frost needle
        ctx.strokeStyle = "rgba(244, 251, 255, 0.92)";
        ctx.lineWidth = baseLine * 0.72;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + dx, dy);
        ctx.stroke();

        // Fine fern-like tertiary frost needles
        if (b.len >= 0.28 && pixelSize >= 64) {
          for (const frac of [0.42, 0.72]) {
            const mx = bx + dx * frac;
            const my = dy * frac;
            const twigLen = bLen * (frac < 0.5 ? 0.32 : 0.22);
            ctx.lineWidth = baseLine * 0.48;
            ctx.strokeStyle = "rgba(225, 244, 255, 0.78)";
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(
              mx + Math.cos(b.angle - 0.58) * twigLen,
              my + side * Math.sin(b.angle - 0.58) * twigLen
            );
            ctx.moveTo(mx, my);
            ctx.lineTo(
              mx + Math.cos(b.angle + 0.58) * twigLen,
              my + side * Math.sin(b.angle + 0.58) * twigLen
            );
            ctx.stroke();
          }
        }
      }
    }

    // Faceted crystalline spear/diamond tips on select variants
    if (variant === 2 || variant === 3 || variant === 5) {
      ctx.fillStyle = "rgba(245, 252, 255, 0.9)";
      ctx.beginPath();
      ctx.moveTo(r * 1.04, 0);
      ctx.lineTo(r * 0.92, -baseLine * 1.9);
      ctx.lineTo(r * 0.84, 0);
      ctx.lineTo(r * 0.92, baseLine * 1.9);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  // Sparkling bright diamond center
  ctx.fillStyle = "rgba(255, 255, 255, 0.98)";
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1.2, baseLine * 1.5), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  return canvas;
}

export default function CrystalSnowfall({ mode }: CrystalSnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<SnowMode>(mode);
  const mouseWindRef = useRef<number>(0);
  const wakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    modeRef.current = mode;
    wakeRef.current?.();
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const variantIds = [0, 1, 2, 3, 4, 5];
    const crispSprites = variantIds.map((v) => createCrystalSprite(v, 112, 0));
    const softFarSprites = variantIds.map((v) =>
      createCrystalSprite(v, 64, 0.8)
    );
    const bokehSprites = variantIds.map((v) =>
      createCrystalSprite(v, 128, 3.2)
    );

    // Pre-rendered soft mist/stardust sprite (eliminates 100+ createRadialGradient allocations per frame!)
    const mistSprite = document.createElement("canvas");
    mistSprite.width = 24;
    mistSprite.height = 24;
    const mCtx = mistSprite.getContext("2d");
    if (mCtx) {
      const g = mCtx.createRadialGradient(12, 12, 0, 12, 12, 12);
      g.addColorStop(0, "rgba(246, 252, 255, 0.95)");
      g.addColorStop(0.5, "rgba(186, 220, 248, 0.45)");
      g.addColorStop(1, "rgba(186, 220, 248, 0)");
      mCtx.fillStyle = g;
      mCtx.fillRect(0, 0, 24, 24);
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let flakes: Flake[] = [];
    let rafId = 0;
    let running = false;
    let windTime = 0;

    const createFlake = (randomY: boolean): Flake => {
      const roll = Math.random();
      // 30% far stardust/mist, 28% mid-far soft crystals, 31% crisp detailed hero crystals, 11% foreground dreamy bokeh crystals
      const depth =
        roll < 0.3 ? 0 : roll < 0.58 ? 1 : roll < 0.89 ? 2 : 3;
      const isStardust = depth === 0 && Math.random() < 0.45;

      const size =
        depth === 0
          ? 1.8 + Math.random() * 3.8
          : depth === 1
            ? 10 + Math.random() * 11
            : depth === 2
              ? 18 + Math.random() * 24
              : 40 + Math.random() * 34;

      const baseVy =
        depth === 0
          ? 0.16 + Math.random() * 0.28
          : depth === 1
            ? 0.34 + Math.random() * 0.4
            : depth === 2
              ? 0.52 + Math.random() * 0.58
              : 0.95 + Math.random() * 0.72;

      return {
        x: Math.random() * (width + 140) - 70,
        y: randomY ? Math.random() * height : -size - Math.random() * 70,
        depth,
        size,
        vx: (Math.random() - 0.5) * (depth === 3 ? 0.45 : 0.2),
        vy: baseVy,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed:
          (Math.random() - 0.5) *
          (depth === 2 ? 0.011 : depth === 1 ? 0.008 : 0.006),
        tiltPhase: Math.random() * Math.PI * 2,
        tiltSpeed: 0.006 + Math.random() * 0.01,
        swayAmp:
          depth === 0
            ? 0.16 + Math.random() * 0.28
            : depth === 1
              ? 0.32 + Math.random() * 0.45
              : depth === 2
                ? 0.48 + Math.random() * 0.65
                : 0.72 + Math.random() * 0.9,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.0045 + Math.random() * 0.008,
        glintPhase: Math.random() * Math.PI * 2,
        glintSpeed: 0.014 + Math.random() * 0.02,
        alpha:
          depth === 0
            ? 0.22 + Math.random() * 0.42
            : depth === 1
              ? 0.34 + Math.random() * 0.34
              : depth === 2
                ? 0.55 + Math.random() * 0.4
                : 0.18 + Math.random() * 0.24,
        spriteIdx: Math.floor(Math.random() * variantIds.length),
        isStardust,
      };
    };

    const syncPool = () => {
      const areaFactor = Math.floor((width * height) / 14500);
      const baseCount = Math.min(115, Math.max(52, areaFactor));
      const targetCount =
        modeRef.current === "blizzard"
          ? Math.min(220, Math.floor(baseCount * 2.2))
          : baseCount;

      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncPool();
    };

    const onPointerMove = (e: PointerEvent) => {
      const normalized = (e.clientX / Math.max(1, width) - 0.5) * 2;
      mouseWindRef.current = normalized * 0.65;
    };

    let smoothWind = 0;
    let smoothOpacity = modeRef.current === "off" ? 0 : 1;
    let stormGust = 0;
    let stormGustTarget = 0;
    let nextGustTs = performance.now() + 900;

    const render = (ts: number) => {
      const currentMode = modeRef.current;
      const isOff = currentMode === "off";
      const isStorm = currentMode === "blizzard";

      // Smoothly fade snow completely away when set to "off" (zero frozen flakes!)
      const targetOpacity = isOff ? 0 : 1;
      smoothOpacity += (targetOpacity - smoothOpacity) * 0.09;

      ctx.clearRect(0, 0, width, height);

      if (smoothOpacity < 0.008) {
        smoothOpacity = 0;
        if (isOff) {
          running = false;
          rafId = 0;
          return;
        }
      }

      const speedMult = isStorm ? 1.22 : 1.0;

      syncPool();

      windTime += (isStorm ? 0.0055 : 0.0032) * speedMult;

      if (isStorm) {
        if (ts >= nextGustTs) {
          stormGustTarget = 0.45 + Math.random() * 1.15;
          nextGustTs = ts + 1100 + Math.random() * 1800;
        }
        stormGust += (stormGustTarget - stormGust) * 0.028;
      } else {
        stormGust *= 0.94;
      }

      const naturalBreeze =
        Math.sin(windTime) * 0.42 +
        Math.cos(windTime * 0.37) * 0.26 +
        Math.sin(windTime * 0.19) * 0.15;

      const targetWind = isStorm
        ? 1.55 + stormGust + naturalBreeze * 1.0 + mouseWindRef.current * 1.5
        : naturalBreeze + mouseWindRef.current;

      smoothWind += (targetWind - smoothWind) * (isStorm ? 0.03 : 0.025);

      // Subtle atmospheric howling snow-mist streaks sweeping diagonally during Blizzard Storm
      if (isStorm) {
        ctx.save();
        ctx.globalAlpha = smoothOpacity * (0.08 + Math.min(0.1, stormGust * 0.018));
        const mistGrad = ctx.createLinearGradient(0, 0, width, height * 0.5);
        mistGrad.addColorStop(0, "rgba(210, 234, 255, 0.35)");
        mistGrad.addColorStop(0.5, "rgba(186, 220, 248, 0.12)");
        mistGrad.addColorStop(1, "rgba(210, 234, 255, 0.3)");
        ctx.fillStyle = mistGrad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        f.swayPhase += f.swaySpeed * speedMult;
        f.tiltPhase += f.tiltSpeed * speedMult;
        f.glintPhase += f.glintSpeed;
        f.rotation += f.rotSpeed * (isStorm ? 1.35 : 1.0);

        const depthWind =
          f.depth === 0
            ? 0.34
            : f.depth === 1
              ? 0.62
              : f.depth === 2
                ? 0.88
                : 1.22;

        const stepX =
          f.vx +
          Math.sin(f.swayPhase) * f.swayAmp * (isStorm ? 1.2 : 1.0) +
          smoothWind * depthWind;
        const stepY = f.vy * speedMult;

        f.x += stepX;
        f.y += stepY;

        if (f.y > height + f.size + 30) {
          flakes[i] = createFlake(false);
          if (isStorm) {
            // Spawn upwind on the left during howling cross-wind so the whole screen stays dense
            flakes[i].x = Math.random() * (width + 380) - 280;
          }
          continue;
        }
        if (f.x < -f.size - 80) f.x = width + f.size + 50;
        if (f.x > width + f.size + 80) {
          f.x = -f.size - 50;
          if (isStorm) {
            f.y = Math.random() * height;
          }
        }

        ctx.save();

        if (f.depth === 0) {
          // Far misty snow & wind-driven snow streaks in storm mode
          const twinkle = f.isStardust
            ? 0.45 + 0.55 * Math.sin(ts * 0.002 + f.swayPhase * 3)
            : 1;
          ctx.globalAlpha = f.alpha * twinkle * smoothOpacity;

          if (isStorm && stepX > 1.25) {
            // Subtle diagonal wind-blown blizzard snow streak
            ctx.strokeStyle = "rgba(232, 245, 255, 0.78)";
            ctx.lineWidth = Math.max(0.85, f.size * 0.4);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(f.x - stepX * 1.35, f.y - stepY * 1.35);
            ctx.lineTo(f.x, f.y);
            ctx.stroke();
          } else {
            ctx.drawImage(
              mistSprite,
              f.x - f.size,
              f.y - f.size,
              f.size * 2,
              f.size * 2
            );
          }
        } else {
          const sprite =
            f.depth === 1
              ? softFarSprites[f.spriteIdx]
              : f.depth === 2
                ? crispSprites[f.spriteIdx]
                : bokehSprites[f.spriteIdx];

          const tiltScale = 0.66 + 0.34 * Math.cos(f.tiltPhase);
          const glintWave = Math.sin(f.glintPhase);
          const glintBoost =
            f.depth === 2 && glintWave > 0.88
              ? 1 + (glintWave - 0.88) * 2.2
              : 1;

          // Faint wind-whipped tail behind blizzard flakes
          if (isStorm && f.depth >= 1 && stepX > 1.9) {
            ctx.globalAlpha = f.alpha * 0.2 * smoothOpacity;
            ctx.strokeStyle = "rgba(224, 242, 255, 0.65)";
            ctx.lineWidth = f.depth === 3 ? 1.8 : 1.0;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(f.x - stepX * 1.4, f.y - stepY * 1.4);
            ctx.lineTo(f.x, f.y);
            ctx.stroke();
          }

          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation);
          ctx.scale(1, tiltScale);
          ctx.globalAlpha = Math.min(1, f.alpha * glintBoost) * smoothOpacity;
          ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);

          if (f.depth === 2 && glintWave > 0.93) {
            ctx.globalAlpha = (glintWave - 0.93) * 11 * smoothOpacity;
            ctx.fillStyle = "#ffffff";
            const sr = f.size * 0.14;
            ctx.beginPath();
            ctx.moveTo(0, -sr * 2.2);
            ctx.lineTo(sr * 0.45, -sr * 0.45);
            ctx.lineTo(sr * 2.2, 0);
            ctx.lineTo(sr * 0.45, sr * 0.45);
            ctx.lineTo(0, sr * 2.2);
            ctx.lineTo(-sr * 0.45, sr * 0.45);
            ctx.lineTo(-sr * 2.2, 0);
            ctx.lineTo(-sr * 0.45, -sr * 0.45);
            ctx.closePath();
            ctx.fill();
          }
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      rafId = requestAnimationFrame(render);
    };
    wakeRef.current = startLoop;

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    if (modeRef.current !== "off") {
      startLoop();
    }

    return () => {
      cancelAnimationFrame(rafId);
      running = false;
      wakeRef.current = null;
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[110] h-full w-full"
    />
  );
}
