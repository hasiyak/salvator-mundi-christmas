"use client";

import { EVENT_INFO, INVITATION_CONTACTS } from "@/data/eventData";
import SilverDivider from "./SilverDivider";

/**
 * Compact, seamless Old Jerusalem winter midnight footer with high-contrast
 * crystal-clear text resting in the dark night sky right above the snow skyline.
 */
export default function FooterSnowSilhouette() {
  return (
    <footer className="relative mt-4 w-full overflow-hidden text-center">
      {/* Unified Night Sky + Snow-Dusted Old Jerusalem Horizon Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 14%, black 34%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 14%, black 34%, black 100%)",
        }}
      >
        <div className="absolute inset-0 bg-[#050c1a]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/jerusalem-footer-skyline.jpg"
          alt="Snow-dusted Old Jerusalem winter midnight skyline"
          loading="lazy"
          decoding="async"
          className="absolute inset-x-0 bottom-0 h-full w-full object-cover object-bottom brightness-90 saturate-90"
        />
        {/* Clean dark midnight-sky cushion over upper text area so footer text is 100% legible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5, 12, 26, 0.92) 0%, rgba(5, 12, 26, 0.78) 46%, rgba(5, 12, 26, 0.25) 78%, rgba(5, 12, 26, 0.45) 100%)",
          }}
        />
      </div>

      {/* Crisp High-Contrast Footer Text Resting Above the Old Jerusalem Snowline */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 pt-10 pb-24 sm:px-6 sm:pt-12 sm:pb-28">
        <SilverDivider className="my-3" />
        <p className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-white drop-shadow-[0_2px_12px_rgba(2,6,16,1)]">
          {EVENT_INFO.footerBrand}
        </p>
        <p className="mt-1 font-display text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#fce7b2]/90 drop-shadow-[0_2px_10px_rgba(2,6,16,1)]">
          Dharmaloka Hall &middot; University of Kelaniya &middot; 21 December 2026 &middot; 6:30 PM
        </p>
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-body text-sm sm:text-base text-[#dceaf6] drop-shadow-[0_2px_10px_rgba(2,6,16,1)]">
          {INVITATION_CONTACTS.map((c) => (
            <a
              key={c.role}
              href={`tel:${c.tel}`}
              className="transition hover:text-[#fce7b2]"
            >
              <span className="italic text-[#b9cde0]">{c.role}:</span>{" "}
              <span className="font-medium text-white">{c.name}</span>{" "}
              <span className="text-xs sm:text-sm tabular-nums text-[#dceaf6]/90">
                ({c.phone})
              </span>
            </a>
          ))}
        </div>
        <p className="mt-2 font-body text-base sm:text-lg italic text-[#eef7fb] drop-shadow-[0_2px_12px_rgba(2,6,16,1)]">
          {EVENT_INFO.footerNote}
        </p>
      </div>
    </footer>
  );
}
