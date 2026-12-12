"use client";

import { useEffect, useRef, useState } from "react";

const subNavLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Benefits", href: "#benefits" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "How to Use", href: "#how-to-use" },
  { label: "Buy", href: "#buy" },
  { label: "FAQ", href: "#faq" },
];

export default function ProductSubNav() {
  const [active, setActive] = useState("overview");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    subNavLinks.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Keep the active tab in view on narrow screens
  useEffect(() => {
    // Only scrolls the tab strip sideways; never moves the page.
    const box = scroller.current;
    const el = box?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!box || !el || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2 });
  }, [active]);

  return (
    <div className="sticky top-[var(--nav-h)] z-40 border-b border-line bg-paper">
      <div
        ref={scroller}
        className="shell flex items-center gap-7 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <nav aria-label="On this page" className="flex items-center gap-7">
          {subNavLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className="subnav-link flex-shrink-0"
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
