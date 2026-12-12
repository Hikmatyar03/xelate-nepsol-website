// Delivery, returns and customer reviews. Everything starts EMPTY: each
// block on the site renders only once its data is filled in with real,
// client-confirmed information. Never add sample or invented reviews.

// TODO: confirm with client, e.g. "All major cities in Pakistan"
export const deliveryAreas = "";
// TODO: confirm with client, e.g. "2 to 4 working days"
export const deliveryTime = "";
// TODO: confirm with client, e.g. "Free delivery" or "Rs. 200 per order"
export const deliveryCost = "";
// TODO: confirm with client (full returns / refund policy text)
export const returnPolicy = "";

export interface Review {
  /** Customer's name as they agreed to have it shown */
  name: string;
  city: string;
  /** The customer's own words, unedited */
  text: string;
  /** 1 to 5 */
  rating: number;
  /** ISO date, e.g. "2026-12-01" */
  date: string;
  /** Which product the review is about */
  product: "xelate" | "nepsol";
}

/** Real customer reviews only, with the customer's permission. */
export const reviews: Review[] = [];

export const deliveryFacts = [
  { label: "Delivery areas", value: deliveryAreas },
  { label: "Delivery time", value: deliveryTime },
  { label: "Delivery cost", value: deliveryCost },
].filter((f) => f.value.trim() !== "");

/** True once any delivery or returns fact is filled in */
export const hasShippingInfo = deliveryFacts.length > 0 || returnPolicy.trim() !== "";

export const reviewsFor = (product?: Review["product"]) =>
  product ? reviews.filter((r) => r.product === product) : reviews;
