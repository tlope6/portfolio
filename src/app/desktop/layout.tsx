import type { Metadata } from "next";
import { Pixelify_Sans } from "next/font/google";

// The pixel font is only for short labels, such as window titles
const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify" });

export const metadata: Metadata = {
  title: "Desktop | Tatiana Lopez",
  description: "Explore Tatiana Lopez's projects on a small purple computer.",
};

export default function DesktopLayout({ children }: LayoutProps<"/desktop">) {
  return <div className={pixelify.variable}>{children}</div>;
}
