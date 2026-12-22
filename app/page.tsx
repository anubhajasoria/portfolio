import JsonLd from "@/components/JsonLd";
import Resume from "@/components/resume/Resume";
import { PAGES } from "@/lib/data";
import { pageMetadata, pageJsonLd } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.home);

export default function Home() {
  return <><JsonLd data={pageJsonLd(PAGES.home)} /><Resume /></>;
}
