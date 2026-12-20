import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tatiana's Portfolio",
  description: "A portfolio to showcase products that are made with dedication",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
