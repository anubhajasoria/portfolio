import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/data";
import { pageUrl } from "@/lib/seo";

// The day each page's words last changed. Fixed dates, so search engines are not told every
// page changed on each deploy. Move a page's date forward when its content changes.
const LAST_MODIFIED: Record<keyof typeof PAGES, string> = {
  home: "2026-12-16",
  haveli: "2026-12-16",
  jaipur: "2026-12-17", // the shelf of guides
  eat: "2026-12-17",
  sights: "2026-12-17",
  hire: "2026-12-17",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PAGES) as (keyof typeof PAGES)[]).map((key) => ({
    url: pageUrl(PAGES[key]),
    lastModified: LAST_MODIFIED[key],
    changeFrequency: "monthly",
    priority: key === "home" ? 1 : 0.8,
  }));
}
