import type { Metadata } from "next";
import { Pixelify_Sans } from "next/font/google";
import "./globals.css";

// The pixel font is only for short labels, such as window titles
const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify" });

export const metadata: Metadata = {
  title: "Tatiana Lopez | Portfolio",
  description: "Tatiana Lopez builds prototypes that show people why a product matters to them.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={pixelify.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
