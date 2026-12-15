import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/data";
import { siteJsonLd } from "@/lib/seo";
import ViewSwitch from "@/components/ViewSwitch";
import JsonLd from "@/components/JsonLd";

// Only what every page shares. Each page brings its own title, description, canonical
// address, robots rule and link preview (lib/seo.ts), so the 404 page gets none of
// them and keeps only the noindex Next gives it.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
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
        <JsonLd data={siteJsonLd} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <ViewSwitch />
      </body>
    </html>
  );
}
