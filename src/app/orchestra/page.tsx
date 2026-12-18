"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  Music,
  Snowflake,
  Sparkles,
  Users,
} from "lucide-react";
import { CHIEF_GUEST, INVITATION_CONTACTS } from "@/data/eventData";
import {
  ORCHESTRA_INFO,
  ORCHESTRA_REPERTOIRE,
  ORCHESTRA_SECTIONS,
} from "@/data/orchestraData";
import JerusalemBackdrop from "@/components/JerusalemBackdrop";
import CrystalSnowfall, { type SnowMode } from "@/components/CrystalSnowfall";
import ChristmasCursor from "@/components/ChristmasCursor";
import SilverDivider from "@/components/SilverDivider";
import FooterSnowSilhouette from "@/components/FooterSnowSilhouette";

export default function OrchestraPage() {
  const [snowMode, setSnowMode] = useState<SnowMode>("gentle");

  const handleCycleSnow = () => {
    setSnowMode((prev) =>
      prev === "gentle" ? "blizzard" : prev === "blizzard" ? "off" : "gentle"
    );
  };

  const snowShortLabel =
    snowMode === "gentle"
      ? "Gentle"
      : snowMode === "blizzard"
        ? "Storm"
        : "Off";

  return (
    <div className="relative min-h-dvh">
      <ChristmasCursor />
      <JerusalemBackdrop />
      <CrystalSnowfall mode={snowMode} />

      {/* Sticky Frosted Header Bar for Orchestra Page */}
      <header className="sticky top-0 z-50 border-b border-[#c6d7e6]/12 bg-[#040a17]/84 shadow-[0_8px_32px_rgba(2,6,16,0.45)] backdrop-blur-xl">
        <nav
          aria-label="Orchestra Page Navigation"
          className="mx-auto flex min-h-[64px] sm:min-h-[72px] max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#c6d7e6]/25 bg-[#08152b]/65 px-3.5 py-2 font-display text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.18em] text-[#eef7fb] backdrop-blur-md transition hover:border-[#fce7b2]/65 hover:bg-[#11284e] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#fce7b2]" />
            <span>Back to Invitation</span>
          </Link>

          <Link
            href="/"
            className="hidden sm:inline-block font-morris-roman-alt nav-brand-silver text-[1.9rem] leading-none tracking-[0.04em]"
          >
            Salvator Mundi
          </Link>

          <button
            type="button"
            onClick={handleCycleSnow}
            className="inline-flex h-8 sm:h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#c6d7e6]/22 bg-[#08152b]/55 px-3 sm:px-4 font-display text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.15em] text-[#dceaf6]/90 backdrop-blur-md transition hover:border-[#fce7b2]/55 hover:text-white"
          >
            <Snowflake
              className={`h-3.5 w-3.5 shrink-0 text-[#dceaf6] ${
                snowMode !== "off" ? "animate-spin" : "opacity-40"
              }`}
              style={{
                animationDuration: snowMode === "blizzard" ? "2.4s" : "10s",
              }}
            />
            <span>
              <span className="hidden sm:inline">Snow: </span>
              {snowShortLabel}
            </span>
          </button>
        </nav>
      </header>

      <main className="relative z-20">
        {/* Hero Header */}
        <section className="mx-auto max-w-5xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#fce7b2]/55 bg-[#10274d]/80 text-[#fce7b2] shadow-[0_0_28px_rgba(252,231,178,0.28)]">
              <Music className="h-5 w-5" />
            </div>

            <p className="inline-flex items-center gap-2 font-display text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#fce7b2]">
              <Sparkles className="h-3 w-3" />
              <span>{ORCHESTRA_INFO.eyebrow}</span>
              <Sparkles className="h-3 w-3" />
            </p>

            <h1 className="mt-3 font-display text-2xl sm:text-4xl md:text-5xl font-medium uppercase tracking-[0.1em] text-silver-gradient drop-shadow-[0_4px_20px_rgba(2,8,20,0.95)]">
              {ORCHESTRA_INFO.title}
            </h1>

            <SilverDivider className="my-5" />

            <p className="max-w-2xl font-body text-base sm:text-xl italic leading-relaxed text-[#e6f1fa]/92">
              {ORCHESTRA_INFO.subtitle}
            </p>

            <p className="mt-4 rounded-full border border-[#fce7b2]/30 bg-[#07152c]/70 px-4 py-1.5 font-display text-[9px] sm:text-[10.5px] uppercase tracking-[0.2em] text-[#fce7b2]/95 backdrop-blur-md">
              {ORCHESTRA_INFO.venueLine}
            </p>
          </motion.div>
        </section>

        {/* Ensemble Sections Grid */}
        <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
          <div className="mb-8 text-center">
            <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#fce7b2]/85">
              Ensemble Composition
            </p>
            <h2 className="mt-1.5 font-display text-xl sm:text-3xl font-medium uppercase tracking-[0.12em] text-white">
              Orchestra &amp; Choral Divisions
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ORCHESTRA_SECTIONS.map((sec, idx) => (
              <motion.article
                key={sec.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.06, duration: 0.65 }}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#c6d7e6]/24 bg-gradient-to-b from-[#0d2246]/85 via-[#071630]/90 to-[#040c1c]/95 p-5 sm:p-6 shadow-[0_18px_46px_rgba(2,6,16,0.82)] backdrop-blur-lg transition hover:border-[#fce7b2]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#fce7b2]/55 bg-[#122a52]/80 font-display text-xs text-[#fce7b2]">
                      {sec.numeral}
                    </span>
                    <span className="font-body text-xs italic text-[#b9cde0]">
                      {sec.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg sm:text-xl font-medium uppercase tracking-[0.1em] text-[#eef7fb]">
                    {sec.title}
                  </h3>

                  <p className="mt-2 font-body text-sm sm:text-base leading-relaxed text-[#c6d7e6]/90">
                    {sec.description}
                  </p>
                </div>

                {/* Instrumentation Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#c6d7e6]/15 pt-4">
                  {sec.instruments.map((inst) => (
                    <span
                      key={inst}
                      className="rounded-full border border-[#c6d7e6]/25 bg-[#061329]/80 px-2.5 py-1 font-display text-[9px] uppercase tracking-[0.14em] text-[#dceaf6]"
                    >
                      {inst}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Featured Musical Repertoire */}
        <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-8 text-center">
            <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#fce7b2]/85">
              Musical Programme
            </p>
            <h2 className="mt-1.5 font-display text-xl sm:text-3xl font-medium uppercase tracking-[0.12em] text-white">
              Sacred Orchestral Repertoire
            </h2>
            <SilverDivider className="my-4" />
          </div>

          <div className="space-y-3 sm:space-y-4">
            {ORCHESTRA_REPERTOIRE.map((piece, idx) => (
              <motion.div
                key={piece.order}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.05, duration: 0.55 }}
                className="flex flex-col gap-3 rounded-2xl border border-[#c6d7e6]/20 bg-[#07152d]/82 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 shadow-[0_14px_34px_rgba(2,6,16,0.75)] backdrop-blur-md transition hover:border-[#fce7b2]/45"
              >
                <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                  <span className="mt-0.5 sm:mt-0 font-display text-lg sm:text-xl font-medium tracking-[0.08em] text-[#fce7b2]/90">
                    {piece.order}
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-medium tracking-[0.06em] text-[#eef7fb]">
                      {piece.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm italic text-[#a8bacd]">
                      {piece.composer}
                    </p>
                    <p className="mt-1 font-body text-xs sm:text-sm text-[#dceaf6]/90">
                      {piece.arrangement}
                    </p>
                  </div>
                </div>

                <span className="self-start sm:self-center shrink-0 rounded-full border border-[#fce7b2]/35 bg-[#0e2447]/80 px-3 py-1 font-display text-[9px] uppercase tracking-[0.16em] text-[#fce7b2]">
                  {piece.highlight}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Chief Guest & Organizing Committee Card */}
        <section className="mx-auto max-w-4xl px-4 pt-4 pb-12 sm:px-6 sm:pb-16 text-center">
          <div className="rounded-3xl border border-[#fce7b2]/30 bg-gradient-to-b from-[#0d2246]/88 to-[#050e20]/94 p-6 sm:p-9 shadow-[0_22px_58px_rgba(2,6,16,0.85)] backdrop-blur-xl">
            <div className="flex flex-col items-center">
              <Award className="h-5 w-5 text-[#fce7b2]" />
              <p className="mt-2 font-display text-[9.5px] uppercase tracking-[0.28em] text-[#fce7b2]">
                {CHIEF_GUEST.eyebrow}
              </p>
              <p className="mt-1.5 font-display text-xl sm:text-2xl text-silver-gradient">
                {CHIEF_GUEST.name}
              </p>
              <p className="mt-1 font-body text-sm sm:text-base italic text-[#dceaf6]/90">
                {CHIEF_GUEST.rank} &middot; {CHIEF_GUEST.role}
              </p>
              <p className="font-body text-xs sm:text-sm text-[#a8bacd]">
                {CHIEF_GUEST.faculty}
              </p>
            </div>

            <div className="my-6 h-px bg-gradient-to-r from-transparent via-[#c6d7e6]/25 to-transparent" />

            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-1.5 font-display text-[9.5px] uppercase tracking-[0.26em] text-[#fce7b2]/90">
                <Users className="h-3.5 w-3.5" />
                <span>Organizing Committee</span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {INVITATION_CONTACTS.map((person) => (
                  <p
                    key={person.role}
                    className="font-body text-base sm:text-lg text-[#eef7fb]"
                  >
                    <span className="italic text-[#a8bacd]">{person.role}:</span>{" "}
                    <span className="font-medium text-white">{person.name}</span>
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <Link
                href="/#invitation"
                className="inline-flex items-center gap-2 rounded-full border border-[#dceaf6]/65 bg-gradient-to-b from-[#1a3c6b]/90 to-[#0b1f3f]/95 px-6 py-2.5 font-display text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#eef7fb] shadow-[0_10px_24px_rgba(2,8,20,0.75)] transition hover:-translate-y-0.5 hover:border-[#fce7b2] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#fce7b2]" />
                <span>Return to Invitation &amp; RSVP</span>
              </Link>
            </div>
          </div>
        </section>

        <FooterSnowSilhouette />
      </main>
    </div>
  );
}
