"use client";

interface ShimmeringLogoProps {
  /** Increments when replaying intro so the left-to-right reveal runs fresh */
  revealKey: number;
  paused?: boolean;
}

export default function ShimmeringLogo({
  revealKey,
  paused = false,
}: ShimmeringLogoProps) {
  return (
    <div
      key={revealKey}
      className="relative mx-auto my-1.5 sm:my-2 flex flex-col items-center select-none"
    >
      <div className="relative w-[min(72vw,290px)] sm:w-[min(68vw,420px)] lg:w-[min(78vw,470px)] aspect-[864/560]">
        {/* Brushed Metallic Silver Lettering */}
        <div className="animate-logo-reveal relative h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/salvator-mundi-hero.png"
            alt="Salvator Mundi"
            width={864}
            height={560}
            className="block h-full w-full object-contain brightness-[0.84] contrast-[1.12] drop-shadow-[0_10px_28px_rgba(2,8,20,0.92)]"
          />

          {/* Layer 1: Luminous Specular Metallic Sheen Clipped Strictly Inside the Letters */}
          {!paused && (
            <div
              aria-hidden="true"
              className="logo-text-mask pointer-events-none absolute inset-0 overflow-hidden"
            >
              {/* Primary blazing white-gold specular reflection traveling stroke-by-stroke */}
              <div
                className="animate-letter-trace absolute h-[26%] w-[20%] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(252, 231, 178, 0.92) 34%, rgba(210, 236, 255, 0.55) 62%, transparent 82%)",
                  filter: "blur(4px)",
                }}
              />
              {/* Soft lingering silver-gold wake trailing slightly behind */}
              <div
                className="animate-letter-trace-trail absolute h-[30%] w-[24%] rounded-full opacity-75"
                style={{
                  background:
                    "radial-gradient(circle, rgba(252, 231, 178, 0.72) 0%, rgba(206, 232, 255, 0.36) 46%, transparent 76%)",
                  filter: "blur(8px)",
                }}
              />
            </div>
          )}

          {/* Layer 2: Crisp Unmasked Traveling 4-Point Bethlehem Diamond Glint Riding Each Letter */}
          {!paused && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-visible"
            >
              <div className="animate-letter-trace absolute h-10 w-10 sm:h-12 sm:w-12">
                {/* Warm silver-gold pinpoint aura */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255, 255, 255, 0.96) 0%, rgba(252, 231, 178, 0.62) 28%, rgba(190, 224, 255, 0.22) 56%, transparent 76%)",
                  }}
                />
                {/* Crisp 4-point diamond star flare */}
                <svg
                  viewBox="0 0 40 40"
                  className="relative h-full w-full drop-shadow-[0_0_8px_rgba(255,250,235,0.95)]"
                  fill="#ffffff"
                >
                  <path d="M20 1 L21.7 18.3 L39 20 L21.7 21.7 L20 39 L18.3 21.7 L1 20 L18.3 18.3 Z" />
                  <path
                    d="M20 9 L21 19 L31 20 L21 21 L20 31 L19 21 L9 20 L19 19 Z"
                    fill="#fce7b2"
                    opacity="0.9"
                    transform="rotate(45 20 20)"
                  />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
