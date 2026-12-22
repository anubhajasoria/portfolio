import JsonLd from "@/components/JsonLd";
import Resume from "@/components/resume/Resume";
import { PAGES } from "@/lib/data";
import { pageMetadata, pageJsonLd } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.resume);

export default function ResumePage() {
  return <><JsonLd data={pageJsonLd(PAGES.resume)} /><Resume /></>;
}
