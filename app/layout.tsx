import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import { SITE, PROJECT_MAILTO, ROLE_MAILTO, TRIP_MAILTO } from "@/lib/data";
import { siteJsonLd } from "@/lib/seo";
import Metrics from "@/components/Metrics";
import ViewSwitch from "@/components/ViewSwitch";
import JsonLd from "@/components/JsonLd";
import { preload } from "react-dom";

// Only what every page shares. Each page brings its own title, description, canonical
// address, robots rule and link preview (lib/seo.ts), so the 404 page gets none of
// them and keeps only the noindex Next gives it.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  verification: { google: "upLqj2Ub0vY73w2CenphYgQZvXxRWcm7RkxYNqdx7Mo" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The fonts live on this site (app/fonts.css). Start fetching the Latin files at once, before
  // the stylesheet says they are needed. React writes each <link rel="preload"> into <head> once
  // (a hand-written <link> there came out twice). crossOrigin is required: fonts are always
  // fetched in CORS mode, and a preload without it is thrown away and fetched again.
  preload("/fonts/hanken-grotesk-v12-latin.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/rozha-one-v17-latin.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang="en">
      <head>
        <JsonLd data={siteJsonLd} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <ViewSwitch />
        <Metrics trip={TRIP_MAILTO} resume={SITE.resumeUrl} project={PROJECT_MAILTO} role={ROLE_MAILTO} general={"mailto:" + SITE.email} />
      </body>
    </html>
  );
}
