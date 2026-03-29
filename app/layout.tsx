import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LayoutChrome } from "@/components/layout/layout-chrome";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "Lisan Halab",
  description: "A community-first Aleppo Arabic learning platform MVP.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${plusJakartaSans.variable} ${cairo.variable}`}>
        <LayoutChrome header={<SiteHeader />} footer={<SiteFooter />}>
          {children}
        </LayoutChrome>
      </body>
    </html>
  );
}
