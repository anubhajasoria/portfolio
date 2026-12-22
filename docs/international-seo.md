# International search and hiring

## Audit and decisions

The original six pages already had per-page metadata, social images, a shared Person and WebSite graph, Google verification, an open robots policy, a sitemap and a permanent /work redirect. The tour serves both the portfolio and Jaipur terrace through a shared layout. Keep direct links into the tour as full document navigations so it starts in the right place. Preserve the courtyard query parameter. Its canonical is /. The former /haveli permanently redirects to /. The resume is at /resume. After release, inspect / and /resume in Search Console, check the old redirect and refresh the sitemap in Google and Bing.

The original hiring title emphasized India. New copy leads with remote work and clearly states the Jaipur base. The US and France are supported by the experience records. Other markets are prospective. Keep the Jaipur pages useful to visitors planning trips. Avoid adding recruitment copy to restaurant and sightseeing recommendations.

Use one global English URL per topic. Add reciprocal hreflang only if distinct language or regional versions exist. Avoid automatic geographic redirects. See [Google’s international guidance](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) and [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Omit optional sitemap dates until editorial timestamps are reliable. Keep the existing portfolio image for commercial previews until individual assets are ready.

## Search research

This is a qualitative English-language SERP sample. No local rank tracking, paid keyword volumes or Search Console data were available. Treat the following as hypotheses to validate by country.

| Search intent | Landing page | What a visitor can evaluate |
| --- | --- | --- |
| hire remote full stack developer, remote React engineer | /hire and /resume | Role history, weekly availability, call overlap and hiring email |
| freelance React developer, Next.js developer for startups | /services/react and /services/nextjs | Dashboard behavior, rendering choices and migration scope |
| freelance React Native developer, Firebase app developer | /services/react-native and /services/firebase | Mobile release choices, data access and live updates |
| Stripe integration developer, startup MVP development | /services/stripe-integration and /services/mvp-development | Payment states, pilot scope and tradeoffs |
| custom e-commerce developer, hardware store product configurator | /services/custom-ecommerce and /case-studies/qualix | Stock, bulk imports and store operations |

[Tom Parslow’s UK React Native page](https://tomparslow.co.uk/technology/react-native/) connects a specialty with named projects and a contact path. [Upwork’s Canadian mobile developer listings](https://www.upwork.com/hire/react-native-developers/ca/) group iOS, Android, Firebase and MVP terms. [A competing full stack offer](https://www.upwork.com/services/product/development-it-react-developer-full-stack-developer-startup-mvp-web-app-2125718683850746605) spans many technologies. Here each specialty leads to a concrete scoping question and related evidence. Validate country differences before expanding coverage.

## Editorial checks

- Let’s Hang uses Vyral experience and project records in lib/data.ts. Historical load times are product measurements, separate from this website’s Core Web Vitals. Confirm permission to publish those client details before launch.
- Qualix features come from PROJECTS and RESUME. The records say both in progress and shipped. Confirm the current launch state before adding a launch date, live link or sales claims.
- Add posts to entries in lib/library.ts with a globally unique slug, description, sections and valid related slugs. Include a primary reference where useful. Examples and test scenarios should remain distinct from project results. Add accurate publication and revision dates once known. The index, metadata, structured data, sitemap and llms.txt derive from the entries.
- Keep shared preview imagery until you have approved screenshots. Check generated previews on LinkedIn and other channels after publication.

## Release checklist

1. Verify that www still redirects to the HTTPS apex with paths and query strings intact. Check that /work redirects to /resume#projects. Test /haveli?view=courtyard, /haveli#jaipur and /#projects in a browser. Review traffic to / and /resume together when comparing against the former homepage.
2. Run npm run lint, npm run build and npx tsc --noEmit. Start npm run start -- --hostname 127.0.0.1 --port 3147 and run npm run test:seo in another terminal. Check navigation with a keyboard, reduced motion, iOS Safari and Android Chrome. Exercise door, terrace, map, project rooms and both contact forms. Arrange a real email delivery test with the owner. Check Resend sender domain, inbox and reply-to.
3. After publication approval, verify the domain property in Search Console, submit https://anubhajasoria.com/sitemap.xml and inspect representative URLs for rendered text, chosen canonical and indexing. Check [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/). Service markup carries meaning without a guaranteed search enhancement. Check Bing Webmaster Tools as well.
4. Connect a consent-managed analytics destination if desired. The current window.dataLayer is an in-memory queue only. No vendor script, cookies or outbound analytics are configured. Set up custom event triggers for portfolio_view (path), hire_click, email_click (intent), resume_click, generate_lead and web_vital (name, value, rating). Avoid duplicate automatic pageviews. Exclude form content, email addresses, full mailto URLs and query strings. Disable automatic form and outbound link collection if it would capture those fields. Check consent behavior before enabling tags. Use generate_lead only for accepted contact API submissions. Separate itinerary quote clicks from project, role and general email clicks using the intent field. Track email intent separately and reconcile actual replies and qualified leads manually.
5. Request relevant project credits or links from clients only with permission. Keep LinkedIn and GitHub profile links consistent with the canonical portfolio.

## Monitoring

Weekly for the first month, inspect crawl errors, sitemap discovery, exclusions and redirects. Compare clicks, impressions, CTR and landing pages by query and country for the US, UK, Canada, Australia and individual Western European markets. Separate travel, branded and commercial traffic. Compare rolling 28-day periods monthly. Check which service pages lead to inquiries, interviews and paid projects. Improve the pages getting relevant impressions before adding new ones.

Check mobile and desktop field data at the 75th percentile. Aim for LCP at most 2.5 seconds, INP at most 200 ms and CLS at most 0.1 under [Web Vitals guidance](https://web.dev/articles/vitals). Use PageSpeed Insights and Search Console when traffic supports field data. Otherwise use repeated mobile lab tests and record device, throttling and route. Test tour interactions separately. Revisit role dates, availability, pricing assumptions and permissions quarterly.
