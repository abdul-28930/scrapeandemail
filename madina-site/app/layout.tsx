import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--sans", display: "swap" });

const title = "Madina Health & Wellness Centre | Diet, Hijama & Acupressure in Chennai";
const description = "One-on-one personalised diet plans, lifestyle therapy, acupressure and Hijama (cupping) in Chennai & online — plus Thibb, acupressure and Hijama courses. 12+ years, 5000+ happy clients.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title, description,
  keywords: ["diet consultation Chennai", "Hijama Chennai", "acupressure Chennai", "Thibb course", "Hijama course", "clinical nutrition", "Royapettah"],
  openGraph: { title, description, url: site.url, siteName: site.name, type: "website", locale: "en_IN" },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#0F4C3A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org", "@type": "MedicalBusiness", name: site.name, url: site.url,
    address: { "@type": "PostalAddress", streetAddress: "No.21, Muhammed Hussain Khan Lane, Dr. Besant Road, Royapettah", addressLocality: "Chennai", postalCode: "600014", addressCountry: "IN" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", bestRating: "5" },
  };
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
