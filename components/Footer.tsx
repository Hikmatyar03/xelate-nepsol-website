import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import { supportPhone, whatsappUrl, officeAddress } from "@/lib/products";
import { supportEmail } from "@/lib/site-facts";
import { hasShippingInfo } from "@/lib/trust";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Xelate (Capsules)", href: "/xelate" },
  { label: "Nepsol (Sachets)", href: "/nepsol" },
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Order Xelate", href: "/xelate#buy" },
  { label: "Order Nepsol", href: "/nepsol#buy" },
  // Appears once lib/trust.ts has delivery or returns facts
  ...(hasShippingInfo ? [{ label: "Shipping & Returns", href: "/shipping-returns" }] : []),
];

export default function Footer() {
  return (
    <footer className="on-dark bg-night text-paper">
      <div className="shell pb-10 pt-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-4">
            <Logo className="h-9 text-paper" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/70">
              Two precision-formulated kidney health products, made to support your urinary system from daily wellness to targeted stone relief.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Support"
              className="btn btn-ghost-light mt-8 !min-h-11 !text-sm"
            >
              <MessageCircle aria-hidden="true" />
              <span>WhatsApp Support</span>
            </a>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 lg:col-start-6">
            <h3 className="label">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper/75 underline-offset-4 transition-colors hover:text-paper hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + regulatory */}
          <div className="md:col-span-4 lg:col-start-9">
            <h3 className="label">Contact & Inquiries</h3>
            <ul className="mt-5 space-y-3.5 text-sm text-paper/75">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-sage" aria-hidden="true" />
                <span>
                  Phone / WhatsApp:{" "}
                  <a
                    href={`tel:+92${supportPhone.slice(1)}`}
                    className="font-medium text-paper underline-offset-4 hover:underline"
                  >
                    {supportPhone}
                  </a>
                </span>
              </li>
              {supportEmail && (
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-sage" aria-hidden="true" />
                  <a
                    href={`mailto:${supportEmail}`}
                    className="font-medium text-paper underline-offset-4 hover:underline"
                  >
                    {supportEmail}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-sage" aria-hidden="true" />
                <address className="not-italic">{officeAddress}</address>
              </li>
            </ul>

            <div className="mt-8 border-t border-[var(--line-dark)] pt-6 text-xs leading-relaxed text-paper/60">
              <p className="mb-1 font-semibold text-paper/85">Nepsol — Drap En. No: 00636</p>
              <p>Manufactured by Fidelity Pharma.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[var(--line-dark)] pt-6 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Xelate · Nepsol. All rights reserved.</p>
          <p className="max-w-sm sm:text-right">
            Consult your physician before starting any new supplement or treatment.
          </p>
        </div>
      </div>
    </footer>
  );
}
