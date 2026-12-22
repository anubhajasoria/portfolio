import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/data";
import { pages } from "@/lib/library";
import { pageUrl } from "@/lib/seo";

// Omit optional modification dates until there's a reliable editorial timestamp.
export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.values(PAGES), ...pages].map(page => ({ url: pageUrl(page) }));
}
