"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/faqs";

interface FaqAccordionProps {
  items: FaqItem[];
  /** Kept for API compatibility; the brand accent is used site-wide. */
  accentColor?: string;
  /** Visual variant for dark sections */
  tone?: "light" | "dark";
}

/**
 * Every answer is always in the HTML (crawlers and no-JS readers get it).
 * Closed answers collapse with a CSS grid-rows transition and are made
 * `inert`, so they are hidden from assistive tech and can't take focus.
 */
export default function FaqAccordion({ items, tone = "light" }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();
  const dark = tone === "dark";
  const rule = dark ? "border-[var(--line-dark)]" : "border-[rgba(14,31,26,0.18)]";

  return (
    <div className={`border-t ${rule}`}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const btnId = `${baseId}-q-${i}`;
        const panelId = `${baseId}-a-${i}`;
        return (
          <div key={item.q} className={`border-b ${rule}`}>
            <h3 className="m-0 font-sans tracking-normal">
              <button
                id={btnId}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span
                  className={`font-display text-lg font-semibold leading-snug tracking-[-0.015em] transition-colors duration-150 sm:text-xl ${
                    dark ? "text-paper" : "text-ink group-hover:text-forest"
                  }`}
                >
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-[var(--radius)] border transition-[background-color,color] duration-200 ${
                    isOpen
                      ? "border-forest bg-forest text-paper"
                      : dark
                        ? "border-[var(--line-dark)] text-paper"
                        : "border-[rgba(14,31,26,0.2)] text-forest"
                  }`}
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`}
                    strokeWidth={1.75}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  className={`max-w-[62ch] whitespace-pre-line pb-7 pr-12 text-base leading-relaxed ${
                    item.isPlaceholder ? "italic" : ""
                  } ${dark ? "text-paper/70" : "text-muted"}`}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
