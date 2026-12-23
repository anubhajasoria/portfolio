import { PAGES, SITE } from "./data";

export const sections = {
  services: ["Development services", "Choosing between a web app, a mobile build and a smaller fix? Compare what each project involves and what to send me for a quote."],
  "case-studies": ["Project case studies", "Inside a live events app and a hardware shop. See what I built, the problems behind each decision and what changed for the people using them."],
  blog: ["Engineering notes", "Practical guides for founders and developers on measuring app speed, testing payments and moving a product catalog online."],
} as const;
export type Section = keyof typeof sections;
export type Entry = {
  section: Section;
  slug: string;
  title: string;
  description: string;
  parts: [string, string][];
  related: string[];
  brief?: string;
  reference?: [string, string];
};

export const entries: Entry[] = [
  {
    section: "services", slug: "react", title: "Freelance React developer",
    description: "I build dashboards and repair slow React apps. If your team works around a screen every day, show me the workaround first.",
    parts: [
      ["Walk me through one shift", "Take an orders screen. Someone filters by date, opens a row, corrects a quantity and returns to the list. If the filters reset, they have to find their place again after every edit. I’d start by making that whole trip work with a keyboard, the Back button and a slow connection."],
      ["What changes in the code", "I can connect a TypeScript interface to your API, keep shareable filters in the URL and separate unsaved edits from the last server response. We’ll decide what should happen if a second teammate edits the same record."],
      ["When a smaller fix will do", "For an existing product I can trace one slow action from click to usable screen. On Let’s Hang, batching requests and caching helped with event creation. If your delay is in a database query, rebuilding the table component won’t help."],
    ],
    brief: "Send a screen recording with sample data, the task that takes too long and the API docs if you have them.",
    related: ["lets-hang", "measure-load-time", "nextjs"],
  },
  {
    section: "services", slug: "nextjs", title: "Freelance Next.js developer",
    description: "I build Next.js storefronts and web apps where public pages need to be easy to find and private dashboards need up-to-date data.",
    parts: [
      ["One product, three clocks", "A product description might change twice a year. Its price could change this afternoon. The last item could sell between adding it to the cart and paying. I plan the rendering and refresh rules for each of those facts separately."],
      ["What a visitor gets first", "For a catalog I’d send the title, description and links in the first HTML response, then load interactive controls such as a configuration picker. We can check that a shared product link previews correctly and that a sold-out item still leads somewhere useful."],
      ["Moving an existing site", "I’ll map old URLs to their closest replacements, test a sample of redirects and check product pages on a phone before switching traffic. For Qualix I used Next.js with Firebase and Razorpay to build both sides of a hardware store."],
    ],
    brief: "Send your current domain, a typical product or content record and the steps your team takes to publish an update.",
    related: ["qualix", "shopify", "custom-ecommerce", "catalog-imports"],
  },
  {
    section: "services", slug: "react-native", title: "Freelance React Native developer",
    description: "I build iOS and Android apps and help teams decide which parts of an existing web product belong in a mobile release.",
    parts: [
      ["Start with a phone in your hand", "Picture a guest opening an event invitation on the way to the venue. They switch apps to check a message, lose the connection and come back. I’d test whether they can still find the address and whether tapping Join twice creates two bookings."],
      ["What to share with the web", "Validation and API types are good candidates. Navigation, the keyboard and permission prompts deserve a separate pass on each platform. A hosted screen can suit frequently edited content if the connection, accessibility and store requirements allow it."],
      ["Planning a release", "I can scope one flow on real devices, document the supported versions and prepare a regression checklist for your team. On Let’s Hang I used hosted web views alongside React Native to reduce how often we needed store releases."],
    ],
    brief: "Tell me which phones you support, whether the app is already in stores and which flow you want to release next.",
    related: ["lets-hang", "measure-load-time", "firebase"],
  },
  {
    section: "services", slug: "firebase", title: "Firebase development for web and mobile",
    description: "I build Firestore data models and Cloud Functions for apps that share live data, from multiplayer rooms to store dashboards.",
    parts: [
      ["Who gets to change the score?", "In a game room, everyone needs to see the leaderboard. Letting every player write the total would make it very easy to win. I’d separate the action a player submits from the score the backend accepts. Cartographia, my geography game, uses Firebase for live rooms."],
      ["Design around the reads", "For a shop, the inventory list needs a page of summaries while a buyer needs details for one item. I’ll map the queries, indexes and permissions for each screen, then check what happens to active listeners when the user leaves."],
      ["Testing the boundaries", "A useful handover includes examples of requests that must fail. Can one customer read another order? Can a signed-out visitor edit a price? I can set up emulator tests for those cases and review how a retried function affects stored data."],
    ],
    brief: "Share a sketch of the user roles, an anonymized document and the screen that reads or writes it. Keep credentials private.",
    related: ["qualix", "react-native", "catalog-imports"],
  },
  {
    section: "services", slug: "stripe-integration", title: "Stripe integration for web apps",
    description: "I connect Stripe payments to the feature a customer buys. We’ll plan checkout, access, refunds and what your support team sees.",
    parts: [
      ["What does a payment unlock?", "A ticket reserves a place. A subscription gives access for a period. A download might be a one-time purchase. Before choosing a checkout flow, we’ll write down when access starts, when it ends and who can reverse it."],
      ["The customer closed the tab", "The browser may never reach your thank-you page. I can connect verified payment events to an order record so the backend can finish the job. A retry should leave the customer with the same purchase, even if the event arrives twice."],
      ["A rehearsal before launch", "I’d run successful, declined and delayed payments in a test environment, then walk through a refund with whoever handles support. On Let’s Hang I built paid features with Stripe. Each found customers within a week of release."],
    ],
    brief: "Describe what you sell, where your business is based, the currencies you need and whether customers pay once or renew.",
    related: ["stripe-checkout-tests", "lets-hang", "mvp-development"],
  },
  {
    section: "services", slug: "mvp-development", title: "MVP development for startup founders",
    description: "I help founders turn one uncertain product decision into a working web or mobile app that early customers can actually try.",
    parts: [
      ["Choose a question someone can answer by doing", "Suppose you want to know whether hosts will pay to run a second event. A sign-up page can tell you who is curious. To answer the harder question, a host needs to create an event, invite people and come back to book another."],
      ["What I’d leave manual", "For that first group, you could approve hosts by email and send a weekly report yourself. I’d spend the build time on a reusable event form, a shareable invitation and a reliable record of payment. If nobody returns, you’ve learned something before funding a reporting suite."],
      ["How we work across time zones", "We’ll agree on a short list of actions that count as done and a second list of things we’re leaving out. I share a preview early and update you weekly. I usually give a freelance project 8 to 12 hours a week, so we’ll check the scope against your launch date first."],
    ],
    brief: "Tell me who your first five users might be, what they do today and the decision you want to make after the pilot.",
    related: ["stripe-integration", "react", "lets-hang"],
  },
  {
    section: "services", slug: "custom-ecommerce", title: "Custom e-commerce development",
    description: "I build online stores for teams with complex catalogs, product builders or stock workflows that a standard theme can’t handle.",
    parts: [
      ["Show me the spreadsheet", "A store can look lovely and still take all Monday to update. I start with the file your supplier sends and the steps between receiving it and showing a buyer the right price. For Qualix I built bulk catalog uploads and a dashboard for inventory, listings and sales."],
      ["Keep what already works", "If Shopify handles orders well and the constraint is a custom product selector, a headless storefront can keep that back office intact. If a theme already supports the buying journey, I’d keep the theme."],
      ["Try to break one order", "We’ll follow one item from import through checkout. Then we’ll try an invalid SKU, a price change and two customers after the last unit. Those cases tell us where staff need an explanation, a correction tool or a way to contact the buyer."],
    ],
    brief: "Send a sample catalog with sensitive fields removed, the platform you use today and one order that is awkward to process.",
    related: ["shopify", "qualix", "catalog-imports", "nextjs"],
  },
  {
    section: "services", slug: "shopify", title: "Custom Shopify website development",
    description: "I build custom Shopify storefronts with Next.js for businesses selling worldwide. Give shoppers a better way to choose while your team keeps Shopify.",
    parts: [
      ["What stays in Shopify?", "Your team still adds products, changes prices and manages inventory in Shopify. I build the pages customers see in Next.js and connect them to your catalog through Shopify’s Storefront API. Shoppers pick a variant, add it to their cart and pay through Shopify Checkout. That’s what I mean by a headless Shopify storefront."],
      ["Selling across borders", "A shopper in Toronto might measure a room in feet. Someone in Paris may have a tape measure marked in centimetres. Both want to know what will arrive, how much it costs and whether you ship to them. We’ll pick your priority markets and check the units, currency, delivery information and checkout for each one."],
      ["Is a redesign worth it?", "Show me the question your customers keep asking before they order. If a clearer size chart in your theme would answer it, I’d start there. A custom storefront makes more sense when the answer changes which products a shopper should see next. It also means maintaining a separate website, so we’ll check how your reviews, search and other Shopify apps would work before you commit."],
      ["How we’ll test the idea", "I’ll start with one collection and a working preview you can share with your team across time zones. We’ll try a sold-out option, change a selection in the cart and follow a test order through checkout. For an existing shop, we’ll also map old product links and check that your team can still publish changes without me."],
    ],
    brief: "Send your store link, the countries you sell to and one question customers often ask. If you’re opening a new shop, a sample product and your target launch date are enough.",
    related: ["custom-ecommerce", "nextjs", "qualix"],
  },
  {
    section: "case-studies", slug: "lets-hang", title: "Let’s Hang, from 5–6 seconds to under 2",
    description: "How I worked on load time, event creation and mobile releases for a US team building a live events app in React, React Native and Firebase.",
    parts: [
      ["One event, two audiences", "Guests open Let’s Hang to take part in an event. Hosts have to get that event into the app first. The product runs 10 to 15 events a week with 100 to 150 guests each. A delay on the host side affects how often the team can put something new on the calendar."],
      ["My role at Vyral", "I joined remotely on contract in August 2024 and was promoted to team lead within a year. I lead six engineers on a team of 14. My responsibilities span frontend architecture and code review across web and mobile, with GitHub Actions for delivery, Jest for testing and Storybook for the mobile app."],
      ["Two different waits", "I led a redesign of the app architecture that brought load time down from 5–6 seconds to under 2. Event creation had a separate bottleneck. I traced the slowdown and added request batching and caching. Batching lets the app group work together, while caching lets it reuse a result it already has."],
      ["What changed for hosts", "The creation rate went from two or three events a week to one or two a day. That figure describes how often events were created. The weekly event count above describes how many events run."],
      ["Getting features onto phones", "I hosted web views inside the mobile app so changes to those screens could reach users on the web release cycle. App store releases went from about twice a month to once a quarter. I also built paid features with Stripe, each of which gained customers within its first week."],
    ],
    related: ["react-native", "stripe-integration", "measure-load-time"],
  },
  {
    section: "case-studies", slug: "qualix", title: "Qualix IT Solutions, behind the storefront",
    description: "A custom PC builder, a hardware catalog and one dashboard for the people running the shop. I designed and built the storefront, admin tools and backend.",
    parts: [
      ["The work after opening day", "A buyer wants to put together a PC or find an accessory. The person running the store has a different job. They have to keep a changing catalog up to date, manage stock and see what sold. I worked directly with the client to agree on the scope of both sides of the shop."],
      ["From a sheet to a catalog", "Adding products one at a time means repeating the same steps for every item in a new batch of hardware. I built a spreadsheet upload so the client can add products in bulk. The shop has no fixed product cap in the interface, so the client can expand the range without asking me to add more slots."],
      ["What the shop owner controls", "The admin dashboard brings sales, inventory and listings together. A new batch can go in through the spreadsheet, then the owner can manage individual listings and stock from the same dashboard. That puts routine catalog work in the client’s hands."],
      ["What I built it with", "I used Next.js 14, TypeScript, React Query and Tailwind CSS for the web interface, with Firestore and Firebase Cloud Functions behind it. Razorpay handles payments. The most useful outcome for this client is operational independence. The shop team can run the day-to-day work themselves."],
    ],
    related: ["custom-ecommerce", "firebase", "catalog-imports"],
  },
  {
    section: "blog", slug: "measure-load-time", title: "How to measure React app load time",
    description: "A dashboard can look ready while its filters still ignore clicks. Here’s a small experiment for measuring when a screen becomes useful.",
    parts: [
      ["Pick a finish line", "Imagine an events dashboard that shows a header, a spinner and finally a list. Define ready as the first page of events being visible with the filter enabled. An empty account needs a finish line too. Its create button should work."],
      ["Give each step a name", "For an in-app transition, call performance.mark('events:start') in the navigation handler. Mark 'events:data' after parsing the response. In an effect after the list commits with controls enabled, mark 'events:ready'. Call performance.measure('open events', 'events:start', 'events:ready') and inspect the result in the browser’s Performance panel."],
      ["Look at the gap", "In a hypothetical trace with data at 400 ms and readiness at 1,800 ms, there are 1,400 ms left to investigate. Check the main thread for expensive sorting or rendering and look for a second request started by a child component. A commit mark alone can’t tell you when the pixels appeared. Compare it with the trace screenshots."],
      ["Repeat before deciding", "Run the same account, device and network profile several times. Keep cold loads separate from repeat visits. Record failed attempts too. After changing one thing, repeat the run and try the filter yourself. A faster spinner can make a recording look better without saving a host any time."],
    ],
    reference: ["MDN guide to performance.measure()", "https://developer.mozilla.org/en-US/docs/Web/API/Performance/measure"],
    related: ["lets-hang", "react"],
  },
  {
    section: "blog", slug: "stripe-checkout-tests", title: "Four Stripe Checkout tests before launch",
    description: "Use a test purchase to check what your app does when a customer leaves, a payment is delayed or a webhook arrives twice.",
    parts: [
      ["1. Close the tab after paying", "Use a test environment and a disposable account. Block the return page in your test browser while allowing the payment to finish. Open the account in another tab. A completed payment should still produce one order and the expected access. If it doesn’t, look for fulfillment code that only runs on the return page."],
      ["2. Deliver the event twice", "Resend the same successful event in the test environment. Compare the order count, entitlement and email log before and after. A useful safeguard is a unique fulfillment record keyed to the purchase. Two workers can both pass a simple ‘does it exist?’ check before either writes, so test concurrent deliveries too."],
      ["3. Leave payment pending", "For a delayed method, finish checkout while payment is still pending. Check that the customer sees a useful status and can return later. Exercise both final outcomes. A failed payment should leave a retry path, and a successful one should deliver exactly once."],
      ["4. Refund the purchase", "Agree on the access policy first. A refunded event ticket might free a seat, while a partial refund might leave the booking intact. Run both examples and compare the buyer’s view with the support view. Give support a purchase reference they can search for without asking for payment details."],
    ],
    reference: ["Stripe Checkout fulfillment guide", "https://docs.stripe.com/checkout/fulfillment"],
    related: ["stripe-integration", "mvp-development"],
  },
  {
    section: "blog", slug: "catalog-imports", title: "How to test a spreadsheet catalog import",
    description: "Before uploading a supplier’s full price list, try five rows. They can reveal duplicates, lost leading zeroes and accidental stock changes.",
    parts: [
      ["Build a tiny supplier file", "Start with an existing SKU 0012, a new SKU 0013, a second 0013 with a different price, an item with blank stock and an item with zero stock. Keep the SKU column as text. Once the spreadsheet drops leading zeroes, the importer may have no way to recover them."],
      ["Predict the preview", "Write the expected result before importing. For a partial update, 0012 should match the existing item, both copies of 0013 should be flagged for review, blank stock should preserve the current count and zero should mark an item out of stock. A full replacement feed might need different rules. Agree on that distinction with the shop owner."],
      ["Run the corrected file twice", "Fix the duplicate and import into a test catalog. Save the counts of created, updated and rejected rows. Repeat the import with the same file. If the second pass creates new products, inspect how supplier identifiers map to your internal records."],
      ["Try an interrupted upload", "Stop a large test import midway, then check whether staff can tell which rows were applied. A report with row numbers, item codes and specific errors gives them a way to recover. Finally, open the storefront and check that unavailable stock can’t be purchased."],
    ],
    related: ["qualix", "custom-ecommerce"],
  },
];

export const pages = (Object.keys(sections) as Section[]).flatMap(section => {
  const [title, description] = sections[section];
  const make = (label: string, summary: string, entry?: Entry) => ({
    section, entry, label, description: summary,
    path: "/" + section + (entry ? "/" + entry.slug : ""),
    title: label + " | " + SITE.name,
    image: PAGES.resume.image,
    type: entry && section !== "services" ? "article" as const : "website" as const,
  });
  return [make(title, description), ...entries.filter(e => e.section === section).map(e => make(e.title, e.description, e))];
});
export type LibraryPage = typeof pages[number];
