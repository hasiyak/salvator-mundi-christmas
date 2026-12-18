"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Music, Sparkles, Ticket } from "lucide-react";
import { EVENT_INFO } from "@/data/eventData";
import { useCarolAudio } from "@/hooks/useCarolAudio";
import SleighPreloader from "@/components/SleighPreloader";
import CrystalSnowfall, { type SnowMode } from "@/components/CrystalSnowfall";
import JerusalemBackdrop from "@/components/JerusalemBackdrop";
import HeaderNav from "@/components/HeaderNav";
import ShimmeringLogo from "@/components/ShimmeringLogo";
import ChristmasDecorations from "@/components/ChristmasDecorations";
import CarolAudioPlayer from "@/components/CarolAudioPlayer";
import CountdownSection from "@/components/CountdownSection";
import InvitationScroll from "@/components/InvitationScroll";
import OrderOfService from "@/components/OrderOfService";
import CandlelightSanctuary from "@/components/CandlelightSanctuary";
import FooterSnowSilhouette from "@/components/FooterSnowSilhouette";
import RsvpModal, { type RsvpRecord } from "@/components/RsvpModal";
import ChristmasCursor from "@/components/ChristmasCursor";

const RSVP_STORAGE_KEY = "salvator_mundi_rsvp_v2";

export default function HomePage() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [logoRevealKey, setLogoRevealKey] = useState(1);
  const [snowMode, setSnowMode] = useState<SnowMode>("gentle");
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [savedRsvp, setSavedRsvp] = useState<RsvpRecord | null>(null);

  const carol = useCarolAudio();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(RSVP_STORAGE_KEY);
      if (raw) {
        setSavedRsvp(JSON.parse(raw));
      }
    } catch {
      // Ignore parse failures
    }
  }, []);

  const handleFinishPreloader = useCallback(() => {
    setShowPreloader(false);
    setLogoRevealKey((k) => k + 1);
  }, []);

  const handleCycleSnow = useCallback(() => {
    setSnowMode((prev) =>
      prev === "gentle" ? "blizzard" : prev === "blizzard" ? "off" : "gentle"
    );
  }, []);

  const handleReplaySleigh = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setShowPreloader(true);
  }, []);

  const handleSaveRsvp = useCallback((record: RsvpRecord) => {
    setSavedRsvp(record);
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage failures
    }
  }, []);

  const handleScrollToInvitation = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const target = document.getElementById("invitation");
      if (!target) return;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64);
      window.scrollTo({ top, behavior: "smooth" });
      window.history.replaceState(null, "", "#invitation");
    },
    []
  );

  return (
    <div id="top" suppressHydrationWarning className="relative min-h-dvh">
      {/* 1. Bethlehem Star Custom Desktop Cursor */}
      <ChristmasCursor />

      {/* 2. Christmas Loading Screen */}
      <SleighPreloader
        visible={showPreloader}
        onFinish={handleFinishPreloader}
      />

      {/* 2. Dark Old Jerusalem Starry Midnight Archway Backdrop */}
      <JerusalemBackdrop />

      {/* 3. Realistic Multi-Layered Crystalline Snowfall (Image 2 inspired) */}
      <CrystalSnowfall mode={snowMode} />

      {/* 4. Sticky Frosted Navigation Bar (Clean single row, no extra Carol button) */}
      <HeaderNav
        snowMode={snowMode}
        onCycleSnow={handleCycleSnow}
        onReplaySleigh={handleReplaySleigh}
      />

      {/* 5. Main Sanctuary Content */}
      <main className="relative z-20">
        {/* HERO SANCTUARY — TITLE + COMPACT 1-LINE COUNTDOWN RIGHT BELOW TITLE ON SCREEN 1 */}
        <section className="relative flex min-h-[calc(100dvh-74px)] flex-col items-center justify-center px-4 pt-5 pb-6 text-center sm:px-6 sm:pt-7 sm:pb-8">
          <ChristmasDecorations />

          <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
            {/* Royal Proclamation Kicker */}
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={
                !showPreloader
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: -8 }
              }
              transition={{ duration: 0.9, delay: 0.12 }}
              className="mt-1 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-full border border-[#c6d7e6]/18 bg-[#040b1a]/58 px-3.5 py-1 sm:px-4 font-display text-[8.5px] sm:text-[10px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#eef7fb] backdrop-blur-sm shadow-[0_4px_18px_rgba(2,6,16,0.7)]"
            >
              <span className="h-px w-4 sm:w-9 bg-gradient-to-r from-transparent to-[#c6d7e6]/75" />
              <span>{EVENT_INFO.kicker}</span>
              <span className="h-px w-4 sm:w-9 bg-gradient-to-l from-transparent to-[#c6d7e6]/75" />
            </motion.p>

            {/* Majestic Shimmering "Salvator Mundi" Logo — Revealed Smoothly Only After Loading Finishes */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={
                !showPreloader
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.96 }
              }
              transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <ShimmeringLogo
                revealKey={logoRevealKey}
                paused={showPreloader}
              />
            </motion.div>

            {/* Hero Title + Immediate Single-Line Countdown Directly Below Title + CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={
                !showPreloader
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.9, delay: 0.45 }}
              className="mt-0.5 flex w-full flex-col items-center"
            >
              <h1 className="font-display text-xs sm:text-base md:text-lg font-medium uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#eef7fb] drop-shadow-[0_3px_14px_rgba(3,8,18,0.95)]">
                {EVENT_INFO.heroHeading}
              </h1>

              <p className="mt-1.5 max-w-xl px-1 font-body text-sm sm:text-base italic leading-relaxed text-[#dceaf6]/92 drop-shadow-[0_2px_10px_rgba(3,8,18,0.95)]">
                {EVENT_INFO.heroSubtitle}
              </p>

              {/* Compact 4-in-a-Row Crystal Countdown Directly Underneath the Hero Title */}
              <CountdownSection embedded />

              {/* Responsive Hero CTAs */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setRsvpOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#eef7fb]/75 bg-gradient-to-b from-[#2a5282] via-[#173966] to-[#0c2142] px-4 py-2 sm:px-6 sm:py-2.5 font-display text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#eef7fb] shadow-[0_10px_26px_rgba(3,8,18,0.85),inset_0_1px_0_rgba(255,255,255,0.35)] transition hover:-translate-y-0.5 hover:border-white"
                >
                  <Ticket className="h-3.5 w-3.5 text-[#fce7b2]" />
                  <span>
                    {savedRsvp
                      ? "View Your Royal Pass"
                      : "Confirm Attendance (RSVP)"}
                  </span>
                </button>

                <a
                  href="#invitation"
                  onClick={handleScrollToInvitation}
                  className="inline-flex items-center gap-2 rounded-full border border-[#c6d7e6]/50 bg-[#07152e]/75 px-4 py-2 sm:px-5 sm:py-2.5 font-display text-[9.5px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.16em] text-[#eef7fb] backdrop-blur-md transition hover:border-[#eef7fb] hover:bg-[#163661]/85"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#c6d7e6]" />
                  <span>Read Invitation</span>
                </a>

                <Link
                  href="/orchestra"
                  className="inline-flex items-center gap-2 rounded-full border border-[#fce7b2]/45 bg-[#0a1d3d]/75 px-4 py-2 sm:px-5 sm:py-2.5 font-display text-[9.5px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.16em] text-[#fce7b2] backdrop-blur-md transition hover:border-[#fce7b2] hover:bg-[#14315e]"
                >
                  <Music className="h-3.5 w-3.5 text-[#fce7b2]" />
                  <span>Choir &amp; Orchestra</span>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Compact Scroll Cue Leading to the Formal Invitation */}
          <a
            href="#invitation"
            onClick={handleScrollToInvitation}
            aria-label="Scroll down to invitation details"
            className="mt-5 inline-flex flex-col items-center gap-0.5 font-display text-[9px] uppercase tracking-[0.26em] text-[#c6d7e6]/80 transition hover:text-[#eef7fb]"
          >
            <span>Open Invitation</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#dceaf6]" />
          </a>
        </section>

        {/* LUXURY PER-DEVICE FORMAL INVITATION CARD (Includes Chief Guest & Contacts Inside!) */}
        <InvitationScroll
          onOpenRsvp={() => setRsvpOpen(true)}
          rsvpGuestName={savedRsvp?.name}
        />

        {/* ORDER OF SERVICE LITURGY */}
        <OrderOfService />

        {/* INTERACTIVE CANDLELIGHT SANCTUARY */}
        <CandlelightSanctuary />

        {/* UNIFIED SEAMLESS OLD JERUSALEM WINTER MIDNIGHT FOOTER */}
        <FooterSnowSilhouette />
      </main>

      {/* 6. Single Bottom Floating Carol On/Off Player */}
      <CarolAudioPlayer
        isPlaying={carol.isPlaying}
        currentTrack={carol.currentTrack}
        trackIndex={carol.trackIndex}
        totalTracks={carol.totalTracks}
        volume={carol.volume}
        onToggle={carol.toggle}
        onNextTrack={carol.nextTrack}
        onVolumeChange={carol.setVolume}
      />

      {/* 7. Royal RSVP & Digital Entry Pass Modal */}
      <RsvpModal
        open={rsvpOpen}
        onClose={() => setRsvpOpen(false)}
        savedRecord={savedRsvp}
        onSaveRecord={handleSaveRsvp}
      />
    </div>
  );
}
