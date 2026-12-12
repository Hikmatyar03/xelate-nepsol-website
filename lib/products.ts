import type { ProductVariant } from "@/components/OrderForm";

// ─────────────────────────────────────────────────────────────────
// XELATE VARIANT PRICING — single source of truth for this product
// Update prices here; they propagate to the form, WhatsApp message,
// the home page and all totals automatically.
// ─────────────────────────────────────────────────────────────────
export const xelateVariants: ProductVariant[] = [
  { id: "xelate-30", label: "30 Capsules", pricePerUnit: 1050 },
  { id: "xelate-75", label: "75 Capsules", pricePerUnit: 2500 },
];

/** Nepsol price exactly as it appears on the site */
export const nepsolPrice = "560/-";

/**
 * Nepsol ships as one pack (10 sachets, 560/-). Passing it to the order
 * form as a single variant means the form shows the real price and total
 * and puts them in the WhatsApp message, instead of "[PRICE — Coming Soon]".
 */
export const nepsolVariants: ProductVariant[] = [
  { id: "nepsol-10", label: "10 Sachets", pricePerUnit: 560 },
];

/** Customer support / orders line */
export const supportPhone = "03375101054";
/** Same number in international form for WhatsApp links (Pakistan +92) */
export const whatsappNumber = "923375101054";
export const whatsappUrl = `https://wa.me/${whatsappNumber}`;

/** Support email. Leave empty until the real address is confirmed;
 *  the email option in the bulk-order notice appears once it is set. */
export const supportEmail = "";

/** Office / distribution address */
export const officeAddress = "Plot # 38/B Gadap Town District Malir, Karachi";

/** Largest quantity that can be ordered online; above this, customers enquire */
export const maxOrderQuantity = 5;

export const formatRs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
