import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { hasShippingInfo } from "@/lib/trust";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/xelate", priority: 0.9 },
    { path: "/nepsol", priority: 0.9 },
    { path: "/faq", priority: 0.6 },
    // Only listed once the page has real content
    ...(hasShippingInfo ? [{ path: "/shipping-returns", priority: 0.5 }] : []),
  ];

  return pages.map(({ path, priority }) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority,
  }));
}
