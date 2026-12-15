import HaveliView from "@/components/haveli/HaveliView";
import { PAGES } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import "./haveli.css";

export const metadata = pageMetadata(PAGES.haveli);

export default function HaveliPage() {
  return <HaveliView />;
}
