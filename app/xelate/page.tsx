import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";
import OrderForm from "@/components/OrderForm";
import ProductSubNav from "@/components/ProductSubNav";
import MobileBuyBar from "@/components/MobileBuyBar";
import { xelateVariants, formatRs } from "@/lib/products";

const benefitCards = [
  {
    title: "Supports Kidney Health",
    desc: "Xelate cap helps the filtration process of kidneys by clearing Stones , Gravels And other waiste products",
  },
  {
    title: "Painless Elimination:",
    desc: "In most cases, patients do not experience pain or discomfort during stone expulsion, as the stones are dissolved before they are passed.",
  },
  {
    title: "Restores Healthy Filtration",
    desc: "Xelate helps support and clear the renal filtration process, promoting smooth urinary flow, maintaining clean and healthy kidneys, and supporting the overall health of the urinary tract.",
  },
  {
    title: "Dissolves Stone Forming Compounds",
    desc: "Xelate helps break down the molecular structure of kidney stones, gradually dissolving them into smaller particles that are then naturally eliminated from the body through urination.",
  },
];

const supplementFacts = [
  { name: "Phyllanthus Niruri (MS)", amount: "222 mg" },
  { name: "Nigella Sativa (MS)", amount: "150 mg" },
  { name: "Potassium Carbonate (USP)", amount: "150 mg" },
  { name: "Potassium Nitrate (USP)", amount: "78.03 mg" },
  { name: "Jew’s Stone (MS)", amount: "78.03 mg" },
  { name: "Ammonium Chloride (USP)", amount: "39.01 mg" },
  { name: "Gokharu (MS)", amount: "75.0 mg" },
];

const steps = [
  {
    step: "01",
    title: "Take a Capsule",
    desc: "Take 1 to 2 capsules three times a day after meal or as advised by Physician.",
  },
  {
    step: "02",
    title: "With Water",
    desc: "Swallow with a full glass of water for best absorption.",
  },
];

const xelateFaq = [
  {
    q: "What is Xelate?",
    a: "Xelate is an advanced kidney health support supplement, enriched with essential nutrients to support kidney health and to break kidney stone and prevent the recurrence of kidney stone.",
  },
  {
    q: "How many capsules are in a bottle?",
    a: "Each bottle contains 30 or 75 capsules, a full month's supply.",
  },
  {
    q: "Who should take Xelate?",
    a: `1. People with kidney stones
        2. People suffering from recurrence of kidney stones
        3. People who want to avoid surgery
        4. People with high creatinine
        5. Patients with low EGFR
        6. For wellbeing and stronger kidneys`,
  },
  {
    q: "Are there any side effects?",
    a: "It may increase the patient's thirst, causing them want to drink more water.",
  },
];

export default function XelatePage() {
  return (
    <>
      <Navbar />
      <ProductSubNav />

      <main id="main">
        {/* ============================================
            OVERVIEW
            ============================================ */}
        <section id="overview" aria-labelledby="xelate-title" className="bg-paper">
          <div className="shell grid grid-cols-1 items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="label enter" style={{ ["--i" as string]: 0 }}>
                Advanced Kidney Health Support
              </p>
              <h1 id="xelate-title" className="display-xl enter mt-5 !text-[2.125rem] sm:!text-[2.75rem] lg:!text-[clamp(2.5rem,3.7vw,3.5rem)]" style={{ ["--i" as string]: 1 }}>
                Xelate
                <br />
                <span className="text-forest">The Kidney Stone Breaker</span>
              </h1>
              <p className="lede enter mt-6" style={{ ["--i" as string]: 2 }}>
                30/75 capsules formulated to support kidney health, prevents recurrence of kidney stones and everyday well-being.
              </p>

              <dl
                className="enter mt-8 grid max-w-sm grid-cols-[1fr_auto] gap-x-10 border-y border-[rgba(14,31,26,0.18)] py-4 text-base"
                style={{ ["--i" as string]: 3 }}
              >
                {xelateVariants.map((v) => (
                  <div key={v.id} className="contents">
                    <dt className="py-1 text-muted">{v.label}</dt>
                    <dd className="py-1 text-right font-display text-lg font-semibold text-ink tabular">
                      {formatRs(v.pricePerUnit)}
                    </dd>
                  </div>
                ))}
              </dl>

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
                  src="/images/xelate-cutout.webp"
                  alt="Xelate Advanced Kidney Health Support — 30 Capsules"
                  width={485}
                  height={867}
                  preload
                  sizes="(min-width: 1024px) 28vw, 50vw"
                  className="product-shot h-[78%] w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            BENEFITS
            ============================================ */}
        <section id="benefits" aria-labelledby="benefits-title" className="border-t border-line bg-paper py-20 sm:py-28">
          <div className="shell">
            <div className="reveal max-w-2xl">
              <p className="label">Why Choose Xelate</p>
              <h2 id="benefits-title" className="display-l mt-4">
                What Xelate Supports
              </h2>
            </div>

            <ol className="mt-14 grid grid-cols-1 gap-x-16 md:grid-cols-2">
              {benefitCards.map((card, i) => (
                <li key={card.title} className="reveal border-t border-[rgba(14,31,26,0.18)] py-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted tabular">
                    Benefit 0{i + 1}
                  </p>
                  <h3 className="display-m mt-4">{card.title}</h3>
                  <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">{card.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================================
            SUPPLEMENT FACTS
            ============================================ */}
        <section id="ingredients" aria-label="Supplement Facts" className="bg-mist py-20 sm:py-28">
          <div className="shell">
            <div className="reveal mx-auto max-w-xl border-2 border-ink bg-white px-5 pb-5 pt-4 text-ink sm:px-7 sm:pb-6 sm:pt-5">
              <p className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                Supplement Facts
              </p>
              <p className="mt-1 text-sm text-ink/80">
                Serving Size: 1 Capsule · Servings per bottle: 30
              </p>

              <div className="mt-3 h-2.5 bg-ink" aria-hidden="true" />

              <div className="flex items-center justify-between border-b border-ink py-2">
                <span className="text-xs font-bold uppercase tracking-[0.08em]">Each capsule contains</span>
                <span className="text-xs font-bold uppercase tracking-[0.08em]">Amount</span>
              </div>

              <dl>
                {supplementFacts.map((ing) => (
                  <div key={ing.name} className="flex items-baseline justify-between gap-6 border-b border-ink/25 py-2.5">
                    <dt className="text-[0.9375rem] sm:text-base">{ing.name}</dt>
                    <dd className="text-[0.9375rem] font-semibold tabular sm:text-base">{ing.amount}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-1 h-1.5 bg-ink" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ============================================
            HOW TO USE
            ============================================ */}
        <section id="how-to-use" aria-labelledby="howto-title" className="bg-paper py-20 sm:py-28">
          <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="reveal lg:col-span-4">
              <p className="label">Directions</p>
              <h2 id="howto-title" className="display-l mt-4">
                How to Use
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
              <p className="mt-12 bg-mist px-5 py-4 text-sm text-ink/80">
                Store in a cool and dry place. — Protect from light, heat and moisture.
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
                  Get Xelate Delivered
                </h2>
                <p className="mt-4 text-base text-muted">
                  Cash on Delivery · Direct order confirmation via WhatsApp
                </p>
                <div className="mt-10 hidden h-64 w-40 lg:block">
                  <Image
                    src="/images/xelate-cutout.webp"
                    alt=""
                    width={485}
                    height={867}
                    sizes="160px"
                    className="product-shot h-full w-auto object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-line bg-white p-5 sm:p-8 lg:p-10">
                <OrderForm
                  productName="Xelate"
                  primaryColor="var(--forest)"
                  secondaryColor="var(--sage)"
                  variants={xelateVariants}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================
            FAQ
            ============================================ */}
        <section id="faq" aria-labelledby="xfaq-title" className="bg-paper py-20 sm:py-28">
          <div className="shell">
            <div className="mx-auto max-w-3xl">
              <div className="reveal">
                <p className="label">Questions</p>
                <h2 id="xfaq-title" className="display-l mt-4">
                  Xelate FAQ
                </h2>
              </div>
              <div className="mt-10">
                <FaqAccordion items={xelateFaq} />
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
