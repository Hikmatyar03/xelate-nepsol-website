import type { Metadata } from "next";
import { nepsolDescription } from "@/lib/products";

export const metadata: Metadata = {
  title: "Nepsol Complete Support for Kidney & Urinary Tract Health",
  description: nepsolDescription,
  alternates: { canonical: "/nepsol" },
};

export default function NepsolLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
