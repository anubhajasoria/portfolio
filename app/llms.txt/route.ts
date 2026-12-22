import { pages } from "@/lib/library";
import { PAGES, SITE } from "@/lib/data";
import { pageUrl } from "@/lib/seo";

// /llms.txt: a plain summary of the site for AI assistants (llmstxt.org). Built from
// lib/data.ts when the site is built, so it always says what the pages say. The My Jaipur
// line is written for travellers and is the one line that is not a page's description.
export const dynamic = "force-static";

export function GET() {
  const { home, haveli, jaipur, eat, sights, hire } = PAGES;
  const text = `# ${SITE.name}

> ${home.description}

## Pages

- [Resume](${pageUrl(home)}): the résumé as a web page.
- [The haveli](${pageUrl(haveli)}): ${haveli.description}
- [My Jaipur](${pageUrl(jaipur)}): Thirteen places in Jaipur picked by a resident, with a note on each. Food, cafes, temples, a morning hike and a leopard safari. The map and guides are free. Visitors can contact Anubha for a personalized Jaipur itinerary.
- [Where a local eats in Jaipur](${pageUrl(eat)}): Six places a Jaipur resident eats at, her order at each, and four famous spots she skips. For first time visitors.
- [Jaipur's famous sights, sorted by a local](${pageUrl(sights)}): ${sights.description}
- [Work with me](${pageUrl(hire)}): ${hire.description}
${pages.map(p => `- [${p.label}](${pageUrl(p)}): ${p.description}`).join("\n")}
- [Resume PDF](${SITE.url}${SITE.resumeUrl}): the same résumé as a PDF.
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
