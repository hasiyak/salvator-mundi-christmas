"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, Loader2, Send, Sparkles, X } from "lucide-react";

export interface RsvpRecord {
  name: string;
  email: string;
  count: string;
  note: string;
  passCode: string;
  savedAt: string;
  synced?: boolean;
}

interface RsvpModalProps {
  open: boolean;
  onClose: () => void;
  savedRecord: RsvpRecord | null;
  onSaveRecord: (record: RsvpRecord) => void;
}

// Optional real backend webhook (Google Apps Script / Formspree / Web3Forms) & WhatsApp number
const RSVP_ENDPOINT = process.env.NEXT_PUBLIC_RSVP_ENDPOINT?.trim() || "";
const ORGANIZER_WHATSAPP =
  process.env.NEXT_PUBLIC_ORGANIZER_WHATSAPP?.replace(/[^0-9]/g, "") || "";

export default function RsvpModal({
  open,
  onClose,
  savedRecord,
  onSaveRecord,
}: RsvpModalProps) {
  const [editing, setEditing] = useState(!savedRecord);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [count, setCount] = useState("2");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [syncNotice, setSyncNotice] = useState("");

  useEffect(() => {
    if (open) {
      if (savedRecord) {
        setName(savedRecord.name);
        setEmail(savedRecord.email);
        setCount(savedRecord.count);
        setNote(savedRecord.note);
        setEditing(false);
      } else {
        setEditing(true);
      }
      setSyncNotice("");
    }
  }, [open, savedRecord]);

  // Escape key closes modal
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || submitting) return;

    setSubmitting(true);
    setSyncNotice("");

    const code =
      savedRecord?.passCode ||
      `SM-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const now = new Date();
    const payload = {
      name: name.trim(),
      email: email.trim(),
      guests: count,
      note: note.trim(),
      passCode: code,
      event: "Salvator Mundi — Monday, 21 December 2026 · 6:00 PM",
      submittedAt: now.toISOString(),
      submittedAtLocal: now.toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    let synced = false;
    if (RSVP_ENDPOINT) {
      const isGoogleAppsScript = RSVP_ENDPOINT.includes("script.google.com");
      try {
        if (isGoogleAppsScript) {
          // Google Apps Script Web Apps redirect POST responses; text/plain + no-cors
          // avoids CORS preflight errors while delivering the full JSON payload to doPost(e).
          await fetch(RSVP_ENDPOINT, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
          });
          synced = true;
        } else {
          const res = await fetch(RSVP_ENDPOINT, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          });
          synced = res.ok;
        }
      } catch {
        // Fallback opaque POST for custom endpoints without CORS headers
        try {
          await fetch(RSVP_ENDPOINT, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
          });
          synced = true;
        } catch {
          synced = false;
        }
      }
    }

    const record: RsvpRecord = {
      name: payload.name,
      email: payload.email,
      count,
      note: payload.note,
      passCode: code,
      savedAt: payload.submittedAt,
      synced,
    };

    onSaveRecord(record);
    setSubmitting(false);
    setEditing(false);
    if (RSVP_ENDPOINT) {
      setSyncNotice(
        synced
          ? "Your reservation has been recorded in the Sanctuary Guest Registry."
          : "Pass saved on this device. Please send via WhatsApp if offline."
      );
    }
  };

  const handleDownloadPass = () => {
    if (!savedRecord) return;
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 560;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Deep midnight royal blue gradient card
    const bg = ctx.createLinearGradient(0, 0, 900, 560);
    bg.addColorStop(0, "#0e2345");
    bg.addColorStop(0.5, "#07142b");
    bg.addColorStop(1, "#040b18");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 900, 560);

    // Double gold-silver ornamental frame
    ctx.strokeStyle = "rgba(252, 231, 178, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, 852, 512);
    ctx.strokeStyle = "rgba(198, 215, 230, 0.25)";
    ctx.lineWidth = 1;
    ctx.strokeRect(34, 34, 832, 492);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fce7b2";
    ctx.font = "600 18px Georgia, serif";
    ctx.fillText("SALVATOR MUNDI  ·  ROYAL INVITATION PASS", 450, 94);

    ctx.fillStyle = "#ffffff";
    ctx.font = "500 46px Georgia, serif";
    ctx.fillText(savedRecord.name.toUpperCase(), 450, 200);

    ctx.fillStyle = "#c6d7e6";
    ctx.font = "italic 22px Georgia, serif";
    ctx.fillText(savedRecord.email, 450, 242);

    ctx.fillStyle = "#fce7b2";
    ctx.font = "600 20px Georgia, serif";
    ctx.fillText(
      `ADMIT ${savedRecord.count} ${savedRecord.count === "1" ? "GUEST" : "GUESTS"}   •   ${savedRecord.passCode}`,
      450,
      304
    );

    ctx.strokeStyle = "rgba(198, 215, 230, 0.35)";
    ctx.beginPath();
    ctx.moveTo(160, 344);
    ctx.lineTo(740, 344);
    ctx.stroke();

    ctx.fillStyle = "#eef7fb";
    ctx.font = "500 22px Georgia, serif";
    ctx.fillText("MONDAY, 21 DECEMBER 2026  •  6:00 PM", 450, 398);

    ctx.fillStyle = "#a8bacd";
    ctx.font = "italic 20px Georgia, serif";
    ctx.fillText("Grand Sanctuary Hall  •  Doors Open 5:30 PM", 450, 438);

    if (savedRecord.note) {
      ctx.fillStyle = "rgba(252, 231, 178, 0.9)";
      ctx.font = "italic 18px Georgia, serif";
      ctx.fillText(`“${savedRecord.note.slice(0, 72)}”`, 450, 488);
    }

    const link = document.createElement("a");
    link.download = `Salvator-Mundi-Pass-${savedRecord.passCode}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const whatsappUrl =
    savedRecord && ORGANIZER_WHATSAPP
      ? `https://wa.me/${ORGANIZER_WHATSAPP}?text=${encodeURIComponent(
          `Salvator Mundi Carol Service RSVP\nName: ${savedRecord.name}\nGuests: ${savedRecord.count}\nPass Code: ${savedRecord.passCode}\nDate: Monday, 21 December 2026 · 6:00 PM${savedRecord.note ? `\nNote: ${savedRecord.note}` : ""}`
        )}`
      : "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="rsvp-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030814]/80 p-4 backdrop-blur-md"
        >
          <motion.div
            key="rsvp-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rsvp-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="royal-glass-card relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close RSVP dialog"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#8ea4b8]/35 bg-[#081832]/80 text-[#c6d7e6] transition hover:border-[#eef7fb] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <header className="pr-10">
              <p className="font-display text-[11px] uppercase tracking-[0.24em] text-[#fce7b2]">
                Royal Guest Registry
              </p>
              <h2
                id="rsvp-modal-title"
                className="mt-1 font-display text-2xl font-medium tracking-[0.06em] text-[#eef7fb]"
              >
                {editing ? "Confirm Your Presence" : "Your Royal Invitation Pass"}
              </h2>
            </header>

            {editing ? (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="guest-name"
                    className="mb-1.5 block font-display text-[11px] uppercase tracking-[0.16em] text-[#c6d7e6]"
                  >
                    Full Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Miriam Grace"
                    className="w-full rounded-xl border border-[#5a7ca3]/60 bg-[#050f22]/85 px-4 py-2.5 font-body text-base text-[#eef7fb] placeholder-[#8ea4b8]/60 focus:border-[#eef7fb] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guest-email"
                    className="mb-1.5 block font-display text-[11px] uppercase tracking-[0.16em] text-[#c6d7e6]"
                  >
                    Email Address
                  </label>
                  <input
                    id="guest-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="miriam@example.com"
                    className="w-full rounded-xl border border-[#5a7ca3]/60 bg-[#050f22]/85 px-4 py-2.5 font-body text-base text-[#eef7fb] placeholder-[#8ea4b8]/60 focus:border-[#eef7fb] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guest-count"
                    className="mb-1.5 block font-display text-[11px] uppercase tracking-[0.16em] text-[#c6d7e6]"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="guest-count"
                    value={count}
                    onChange={(e) => setCount(e.target.value)}
                    className="w-full rounded-xl border border-[#5a7ca3]/60 bg-[#050f22] px-4 py-2.5 font-body text-base text-[#eef7fb] focus:border-[#eef7fb] focus:outline-none"
                  >
                    <option value="1">1 Guest (Just myself)</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5 or more Guests</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="guest-note"
                    className="mb-1.5 block font-display text-[11px] uppercase tracking-[0.16em] text-[#c6d7e6]"
                  >
                    Favourite Carol or Prayer Request (Optional)
                  </label>
                  <textarea
                    id="guest-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="O Holy Night, or a brief blessing..."
                    className="w-full rounded-xl border border-[#5a7ca3]/60 bg-[#050f22]/85 px-4 py-2.5 font-body text-base text-[#eef7fb] placeholder-[#8ea4b8]/60 focus:border-[#eef7fb] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-full border border-[#5a7ca3]/60 px-5 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#c6d7e6] transition hover:border-[#dceaf6] hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#eef7fb]/75 bg-gradient-to-b from-[#2c5586] to-[#0d2447] px-6 py-2.5 font-display text-xs uppercase tracking-[0.16em] text-[#eef7fb] shadow-[0_8px_22px_rgba(3,8,18,0.75)] transition hover:border-white disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>{submitting ? "Confirming..." : "Confirm Seat"}</span>
                  </button>
                </div>
              </form>
            ) : (
              savedRecord && (
                <div className="mt-6">
                  {/* Embossed Digital Sanctuary Entry Pass */}
                  <div className="relative overflow-hidden rounded-xl border border-[#fce7b2]/45 bg-gradient-to-br from-[#10294e] via-[#091a36] to-[#050d1d] p-5 text-center shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#fce7b2]/70 bg-[#1a3c6b] text-[#fce7b2] shadow-[0_0_20px_rgba(252,231,178,0.3)]">
                      <Check className="h-6 w-6" />
                    </div>
                    <p className="font-display text-[10px] uppercase tracking-[0.26em] text-[#fce7b2]">
                      Admit {savedRecord.count}{" "}
                      {savedRecord.count === "1" ? "Guest" : "Guests"} •{" "}
                      {savedRecord.passCode}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl text-[#eef7fb]">
                      {savedRecord.name}
                    </h3>
                    <p className="font-body text-sm text-[#a8bacd]">
                      {savedRecord.email}
                    </p>

                    <div className="my-4 h-px bg-gradient-to-r from-transparent via-[#8ea4b8]/45 to-transparent" />

                    <p className="font-display text-xs tracking-[0.14em] text-[#dceaf6]">
                      MONDAY, 21 DECEMBER 2026 • 6:00 PM
                    </p>
                    <p className="mt-0.5 font-body text-sm italic text-[#a8bacd]">
                      Grand Sanctuary Hall • Doors Open 5:30 PM
                    </p>

                    {savedRecord.note && (
                      <p className="mt-3 rounded-lg border border-[#8ea4b8]/20 bg-[#050c1a]/60 px-3 py-2 font-body text-sm italic text-[#fce7b2]/90">
                        <Sparkles className="mr-1 inline h-3.5 w-3.5" />
                        &ldquo;{savedRecord.note}&rdquo;
                      </p>
                    )}
                  </div>

                  <p className="mt-3 text-center font-body text-sm italic text-[#a8bacd]">
                    {syncNotice ||
                      (savedRecord.synced
                        ? "Confirmed & sent to the Sanctuary Guest Registry."
                        : "Your digital invitation pass has been saved on this device.")}
                  </p>

                  {/* Pass Actions: Download PNG + Optional WhatsApp Confirm */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadPass}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#fce7b2]/55 bg-[#10264a]/70 px-4 py-2 font-display text-[10px] uppercase tracking-[0.16em] text-[#fce7b2] transition hover:border-[#fce7b2] hover:bg-[#19396b]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Pass</span>
                    </button>

                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#8ea4b8]/55 bg-[#091c38]/80 px-4 py-2 font-display text-[10px] uppercase tracking-[0.16em] text-[#eef7fb] transition hover:border-white"
                      >
                        <Send className="h-3.5 w-3.5 text-[#fce7b2]" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setEditing(true)}
                      className="cursor-pointer rounded-full border border-[#5a7ca3]/65 px-5 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#dceaf6] transition hover:border-[#eef7fb]"
                    >
                      Update Details
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="cursor-pointer rounded-full border border-[#eef7fb]/75 bg-gradient-to-b from-[#2c5586] to-[#0d2447] px-6 py-2.5 font-display text-xs uppercase tracking-[0.15em] text-[#eef7fb] transition hover:border-white"
                    >
                      Return to Invitation
                    </button>
                  </div>
                </div>
              )
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
