import { PAGES } from "@/lib/data";
import { guideJsonLd, pageMetadata } from "@/lib/seo";
import { WHERE_LOCALS_EAT } from "@/lib/guides/where-locals-eat";
import JsonLd from "@/components/JsonLd";
import Guide from "@/components/guide/Guide";
import "../guide.css";

export const metadata = pageMetadata(PAGES.eat);

// Guide 1 for travellers. It sits outside app/(haveli), so it is a page of its own and not part of the house.
export default function WhereLocalsEatPage() {
  return (
    <>
      <JsonLd data={guideJsonLd(PAGES.eat, WHERE_LOCALS_EAT)} />
      <Guide g={WHERE_LOCALS_EAT} />
    </>
  );
}
