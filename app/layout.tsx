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
  title: {
    default: "Lisan Halab — Aleppo Arabic for the Diaspora",
    template: "%s | Lisan Halab",
  },
  description:
    "Learn Aleppo Arabic through real phrases, native-speaker audio, and community-reviewed lessons. Built for diaspora learners, teachers, and contributors.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    type: "website",
    siteName: "Lisan Halab",
    title: "Lisan Halab — Aleppo Arabic for the Diaspora",
    description:
      "Learn Aleppo Arabic through real phrases, native-speaker audio, and community-reviewed lessons.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lisan Halab — Aleppo Arabic for the Diaspora",
    description:
      "Learn Aleppo Arabic through real phrases, native-speaker audio, and community-reviewed lessons.",
  },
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
