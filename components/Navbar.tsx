"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Logo from "@/components/Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Xelate", href: "/xelate" },
  { label: "Nepsol", href: "/nepsol" },
  { label: "FAQ", href: "/faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  // "Buy Now" goes to the order form of the product being viewed,
  // and to Xelate everywhere else (unchanged default).
  const buyHref = pathname.startsWith("/nepsol") ? "/nepsol#buy" : "/xelate#buy";

  useEffect(() => {
    // Close mobile drawer on route change
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-50 bg-night text-paper border-b border-[var(--line-dark)]">
        <div className="shell flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Link href="/" className="flex items-center py-2" aria-label="Rise Biosciences, home">
            <Logo className="h-7 sm:h-8 text-paper" />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex h-[var(--nav-h)] items-center px-4 text-sm font-medium transition-colors duration-150 ${
                        active ? "text-paper" : "text-paper/65 hover:text-paper"
                      }`}
                    >
                      {link.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-4 bottom-0 h-[2px] bg-sage"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href={buyHref} className="btn btn-light hidden md:inline-flex !min-h-10 !px-5 !text-sm">
              Buy Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? "mobile-menu" : undefined}
              className="md:hidden -mr-2 inline-flex h-11 w-11 items-center justify-center text-paper"
            >
              <span className="sr-only">Menu</span>
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 right-0 h-[1.5px] bg-current transition-transform duration-300 ${
                    mobileOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 h-[1.5px] bg-current transition-transform duration-300 ${
                    mobileOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-50 flex flex-col bg-night text-paper md:hidden"
          >
            <nav aria-label="Mobile" className="shell flex flex-1 flex-col pt-4">
              <ul className="border-t border-[var(--line-dark)]">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <li key={link.href} className="border-b border-[var(--line-dark)]">
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex h-16 items-center font-display text-2xl font-semibold tracking-tight ${
                          active ? "text-paper" : "text-paper/70"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-auto pb-8 pt-6">
                <Link href={buyHref} className="btn btn-light w-full">
                  Buy Now
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
