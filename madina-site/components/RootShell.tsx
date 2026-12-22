import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { site } from "@/lib/site";
import { serif, sans, tamil, urdu } from "@/lib/fonts";
import { dirOf, getDict, langPath, type Lang } from "@/lib/i18n";

export const viewport: Viewport = { themeColor: "#0F4C3A", width: "device-width", initialScale: 1 };

export function buildMetadata(lang: Lang): Metadata {
  const t = getDict(lang);
  const path = langPath[lang];
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    keywords: ["diet consultation Chennai", "Hijama Chennai", "acupressure Chennai", "Thibb course", "Hijama course", "clinical nutrition", "Royapettah"],
    openGraph: { title: t.meta.title, description: t.meta.description, url: path, siteName: site.name, type: "website", locale: t.meta.locale },
    alternates: { canonical: path, languages: { en: "/", ta: "/ta", ur: "/ur", "x-default": "/" } },
  };
}

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org", "@type": "MedicalBusiness", name: site.name, url: site.url,
    address: { "@type": "PostalAddress", streetAddress: "No.21, Muhammed Hussain Khan Lane, Dr. Besant Road, Royapettah", addressLocality: "Chennai", postalCode: "600014", addressCountry: "IN" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", bestRating: "5" },
  };
  const fonts = [serif.variable, sans.variable, lang === "ta" ? tamil.variable : "", lang === "ur" ? urdu.variable : ""].join(" ");
  return (
    <html lang={lang} dir={dirOf(lang)} className={fonts} suppressHydrationWarning>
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
