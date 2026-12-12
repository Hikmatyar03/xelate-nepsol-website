import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";
import OrderForm from "@/components/OrderForm";
import ProductSubNav from "@/components/ProductSubNav";
import MobileBuyBar from "@/components/MobileBuyBar";
import { nepsolPrice, nepsolVariants } from "@/lib/products";

const benefitPillars = [
  {
    title: "UTI Relief",
    items: [
      "Provides relief from UTI symptoms",
      "Helps reduce the risk of recurrent UTIs",
      "Reduces the burning sensation during urination",
    ],
  },
  {
    title: "Kidney & Urinary Health",
    items: [
      "Supports kidney and urinary tract health",
      "Helps maintain normal urinary flow",
      "Supports healthy kidney function",
      "Helps maintain a healthy urinary environment",
    ],
  },
  {
    title: "Stone Management",
    items: [
      "Helps support the passage of concretions, gravel, and stones",
      "May help prevent new kidney stones from forming",
      "May inhibit the recurrence of stones",
      "Helps in the expulsion of kidney and bladder stones",
    ],
  },
  {
    title: "General Wellness",
    items: [
      "Helps reduce mild fluid retention",
      "An all-round solution for urinary complaints",
    ],
  },
];

const ingredients = [
  { name: "Elettaria Cardamom", amount: "390.625 mg" },
  { name: "Kalmi Shora", amount: "390.625 mg" },
  { name: "Sange Yahood", amount: "390.625 mg" },
  { name: "Naushadar", amount: "390.625 mg" },
  { name: "Suhaga", amount: "390.625 mg" },
  { name: "Cuminum cyminum", amount: "390.625 mg" },
  { name: "Cichorium intybus", amount: "843.750 mg" },
  { name: "Rosa damascena", amount: "421.875 mg" },
];

const indicatedConditions = [
  "Renal tubular acidosis (RTA) with calcium stones",
  "Hypocitraturic calcium oxalate nephrolithiasis",
  "Uric acid lithiasis with or without calcium stones",
];

const steps = [
  {
    step: "01",
    title: "Dosage",
    desc: "Use one to two sachets daily, or as directed by your physician.",
  },
  {
    step: "02",
    title: "How to Take",
    desc: "Mix the contents of a sachet in a glass of water and use immediately. Do not store an open sachet — use immediately.",
  },
];

const nepsolFaq = [
  {
    q: "What is Nepsol used for?",
    a: "Nepsol is a sachet-based formula effective in relief from kidney stones, including renal tubular acidosis (RTA) with calcium stones, hypocitraturic calcium oxalate nephrolithiasis, and uric acid lithiasis with or without calcium stones.",
  },
  {
    q: "How do I take Nepsol?",
    a: "Mix the contents of one sachet in a glass of water and use immediately. Use one to two sachets daily, or as directed by your physician.",
  },
  {
    q: "Can I store a mixed sachet for later?",
    a: "No — once mixed, use immediately. Do not store an open sachet.",
  },
  {
    q: "Does Nepsol help with UTIs?",
    a: "Nepsol is formulated to provide relief from UTI symptoms, reduce the risk of recurrent UTIs, and ease the burning sensation during urination.",
  },
  {
    q: "Is Nepsol registered/approved?",
    a: "Yes — Drap En. No: 00636, manufactured by Silvia Laboratories.",
  },
  {
    q: "Where do I store Nepsol sachets?",
    a: "In a cool, dry place below 30°C, out of reach of children.",
  },
];

export default function NepsolPage() {
  return (
    <>
      <Navbar />
      <ProductSubNav />

      <main id="main">
        {/* ============================================
            OVERVIEW
            ============================================ */}
        <section id="overview" aria-labelledby="nepsol-title" className="bg-paper">
          <div className="shell grid grid-cols-1 items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="label enter" style={{ ["--i" as string]: 0 }}>
                DRAP Registered · Drap En. No: 00636
              </p>
              <h1 id="nepsol-title" className="display-xl enter mt-5 !text-[2.125rem] sm:!text-[2.75rem] lg:!text-[clamp(2.5rem,3.7vw,3.5rem)]" style={{ ["--i" as string]: 1 }}>
                Nepsol Complete Support
                <br />
                <span className="text-forest">for Kidney &amp; Urinary Tract Health</span>
              </h1>
              <p className="lede enter mt-6" style={{ ["--i" as string]: 2 }}>
                Nepsol is a DRAP-registered sachet formula (10 sachets per carton) with 8 active ingredients. A powerful formula for overall renal wellness. Drap En. No: 00636.
              </p>

              <div
                className="enter mt-8 max-w-sm border-y border-[rgba(14,31,26,0.18)] py-4"
                style={{ ["--i" as string]: 3 }}
              >
                <p className="font-display text-3xl font-semibold tracking-tight text-ink tabular">{nepsolPrice}</p>
              </div>

              <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--i" as string]: 4 }}>
                <a href="#buy" className="btn btn-primary">
                  <span>Buy Now</span>
                  <ArrowRight aria-hidden="true" />
                </a>
                <a href="#benefits" className="btn btn-outline">
                  See Benefits
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="stage flex aspect-[5/4] items-center justify-center sm:aspect-[4/3] lg:aspect-[5/6]">
                <Image
                  src="/images/nepsol-cutout.webp"
                  alt="Nepsol Kidney Stone Relief Sachets — 10 Sachets per carton"
                  width={620}
                  height={981}
                  preload
                  sizes="(min-width: 1024px) 28vw, 50vw"
                  className="product-shot h-[76%] w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            BENEFITS — FOUR PILLARS
            ============================================ */}
        <section id="benefits" aria-labelledby="pillars-title" className="border-t border-line bg-paper py-20 sm:py-28">
          <div className="shell">
            <div className="reveal max-w-2xl">
              <p className="label">Targeted Actions</p>
              <h2 id="pillars-title" className="display-l mt-4">
                Four Pillars of Nepsol
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-x-16 md:grid-cols-2">
              {benefitPillars.map((pillar, i) => (
                <article key={pillar.title} className="reveal border-t border-[rgba(14,31,26,0.18)] py-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted tabular">
                    Pillar 0{i + 1}
                  </p>
                  <h3 className="display-m mt-4">{pillar.title}</h3>
                  <ul className="mt-5 max-w-[52ch]">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="border-t border-line py-2.5 text-[0.9375rem] leading-relaxed text-muted first:border-t-0 first:pt-0"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================
            INGREDIENTS
            ============================================ */}
        <section id="ingredients" aria-labelledby="ingredients-title" className="bg-mist py-20 sm:py-28">
          <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="reveal lg:col-span-5">
              <p className="label">Active Formula</p>
              <h2 id="ingredients-title" className="display-l mt-4">
                Each Sachet Contains
              </h2>
              <p className="mt-4 text-base text-muted">
                Precise herbal extract potencies per 10-sachet carton
              </p>
            </div>

            <div className="reveal lg:col-span-7">
              <div className="border-2 border-ink bg-white px-5 pb-5 pt-2 text-ink sm:px-7 sm:pb-6">
                <div className="flex items-center justify-between border-b-[6px] border-ink py-3">
                  <span className="text-xs font-bold uppercase tracking-[0.08em]">
                    Active Pharmaceutical Ingredient
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.08em]">Amount</span>
                </div>
                <dl>
                  {ingredients.map((ing) => (
                    <div key={ing.name} className="flex items-baseline justify-between gap-6 border-b border-ink/25 py-2.5">
                      <dt className="text-[0.9375rem] sm:text-base">{ing.name}</dt>
                      <dd className="text-[0.9375rem] font-semibold tabular sm:text-base">{ing.amount}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-1 border-t-[6px] border-ink pt-3 text-xs leading-relaxed text-ink/75 tabular">
                  DRAP Registration: Drap En. No: 00636 · Prod. E. No: 006361290453 · Manufactured by Silvia Laboratories
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            CLINICALLY INDICATED FOR
            ============================================ */}
        <section aria-labelledby="indicated-title" className="on-dark bg-forest py-20 text-paper sm:py-24">
          <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="reveal lg:col-span-5">
              <h2 id="indicated-title" className="display-l text-paper">
                Clinically Indicated For
              </h2>
              <p className="mt-4 text-sm text-paper/70">As stated on regulatory-approved packaging</p>
            </div>
            <div className="lg:col-span-7">
              <ol>
                {indicatedConditions.map((condition, i) => (
                  <li
                    key={condition}
                    className="reveal grid grid-cols-[2.5rem_1fr] items-baseline gap-4 border-t border-[var(--line-dark)] py-6 last:border-b"
                  >
                    <span className="font-display text-lg font-semibold text-sage-soft tabular" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="font-display text-xl font-medium leading-snug tracking-[-0.015em] sm:text-2xl">
                      {condition}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-paper/70">
                Consult your physician for personalized medical advice.
              </p>
            </div>
          </div>
        </section>

        {/* ============================================
            HOW TO USE
            ============================================ */}
        <section id="how-to-use" aria-labelledby="dosage-title" className="bg-paper py-20 sm:py-28">
          <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="reveal lg:col-span-4">
              <p className="label">Directions</p>
              <h2 id="dosage-title" className="display-l mt-4">
                Dosage & Directions
              </h2>
            </div>

            <div className="lg:col-span-8">
              <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12">
                {steps.map((s) => (
                  <li key={s.step} className="reveal">
                    <p className="font-display text-5xl font-semibold leading-none tracking-[-0.04em] text-sage tabular" aria-hidden="true">
                      {s.step}
                    </p>
                    <h3 className="mt-6 border-t border-[rgba(14,31,26,0.18)] pt-6 font-display text-xl font-semibold">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{s.desc}</p>
                  </li>
                ))}
              </ol>

              <div className="mt-12 bg-mist px-5 py-5 sm:px-6">
                <p className="text-sm font-semibold text-ink">Storage Instructions</p>
                <p className="mt-1 text-sm text-ink/80">
                  Store in a cool, dry place below 30°C. Keep all medicines out of reach of children.
                </p>
              </div>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-muted tabular">
                Drap En. No: 00636 · Manufactured by Silvia Laboratories
              </p>
            </div>
          </div>
        </section>

        {/* ============================================
            BUY
            ============================================ */}
        <section id="buy" aria-labelledby="buy-title" className="bg-mist py-20 sm:py-28">
          <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+80px)]">
                <p className="label">Order Now</p>
                <h2 id="buy-title" className="display-l mt-4">
                  Get Nepsol Delivered
                </h2>
                <p className="mt-4 text-base text-muted">
                  Cash on Delivery · Direct order confirmation via WhatsApp
                </p>
                <div className="mt-10 hidden h-64 w-44 lg:block">
                  <Image
                    src="/images/nepsol-cutout.webp"
                    alt=""
                    width={620}
                    height={981}
                    sizes="176px"
                    className="product-shot h-full w-auto object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-line bg-white p-5 sm:p-8 lg:p-10">
                <OrderForm
                  productName="Nepsol (10 Sachets)"
                  primaryColor="var(--forest)"
                  secondaryColor="var(--sage)"
                  variants={nepsolVariants}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            FAQ
            ============================================ */}
        <section id="faq" aria-labelledby="nfaq-title" className="bg-paper py-20 sm:py-28">
          <div className="shell">
            <div className="mx-auto max-w-3xl">
              <div className="reveal">
                <p className="label">Questions</p>
                <h2 id="nfaq-title" className="display-l mt-4">
                  Nepsol FAQ
                </h2>
              </div>
              <div className="mt-10">
                <FaqAccordion items={nepsolFaq} />
              </div>
              <Link href="/faq" className="text-link mt-10">
                <span>See all FAQs</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBuyBar />
    </>
  );
}
