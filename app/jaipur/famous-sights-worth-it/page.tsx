import { PAGES } from "@/lib/data";
import { guideJsonLd, pageMetadata } from "@/lib/seo";
import { FAMOUS_SIGHTS } from "@/lib/guides/famous-sights";
import JsonLd from "@/components/JsonLd";
import Guide from "@/components/guide/Guide";
import "../guide.css";

export const metadata = pageMetadata(PAGES.sights);

// Guide 2 for travellers. Like guide 1, it sits outside app/(haveli), so it is a page of its own.
export default function FamousSightsPage() {
  return (
    <>
      <JsonLd data={guideJsonLd(PAGES.sights, FAMOUS_SIGHTS)} />
      <Guide g={FAMOUS_SIGHTS} />
    </>
  );
}
