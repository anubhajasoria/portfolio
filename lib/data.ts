// ============================================================================
//  SITE CONTENT — edit everything here. All copy and links for both views
//  (the Resume page and the haveli) live in this one file.
// ============================================================================

import { CARD_ART as EAT_CARD_ART, WHERE_LOCALS_EAT } from "./guides/where-locals-eat";
import { CARD_ART as SIGHTS_CARD_ART, FAMOUS_SIGHTS } from "./guides/famous-sights";

export const SITE = {
  name: "Anubha Jasoria",
  role: "Full Stack Developer",
  // Canonical production URL — used for SEO (canonical, Open Graph, sitemap, JSON-LD).
  url: "https://anubhajasoria.com",
  email: "anubhajasoria@gmail.com",
  location: "India",
  linkedin: "https://www.linkedin.com/in/anubha-jasoria/",
  github: "https://github.com/anubhajasoria",
  resumeUrl: "/Anubha-Jasoria-Resume.pdf",
};

const mailto = (subject: string, body: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const TRIP_MAILTO = mailto("Custom Jaipur itinerary request", `Hi Anubha,

I’m coming to Jaipur and would love your help planning my trip.

When I’m visiting:
Who’s coming with me:
What I’d love to do (and what I’d happily skip):

My name:`);
export const PROJECT_MAILTO = mailto("A project for you", "What do you need built?\n\n\nWhen do you need it?\n\n\nA link to your current site, if you have one:\n\n\nOptional budget range and currency:\n\n\nYour name and time zone:\n");
export const ROLE_MAILTO = mailto("A role for you", "The role and the company:\n\n\nFull time, part time or contract:\n\n\nHiring locations and required time zone overlap:\n\n\nA link to the job description, if there is one:\n");

// The pages search engines and link previews see. Shown in the browser tab and in
// previews, never on the page itself. The head tags, the sitemap, the structured data,
// the tab text the haveli sets when you climb to the terrace, and llms.txt all read
// from here. image is the link-preview picture (1200 by 630): the résumé uses og.png, and
// the haveli, My Jaipur and each guide have their own card. A guide is an article (type), not a website page.
export const PAGES = {
  resume: {
    path: "/resume",
    title: `${SITE.name} | Full Stack Developer Resume`,
    ogTitle: `${SITE.name} — ${SITE.role} Resume`,
    description:
      "I build React, Next.js and React Native apps for teams across time zones. Based in Jaipur, India, and open to freelance projects and remote roles worldwide.",
    image: { url: "/og.png", alt: `${SITE.name} — ${SITE.role} portfolio` },
  },
  home: {
    path: "/",
    title: `${SITE.name} | Remote Full Stack React & React Native Developer`,
    ogTitle: "Anubha Jasoria | Walk through my Jaipur haveli",
    description:
      "Explore my React, Next.js and React Native projects on a walking tour of my Jaipur haveli. I’m open to freelance work and remote developer roles worldwide.",
    image: { url: "/og-haveli.png", alt: "The front door of a haveli with the name Anubha Jasoria beside it." },
  },
  jaipur: {
    path: "/jaipur",
    title: "Custom Jaipur Itinerary Planning by a Local | Anubha Jasoria",
    description:
      "I live in Jaipur and plan each trip from scratch. Explore my free map, then email me about your interests, dates and budget for a custom Jaipur itinerary.",
    image: { url: "/og-jaipur.png", alt: "An illustrated map of Jaipur with the title My Jaipur." },
  },
  eat: {
    path: "/jaipur/where-locals-eat",
    title: "Where a local eats in Jaipur: 6 places and what to order",
    description:
      "Six places a Jaipur resident keeps going back to, her exact order at each, and four famous spots she skips. Written for first time visitors.",
    image: { url: "/og-guide-eat.png", alt: "The title Where a local eats in Jaipur beside a drawing of a thali" },
    type: "article",
  },
  sights: {
    path: "/jaipur/famous-sights-worth-it",
    title: "Is it worth it? Jaipur's famous sights, sorted by a local",
    ogTitle: "Jaipur's famous sights, sorted by a local",
    description:
      "A Jaipur resident's honest verdict on Amber Fort, Jaigarh, Jantar Mantar, Hawa Mahal, Jal Mahal, Patrika Gate and the bazaars: what to see and what to skip.",
    image: { url: "/og-guide-sights.png", alt: "The title Jaipur's famous sights, sorted by a local, beside a drawing of a fort" },
    type: "article",
  },
  hire: {
    path: "/hire",
    title: "Hire a remote full stack developer | Anubha Jasoria",
    ogTitle: "Work with Anubha Jasoria",
    description:
      "Hire Anubha for a startup MVP, a custom store or a remote engineering role. See project examples, weekly availability and call times in your time zone.",
    image: { url: "/og.png", alt: `${SITE.name} — ${SITE.role} portfolio` }, // the shared card, until /hire has one of its own
  },
} as const;

// The shelf "Read before you come" on My Jaipur: one card per guide that is live, in shelf order. Each guide's
// page is /jaipur/<slug>. Add a guide here only once its page exists: the shelf has no "coming soon" cards.
export const GUIDES = [
  { slug: WHERE_LOCALS_EAT.slug, title: WHERE_LOCALS_EAT.title, line: "Six places, what I order, and four famous ones I skip.", art: EAT_CARD_ART },
  { slug: FAMOUS_SIGHTS.slug, title: "Jaipur's famous sights, sorted", line: "Three worth a morning, one from the car, one I have never entered.", art: SIGHTS_CARD_ART },
] as const;

// The ten skills named in the structured data (lib/seo.ts), the ones the jobs and projects below
// lean on most. Each is in SKILLS below or, for Next.js, in the Resume page's projects.
export const KNOWS_ABOUT = ["React", "React Native", "TypeScript", "JavaScript", "Next.js", "Firebase", "Node.js", "Tailwind CSS", "React Query", "Stripe"];

// Experience, newest first. Titles, dates, places and points are copied from the PDF
// résumé (public/Anubha-Jasoria-Resume.pdf): the Resume page lists them as they are there.
// desc is the one-paragraph version on the haveli's role cards. plate is the short
// company name on the brass plate under each frame on the haveli's picture wall.
export const PROGRAMS = [
  {
    name: "Team Lead and Full Stack Developer", org: "Vyral LLC (Contract)", place: "Remote (USA)", when: "Aug 2024 to Present", plate: "Vyral",
    points: [
      "Promoted to team lead within a year. Lead 6 engineers on a 14 person team building Let's Hang, a live events app in React.js, React Native and Firebase. The app runs 10 to 15 events a week with 100 to 150 guests per event.",
      "Led performance optimization by redesigning the app architecture, which cut load time from 5 to 6 seconds to under 2.",
      "Hosted web views inside the mobile app, so new features reach users as fast as the web app. App store releases dropped from about twice a month to once a quarter.",
      "Found the cause of slow event creation, added request batching and caching, and lifted event creation from 2 to 3 per week to 1 to 2 per day.",
      "Built paid features with Stripe. Each one gained customers within a week of release.",
      "Own frontend architecture and code review across web and mobile. Run CI/CD through GitHub Actions in a Jest tested codebase, with Storybook for the mobile app, and work in Agile sprints.",
    ],
    desc: "Promoted to team lead within a year; lead 6 engineers on a 14-person team building “Let’s Hang”, an events app in React, React Native & Firebase. Sped up event creation with request batching and caching — events grew from 2–3 a week to 1–2 a day.",
  },
  {
    name: "Frontend Developer to Team Lead", org: "Quantum Dynamics Corp", place: "Remote (France)", when: "Feb 2023 to May 2024", plate: "Quantum Dynamics",
    points: [
      "Promoted to team lead within 6 months and managed an 8 to 10 person cross functional team.",
      "Built Tirpost and Bansira, payments and banking products, across web and mobile in React.js and React Native.",
    ],
    desc: "Promoted to team lead within 6 months; managed an 8–10 person team building Tirpost and Bansira (payments & banking, web + mobile) in React & React Native.",
  },
  {
    name: "Frontend Developer", org: "Innovana Thinklabs", place: "Jaipur, India", when: "Feb 2022 to Feb 2023", plate: "Innovana Thinklabs",
    points: [
      "Worked as the sole frontend developer on a 6 person team.",
      "Built the UI and API integrations for \"Anytime Earn\" and \"Pixie Job\" across web and mobile in React.js and React Native.",
    ],
    desc: "Sole frontend developer on a 6-person team; built the UI and API integrations for “Anytime Earn” and “Pixie Job” across web and mobile in React & React Native.",
  },
  {
    name: "Coding Instructor", org: "Cuemath", place: "Remote (Global)", when: "Feb 2021 to Feb 2022", plate: "Cuemath",
    points: [
      "Pivoted from operations into engineering: taught JavaScript and Python to international students while retraining in frontend development.",
      "Ranked in the top 10% of teachers across Cuemath's workforce.",
    ],
    desc: "The deliberate pivot from operations into engineering: taught JavaScript and Python to international students through COVID while retraining in frontend development; rated in the top 10% of teachers across Cuemath’s workforce.",
  },
  {
    name: "Operations Executive", org: "Infosys", place: "Pune, India", when: "Jan 2018 to Jun 2019", plate: "Infosys",
    points: ["Wrote Python automation scripts with the QA team to support quality assurance testing."],
    desc: "Wrote Python automation scripts with the QA team for quality-assurance testing.",
  },
] as const;

// Selected Work — full project list. The haveli builds one door per project, in
// this order, and its room line reads "category. status." — so keep both in that
// shape. `role`, `stack` and `result` are the facts under each project, in the
// haveli's rooms and on the Resume page. Each one shows only when it has a value.
export type Project = {
  name: string;
  category: string;
  status: string;
  desc: string;
  url: string;
  repo: string;
  role?: string;
  stack?: string;
  result?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Let's Hang",
    category: "Events app, web and mobile",
    status: "Live",
    desc: "A social events app for web and mobile.",
    url: "https://letshang.co/",
    repo: "",
    role: "Team lead and full stack developer, leading 6 engineers",
    stack: "React, React Native, Firebase",
    result: "Events grew from 2 or 3 a week to 1 or 2 a day",
  },
  {
    name: "Qualix IT Solutions",
    category: "E-commerce, web",
    status: "In progress",
    desc: "A full online store for computer hardware and accessories, built for a client.",
    url: "https://qit-be--qualixit-website.asia-east1.hosted.app/",
    repo: "",
    role: "Freelance developer for the client. I designed and built the storefront, the admin dashboard and the backend",
    stack: "Next.js 14, React Query and Tailwind CSS, with Firebase Cloud Functions, Firestore and Razorpay payments",
    result: "The client runs the whole shop without a developer. One dashboard handles sales, inventory and listings, the catalog uploads in bulk from a spreadsheet, and there is no limit on products",
  },
  {
    name: "Bollywood Mehfil",
    category: "Game, web",
    status: "Live",
    desc: "A new take on antakshari that I built to play with my family every day. It brings two generations to one table.",
    url: "https://bollywood-mehfil.vercel.app/",
    repo: "https://github.com/anubhajasoria/bollywood-mehfil",
    role: "Designed and built it alone",
    stack: "React 19, TypeScript, Vite and Tailwind CSS, hosted on Vercel",
    result: "348 prompt cards across 12 categories and 21 artists, from 70s legends to today's stars. For 2 to 8 players",
  },
  {
    name: "Cartographia",
    category: "Game",
    status: "In progress",
    desc: "Can you name every country on Earth? Type country names and watch the world map fill in. The idea came from an episode of Friends, and I set myself the challenge of building it.",
    url: "",
    repo: "https://github.com/anubhajasoria/cartographia",
    role: "Designed and built it alone",
    stack: "React 19, D3 and Tailwind CSS, with Firebase for live rooms",
    result: "Friends join a room with a code and race in real time with live scores. It has hints, difficulty levels, a leaderboard, and a challenge mode that ends the round when you switch tabs",
  },
  {
    name: "Match & Set",
    category: "Game, web",
    status: "In progress",
    desc: "A five in a row card and board game for the browser. My siblings and cousins all live in different cities, and I am building it so we can play our favourite game together.",
    url: "",
    repo: "https://github.com/anubhajasoria/match-and-set",
    role: "Designed and built it alone",
    stack: "React 18, TypeScript and Vite, with the rules engine tested in Vitest",
    result: "Playable today against a computer opponent. The rules live apart from the screen, so online play for the family is the next step",
  },
];

// Tech stack, as the PDF résumé (public/Anubha-Jasoria-Resume.pdf) groups and words it.
// The Resume page lists it; app/layout.tsx also puts every item in the search-engine summary.
export const SKILLS = [
  { group: "Frontend", items: ["React.js (React)", "React Native", "TypeScript", "JavaScript (ES6+)", "HTML", "CSS", "Tailwind CSS", "NativeWind", "Expo", "Framer Motion"] },
  { group: "State and data", items: ["Redux Toolkit", "Zustand", "React Query", "REST", "GraphQL"] },
  { group: "Backend and payments", items: ["Node.js", "Firebase", "Cloud Functions", "Stripe", "Razorpay", "Python"] },
  { group: "Quality and delivery", items: ["Jest", "Vitest", "Storybook", "GitHub Actions", "CI/CD", "Expo EAS", "Sentry", "Turborepo", "Git", "Agile", "Performance optimization"] },
] as const;

// Education, copied from the PDF résumé (public/Anubha-Jasoria-Resume.pdf).
export const EDUCATION = [
  { when: "Jan 2020 to Dec 2023", name: "Postgraduate Diploma in Management (MBA equivalent)", school: "Symbiosis Centre for Distance Learning, Pune" },
  { when: "Jun 2014 to Jul 2017", name: "Bachelor of Computer Applications (BCA)", school: "St. Xavier's College, Jaipur" },
] as const;

// Copy that only the Resume page (/resume) shows, copied from the PDF résumé.
// Projects are the PDF's "Selected projects", in its order, with the link the PDF shows.
export const RESUME = {
  title: "Remote full stack developer · React, Next.js and React Native",
  summary:
    "Frontend and full stack engineer with 4+ years building React.js (React), React Native and TypeScript apps for teams in the US, Europe and India. Lead 6 engineers on a live events app that runs 10 to 15 events a week with 100 to 150 guests each. Cut load time from 5 to 6 seconds to under 2 and shipped paid features that found customers in their first week. Pair engineering with a management degree, so product decisions stay tied to business results.",
  // The gap between Infosys and Cuemath. Only the Resume page shows it, just above the role
  // named in before; it is not in PROGRAMS, so it hangs no frame on the haveli's wall.
  careerBreak: { name: "Career break and PGDM enrollment", when: "Jun 2019 to Jan 2021", before: "Infosys" },
  projects: [
    { name: "Qualix IT Solutions", line: "Custom PC builder and IT solutions storefront for a client. Worked with the client directly to agree scope, then built and shipped it.", stack: "Next.js, React, TypeScript, Firebase, Razorpay.", link: "" },
    { name: "Cartographia", line: "Map based geography game with live multiplayer, drawn with D3.", stack: "React, D3, Firebase, Tailwind.", link: "https://github.com/anubhajasoria/cartographia" },
    { name: "Match & Set", line: "Original five in a row card and board game, built for future online multiplayer.", stack: "React, TypeScript, Vite, Vitest.", link: "https://github.com/anubhajasoria/match-and-set" },
  ],
} as const;

// My Jaipur: the places on the terrace map, in the order the map numbers them. The haveli
// shows kind, name and line in the map's title plate; the /jaipur page's search summary lists
// the same words. node is where the marker sits on the map and art is its little picture,
// both drawn in components/haveli/haveli-script.ts. type is the schema.org kind of place the
// structured data gives it (lib/seo.ts), picked from kind: Temple wins over hike, and the two
// "Where I studied" places go by their names. Lake, street food and wildlife are TouristAttraction.
// guide is the place's section in the food guide (lib/guides/where-locals-eat.ts): the plate then ends its line
// with a link, "What I order here", to that section.
export const JAIPUR_PLACES = [
  { name: "Sagar", type: "TouristAttraction", kind: "Lake, north east", node: "sagar", art: "sagar", line: "A serene lake behind Amber Fort. People often miss it." },
  { name: "Garh Ganesh Temple", type: "HinduTemple", kind: "Temple and hike, north", node: "garh", art: "garh", line: "A morning hike, with a panoramic view of Jaipur at the top." },
  { name: "Maheshwari Girls Public School", type: "School", kind: "Where I studied, north west", node: "school", art: "school", line: "I spent 11 years here. It introduced me to my creative side." },
  { name: "Govind Dev Ji", type: "HinduTemple", kind: "Temple, old city", node: "govind", art: "govind", line: "People say Jaipur runs on Thakur ji's blessing. The chants mesmerise everyone, and you meet the most devoted people here." },
  { name: "The Johri", type: "Restaurant", kind: "Restaurant, old city", node: "johri", art: "johri", line: "The hotel it sits in holds a Michelin Key. Dinner here gives you a hint why.", guide: "the-johri" },
  { name: "Native Cocktail Room", type: "BarOrPub", kind: "Cocktail bar", node: "native", art: "native", line: "The best cocktails in the city, and the best place for a date night.", guide: "native-cocktail-room" },
  { name: "St. Xavier's College", type: "CollegeOrUniversity", kind: "Where I studied", node: "xav", art: "xavier", line: "It kickstarted my career. I found my best people here, including my husband." },
  { name: "Meraaki Kitchen", type: "Restaurant", kind: "Restaurant, west", node: "meraaki", art: "meraaki", line: "My go to place for family dinners, and the best vegetarian restaurant in Jaipur.", guide: "meraaki-kitchen" },
  { name: "Half Light Coffee Roasters", type: "CafeOrCoffeeShop", kind: "Coffee", node: "half", art: "coffee", line: "I come for the smell of freshly roasted coffee, and I stay for the vibe.", guide: "half-light-coffee-roasters" },
  { name: "Natural's Ice Cream", type: "IceCreamShop", kind: "Ice cream, south west", node: "nat", art: "ice", line: "Nothing beats this ice cream. It is light, and one scoop is never enough for me.", guide: "naturals-ice-cream" },
  { name: "Central Park", type: "Park", kind: "Park", node: "cpark", art: "park", line: "Joggers, walkers, laughing clubs, golfers, picnics and a book club. It has it all, to the sound of birds." },
  { name: "Raja Park", type: "TouristAttraction", kind: "Street food, south east", node: "raja", art: "raja", line: "A street food haul. Every cuisine has a spot here.", guide: "raja-park" },
  { name: "Jhalana Leopard Safari", type: "TouristAttraction", kind: "Wildlife, south east", node: "jhalana", art: "jhalana", line: "Jaipur has leopards for neighbours. Go at dawn, before the city wakes up, and say hello." },
] as const;
