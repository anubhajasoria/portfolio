import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/data";
import { pageUrl } from "@/lib/seo";

// The day the pages' words last changed. A fixed date, so search engines are not told every
// page changed on each deploy. Move it forward when the content of a page changes.
const LAST_MODIFIED = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGES).map((page) => ({
    url: pageUrl(page),
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: page.path === "/" ? 1 : 0.8,
  }));
}
