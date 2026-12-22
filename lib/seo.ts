import { pages, sections, type LibraryPage } from "./library";
import type { Metadata } from "next";
import { EDUCATION, JAIPUR_PLACES, KNOWS_ABOUT, PAGES, PROGRAMS, SITE } from "@/lib/data";
import type { Guide } from "@/lib/guides/types";

type Page = LibraryPage | (typeof PAGES)[keyof typeof PAGES];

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
      type: "type" in page ? page.type : "website",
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
const CITY = { "@type": "City", name: "Jaipur", sameAs: "https://en.wikipedia.org/wiki/Jaipur" };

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
    "@type": page === PAGES.home ? "ProfilePage" : "WebPage",
    ...(page === PAGES.home && { mainEntity: { "@id": ID.person } }),
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en",
    isPartOf: { "@id": ID.website },
    // /jaipur is about her and about the city.
    about: isJaipur ? [{ "@id": ID.person }, CITY] : { "@id": ID.person },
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
  return { "@context": "https://schema.org", "@graph": isJaipur ? [webPage, places, {
    "@type": "Service",
    name: "Personalized Jaipur itinerary planning",
    description: "Email Anubha to discuss your trip. Each Jaipur itinerary is built from scratch around your interests, pace and budget.",
    provider: { "@id": ID.person },
    areaServed: CITY,
    url,
  }] : [webPage] };
}

// A traveller guide: an Article by her, about Jaipur, and the trail back to My Jaipur (BreadcrumbList).
// No reviews, ratings or offers: the guide gives opinions about named places, not scores.
export function guideJsonLd(page: Page, guide: Guide) {
  const url = pageUrl(page);
  const article = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.title,
    description: page.description,
    image: SITE.url + page.image.url,
    datePublished: guide.published,
    dateModified: guide.modified,
    inLanguage: "en",
    author: { "@id": ID.person },
    publisher: { "@id": ID.person },
    mainEntityOfPage: url,
    // the sights a guide names, or else the city, as on /jaipur
    about: guide.about ? guide.about.map((name) => ({ "@type": "TouristAttraction", name })) : CITY,
  };
  // home, then My Jaipur, then the guide: the trail in docs/guide-famous-sights.html, used by every guide
  const trail = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE.name, item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "My Jaipur", item: pageUrl(PAGES.jaipur) },
      { "@type": "ListItem", position: 3, name: guide.crumb ?? guide.title, item: url },
    ],
  };
  return { "@context": "https://schema.org", "@graph": [article, trail] };
}

// /hire: the page, the trail back to the home page, and what she offers. The offers are added to the Person
// already described on every page (same @id), not to a second Person.
export function hireJsonLd() {
  const page = PAGES.hire, url = pageUrl(page);
  const service = (name: string) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, areaServed: "Worldwide" } });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.ogTitle,
        description: page.description,
        inLanguage: "en",
        isPartOf: { "@id": ID.website },
        about: { "@id": ID.person },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE.name, item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "Work with me", item: url },
        ],
      },
      {
        "@type": "Person",
        "@id": ID.person,
        makesOffer: [
          ...pages.filter(p => p.section === "services" && p.entry).map(p => service(p.label)),
          service("Headless Shopify storefront development"),
        ],
      },
    ],
  };
}

export function libraryJsonLd(page: LibraryPage, links: LibraryPage[]) {
  const { entry, section, label, description } = page;
  const url = pageUrl(page);
  const person = { "@id": ID.person };
  const trail = [[SITE.name, SITE.url], [sections[section][0], SITE.url + "/" + section]];
  if (entry) trail.push([label, url]);
  const entity = !entry ? {
    "@type": "ItemList",
    itemListElement: links.map((p,i) => ({ "@type": "ListItem", position: i+1, url: pageUrl(p), name: p.label })),
  } : section === "services" ? {
    "@type": "Service", provider: person, areaServed: "Worldwide",
  } : {
    "@type": section === "blog" ? "BlogPosting" : "Article",
    headline: label, author: person, mainEntityOfPage: url, inLanguage: "en",
  };
  return { "@context": "https://schema.org", "@graph": [
    { "@type": entry ? "WebPage" : "CollectionPage", name: label, url, description,
      isPartOf: { "@id": ID.website }, inLanguage: "en",
      mainEntity: { ...entity, name: label, description, url } },
    { "@type": "BreadcrumbList", itemListElement: trail.map(([name,item],i) =>
      ({ "@type": "ListItem", name, item, position: i+1 })) },
  ] };
}
