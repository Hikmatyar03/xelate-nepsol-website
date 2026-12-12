import Link from "next/link";
import { deliveryFacts, returnPolicy, hasShippingInfo } from "@/lib/trust";

/**
 * Compact "Delivery & returns" panel shown beside the order form.
 * Renders nothing until lib/trust.ts has real data.
 */
export default function DeliveryReturns({ className = "" }: { className?: string }) {
  if (!hasShippingInfo) return null;

  return (
    <section aria-labelledby="delivery-returns" className={`border-t border-[rgba(14,31,26,0.18)] pt-6 ${className}`}>
      <h3 id="delivery-returns" className="font-display text-base font-semibold tracking-[-0.015em] text-ink">
        Delivery & returns
      </h3>
      <dl className="mt-4 space-y-3 text-sm">
        {deliveryFacts.map((f) => (
          <div key={f.label} className="grid grid-cols-[8.5rem_1fr] gap-3">
            <dt className="text-muted">{f.label}</dt>
            <dd className="font-medium text-ink">{f.value}</dd>
          </div>
        ))}
        {returnPolicy && (
          <div className="grid grid-cols-[8.5rem_1fr] gap-3">
            <dt className="text-muted">Returns</dt>
            <dd className="line-clamp-3 font-medium text-ink">{returnPolicy}</dd>
          </div>
        )}
      </dl>
      <Link href="/shipping-returns" className="text-link mt-5 !text-sm">
        Shipping & returns policy
      </Link>
    </section>
  );
}
