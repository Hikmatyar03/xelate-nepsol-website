import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";
import HeroFilm from "@/components/HeroFilm";
import Reviews from "@/components/Reviews";
import { xelateVariants, nepsolPrice, formatRs } from "@/lib/products";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/* ---------- Trust signals (existing copy) ---------- */
const trustBadges = [
  { label: "DRAP-Registered", sub: "Drap En. No: 00636" },
  { label: "30/75 Capsules · 10 Sachets", sub: "Two targeted formulas" },
  { label: "Physician-Guided Use", sub: "Evidence-based health" },
];

/* ---------- Kidney facts (existing copy) ---------- */
const statCards = [
  {
    stat: "2",
    unit: "Kidneys",
    desc: "Your kidneys filter your blood up to 25 times a day. These vital organs work continuously to remove waste products and excess water while maintaining the body's chemical balance.",
  },
  {
    stat: "180 L",
    unit: "Daily Filtration",
    desc: "Your kidneys filter approximately 180 litres of fluid from your blood daily, regulating hydration, maintaining electrolyte balance and removing metabolic waste.",
  },
  {
    stat: "1 in 10",
    unit: "Adults Affected",
    desc: "Approximately 1 in 10 adults may develop kidney stones during their lifetime, making urinary stone disease a common health concern.",
  },
];

/* ---------- FAQ teaser (existing copy) ---------- */
const faqTeaser = [
  {
    q: "What is Xelate?",
    a: "Xelate is an advanced kidney health support supplement, enriched with essential nutrients to support kidney health and to break kidney stone and prevent the recurrence of kidney stone.",
  },
  {
    q: "What is Nepsol used for?",
    a: "Nepsol is a sachet-based formula effective in relief from kidney stones, including renal tubular acidosis (RTA) with calcium stones, hypocitraturic calcium oxalate nephrolithiasis, and uric acid lithiasis.",
  },
  {
    q: "Is Nepsol registered with DRAP?",
    a: "Yes — Nepsol carries Drap En. No: 00636 and is manufactured by Silvia Laboratories.",
  },
];

/* ---------- Products ---------- */
const products = [
  {
    key: "xelate",
    name: "Xelate",
    format: "Capsules · 30/75 per bottle",
    tagline: "Advanced Kidney Health Support",
    desc: "Enriched with essential nutrients to support kidney health and general well-being. A full month of consistent daily support in every bottle.",
    image: "/images/xelate-shot.webp",
    imageW: 657,
    imageH: 1039,
    thumb: "/images/xelate-cutout.webp",
    alt: "Xelate bottle, 30 capsules",
    href: "/xelate",
    buyHref: "/xelate#buy",
    orderLabel: "Order Xelate",
  },
  {
    key: "nepsol",
    name: "Nepsol",
    format: "Sachets · 10 per carton",
    tagline: "Effective in Relief from Kidney Stone",
    desc: "A DRAP-registered herbal sachet formula with 8 active ingredients clinically indicated for kidney stone conditions, UTI relief, and urinary tract health.",
    image: "/images/nepsol-shot.webp",
    imageW: 1019,
    imageH: 1308,
    thumb: "/images/nepsol-pack.webp",
    alt: "Nepsol carton, 10 sachets",
    href: "/nepsol",
    buyHref: "/nepsol#buy",
    orderLabel: "Order Nepsol",
  },
] as const;

function Price({ product }: { product: "xelate" | "nepsol" }) {
  if (product === "nepsol") {
    return (
      <p className="font-display text-2xl font-semibold tracking-tight text-ink tabular">
        {nepsolPrice}
      </p>
    );
  }
  return (
    <dl className="grid max-w-xs grid-cols-[1fr_auto] gap-x-8 gap-y-1.5 text-[0.9375rem]">
      {xelateVariants.map((v) => (
        <div key={v.id} className="contents">
          <dt className="text-muted">{v.label}</dt>
          <dd className="text-right font-semibold text-ink tabular">{formatRs(v.pricePerUnit)}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main">
        {/* ============================================
            HERO — the supplied product film is the visual
            ============================================ */}
        <section
          aria-labelledby="hero-title"
          className="on-dark relative overflow-hidden bg-night text-paper"
        >
          {/* Film: in-flow on mobile, anchored right on desktop */}
          {/* The edge fades are plain gradient layers on top of the film.
              (Masking the video itself forced the browser to re-composite
              every frame, which made scrolling stutter.) */}
          <div className="relative aspect-video w-full lg:absolute lg:right-0 lg:top-1/2 lg:w-[64%] lg:-translate-y-1/2">
            <HeroFilm className="!absolute inset-0" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 hidden h-[16%] bg-gradient-to-b from-night to-transparent lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-[26%] bg-gradient-to-r from-night to-transparent lg:block"
            />
          </div>

          <div className="shell relative flex items-center pb-14 pt-2 sm:pb-16 lg:min-h-[max(40vw,calc(100dvh-var(--nav-h)-96px))] lg:py-20">
            <div className="max-w-xl lg:w-[38%] lg:max-w-none">
              <p className="label enter" style={{ ["--i" as string]: 0 }}>
                Kidney & Urinary Health, Backed by Two Formulas
              </p>
              <h1
                id="hero-title"
                className="display-xl enter mt-5 text-paper"
                style={{ ["--i" as string]: 1 }}
              >
                Two Ways to Protect Your Kidneys
              </h1>
              <p
                className="enter mt-6 max-w-[34rem] text-base leading-relaxed text-paper/75 sm:text-lg"
                style={{ ["--i" as string]: 2 }}
              >
                Xelate supports daily kidney function with a 30-capsule routine.
                Nepsol targets kidney stone relief with an 8-ingredient herbal sachet formula.
              </p>
              <div
                className="enter mt-9 flex flex-col gap-3 sm:flex-row"
                style={{ ["--i" as string]: 3 }}
              >
                <Link href="/xelate" className="btn btn-light">
                  <span>Explore Xelate</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="/nepsol" className="btn btn-ghost-light">
                  <span>Explore Nepsol</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            TRUST — registration, formats, guidance
            ============================================ */}
        <section aria-label="Product credentials" className="border-b border-line bg-paper">
          <ul className="shell grid grid-cols-1 sm:grid-cols-3">
            {trustBadges.map((badge, i) => (
              <li
                key={badge.label}
                className={`py-6 sm:py-7 ${
                  i > 0 ? "border-t border-line sm:border-l sm:border-t-0 sm:pl-8" : ""
                } ${i < trustBadges.length - 1 ? "sm:pr-8" : ""}`}
              >
                <p className="text-[0.9375rem] font-semibold tracking-tight text-ink">{badge.label}</p>
                <p className="mt-0.5 text-sm text-muted tabular">{badge.sub}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ============================================
            PRODUCTS
            ============================================ */}
        <section aria-labelledby="products-title" className="bg-paper py-20 sm:py-28 lg:py-32">
          <div className="shell">
            <div className="max-w-2xl">
              <p className="label">Our Product Line</p>
              <h2 id="products-title" className="display-l mt-4">
                Meet the Products
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-20 md:grid-cols-2 lg:mt-20 lg:gap-x-20">
              {products.map((p, i) => (
                <article
                  key={p.key}
                  aria-labelledby={`${p.key}-name`}
                  className={`${i === 1 ? "md:mt-24 lg:mt-32" : ""}`}
                >
                  <Link
                    href={p.href}
                    className="stage group flex aspect-[4/5] items-center justify-center"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Image
                      src={p.image}
                      alt={p.alt}
                      width={p.imageW}
                      height={p.imageH}
                      sizes="(min-width: 768px) 30vw, 70vw"
                      className="h-[82%] w-auto object-contain transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1.5"
                    />
                  </Link>

                  <div className="mt-8">
                    <p className="label">{p.format}</p>
                    <h3 id={`${p.key}-name`} className="display-l mt-3">
                      <Link href={p.href} className="hover:text-forest">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-lg font-medium text-forest">{p.tagline}</p>
                    <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">{p.desc}</p>

                    <div className="mt-7 border-t border-line pt-5">
                      <Price product={p.key} />
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                      <Link href={p.buyHref} className="btn btn-primary" aria-label={`Buy Now: ${p.name}`}>
                        <span>Buy Now</span>
                        <ArrowRight aria-hidden="true" />
                      </Link>
                      <Link href={p.href} className="text-link" aria-label={`Learn More: ${p.name}`}>
                        <span>Learn More</span>
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================
            WHY KIDNEY HEALTH MATTERS
            ============================================ */}
        <section aria-labelledby="why-title" className="bg-mist py-20 sm:py-28 lg:py-32">
          <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+48px)]">
                <p className="label">Essential Health</p>
                <h2 id="why-title" className="display-l mt-4 max-w-md">
                  Why Kidney Health Matters
                </h2>
                <p className="lede mt-6 max-w-md">
                  Your kidneys work around the clock. Supporting them proactively is one of the most impactful things you can do for long-term health.
                </p>
              </div>
            </div>

            <ul className="lg:col-span-7 lg:col-start-6">
              {statCards.map((card) => (
                <li
                  key={card.unit}
                  className="grid grid-cols-1 gap-4 border-t border-[rgba(14,31,26,0.18)] py-9 sm:grid-cols-[15rem_1fr] sm:gap-10 lg:py-11"
                >
                  <div>
                    <p className="whitespace-nowrap font-display text-6xl font-semibold leading-none tracking-[-0.04em] text-forest tabular lg:text-7xl">
                      {card.stat}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-ink">{card.unit}</p>
                  </div>
                  <p className="max-w-[46ch] text-[0.9375rem] leading-relaxed text-muted sm:pt-2">
                    {card.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Reviews />

        {/* ============================================
            FAQ TEASER
            ============================================ */}
        <section aria-labelledby="faq-title" className="bg-paper py-20 sm:py-28">
          <div className="shell">
            <div className="mx-auto max-w-3xl">
              <div >
                <p className="label">Quick Answers</p>
                <h2 id="faq-title" className="display-l mt-4">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="mt-10">
                <FaqAccordion items={faqTeaser} />
              </div>
              <div className="mt-10">
                <Link href="/faq" className="btn btn-outline">
                  <span>See All FAQs</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            ORDER — one direct route to each product's checkout
            ============================================ */}
        <section aria-label="Order" className="on-dark bg-night text-paper">
          <div className="shell grid grid-cols-1 md:grid-cols-2">
            {products.map((p, i) => (
              <Link
                key={p.key}
                href={p.buyHref}
                className={`group flex items-center gap-6 py-12 sm:gap-8 lg:py-16 ${
                  i === 0
                    ? "border-b border-[var(--line-dark)] md:border-b-0 md:border-r md:pr-10"
                    : "md:pl-10 lg:pl-14"
                }`}
              >
                <div className="relative h-28 w-20 flex-shrink-0 sm:h-36 sm:w-24">
                  <Image
                    src={p.thumb}
                    alt={p.alt}
                    fill
                    sizes="96px"
                    className="object-contain transition-transform duration-500 motion-safe:group-hover:-translate-y-1"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="label">{p.format}</p>
                  <p className="mt-3 flex items-center gap-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                    <span>{p.orderLabel}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-7 w-7 flex-shrink-0 text-sage transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                    />
                  </p>
                  <p className="mt-2 text-sm text-paper/65 tabular">
                    {p.key === "xelate"
                      ? xelateVariants.map((v) => `${v.label} ${formatRs(v.pricePerUnit)}`).join("  /  ")
                      : nepsolPrice}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="border-b border-[var(--line-dark)]" />
        </section>
      </main>

      <Footer />
    </>
  );
}
