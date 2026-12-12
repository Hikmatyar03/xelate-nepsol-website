/**
 * Public site URL. Set NEXT_PUBLIC_SITE_URL (e.g. https://risebiosciences.pk)
 * in Vercel when the custom domain is live; everything that builds absolute
 * URLs (metadataBase, canonicals, sitemap, robots, JSON-LD) reads from here.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://xelate-nepsol-website.vercel.app"
).replace(/\/+$/, "");

/** Absolute URL for a site path, e.g. absoluteUrl("/xelate") */
export const absoluteUrl = (path = "/") =>
  `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
