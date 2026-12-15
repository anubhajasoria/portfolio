import type { Metadata } from "next";
import "./globals.css";
import { SITE, SKILLS } from "@/lib/data";
import ViewSwitch from "@/components/ViewSwitch";

// Only what every page shares. Each page brings its own title, description, canonical
// address, robots rule and link preview (lib/seo.ts), so the 404 page gets none of
// them and keeps only the noindex Next gives it.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
};

// Structured data: tells Google exactly who this site is about, so searches for
// "Anubha Jasoria" surface a rich person result linked to the right profiles.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  sameAs: [SITE.linkedin, SITE.github],
  knowsAbout: SKILLS.flatMap((g) => [...g.items]),
  address: { "@type": "PostalAddress", addressCountry: "IN" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${SITE.name} — ${SITE.role}`,
  url: SITE.url,
  author: { "@type": "Person", name: SITE.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Rozha+One&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([personJsonLd, websiteJsonLd]) }}
        />
      </head>
      <body suppressHydrationWarning>
        {children}
        <ViewSwitch />
      </body>
    </html>
  );
}
