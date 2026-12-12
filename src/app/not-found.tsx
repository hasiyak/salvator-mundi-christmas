"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CrystalSnowfall from "@/components/CrystalSnowfall";
import SilverDivider from "@/components/SilverDivider";

export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#050c1a] px-6 py-16 text-center text-[#dceaf6]">
      {/* Exact Same Old Jerusalem Archway Midnight Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/images/jerusalem-night-bg.jpg")',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 42%, rgba(8, 22, 46, 0.35) 0%, rgba(5, 12, 26, 0.78) 70%, #040a17 100%)",
        }}
      />

      {/* Exact Same Multi-Layered Dendritic Crystalline Snowfall as Main Page */}
      <CrystalSnowfall mode="gentle" />

      {/* Low-Opacity Frosted Glass Sanctuary 404 Card */}
      <main className="relative z-20 mx-auto max-w-xl rounded-xl border border-[#c6d7e6]/24 bg-[#050e1f]/42 p-4 shadow-[0_28px_72px_rgba(2,6,16,0.75),inset_0_1px_0_rgba(238,247,251,0.14)] backdrop-blur-xl">
        <div className="relative rounded-lg border border-[#c6d7e6]/22 px-8 py-12 sm:px-12 sm:py-14">
          <span className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l border-[#dceaf6]/55" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r border-[#dceaf6]/55" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-[#dceaf6]/55" />
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-[#dceaf6]/55" />

          <p className="font-display text-[11px] uppercase tracking-[0.28em] text-[#fce7b2]/90">
            Salvator Mundi &bull; Old Jerusalem
          </p>

          <p className="mt-4 font-display text-6xl sm:text-7xl font-normal tracking-[0.12em] text-silver-gradient">
            404
          </p>

          <SilverDivider />

          <h1 className="font-display text-xl sm:text-2xl font-medium tracking-[0.08em] text-white">
            This Path Lies Beyond the Sanctuary
          </h1>
          <p className="mt-3 font-body text-base sm:text-lg italic leading-relaxed text-[#eef7fb]/90">
            The lantern you are seeking could not be found. Follow the midnight
            star back to the Annual Christmas Carol Service invitation.
          </p>

          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#eef7fb]/75 bg-gradient-to-b from-[#2c5586] via-[#183b6a] to-[#0d2447] px-6 py-3 font-display text-xs font-medium uppercase tracking-[0.16em] text-[#eef7fb] shadow-[0_10px_28px_rgba(2,6,16,0.85)] transition hover:-translate-y-0.5 hover:border-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Invitation</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
