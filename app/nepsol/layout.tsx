import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nepsol Complete Support for Kidney & Urinary Tract Health",
  description:
    "Nepsol is a DRAP-registered herbal sachet formula (10 sachets per carton) with 8 active ingredients, A powerful formula for overall renal wellness. Drap En. No: 00636.",
  alternates: { canonical: "/nepsol" },
};

export default function NepsolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
