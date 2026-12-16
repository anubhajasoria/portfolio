import { PAGES } from "@/lib/data";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata = pageMetadata(PAGES.haveli);

// The house itself is drawn by app/(haveli)/layout.tsx. The page adds only what search engines read.
export default function HaveliPage() {
  return <JsonLd data={pageJsonLd(PAGES.haveli)} />;
}
