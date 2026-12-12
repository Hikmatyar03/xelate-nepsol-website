import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";
import FaqTabs from "@/components/FaqTabs";
import JsonLd from "@/components/JsonLd";
import { faqPageLd } from "@/lib/structured-data";
import { xelateFaq, nepsolFaq, type FaqItem } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Frequently asked questions about Xelate kidney health capsules and Nepsol kidney stone relief sachets — ingredients, usage, dosage, shipping, and more.",
  alternates: { canonical: "/faq" },
};

const generalFaqs: FaqItem[] = [
  {
    q: "How does shipping work?",
    a: "Orders will be shipped via courier services.",

  },
  {
    q: "What is your returns policy?",
    a: "No return policy",

  },

];

export default function FaqPage() {
  return (
    <>
      <Navbar />

      <main id="main" className="bg-paper">
        <header className="border-b border-line">
          <div className="shell py-16 sm:py-20 lg:py-24">
            <div className="max-w-3xl">
              <p className="label enter" style={{ ["--i" as string]: 0 }}>Help & Information</p>
              <h1 className="display-xl enter mt-5" style={{ ["--i" as string]: 1 }}>
                Frequently Asked Questions
              </h1>
              <p className="lede enter mt-6" style={{ ["--i" as string]: 2 }}>
                Everything you need to know about Xelate daily support, Nepsol stone relief, and your order.
              </p>
            </div>
          </div>
        </header>

        <div className="shell grid grid-cols-1 gap-16 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8">
          {/* Product FAQs — tabbed (most visitors come for these) */}
          <section aria-labelledby="product-faq" className="lg:col-span-7">
            <h2 id="product-faq" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Product Inquiries
            </h2>
            <div className="mt-5">
              <FaqTabs />
            </div>
          </section>

          {/* General FAQs */}
          <section aria-labelledby="general-faq" className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
              <h2 id="general-faq" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                General — Shipping, Returns & Orders
              </h2>
              <div className="mt-5">
                <FaqAccordion items={generalFaqs} />
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <JsonLd data={faqPageLd([...generalFaqs, ...xelateFaq, ...nepsolFaq])} />
    </>
  );
}
