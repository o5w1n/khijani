import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Update these dates when the corresponding page content changes.
const LAST_MODIFIED = {
  home: "2026-11-21",
  demo: "2026-11-21",
  privacy: "2026-06-24",
  terms: "2026-06-15",
  cookies: "2026-06-15",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: LAST_MODIFIED.home, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/demo`, lastModified: LAST_MODIFIED.demo, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, lastModified: LAST_MODIFIED.privacy, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: LAST_MODIFIED.terms, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cookies`, lastModified: LAST_MODIFIED.cookies, changeFrequency: "yearly", priority: 0.3 },
  ];
}
