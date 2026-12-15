import type { Metadata } from "next";
import { PAGES, SITE } from "@/lib/data";

type Page = (typeof PAGES)[keyof typeof PAGES];

// The page's full address. The home page keeps its trailing slash.
export const pageUrl = (page: Page) => SITE.url + page.path;

// The head tags for one page: its own title, description, canonical address and
// link preview. Next merges these over the layout's, but replaces openGraph and twitter
// whole, so every field a preview needs is set here.
export function pageMetadata(page: Page): Metadata {
  const ogTitle = "ogTitle" in page ? page.ogTitle : page.title;
  const image = { ...page.image, width: 1200, height: 630 };
  const url = pageUrl(page);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      type: "website",
      url,
      siteName: SITE.name,
      title: ogTitle,
      description: page.description,
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: page.description,
      images: [image],
    },
  };
}
