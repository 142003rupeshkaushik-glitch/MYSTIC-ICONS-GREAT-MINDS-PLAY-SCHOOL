import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/constants";

/** Update when content changes significantly. */
const LAST_UPDATED = "2026-12-04";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  return [
    { url: `${url}/`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${url}/privacy`, lastModified: LAST_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];
}
