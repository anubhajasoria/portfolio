import { PAGES, SITE } from "@/lib/data";
import { pageUrl } from "@/lib/seo";

// /llms.txt: a plain summary of the site for AI assistants (llmstxt.org). Built from
// lib/data.ts when the site is built, so it always says what the pages say.
export const dynamic = "force-static";

export function GET() {
  const { home, haveli, jaipur } = PAGES;
  const text = `# ${SITE.name}

> ${home.description}

## Pages

- [Resume](${pageUrl(home)}): the résumé as a web page.
- [The haveli](${pageUrl(haveli)}): ${haveli.description}
- [My Jaipur](${pageUrl(jaipur)}): ${jaipur.description}
- [Resume PDF](${SITE.url}${SITE.resumeUrl}): the same résumé as a PDF.
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
