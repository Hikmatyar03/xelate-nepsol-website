"use client";

import { useState } from "react";
import FaqAccordion from "@/components/FaqAccordion";

const xelateFaqs = [
  {
    q: "What is Xelate?",
    a: "Xelate is an advanced kidney health support supplement, enriched with essential nutrients to support kidney health and general well-being.",
  },
  {
    q: "How many capsules are in a bottle?",
    a: "Each bottle contains 30 capsules — a full month's supply.",
  },
  {
    q: "Who should take Xelate?",
    a: "[[Placeholder — awaiting client / physician input before publishing]]",
    isPlaceholder: true,
  },
  {
    q: "Are there any side effects?",
    a: "[[Placeholder — awaiting client / physician input before publishing]]",
    isPlaceholder: true,
  },
];

const nepsolFaqs = [
  {
    q: "What is Nepsol used for?",
    a: "Nepsol is a sachet-based formula effective in relief from kidney stones, including renal tubular acidosis (RTA) with calcium stones, hypocitraturic calcium oxalate nephrolithiasis, and uric acid lithiasis with or without calcium stones.",
  },
  {
    q: "How do I take Nepsol?",
    a: "Mix the contents of one sachet in a glass of water and use immediately. Use one to two sachets daily, or as directed by your physician.",
  },
  {
    q: "Can I store a mixed sachet for later?",
    a: "No — once mixed, use immediately. Do not store an open sachet.",
  },
  {
    q: "Does Nepsol help with UTIs?",
    a: "Nepsol is formulated to provide relief from UTI symptoms, reduce the risk of recurrent UTIs, and ease the burning sensation during urination.",
  },
  {
    q: "Is Nepsol registered/approved?",
    a: "Yes — Drap En. No: 00636, manufactured by Silvia Laboratories.",
  },
  {
    q: "Where do I store Nepsol sachets?",
    a: "In a cool, dry place below 30°C, out of reach of children.",
  },
];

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

      <div
        role="tabpanel"
        id={`faq-panel-${activeTab}`}
        aria-labelledby={`faq-tab-${activeTab}`}
        className="mt-2"
      >
        <FaqAccordion
          key={activeTab}
          items={activeTab === "xelate" ? xelateFaqs : nepsolFaqs}
        />
      </div>

      {/* Disclaimer */}
      <p className="mt-10 text-sm leading-relaxed text-muted">
        Consult your physician before starting any new supplement or treatment.
      </p>
    </div>
  );
}
