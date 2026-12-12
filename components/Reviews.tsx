import { Star } from "lucide-react";
import { reviewsFor, type Review } from "@/lib/trust";

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-PK", { year: "numeric", month: "short" });

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          strokeWidth={1.5}
          className={`h-4 w-4 ${i < Math.round(rating) ? "fill-forest text-forest" : "text-[rgba(14,31,26,0.25)]"}`}
        />
      ))}
    </span>
  );
}

/**
 * Customer reviews. Renders nothing until real reviews are added to
 * lib/trust.ts, so the page never shows an empty or invented section.
 */
export default function Reviews({
  product,
  title = "Customer reviews",
}: {
  product?: Review["product"];
  title?: string;
}) {
  const list = reviewsFor(product);
  if (list.length === 0) return null;

  const average = list.reduce((s, r) => s + r.rating, 0) / list.length;

  return (
    <section aria-labelledby="reviews-title" className="border-t border-line bg-paper py-20 sm:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="reviews-title" className="display-l">
            {title}
          </h2>
          <p className="flex items-center gap-3 text-sm text-muted">
            <Stars rating={average} />
            <span className="tabular">
              {average.toFixed(1)} from {list.length} {list.length === 1 ? "review" : "reviews"}
            </span>
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-x-12 md:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => (
            <li key={`${r.name}-${r.date}`} className="border-t border-[rgba(14,31,26,0.18)] py-8">
              <Stars rating={r.rating} />
              <blockquote className="mt-4 line-clamp-4 text-base leading-relaxed text-ink">
                “{r.text}”
              </blockquote>
              <p className="mt-5 text-sm">
                <span className="font-semibold text-ink">{r.name}</span>
                <span className="text-muted">, {r.city}</span>
              </p>
              <p className="mt-0.5 text-xs text-muted tabular">
                <time dateTime={r.date}>{fmtDate(r.date)}</time>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
