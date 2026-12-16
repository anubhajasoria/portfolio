import { PAGES } from "@/lib/data";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata = pageMetadata(PAGES.jaipur);

// My Jaipur, the haveli's terrace. The house is drawn by app/(haveli)/layout.tsx and opens on the terrace at this address.
// The page adds only what search engines read: this page and its list of places.
export default function JaipurPage() {
  return <JsonLd data={pageJsonLd(PAGES.jaipur)} />;
}
