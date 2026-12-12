"use client";

import { useState } from "react";
import FaqAccordion from "@/components/FaqAccordion";
import { xelateFaq, nepsolFaq } from "@/lib/faqs";


export default function FaqTabs() {
  const [activeTab, setActiveTab] = useState<"xelate" | "nepsol">("xelate");
  const tabs = [
    { id: "xelate" as const, label: "Xelate (Capsules)" },
    { id: "nepsol" as const, label: "Nepsol (Sachets)" },
  ];

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = activeTab === "xelate" ? "nepsol" : "xelate";
      setActiveTab(next);
      document.getElementById(`faq-tab-${next}`)?.focus();
    }
  };

  return (
    <div>
      <div role="tablist" aria-label="Product" className="grid grid-cols-2 border-b border-[rgba(14,31,26,0.18)]">
        {tabs.map((t) => {
          const selected = activeTab === t.id;
          return (
            <button
              key={t.id}
              id={`faq-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`faq-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(t.id)}
              onKeyDown={onKeyDown}
              className={`relative -mb-px py-4 text-left font-display text-base font-semibold tracking-[-0.015em] transition-colors sm:text-lg ${
                selected ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {t.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors ${selected ? "bg-forest" : "bg-transparent"}`}
              />
            </button>
          );
        })}
      </div>

      {/* Both panels are always in the HTML (so every answer is crawlable and
          each tab's aria-controls points at a real element); the inactive
          one is hidden with the `hidden` attribute. */}
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`faq-panel-${t.id}`}
          aria-labelledby={`faq-tab-${t.id}`}
          hidden={activeTab !== t.id}
          className="[&>div]:border-t-0"
        >
          <FaqAccordion items={t.id === "xelate" ? xelateFaq : nepsolFaq} />
        </div>
      ))}

      {/* Disclaimer */}
      <p className="mt-10 text-sm leading-relaxed text-muted">
        Consult your physician before starting any new supplement or treatment.
      </p>
    </div>
  );
}
