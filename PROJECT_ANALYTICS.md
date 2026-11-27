# 📊 Complete Project Analytics & Architecture Guide
## Project: **Xelate & Nepsol — Dual-Brand Kidney Health Web Application**

---

## Executive Summary

**Xelate & Nepsol** is a high-performance, modern dual-brand pharmaceutical/health website built for two specialized kidney care products:
1. **Xelate**: An advanced daily kidney health support supplement (30 capsules).
2. **Nepsol**: A DRAP-registered herbal sachet formula (10 sachets per carton) for targeted kidney stone relief and urinary tract health (**DRAP En. No: 00636**).

The application is engineered using **Next.js 16 (App Router with Turbopack)**, **React 19**, **Tailwind CSS v4**, **TypeScript 5**, and **Framer Motion**. It features a glassmorphic design system, custom typography (General Sans & Switzer), responsive component architecture, interactive order processing via WhatsApp API integration, and full DRAP regulatory compliance safeguards.

---

## 🌐 Site Architecture & Route Map

```
xelate-nepsol-website-master/
├── app/
│   ├── layout.tsx               # Root Layout with Fontshare fonts & metadata
│   ├── globals.css              # Brand design tokens & Tailwind CSS v4 setup
│   ├── page.tsx                 # Home Page (Video hero, dual product cards, stats, FAQ teaser)
│   ├── faq/
│   │   └── page.tsx             # FAQ Page (General shipping/orders + tabbed Xelate/Nepsol FAQs)
│   ├── nepsol/
│   │   ├── layout.tsx           # Nepsol metadata & SEO configuration
│   │   └── page.tsx             # Nepsol Product Page (4 Pillars, ingredients, indications, order form)
│   └── xelate/
│       ├── layout.tsx           # Xelate metadata & SEO configuration
│       └── page.tsx             # Xelate Product Page (Benefits, ingredient placeholder, order form)
├── components/
│   ├── Navbar.tsx               # Glassmorphic responsive header with mobile drawer
│   ├── Footer.tsx               # 3-column footer with DRAP notice & WhatsApp link
│   ├── OrderForm.tsx            # Interactive COD form with WhatsApp pre-fill logic
│   ├── FaqAccordion.tsx         # Animated accessible accordion component
│   └── FaqTabs.tsx              # Dual-brand tabbed FAQ controller
├── public/
│   ├── images/
│   │   ├── nepsol-carton.png    # High-resolution Nepsol sachet carton render
│   │   └── xelate-bottle.jpeg   # High-resolution Xelate bottle render
│   └── videos/
│       └── product-animation.mp4# Loopable background video for Home hero
├── eslint.config.mjs            # ESLint v9 configuration
├── next.config.ts               # Next.js configuration
├── postcss.config.mjs           # PostCSS configuration for Tailwind v4
└── tsconfig.json                # TypeScript strict configuration
```

### Route Breakdown

| Route | Page Name | Primary Objective | Key Features & Modules |
| :--- | :--- | :--- | :--- |
| `/` | **Home Page** | Brand landing, dual product introduction, trust building | Full-screen video hero with dark overlay, Trust Badges, Product Cards, "Why Kidney Health Matters" stat cards with 8% ghost icon watermarks, FAQ teaser. |
| `/xelate` | **Xelate Product Page** | Daily support product spotlight & lead conversion | Sticky Sub-Nav (`#overview`, `#benefits`, `#ingredients`, `#how-to-use`, `#buy`, `#faq`), 4 Benefit Cards, Supplement Facts placeholder, COD Order Form with red accent. |
| `/nepsol` | **Nepsol Product Page** | Kidney stone relief product spotlight & clinical details | Sticky Sub-Nav, 4 Benefit Pillars (UTI Relief, Kidney Health, Stone Management, General Wellness), Verbatim 8-Ingredient table, Clinical Indications, COD Order Form with green accent. |
| `/faq` | **FAQ Page** | Customer support, ordering policies, regulatory answers | Shipping / returns / COD policy accordions, interactive `FaqTabs` switching between Xelate and Nepsol questions. |

---

## 🛠️ Technology Stack & Dependencies Analysis

### Framework & Libraries

| Category | Package | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Core Framework** | `next` | `16.3.3` | App Router architecture, Server Components, Turbopack bundling, image optimization |
| **UI Library** | `react`, `react-dom` | `^19.2.8` | Declarative UI layer, React 19 hooks, concurrent rendering |
| **Language** | `typescript` | `^5` | Strict static typing, path aliases (`@/*`), type safety |
| **Styling** | `tailwindcss` | `^4` | Utility-first CSS v4 engine with `@theme inline` extensions |
| **PostCSS Plugin** | `@tailwindcss/postcss` | `^4` | PostCSS processing engine for Tailwind v4 |
| **Animations** | `framer-motion` | `^13.1.1` | Scroll-triggered reveals (`ScrollReveal`), mobile drawer transitions, accordion expansion |
| **Iconography** | `lucide-react` | `^1.37.0` | Modern, clean SVG icon suite (`ShieldCheck`, `Pill`, `Droplets`, `Flame`, `Stethoscope`, etc.) |
| **Browser Compatibility**| `caniuse-lite` | `^1.0.30001810` | Updated browser feature support database |
| **Linting** | `eslint`, `eslint-config-next`| `^9` / `16.3.3` | Code style enforcement and Next.js best practice rules |

---

## 🎨 Design System & Visual Tokens

The site employs a **glassmorphic**, premium aesthetic designed to project medical authority and modern aesthetic elegance.

### 1. Palette Specifications

```
── Xelate Palette (Clinical Trust & Red Accent) ──────
- Xelate Red:         #9C2B3A  (var(--xelate-red))
- Xelate Red Dark:    #7A1F2C  (var(--xelate-red-dark))
- Xelate Blue:        #045F9E  (var(--xelate-blue))
- Xelate Sky:         #1CA8D9  (var(--xelate-sky))
- Xelate Ink:         #1A1A1A  (var(--xelate-ink))

── Nepsol Palette (Natural Herbal & Forest Green Accent) ─
- Nepsol Forest:      #0B5C30  (var(--nepsol-forest))
- Nepsol Green:       #2B9E52  (var(--nepsol-green))
- Nepsol Green Light: #3DB868  (var(--nepsol-green-light))
- Nepsol Red Accent:  #C6333B  (var(--nepsol-red))
- Nepsol Ink:         #232323  (var(--nepsol-ink))

── Universal Neutrals & Glass Surface Tokens ──────
- Canvas Background:  #F6F7F5  (Warm white canvas - never harsh white)
- Dark Canvas:        #EEF0EC  (Footer & contrast backdrop)
- Glass Surface:      rgba(255, 255, 255, 0.55) with backdrop-filter: blur(20px)
- Hero Glass Panel:   rgba(255, 255, 255, 0.12) with backdrop-filter: blur(24px)
```

### 2. Typography System
- **Display Font**: `General Sans` (Semibold 600, Display headers, H1-H3).
- **Body Font**: `Switzer` (Regular 400, Medium 500, Body text, Labels).
- Integrated via Fontshare CDN in `app/layout.tsx`.

### 3. Special Styling Utilities
- `.glass-card`: Glass panel with subtle borders, backdrop blur, and smooth upward hover lift (`translateY(-4px)`).
- `.bloom-xelate` / `.bloom-nepsol` / `.bloom-sage`: Custom radial color gradient blooms providing soft background glow under cards.
- **Ghost Line-Icon Watermarks**: Subtle 8% opacity background SVG icons inside statistical cards.

---

## 💊 Formulations & Regulatory Data Analysis

### Nepsol Composition (Verbatim Packaging Data)
- **Product Format**: 10 Sachets per carton
- **Regulatory Registration**: DRAP En. No: 00636 | Prod. E. No: 006361290453
- **Manufacturer**: Silvia Laboratories

| Active Ingredient | Quantity per Sachet |
| :--- | :--- |
| *Elettaria Cardamom* | `390.625 mg` |
| *Kalmi Shora* | `390.625 mg` |
| *Sange Yahood* | `390.625 mg` |
| *Naushadar* | `390.625 mg` |
| *Suhaga* | `390.625 mg` |
| *Cuminum cyminum* | `390.625 mg` |
| *Cichorium intybus* | `843.750 mg` |
| *Rosa damascena* | `421.875 mg` |

#### Clinical Indications (Nepsol)
1. Renal tubular acidosis (RTA) with calcium stones.
2. Hypocitraturic calcium oxalate nephrolithiasis.
3. Uric acid lithiasis with or without calcium stones.
4. Symptomatic relief of UTIs and burning micturition.

---

### Xelate Composition (Current Status)
- **Product Format**: 30 Capsules per bottle
- **Status**: Formulated for daily kidney support. Specific ingredient milligrams and daily supplement table are currently **placeholder-locked** awaiting final client confirmation before publication.

---

## ⚡ Order Processing Engine (`OrderForm.tsx`)

The website implements a seamless **Cash on Delivery (COD)** checkout flow:
1. **Quantity Stepper**: Interactive `+` / `-` stepper control.
2. **User Details Input**: Full Name, Phone / WhatsApp number, Detailed Delivery Address.
3. **WhatsApp Pre-fill Generator**: On form submission, the system converts inputs into an encoded URI format:
   ```ts
   const waUrl = `https://wa.me/?text=${encodeURIComponent(...)}`;
   ```
4. **Order Dispatch**: Opens WhatsApp directly with a structured order template for instant customer support confirmation.

---

## 🚀 Environment Setup & How to Run

### Prerequisites
- **Node.js**: v18.17.0 or higher (v20+ recommended)
- **Package Manager**: `npm` (v9+ or v10+)

### Setup Instructions

1. **Clone / Open Repository**:
   ```bash
   cd e:/coding/xelate-nepsol-website-master
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Development Mode (with Turbopack)**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Linting Codebase**:
   ```bash
   npm run lint
   ```

5. **Production Build & Verification**:
   ```bash
   npm run build
   npm run start
   ```

---

## 📋 Open Items & Pre-Launch Checklist

| Checklist Item | Current Status | Action Needed Before Launch |
| :--- | :--- | :--- |
| **Product Pricing** | Marked as `[PRICE — Coming Soon]` | Input finalized PKR prices for Xelate & Nepsol. |
| **Xelate Supplement Panel**| Locked placeholder | Provide exact ingredient list, mg counts, and dosage. |
| **Contact Details** | Placeholders in `Footer.tsx` | Replace phone number, support email, and office address. |
| **Shipping & Return Policy** | Placeholders in `/faq` | Insert client-approved shipping timeline and returns text. |
| **Social Media Links** | Generic WhatsApp link | Add official social media handles (Facebook, Instagram, LinkedIn). |
| **WhatsApp Target Phone** | Uses generic `https://wa.me/` | Specify target WhatsApp phone number e.g. `https://wa.me/923001234567`. |

---

> *Analytics generated on September 01, 2026. All compliance wording adheres to DRAP guidelines.*
