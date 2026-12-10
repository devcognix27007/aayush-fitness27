import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { ACCENT, business } from "@/content/business";
import { absUrl } from "@/lib/paths";
import { localBusinessJsonLd, pageMeta } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DemoBanner from "@/components/DemoBanner";
import FloatingActions from "@/components/FloatingActions";
import RevealObserver from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const hexToRgb = (h: string) => {
  const n = h.replace("#", "");
  const v = parseInt(n.length === 3 ? n.split("").map((c) => c + c).join("") : n, 16);
  return `${(v >> 16) & 255} ${(v >> 8) & 255} ${v & 255}`;
};

export const metadata: Metadata = {
  metadataBase: new URL(absUrl("/")),
  ...pageMeta({ title: `${business.name} — ${business.tagline}`, description: business.description, path: "/", absoluteTitle: true }),
  keywords: business.seo.keywords,
  applicationName: business.name,
  icons: { icon: [{ url: absUrl("/icon.svg"), type: "image/svg+xml" }] },
  robots: business.demo ? { index: false, follow: false, googleBot: { index: false, follow: false } } : { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = { themeColor: "#080808", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`} style={{ ["--accent-rgb" as string]: hexToRgb(ACCENT) }}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <DemoBanner />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <RevealObserver />
        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
