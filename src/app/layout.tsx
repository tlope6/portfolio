import type { Metadata } from "next";
import { Figtree, Playfair_Display } from "next/font/google";
import "./globals.css";

// Playfair is for names and titles. Figtree is for everything people read.
const playfair = Playfair_Display({ subsets: ["latin"], style: "italic", variable: "--font-playfair" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  title: "Tatiana Lopez | Portfolio",
  description: "Tatiana Lopez builds prototypes that show people why a product matters to them.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${figtree.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
