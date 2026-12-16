import type { Metadata } from "next";
import { EDUCATION, JAIPUR_PLACES, KNOWS_ABOUT, PAGES, PROGRAMS, SITE } from "@/lib/data";

type Page = (typeof PAGES)[keyof typeof PAGES];

// The page's full address, written the way Next.js writes the canonical tag: the home page
// has no slash at the end. The sitemap and the structured data use it, so all of them agree.
export const pageUrl = (page: Page) => (page.path === "/" ? SITE.url : SITE.url + page.path);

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

// Structured data (JSON-LD): the same facts in schema.org's shape, for search engines and
// assistants. Blocks point at each other by "@id", so the person and the site are described
// once and every page refers to them. Every value comes from lib/data.ts.
const ID = { person: `${SITE.url}/#person`, website: `${SITE.url}/#website` };
const JAIPUR = { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" };
const job = PROGRAMS[0]; // the current role

// Who the site is about, and the site itself. On every page, from app/layout.tsx.
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": ID.person,
      name: SITE.name,
      url: SITE.url,
      email: `mailto:${SITE.email}`,
      jobTitle: job.name,
      worksFor: { "@type": "Organization", name: job.org.replace(/\s*\(.*\)$/, "") }, // "Vyral LLC (Contract)" names Vyral LLC
      address: JAIPUR,
      alumniOf: EDUCATION.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
      knowsAbout: KNOWS_ABOUT,
      sameAs: [SITE.linkedin, SITE.github],
    },
    { "@type": "WebSite", "@id": ID.website, url: SITE.url, name: SITE.name, inLanguage: "en", author: { "@id": ID.person } },
  ],
};

// One page of the site. /jaipur also lists its places, in the map's order.
export function pageJsonLd(page: Page) {
  const url = pageUrl(page), isJaipur = page === PAGES.jaipur;
  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en",
    isPartOf: { "@id": ID.website },
    // /jaipur is about her and about the city.
    about: isJaipur ? [{ "@id": ID.person }, { "@type": "City", name: "Jaipur", sameAs: "https://en.wikipedia.org/wiki/Jaipur" }] : { "@id": ID.person },
    author: { "@id": ID.person },
    ...(isJaipur && { mainEntity: { "@id": `${url}#places` } }),
  };
  const places = {
    "@type": "ItemList",
    "@id": `${url}#places`,
    name: "Places a Jaipur resident goes to",
    numberOfItems: JAIPUR_PLACES.length,
    itemListElement: JAIPUR_PLACES.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": p.type, name: p.name, description: p.line, address: JAIPUR },
    })),
  };
  return { "@context": "https://schema.org", "@graph": isJaipur ? [webPage, places] : [webPage] };
}
