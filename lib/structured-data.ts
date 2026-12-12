// schema.org builders. Every value comes from lib/products.ts, lib/faqs.ts
// or lib/site.ts; nothing here is typed in by hand.
import { absoluteUrl, siteUrl } from "@/lib/site";
import {
  companyName,
  officeAddress,
  officeCity,
  officeCountry,
  supportPhone,
  xelateVariants,
  nepsolVariants,
  xelateDescription,
  nepsolDescription,
} from "@/lib/products";
import { supportEmail } from "@/lib/site-facts";
import type { ProductVariant } from "@/components/OrderForm";
import type { FaqItem } from "@/lib/faqs";
import { reviewsFor, type Review } from "@/lib/trust";

/** 03375101054 -> +923375101054 */
const intlPhone = (local: string) => `+92${local.replace(/^0/, "")}`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: companyName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/rise-logo.png"),
    telephone: intlPhone(supportPhone),
    ...(supportEmail ? { email: supportEmail } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: officeAddress,
      addressLocality: officeCity,
      addressCountry: officeCountry,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: intlPhone(supportPhone),
      contactType: "customer service",
      areaServed: officeCountry,
    },
  };
}

interface ProductLdInput {
  key: Review["product"];
  name: string;
  path: string;
  image: string;
  description: string;
  variants: ProductVariant[];
}

export function productLd({ key, name, path, image, description, variants }: ProductLdInput) {
  const url = absoluteUrl(path);
  const offers = variants.map((v) => ({
    "@type": "Offer",
    name: `${name} (${v.label})`,
    sku: v.id,
    price: v.pricePerUnit.toFixed(2),
    priceCurrency: "PKR",
    availability: "https://schema.org/InStock",
    url: `${url}#buy`,
    seller: { "@id": `${siteUrl}/#organization` },
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: absoluteUrl(image),
    url,
    brand: { "@type": "Brand", name: companyName },
    offers: offers.length === 1 ? offers[0] : offers,
    // Only real reviews from lib/trust.ts; nothing is added while it's empty
    ...reviewLd(reviewsFor(key)),
  };
}

function reviewLd(list: Review[]) {
  if (list.length === 0) return {};
  const avg = list.reduce((s, r) => s + r.rating, 0) / list.length;
  return {
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avg.toFixed(1),
      reviewCount: list.length,
      bestRating: 5,
      worstRating: 1,
    },
    review: list.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      datePublished: r.date,
      reviewBody: r.text,
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
    })),
  };
}

export const xelateProductLd = () =>
  productLd({
    key: "xelate",
    name: "Xelate",
    path: "/xelate",
    image: "/images/xelate-shot.webp",
    description: xelateDescription,
    variants: xelateVariants,
  });

export const nepsolProductLd = () =>
  productLd({
    key: "nepsol",
    name: "Nepsol",
    path: "/nepsol",
    image: "/images/nepsol-shot.webp",
    description: nepsolDescription,
    variants: nepsolVariants,
  });

export function faqPageLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((item) => !item.isPlaceholder)
      .map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          // Collapse the indentation used in multi-line answers
          text: item.a.replace(/\n\s+/g, "\n").trim(),
        },
      })),
  };
}
