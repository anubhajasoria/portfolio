import Resume from "@/components/resume/Resume";
import { PAGES } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.home);

export default function Home() {
  return <Resume />;
}
