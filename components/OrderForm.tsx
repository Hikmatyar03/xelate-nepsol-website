"use client";

import { useState } from "react";
import { CheckCircle2, Minus, Plus, MessageSquare, Package, ChevronRight } from "lucide-react";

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
  primaryColor,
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

  const handleCOD = (e: React.FormEvent) => {
    e.preventDefault();
    // Guard: variant must be selected when variants are defined
    if (hasVariants && !selectedVariant) return;
    if (!form.name || !form.phone || !form.address) return;
    const waUrl = `https://wa.me/?text=${buildWhatsAppMessage()}`;
    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  // ── Success screen ──────────────────────────
  if (submitted) {
    return (
      <div
        className="glass-card text-center p-8 sm:p-10"
        style={{ borderColor: `${primaryColor}40` }}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
        >
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3
          className="font-display font-semibold text-2xl mb-2 tracking-tight"
          style={{ color: primaryColor }}
        >
          Order Details Sent!
        </h3>
        <p
          className="text-base max-w-md mx-auto leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          WhatsApp has opened with your order summary pre-filled. Please tap
          send to confirm your order directly with our customer support team.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold underline underline-offset-4"
          style={{ color: "var(--text-muted)" }}
        >
          Place another order
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleCOD} className="space-y-5">

      {/* ── VARIANT SELECTOR (only when variants are provided) ── */}
      {hasVariants && (
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-3 text-stone-600">
            Select Package
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {variants!.map((v) => {
              const isSelected = selectedVariant?.id === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariant(v)}
                  className="relative text-left rounded-2xl p-4 border-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2"
                  style={{
                    borderColor: isSelected ? primaryColor : "rgba(0,0,0,0.1)",
                    backgroundColor: isSelected
                      ? `${primaryColor}08`
                      : "rgba(255,255,255,0.6)",
                    boxShadow: isSelected
                      ? `0 0 0 1px ${primaryColor}40, 0 4px 20px ${primaryColor}18`
                      : "0 1px 4px rgba(0,0,0,0.06)",
                  }}
                  aria-pressed={isSelected}
                >
                  {/* Selected check badge */}
                  {isSelected && (
                    <span
                      className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: primaryColor }}
                      aria-hidden="true"
                    >
                      <ChevronRight className="w-3 h-3 text-white rotate-90" />
                    </span>
                  )}

                  {/* Package icon */}
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{
                      backgroundColor: isSelected
                        ? `${primaryColor}15`
                        : "rgba(0,0,0,0.05)",
                      color: isSelected ? primaryColor : "var(--text-muted)",
                    }}
                  >
                    <Package className="w-5 h-5" />
                  </div>

                  {/* Label */}
                  <p
                    className="font-display font-semibold text-base leading-tight mb-1"
                    style={{
                      color: isSelected ? primaryColor : "var(--xelate-ink)",
                    }}
                  >
                    {v.label}
                  </p>

                  {/* Price */}
                  <p
                    className="font-semibold text-lg tabular-nums"
                    style={{
                      color: isSelected ? primaryColor : "var(--text-muted)",
                    }}
                  >
                    Rs.&nbsp;{v.pricePerUnit.toLocaleString("en-PK")}
                    <span className="text-xs font-normal ml-1">/ pack</span>
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── QUANTITY STEPPER ── */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-stone-600">
          Select Quantity
        </label>
        <div className="flex items-center gap-3">
          <div
            className="inline-flex items-center rounded-xl p-1 border bg-white/60"
            style={{ borderColor: "rgba(0, 0, 0, 0.1)" }}
          >
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-all hover:bg-black/5 active:scale-95 text-stone-700"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-12 text-center font-bold text-lg font-display tabular-nums text-stone-900">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-all hover:bg-black/5 active:scale-95 text-stone-700"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <span className="text-sm font-medium text-stone-600">
            ×&nbsp;
            {selectedVariant
              ? `${productName.split("(")[0].trim()} (${selectedVariant.label})`
              : productName}
          </span>
        </div>
      </div>

      {/* ── PRICE SUMMARY ROW ── */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ borderColor: `${primaryColor}20` }}
      >
        {/* Per-unit row */}
        <div
          className="flex items-center justify-between py-3 px-4"
          style={{ backgroundColor: `${primaryColor}06` }}
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-600">
            Price per pack
          </span>
          <span
            className="font-display font-semibold text-lg tabular-nums"
            style={{ color: primaryColor }}
          >
            {selectedVariant
              ? `Rs. ${selectedVariant.pricePerUnit.toLocaleString("en-PK")}`
              : "[PRICE — Coming Soon]"}
          </span>
        </div>

        {/* Total row — only shown when variant selected AND qty > 1 */}
        {totalPrice !== null && quantity > 1 && (
          <div
            className="flex items-center justify-between py-2.5 px-4 border-t"
            style={{
              borderColor: `${primaryColor}15`,
              backgroundColor: `${primaryColor}04`,
            }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Total ({quantity} packs)
            </span>
            <span
              className="font-display font-bold text-xl tabular-nums"
              style={{ color: primaryColor }}
            >
              Rs.&nbsp;{totalPrice.toLocaleString("en-PK")}
            </span>
          </div>
        )}
      </div>

      {/* ── FULL NAME ── */}
      <div>
        <label
          htmlFor="order-name"
          className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-stone-700"
        >
          Full Name *
        </label>
        <input
          id="order-name"
          type="text"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Tariq Mehmood"
          className="w-full glass-input"
          onFocus={(e) => {
            e.target.style.borderColor = primaryColor;
            e.target.style.boxShadow = `0 0 0 2px ${primaryColor}30`;
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "rgba(0,0,0,0.1)";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      {/* ── PHONE ── */}
      <div>
        <label
          htmlFor="order-phone"
          className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-stone-700"
        >
          Phone / WhatsApp *
        </label>
        <input
          id="order-phone"
          type="tel"
          name="phone"
          required
          value={form.phone}
          onChange={handleChange}
          placeholder="+92 3XX XXXXXXX"
          className="w-full glass-input"
          onFocus={(e) => {
            e.target.style.borderColor = primaryColor;
            e.target.style.boxShadow = `0 0 0 2px ${primaryColor}30`;
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "rgba(0,0,0,0.1)";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      {/* ── ADDRESS ── */}
      <div>
        <label
          htmlFor="order-address"
          className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-stone-700"
        >
          Delivery Address *
        </label>
        <textarea
          id="order-address"
          name="address"
          required
          rows={3}
          value={form.address}
          onChange={handleChange}
          placeholder="House/Street, Area, City, Province"
          className="w-full glass-textarea resize-none"
          onFocus={(e) => {
            e.target.style.borderColor = primaryColor;
            e.target.style.boxShadow = `0 0 0 2px ${primaryColor}30`;
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "rgba(0,0,0,0.1)";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      {/* ── CTAs ── */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          className="w-full sm:flex-1 py-3.5 px-7 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] shadow-sm flex items-center justify-center gap-2"
          style={{ backgroundColor: primaryColor }}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Place Order (Cash on Delivery)</span>
        </button>
        <button
          type="button"
          disabled
          title="Payment gateway coming soon"
          className="w-full sm:flex-1 py-3.5 px-7 rounded-xl font-semibold text-sm transition-all duration-200 opacity-50 cursor-not-allowed border bg-transparent flex items-center justify-center"
          style={{
            borderColor: primaryColor,
            color: primaryColor,
          }}
        >
          Pay Online (Coming Soon)
        </button>
      </div>

      <p
        className="text-xs text-center pt-1"
        style={{ color: "var(--text-muted-light)" }}
      >
        Submitting opens WhatsApp with your order details pre-formatted.
      </p>
    </form>
  );
}
