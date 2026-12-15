// ============================================================================
//  SITE CONTENT — edit everything here. All copy, links, and imagery for the
//  portfolio live in this one file. Placeholder values are marked TODO.
// ============================================================================

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function statusClass(status: string) {
  const s = status.toLowerCase();
  if (s.includes("progress") || s.includes("wip")) return "wip";
  if (s.includes("not live") || s.includes("soon")) return "soon";
  return "live";
}

export const SITE = {
  name: "Anubha Jasoria",
  wordmark: "Anubha Jasoria", // shown in the header / loader / footer
  role: "Full Stack Developer",
  // Canonical production URL — used for SEO (canonical, Open Graph, sitemap, JSON-LD).
  url: "https://anubhajasoria.com",
  email: "anubhajasoria@gmail.com",
  location: "India · Remote",
  linkedin: "https://www.linkedin.com/in/anubha-jasoria/",
  github: "https://github.com/anubhajasoria",
  resumeUrl: "/Anubha-Jasoria-Resume.pdf",

  // SEO copy — shown to search engines and link previews, not on the page.
  seoDescription:
    "Anubha Jasoria is a full stack developer with 4+ years of experience building production web and mobile apps with React, React Native, Next.js, TypeScript and Firebase. Open to freelance projects and full-time roles.",
  seoKeywords: [
    "Anubha Jasoria",
    "full stack developer",
    "freelance web developer India",
    "React developer",
    "React Native developer",
    "Next.js developer",
    "TypeScript",
    "Firebase",
    "frontend developer portfolio",
  ],

  // Big hero headline — revealed word by word.
  heroTitle: "Full Stack Developer",
  // Two stacked lines under the hero.
  taglineLines: ["Build and", "Deploy"],
  // One proof line under the hero title.
  heroProof: "I lead 6 engineers building Let’s Hang, an events app where events grew from 2 or 3 a week to 1 or 2 a day.",
};

// Shared imagery used outside the project cards.
export const IMG = {
  hero: "/images/hero.jpg",
  aboutIcon: "/images/portrait.jpg",
  portrait: "/images/portrait.jpg",
};

// Hero "featured work" mini-carousel (3 highlights from PROJECTS below).
export const COLLECTIONS = [
  { img: "/images/qualixit.jpg", brand: "E-commerce · Web", title: "Qualix IT Solutions", cta: "In progress", href: "#work", alt: "Qualix IT Solutions custom PC builder website" },
  { img: "/images/match-and-set.jpg", brand: "Game · Web", title: "Match & Set", cta: "In progress", href: "#work", alt: "Match & Set card-and-board game" },
  { img: "/images/bollywood-mehfil.jpg", brand: "Game · Web", title: "Bollywood Mehfil", cta: "View project", href: "#work", alt: "Bollywood Mehfil musical card game" },
] as const;

// Hero glass stat card.
export const MEMBERSHIP = {
  value: "4+",
  caption: "Years shipping web & mobile",
  img: IMG.portrait,
  alt: "Anubha Jasoria",
  dots: ["#5790e6", "#c2e029", "#0b6e97", "#ffffff"],
};

// About section — a personality-forward "about me" built to convert both
// freelance clients and employers. `statement` reveals line by line; `traits`
// animate in as spring cards; `marquee` scrolls as a keyword strip.
export const ABOUT = {
  eyebrow: "About me",
  statement: ["Obsessive about craft.", "Honest about the work."],
  lead:
    "I'm Anubha Jasoria — a full-stack developer with 4+ years shipping production web and mobile apps in React, React Native, Next.js and Firebase, for teams in the US, Europe and India. I take an idea from blank canvas to a live, polished product, sweat the details most people skip, and I'll always tell you the truth about what your project actually needs.",
  traits: [
    {
      idx: "01",
      title: "Relentless finisher",
      body:
        "I don't clock out on a half-done idea. I stay with a problem until it genuinely works — and if it ships, it ships polished.",
    },
    {
      idx: "02",
      title: "Creative mind",
      body:
        "Give me a blank canvas and real constraints, and I'll find the idea that makes the product feel effortless to use.",
    },
    {
      idx: "03",
      title: "A designer's eye",
      body:
        "I clock what works and what doesn't at a glance. Off spacing, a wrong palette, a janky transition — I catch it instantly, so it never reaches you.",
    },
    {
      idx: "04",
      title: "Always learning",
      body:
        "New stack, new domain, new tool — I ramp up fast and enjoy it. Whatever your project needs, I'll pick it up and run.",
    },
    {
      idx: "05",
      title: "Honest, always",
      body:
        "I'll tell you what I do well, where I'd bring in help, and what's realistic in your timeline. No overpromising, no surprises.",
    },
    {
      idx: "06",
      title: "End-to-end",
      body:
        "Design to production code — wireframe to a live, responsive, accessible product with no handoff gap in the middle.",
    },
  ],
  // Featured differentiator band — the "why hire a developer, not just a prompt".
  edge: {
    label: "The difference",
    title: "I build with AI — and I know why it works",
    body:
      "Anyone can prompt an app into existence. Keeping it fast, secure, and scalable is the hard part. I use AI to move quickly, then bring the engineering judgment that turns a slick demo into something built to hold up once real users show up.",
  },
  marquee: [
    "Ships fast",
    "Creative",
    "Detail-obsessed",
    "Fast learner",
    "Honest",
    "End-to-end",
    "Pixel-perfect",
    "AI + engineering",
    "Reliable",
  ],
  ctaText: "Open to freelance projects & full-time roles",
  ctaHref: "mailto:anubhajasoria@gmail.com",
  ctaLabel: "Let's talk",
} as const;

// Experience — numbered rows (résumé work history).
// plate and fact are the brass plate under each frame on the haveli's picture wall: a short company name and one real fact from that job.
export const PROGRAMS = [
  { idx: "01", name: "Team Lead · Full Stack Developer", company: "Vyral LLC (USA · Remote)", when: "Aug 2024–Present", desc: "Promoted to team lead within a year; lead 6 engineers on a 14-person team building “Let’s Hang”, an events app in React, React Native & Firebase. Sped up event creation with request batching and caching — events grew from 2–3 a week to 1–2 a day.", href: "#experience", plate: "Vyral", fact: "2 a week to 2 a day" },
  { idx: "02", name: "Frontend Developer → Team Lead", company: "Quantum Dynamics Corp (France · Remote)", when: "Feb 2023–May 2024", desc: "Promoted to team lead within 6 months; managed an 8–10 person team building Tirpost and Bansira (payments & banking, web + mobile) in React & React Native.", href: "#experience", plate: "Quantum Dynamics", fact: "Team lead in 6 months" },
  { idx: "03", name: "Frontend Developer", company: "Innovana Thinklabs (Jaipur, Rajasthan, India)", when: "Feb 2022–Feb 2023", desc: "Sole frontend developer on a 6-person team; built the UI and API integrations for “Anytime Earn” and “Pixie Job” across web and mobile in React & React Native.", href: "#experience", plate: "Innovana Thinklabs", fact: "Sole frontend dev, team of 6" },
  { idx: "04", name: "Coding Instructor", company: "Cuemath (Global · Remote)", when: "Feb 2021–Feb 2022", desc: "The deliberate pivot from operations into engineering: taught JavaScript and Python to international students through COVID while retraining in frontend development; rated in the top 10% of teachers across Cuemath’s workforce.", href: "#experience", plate: "Cuemath", fact: "Top 10% of teachers" },
  { idx: "05", name: "Operations Executive", company: "Infosys (Pune)", when: "Jan 2018–Jun 2019", desc: "Wrote Python automation scripts with the QA team for quality-assurance testing.", href: "#experience", plate: "Infosys", fact: "Python test scripts" },
] as const;

// Selected Work — full project list. The haveli builds one door per project, in
// this order, and its room line reads "category. status." — so keep both in that
// shape. `tags` are the stack chips on the Resume cards; `stack`, `role` and
// `result` are the room's facts. Each one shows only when it has a value.
export type Project = {
  name: string;
  category: string;
  status: string;
  desc: string;
  tags: string[];
  url: string;
  repo: string;
  img: string;
  alt: string;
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
    tags: ["React", "React Native", "Firebase"],
    url: "https://letshang.co/",
    repo: "",
    img: "/images/letshang.svg",
    alt: "Let's Hang — a calendar of dots that fills up from top to bottom",
    role: "Team lead and full stack developer, leading 6 engineers",
    stack: "React, React Native, Firebase",
    result: "Events grew from 2 or 3 a week to 1 or 2 a day",
  },
  {
    name: "Qualix IT Solutions",
    category: "E-commerce, web",
    status: "In progress",
    desc: "A full online store for computer hardware and accessories, built for a client.",
    tags: ["Next.js", "React", "TypeScript", "Firebase"],
    url: "https://qit-be--qualixit-website.asia-east1.hosted.app/",
    repo: "",
    img: "/images/qualixit.jpg",
    alt: "Qualix IT Solutions custom PC builder website",
    role: "Freelance developer for the client. I designed and built the storefront, the admin dashboard and the backend",
    stack: "Next.js 14, React Query and Tailwind CSS, with Firebase Cloud Functions, Firestore and Razorpay payments",
    result: "The client runs the whole shop without a developer. One dashboard handles sales, inventory and listings, the catalog uploads in bulk from a spreadsheet, and there is no limit on products",
  },
  {
    name: "Bollywood Mehfil",
    category: "Game, web",
    status: "Live",
    desc: "A new take on antakshari that I built to play with my family every day. It brings two generations to one table.",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind"],
    url: "https://bollywood-mehfil.vercel.app/",
    repo: "https://github.com/anubhajasoria/bollywood-mehfil",
    img: "/images/bollywood-mehfil.jpg",
    alt: "Bollywood Mehfil musical card game",
    role: "Designed and built it alone",
    stack: "React 19, TypeScript, Vite and Tailwind CSS, hosted on Vercel",
    result: "348 prompt cards across 12 categories and 21 artists, from 70s legends to today's stars. For 2 to 8 players",
  },
  {
    name: "Cartographia",
    category: "Game",
    status: "In progress",
    desc: "Can you name every country on Earth? Type country names and watch the world map fill in. The idea came from an episode of Friends, and I set myself the challenge of building it.",
    tags: ["React", "D3", "Firebase", "Tailwind"],
    url: "",
    repo: "https://github.com/anubhajasoria/cartographia",
    img: "/images/cartographia.jpg",
    alt: "Cartographia — glowing wireframe world map with connected location pins",
    role: "Designed and built it alone",
    stack: "React 19, D3 and Tailwind CSS, with Firebase for live rooms",
    result: "Friends join a room with a code and race in real time with live scores. It has hints, difficulty levels, a leaderboard, and a challenge mode that ends the round when you switch tabs",
  },
  {
    name: "Match & Set",
    category: "Game, web",
    status: "In progress",
    desc: "A five in a row card and board game for the browser. My siblings and cousins all live in different cities, and I am building it so we can play our favourite game together.",
    tags: ["React", "TypeScript", "Vite", "Vitest"],
    url: "",
    repo: "https://github.com/anubhajasoria/match-and-set",
    img: "/images/match-and-set.jpg",
    alt: "Match & Set card-and-board game",
    role: "Designed and built it alone",
    stack: "React 18, TypeScript and Vite, with the rules engine tested in Vitest",
    result: "Playable today against a computer opponent. The rules live apart from the screen, so online play for the family is the next step",
  },
];

// Stats band.
// Derived from the résumé (experience-weighted, not personal-project counts).
export const STATS = [
  { v: "4+", l: "Years building web & mobile" },
  { v: "2×", l: "Promoted to team lead" },
  { v: "10", l: "People led at peak" },
  { v: "3", l: "Countries worked with" },
] as const;

// Tech stack — grouped by discipline. Every item is backed by a real
// dependency in a shipped repo (personal, company, or client work).
export const SKILLS = [
  { idx: "01", group: "Frontend", items: ["React", "React Native", "Next.js", "Expo", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind", "NativeWind", "Sass", "styled-components", "Framer Motion"] },
  { idx: "02", group: "State & Data", items: ["Redux Toolkit", "Zustand", "MobX", "Recoil", "React Query", "GraphQL", "REST"] },
  { idx: "03", group: "Backend & APIs", items: ["Firebase", "Node.js", "Cloud Functions", "Stripe", "Razorpay", "Python"] },
  { idx: "04", group: "Testing", items: ["Jest", "Vitest", "Storybook"] },
  { idx: "05", group: "Tooling & DevOps", items: ["Git", "GitHub Actions", "Turborepo", "Monorepos", "Sentry", "Expo EAS", "Vite", "Jira"] },
] as const;

// Footer navigation columns.
export const FOOTER_COLS = [
  { heading: "Work", links: [["Projects", "#work"], ["All Work", "/work"], ["GitHub", "https://github.com/anubhajasoria"]] },
  { heading: "About", links: [["Bio", "#about"], ["Experience", "#experience"], ["Tech Stack", "#skills"], ["Resume", "/Anubha-Jasoria-Resume.pdf"]] },
  { heading: "Connect", links: [["LinkedIn", "https://www.linkedin.com/in/anubha-jasoria/"], ["GitHub", "https://github.com/anubhajasoria"], ["Email", "mailto:anubhajasoria@gmail.com"], ["Resume", "/Anubha-Jasoria-Resume.pdf"]] },
] as const;

export const SOCIALS = [["LinkedIn", "https://www.linkedin.com/in/anubha-jasoria/"], ["GitHub", "https://github.com/anubhajasoria"], ["Email", "mailto:anubhajasoria@gmail.com"]] as const;

// Header + fullscreen menu navigation.
export const NAV = [
  ["Work", "#work"],
  ["About", "#about"],
] as const;

export const MENU_LINKS = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
] as const;
