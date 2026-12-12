"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

/**
 * Mobile-only "Buy Now" bar for product pages. Appears once the hero's
 * own Buy Now has scrolled away and hides again over the order form,
 * so the purchase action is always one tap away on small screens.
 */
export default function MobileBuyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const overview = document.getElementById("overview");
    const buy = document.getElementById("buy");
    if (!overview || !buy) return;
    const state = { pastHero: false, atBuy: false };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === overview) state.pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === buy) state.atBuy = e.isIntersecting;
      });
      setShow(state.pastHero && !state.atBuy);
    });
    io.observe(overview);
    io.observe(buy);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <a href="#buy" tabIndex={show ? 0 : -1} className="btn btn-primary w-full">
        <span>Buy Now</span>
        <ArrowRight aria-hidden="true" />
      </a>
    </div>
  );
}
