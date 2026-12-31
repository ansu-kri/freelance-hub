import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import "./globals.css";
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: {
    default: "Anshu Dev Studio | Websites & Web Applications in Bengaluru",
    template: "%s | Anshu Dev Studio",
  },
  description:
    "Founder-led business website development, custom web applications and hands-on product support in Bengaluru, India.",
  applicationName: "Anshu Dev Studio",
  openGraph: {
    title: "Anshu Dev Studio",
    description:
      "Business websites, practical web applications and product support from Bengaluru, India.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="min-h-screen flex flex-col">
        <div className="site-shell">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
