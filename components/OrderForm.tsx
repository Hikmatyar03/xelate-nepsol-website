"use client";

import { useState } from "react";
import { Check, Minus, Plus, MessageSquare, Mail } from "lucide-react";
import { whatsappUrl, maxOrderQuantity } from "@/lib/products";
import { supportEmail } from "@/lib/site-facts";

// ─────────────────────────────────────────────
// Product variant definition
// ─────────────────────────────────────────────
export interface ProductVariant {
  /** Identifier — used in WhatsApp message and kept stable */
  id: string;
  /** Display label shown to customer */
  label: string;
  /** Price in PKR — single source of truth; never submitted by client */
  pricePerUnit: number;
}

interface OrderFormProps {
  productName: string;
  primaryColor: string;
  /** Reserved for future accent use; kept for API stability */
  secondaryColor?: string;
  /** When provided, renders the variant selector before the quantity stepper */
  variants?: ProductVariant[];
}

export default function OrderForm({
  productName,
  // Colour props are kept for API stability; the form now uses the
  // brand palette from globals.css so both products look like one company.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  primaryColor: _primaryColor,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  secondaryColor: _secondaryColor,
  variants,
}: OrderFormProps) {
  const hasVariants = Array.isArray(variants) && variants.length > 0;

  // If variants are provided, default to the first one
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    hasVariants ? variants![0] : null
  );
  const [quantity, setQuantity] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [submitted, setSubmitted] = useState(false);
  // Shown when someone tries to go above the online order limit
  const [showBulkNotice, setShowBulkNotice] = useState(false);

  // ── Derived values ──────────────────────────
  // The effective product label used in the WhatsApp message
  const effectiveProductLabel = selectedVariant
    ? `${productName.split("(")[0].trim()} (${selectedVariant.label})`
    : productName;

  // Total price — only calculated when a variant with a known price is active
  const totalPrice = selectedVariant
    ? selectedVariant.pricePerUnit * quantity
    : null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const buildWhatsAppMessage = () => {
    const priceInfo = totalPrice !== null
      ? `\n*Price per Unit:* Rs. ${selectedVariant!.pricePerUnit.toLocaleString("en-PK")}\n*Total:* Rs. ${totalPrice.toLocaleString("en-PK")}`
      : "";

    return encodeURIComponent(
      `Hello! I would like to place an order:\n\n*Product:* ${effectiveProductLabel}\n*Quantity:* ${quantity}${priceInfo}\n*Full Name:* ${form.name}\n*Phone / WhatsApp:* ${form.phone}\n*Delivery Address:* ${form.address}\n\n*Payment Method:* Cash on Delivery (COD)`
    );
  };

  const increaseQuantity = () => {
    if (quantity >= maxOrderQuantity) {
      setShowBulkNotice(true);
      return;
    }
    setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    setQuantity(Math.max(1, quantity - 1));
    setShowBulkNotice(false);
  };

  const bulkEnquiryText = `Hello! I would like to order more than ${maxOrderQuantity} packs of ${effectiveProductLabel}. Please share the details.`;
  const bulkWhatsappUrl = `${whatsappUrl}?text=${encodeURIComponent(bulkEnquiryText)}`;
  const bulkEmailUrl = supportEmail
    ? `mailto:${supportEmail}?subject=${encodeURIComponent(`Bulk order enquiry: ${effectiveProductLabel}`)}&body=${encodeURIComponent(bulkEnquiryText)}`
    : null;

  const handleCOD = (e: React.FormEvent) => {
    e.preventDefault();
    // Guard: variant must be selected when variants are defined
    if (hasVariants && !selectedVariant) return;
    if (!form.name || !form.phone || !form.address) return;
    if (quantity > maxOrderQuantity) return;
    const waUrl = `${whatsappUrl}?text=${buildWhatsAppMessage()}`;
    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  // ── Success screen ──────────────────────────
  if (submitted) {
    return (
      <div className="py-6 text-center sm:py-10" role="status" aria-live="polite">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-[var(--radius)] bg-forest text-paper">
          <Check className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
        </div>
        <h3 className="display-m text-ink">Order Details Sent!</h3>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted">
          WhatsApp has opened with your order summary pre-filled. Please tap
          send to confirm your order directly with our customer support team.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-link mt-6"
        >
          Place another order
        </button>
      </div>
    );
  }

  const productLine = selectedVariant
    ? `${productName.split("(")[0].trim()} (${selectedVariant.label})`
    : productName;

  return (
    <form onSubmit={handleCOD} className="space-y-7">

      {/* ── VARIANT SELECTOR (only when there is a real choice to make) ── */}
      {hasVariants && variants!.length > 1 && (
        <fieldset>
          <legend className="field-label">Select Package</legend>
          <div className="grid grid-cols-2 gap-3">
            {variants!.map((v) => {
              const isSelected = selectedVariant?.id === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariant(v)}
                  aria-pressed={isSelected}
                  className={`relative rounded-[var(--radius)] border p-4 text-left transition-[border-color,background-color,box-shadow] duration-150 sm:p-5 ${
                    isSelected
                      ? "border-forest bg-[rgba(118,167,149,0.12)] shadow-[inset_0_0_0_1px_var(--forest)]"
                      : "border-[rgba(14,31,26,0.22)] bg-white hover:border-[rgba(14,31,26,0.45)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-[var(--radius)] border ${
                      isSelected ? "border-forest bg-forest text-paper" : "border-[rgba(14,31,26,0.3)] bg-white"
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                  </span>
                  <span className="block pr-6 font-display text-base font-semibold leading-tight text-ink sm:text-lg">
                    {v.label}
                  </span>
                  <span className="mt-2 block text-[0.9375rem] font-semibold text-forest tabular">
                    Rs.&nbsp;{v.pricePerUnit.toLocaleString("en-PK")}
                    <span className="ml-1 text-xs font-normal text-muted">/ pack</span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* ── QUANTITY STEPPER ── */}
      <div>
        <span className="field-label" id="qty-label">Select Quantity</span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div
            role="group"
            aria-labelledby="qty-label"
            className="inline-flex items-center rounded-[var(--radius)] border border-[rgba(14,31,26,0.22)] bg-white"
          >
            <button
              type="button"
              onClick={decreaseQuantity}
              className="flex h-12 w-12 items-center justify-center text-ink transition-colors hover:bg-mist disabled:opacity-40"
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              className="w-12 text-center font-display text-lg font-semibold text-ink tabular"
              aria-live="polite"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={increaseQuantity}
              className={`flex h-12 w-12 items-center justify-center text-ink transition-colors hover:bg-mist ${
                quantity >= maxOrderQuantity ? "opacity-40" : ""
              }`}
              aria-label="Increase quantity"
              aria-describedby={showBulkNotice ? "bulk-notice" : undefined}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <span className="text-sm text-muted">
            ×&nbsp;{productLine}
          </span>
        </div>
        <p className="mt-2 text-xs text-muted">Maximum {maxOrderQuantity} packs per online order.</p>

        {showBulkNotice && (
          <div
            id="bulk-notice"
            role="alert"
            className="mt-4 border-l-2 border-forest bg-mist px-4 py-4 sm:px-5"
          >
            <p className="text-sm font-semibold text-ink">
              Online orders are limited to {maxOrderQuantity} packs.
            </p>
            <p className="mt-1 text-sm text-ink/80">
              For more than {maxOrderQuantity} packs, send us an enquiry and our team will confirm your order.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a
                href={bulkWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary !min-h-11 !text-sm"
              >
                <MessageSquare aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              {bulkEmailUrl && (
                <a href={bulkEmailUrl} className="btn btn-outline !min-h-11 !text-sm">
                  <Mail aria-hidden="true" />
                  <span>Enquire by Email</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── PRICE SUMMARY ROW ── */}
      <div className="border-y border-[rgba(14,31,26,0.18)]">
        <div className="flex items-center justify-between py-3.5">
          <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
            Price per pack
          </span>
          <span className="font-display text-lg font-semibold text-ink tabular">
            {selectedVariant
              ? `Rs. ${selectedVariant.pricePerUnit.toLocaleString("en-PK")}`
              : "[PRICE — Coming Soon]"}
          </span>
        </div>

        {totalPrice !== null && quantity > 1 && (
          <div className="flex items-center justify-between border-t border-line py-3.5">
            <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
              Total ({quantity} packs)
            </span>
            <span className="font-display text-xl font-semibold text-forest tabular">
              Rs.&nbsp;{totalPrice.toLocaleString("en-PK")}
            </span>
          </div>
        )}
      </div>

      {/* ── FULL NAME ── */}
      <div>
        <label htmlFor="order-name" className="field-label">
          Full Name *
        </label>
        <input
          id="order-name"
          type="text"
          name="name"
          required
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Tariq Mehmood"
          className="field"
        />
      </div>

      {/* ── PHONE ── */}
      <div>
        <label htmlFor="order-phone" className="field-label">
          Phone / WhatsApp *
        </label>
        <input
          id="order-phone"
          type="tel"
          name="phone"
          required
          autoComplete="tel"
          inputMode="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="+92 3XX XXXXXXX"
          className="field"
        />
      </div>

      {/* ── ADDRESS ── */}
      <div>
        <label htmlFor="order-address" className="field-label">
          Delivery Address *
        </label>
        <textarea
          id="order-address"
          name="address"
          required
          rows={3}
          autoComplete="street-address"
          value={form.address}
          onChange={handleChange}
          placeholder="House/Street, Area, City, Province"
          className="field resize-none"
        />
      </div>

      {/* ── CTAs ── */}
      <div className="flex flex-col gap-3 pt-1">
        <button type="submit" className="btn btn-primary w-full !min-h-14 !text-base">
          <MessageSquare aria-hidden="true" />
          <span>Place Order (Cash on Delivery)</span>
        </button>
        <button
          type="button"
          disabled
          title="Payment gateway coming soon"
          className="btn btn-outline w-full"
        >
          Pay Online (Coming Soon)
        </button>
      </div>

      <p className="text-center text-xs text-muted">
        Submitting opens WhatsApp with your order details pre-formatted.
      </p>
    </form>
  );
}
