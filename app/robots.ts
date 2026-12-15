import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

// Everyone may read the whole site. The AI crawlers are also named one by one, so the site
// stays open to them even if a host or a later rule starts to block unnamed bots.
const AI_CRAWLERS = ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
