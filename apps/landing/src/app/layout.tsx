import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio Maker - Build Stunning Portfolios with 3D Effects",
  description:
    "Professional portfolio maker with 3D hero, mobile-first editor, and static export. Create beautiful portfolios in minutes.",
  keywords: ["portfolio", "3D", "website builder", "no-code", "static export"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
