"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Music, Sparkles } from "lucide-react";
import { CHIEF_GUEST } from "@/data/eventData";
import SilverDivider from "./SilverDivider";

/**
 * Dignified Chief Guest of Honour Plaque + Direct Gateway to the Orchestra Page
 */
export default function ChiefGuestSection() {
  return (
    <section
      id="chief-guest"
      className="scroll-mt-20 relative mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#fce7b2]/35 bg-gradient-to-b from-[#0e2449]/88 via-[#081733]/92 to-[#040c1d]/95 px-5 py-8 sm:px-10 sm:py-11 shadow-[0_24px_64px_rgba(2,6,16,0.85),inset_0_1px_0_rgba(255,248,224,0.16)] backdrop-blur-xl"
      >
        {/* Subtle Champagne-Gold Corner Filigree Brackets */}
        <span aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 rounded-tl-[4px] border-t border-l border-[#fce7b2]/55" />
        <span aria-hidden="true" className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 rounded-tr-[4px] border-t border-r border-[#fce7b2]/55" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 rounded-bl-[4px] border-b border-l border-[#fce7b2]/55" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 rounded-br-[4px] border-b border-r border-[#fce7b2]/55" />

        {/* Soft Top Celestial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32"
          style={{
            background:
              "radial-gradient(ellipse 68% 85% at 50% 0%, rgba(252, 231, 178, 0.14) 0%, transparent 75%)",
          }}
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#fce7b2]/55 bg-[#122b54]/80 text-[#fce7b2] shadow-[0_0_24px_rgba(252,231,178,0.28)]">
            <Award className="h-5 w-5" />
          </div>

          <p className="inline-flex items-center gap-2 font-display text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#fce7b2]">
            <Sparkles className="h-3 w-3" />
            <span>{CHIEF_GUEST.eyebrow}</span>
            <Sparkles className="h-3 w-3" />
          </p>

          <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-[2.15rem] font-medium tracking-[0.06em] text-silver-gradient drop-shadow-[0_3px_14px_rgba(2,8,20,0.95)]">
            {CHIEF_GUEST.name}
          </h2>

          <SilverDivider className="my-4" />

          <p className="font-display text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#eef7fb]">
            {CHIEF_GUEST.rank}
          </p>
          <p className="mt-2 max-w-2xl font-body text-base sm:text-lg italic leading-relaxed text-[#dceaf6]/95">
            {CHIEF_GUEST.role}
          </p>
          <p className="mt-1 font-body text-sm sm:text-base text-[#b9cde0]">
            {CHIEF_GUEST.faculty}
          </p>

          {/* Elegant Gateway Link to the Dedicated Orchestra & Choir Page */}
          <div className="mt-7 border-t border-[#c6d7e6]/15 pt-6 w-full max-w-md flex flex-col items-center">
            <p className="font-display text-[9.5px] uppercase tracking-[0.24em] text-[#a8bacd]">
              Discover the Evening&apos;s Sacred Music
            </p>
            <Link
              href="/orchestra"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#fce7b2]/55 bg-gradient-to-b from-[#1a3a6a]/85 to-[#0b1f3f]/95 px-5 py-2.5 font-display text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#fff8e3] shadow-[0_8px_24px_rgba(2,8,20,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fce7b2] hover:shadow-[0_10px_28px_rgba(252,231,178,0.22)]"
            >
              <Music className="h-3.5 w-3.5 text-[#fce7b2]" />
              <span>Explore the Orchestra &amp; Choir</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
