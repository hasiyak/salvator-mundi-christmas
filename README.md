# Salvator Mundi — Annual Christmas Carol Service

An interactive midnight-Jerusalem Christmas Carol Service invitation built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Victorian Father Christmas Preloader** — Articulated walking Santa animation with matching golden progress bar and glowing Christmas tree reveal
- **Interactive Royal Invitation Card** — Classic formal invitation with hover/tap color bloom and live physics candle ignition
- **Scroll-Activated Order of Service** — Spring-smoothed liturgical timeline with settled frost details
- **Interactive Candlelight Vigil** — 7 clickable beeswax candles with real-time canvas flames, breeze response, and blow-out smoke
- **Crystal Ice Cube Countdown** — Live countdown to Monday, 21 December 2026 at 6:00 PM
- **Synthesized Cathedral Carol Player** — 5 selectable Christmas carols with distinct instrument arrangements
- **Royal RSVP & Downloadable Entry Pass** — Generates a downloadable PNG pass with optional Formspree / Google Sheets webhook & WhatsApp confirmation

## Local Development

```bash
npm install
npm run dev
```

## Static Production Build (Hosting)

```bash
npm run build
```

This generates a complete static site inside the `out/` directory, ready for **Vercel**, **Netlify**, **Cloudflare Pages**, or any static host.

### Optional Environment Variables

Copy `.env.example` to `.env.local` (or set these in your hosting dashboard):

- `NEXT_PUBLIC_SITE_URL` — Live domain URL for WhatsApp / social OpenGraph previews
- `NEXT_PUBLIC_RSVP_ENDPOINT` — Formspree or Google Apps Script webhook URL to receive RSVP bookings
- `NEXT_PUBLIC_ORGANIZER_WHATSAPP` — WhatsApp number with country code (e.g. `94771234567`) for 1-tap RSVP confirmation
