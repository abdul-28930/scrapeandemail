import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = { languages: { en: site.url, ta: `${site.url}/ta`, ur: `${site.url}/ur` } };
  return [site.url, `${site.url}/ta`, `${site.url}/ur`].map((url) => ({ url, lastModified: new Date(), alternates }));
}
