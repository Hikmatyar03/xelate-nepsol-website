import type { Metadata } from "next";
import { xelateDescription } from "@/lib/products";

export const metadata: Metadata = {
  title: "Xelate — Advanced Kidney Health Support",
  description: xelateDescription,
  alternates: { canonical: "/xelate" },
};

export default function XelateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
