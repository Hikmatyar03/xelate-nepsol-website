# Xelate · Nepsol — Kidney Health Website

A premium dual-brand health product website for **Xelate** (advanced kidney health capsules) and **Nepsol** (kidney stone relief sachets), built with Next.js, Tailwind CSS v4, and Framer Motion.

## 🌐 Pages

| Route | Description |
|---|---|
| `/` | Home — Rise Biosciences hero film, credentials strip, product line, kidney facts, FAQ teaser, order links |
| `/xelate` | Xelate product page — benefits, ingredient placeholder, order form |
| `/nepsol` | Nepsol product page — 4-pillar benefits, verbatim ingredient table, order form |
| `/faq` | FAQ — general shipping FAQs + tabbed Xelate/Nepsol accordions |

## ✨ Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4 with custom design tokens
- **Animations:** Framer Motion
- **Fonts:** Montserrat (display) + Inter (body), self-hosted via `next/font/local`
- **Order Flow:** COD form → WhatsApp pre-fill

## 🎨 Design System (Rise Biosciences)

- **Palette:** Deep Forest `#123D35` · Sage `#76A795` · Mist `#E8EFEA` · Warm White `#F7F6F1`, with `#0A1F18` as the dark frame (nav, hero, footer)
- **Type:** Montserrat 600 for headlines, Inter for body and UI
- **Shape:** 2px radius on buttons and inputs, square panels and media, no decorative shadows
- **Logo:** `public/brand/rise-logo.png` (transparent version of the supplied artwork), rendered by `components/Logo.tsx`
- **Hero film:** the supplied GIF, transcoded to `public/hero/rise-hero.webm` / `.mp4` with still frames for first paint and reduced motion
- **Product shots:** background-removed cutouts in `public/images/*-cutout.webp`
- **Prices:** `lib/products.ts` is the single source for Xelate variants and the Nepsol price

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📋 Open Items (Before Launch)

- [ ] Real prices for both products
- [ ] Xelate ingredient panel + dosage instructions
- [ ] Final nav wordmark
- [ ] Shipping / returns / COD policy text
- [ ] Contact details (phone, email, address)
- [ ] Social media links

## ⚠️ Regulatory Notes

- **Nepsol** — Drap En. No: 00636, manufactured by Silvia Laboratories.
- Xelate ingredient claims are **intentionally left as placeholders** — no ingredient data was provided. Do not publish without client-confirmed ingredient panel.
- All copy follows "supports / helps / may" language per DRAP compliance guidance.

---

> _Consult your physician before starting any new supplement or treatment._
