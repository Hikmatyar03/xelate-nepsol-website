import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { deliveryFacts, returnPolicy, hasShippingInfo } from "@/lib/trust";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  alternates: { canonical: "/shipping-returns" },
  // Keep it out of search results until there is real content
  robots: hasShippingInfo ? undefined : { index: false },
};

export default function ShippingReturnsPage() {
  // The page only exists once delivery or returns facts are filled in
  if (!hasShippingInfo) notFound();

  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <header className="border-b border-line">
          <div className="shell py-16 sm:py-20">
            <h1 className="display-xl max-w-3xl">Shipping & Returns</h1>
          </div>
        </header>

        <div className="shell grid grid-cols-1 gap-16 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8">
          {deliveryFacts.length > 0 && (
            <section aria-labelledby="delivery" className="lg:col-span-5">
              <h2 id="delivery" className="display-m">Delivery</h2>
              <dl className="mt-8 border-t border-[rgba(14,31,26,0.18)]">
                {deliveryFacts.map((f) => (
                  <div key={f.label} className="grid grid-cols-1 gap-1 border-b border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                    <dt className="text-sm text-muted">{f.label}</dt>
                    <dd className="text-base font-medium text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {returnPolicy && (
            <section
              aria-labelledby="returns"
              className={deliveryFacts.length > 0 ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-8"}
            >
              <h2 id="returns" className="display-m">Returns</h2>
              <p className="mt-8 max-w-[62ch] whitespace-pre-line text-base leading-relaxed text-muted">
                {returnPolicy}
              </p>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
