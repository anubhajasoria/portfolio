// Guide 1, "Where a local eats in Jaipur". Every word is copied from docs/guide-where-locals-eat.html, the page
// Anubha approved: do not rewrite, shorten or correct it, the casual voice is on purpose. The page itself is
// app/jaipur/where-locals-eat/page.tsx, drawn by the shared parts in components/guide/Guide.tsx.
// Each drawing is what goes inside a 100 by 120 picture, the same shape as the arched tiles on the map.
import type { Guide } from "./types";

const ART = {
  meraaki: `<rect width="100" height="120" fill="#CDE8D6"/><path d="M38 34q-5-6 0-12M50 32q-5-6 0-12M62 34q-5-6 0-12" fill="none" stroke="#C2504A" stroke-width="3" stroke-linecap="round"/><path d="M20 62h60a30 30 0 0 1-60 0z" fill="#C2504A"/><rect x="16" y="58" width="68" height="6" rx="3" fill="#FFF4E4"/><path d="M38 92h24v6H38z" fill="#8E3A45"/><path d="M58 58L86 30M64 58L90 36" stroke="#8A4B2A" stroke-width="3" stroke-linecap="round"/>`,
  raja: `<rect width="100" height="120" fill="#FFE3BA"/><path d="M38 34q-5-6 0-12M50 32q-5-6 0-12M62 34q-5-6 0-12" fill="none" stroke="#C2504A" stroke-width="3" stroke-linecap="round"/><path d="M24 46v44M76 46v44" stroke="#8A4B2A" stroke-width="3"/><path d="M12 50L22 30H78L88 50Z" fill="#C2504A"/><path d="M31 30L26 50H40L42 30ZM58 30L60 50H74L69 30Z" fill="#FFF4E4"/><rect x="16" y="68" width="68" height="24" rx="3" fill="#1E2A5A"/><rect x="16" y="68" width="68" height="6" fill="#F3B33D"/><circle cx="32" cy="100" r="9" fill="#8A4B2A"/><circle cx="32" cy="100" r="3" fill="#FFF4E4"/><circle cx="68" cy="100" r="9" fill="#8A4B2A"/><circle cx="68" cy="100" r="3" fill="#FFF4E4"/>`,
  johri: `<rect width="100" height="120" fill="#F6E3C4"/><path d="M20 78a30 30 0 0 1 60 0z" fill="#1E2A5A"/><circle cx="50" cy="46" r="4.5" fill="#F3B33D"/><path d="M33 68a18 18 0 0 1 11-12" fill="none" stroke="#FFF4E4" stroke-width="3" stroke-linecap="round" opacity=".55"/><rect x="12" y="78" width="76" height="7" rx="3.5" fill="#F3B33D"/><g fill="none" stroke="#8A4B2A" stroke-width="3.2" stroke-linecap="round"><circle cx="36" cy="101" r="5.5"/><path d="M41.5 101h22M57 101v6M63.5 101v6"/></g>`,
  naturals: `<rect width="100" height="120" fill="#FFD3E0"/><path d="M36 62L50 108L64 62Z" fill="#E0A84E"/><path d="M41 78l18-8M45 92l12-6" stroke="#B9822F" stroke-width="2"/><circle cx="50" cy="52" r="17" fill="#F58FB0"/><circle cx="50" cy="32" r="13" fill="#FFF4E4"/><circle cx="56" cy="20" r="4" fill="#C2504A"/>`,
  halfLight: `<rect width="100" height="120" fill="#EAD7C3"/><path d="M38 34q-5-6 0-12M50 32q-5-6 0-12M62 34q-5-6 0-12" fill="none" stroke="#8A4B2A" stroke-width="3" stroke-linecap="round"/><path d="M70 58h6a9 9 0 0 1 0 18h-8" fill="none" stroke="#FFF4E4" stroke-width="5"/><path d="M26 50h46v18a23 23 0 0 1-46 0z" fill="#FFF4E4"/><ellipse cx="49" cy="51" rx="20" ry="4" fill="#6B3A1E"/><rect x="18" y="96" width="62" height="6" rx="3" fill="#C9A98A"/>`,
  native: `<rect width="100" height="120" fill="#2A1840"/><path d="M28 38h44L50 66Z" fill="#F3B33D"/><path d="M24 34h52L50 68Z" fill="none" stroke="#FFF4E4" stroke-width="3" stroke-linejoin="round"/><path d="M50 68v28M36 98h28" stroke="#FFF4E4" stroke-width="3" stroke-linecap="round"/><circle cx="66" cy="34" r="7" fill="#C2504A"/><path d="M66 27v-8" stroke="#5DA877" stroke-width="3" stroke-linecap="round"/>`,
  // the big thali beside the title
  thali: `<rect width="100" height="120" fill="#1E2A5A"/><path d="M36 26q-5-6 0-12M50 23q-5-6 0-12M64 26q-5-6 0-12" fill="none" stroke="#F8D9A0" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="72" r="39" fill="#C98A22"/><circle cx="50" cy="72" r="36" fill="#F3B33D"/><circle cx="50" cy="72" r="30" fill="none" stroke="#C98A22" stroke-width="1.6"/><g stroke="#C98A22" stroke-width="2"><circle cx="31" cy="58" r="9.5" fill="#C2504A"/><circle cx="50" cy="50" r="9.5" fill="#FFF4E4"/><circle cx="69" cy="58" r="9.5" fill="#5DA877"/></g><circle cx="38" cy="84" r="13" fill="#F6E3C4" stroke="#C98A22" stroke-width="1.6"/><path d="M32 80l3 2M40 78l2 3M36 88l3-1M44 86l2 2" stroke="#B9822F" stroke-width="2" stroke-linecap="round"/><path d="M56 92a11 9 0 0 1 22 0z" fill="#FFF4E4" stroke="#C98A22" stroke-width="1.6" stroke-linejoin="round"/><circle cx="67" cy="80" r="2.6" fill="#C2504A"/>`,
};

// The smaller thali on this guide's card on the My Jaipur shelf (GUIDES in lib/data.ts), copied from docs/haveli-prototype.html.
export const CARD_ART = `<rect width="100" height="120" fill="#1E2A5A"/><circle cx="50" cy="66" r="39" fill="#C98A22"/><circle cx="50" cy="66" r="36" fill="#F3B33D"/><g stroke="#C98A22" stroke-width="2"><circle cx="31" cy="52" r="9.5" fill="#C2504A"/><circle cx="50" cy="44" r="9.5" fill="#FFF4E4"/><circle cx="69" cy="52" r="9.5" fill="#5DA877"/></g><circle cx="38" cy="78" r="13" fill="#F6E3C4" stroke="#C98A22" stroke-width="1.6"/><path d="M56 86a11 9 0 0 1 22 0z" fill="#FFF4E4" stroke="#C98A22" stroke-width="1.6"/>`;

export const WHERE_LOCALS_EAT: Guide = {
  slug: "where-locals-eat",
  published: "2026-12-17",
  modified: "2026-12-17",
  title: "Where a local eats in Jaipur",
  dek: "Six places I cannot stay away from, exactly what I order, and four famous ones I happily skip. Come hungry.",
  byline: "By Anubha Jasoria, who lives here. Written December 2026.",
  art: ART.thali,
  intro: {
    lead: "Not everything you see in reels is good. And old does not automatically mean nice.",
    rest: [
      "I live here, so this is where I eat when nobody is filming. Nobody pays me to say any of it. Pull up a chair.",
      "One thing to know: I am vegetarian, so every pick here is too. I do know where the good non veg is. Just ask me.",
    ],
  },
  // In page order. id is the section's anchor, which the map plate on My Jaipur links to (guide in JAIPUR_PLACES).
  // short is the name under its tile in the row at the top. flip puts the slip on the left.
  places: [
    {
      id: "meraaki-kitchen", name: "Meraaki Kitchen", short: "Meraaki Kitchen", art: ART.meraaki,
      kind: "Restaurant and cafe, all vegetarian",
      text: [
        "This is where my family ends up for dinner, again and again. For me it is the best vegetarian restaurant in Jaipur, and yes, I will argue about it.",
        "You get two places to sit: Cafe White Sage, and Meraaki Kitchen itself. By day, take the cafe. Both have tables outside.",
        "Winter plan: find a sunny table, order a hot toddy, and do absolutely nothing for a while. That is the whole plan.",
      ],
      slip: {
        items: [["Dal makhni fondue"], ["Drunken noodles"], ["Minestrone soup"], ["Hot toddy", "in winter"]],
        foot: "For two: ₹1,500 to ₹2,000",
      },
    },
    {
      id: "raja-park", name: "Raja Park", short: "Raja Park", art: ART.raja,
      kind: "Street food",
      text: ["Do not pick one place here. Rookie mistake. Every cuisine has a spot on this lane, so walk it and eat a little at each stop. This is my route."],
      lane: [
        ["Kanha Chaat", "Dahi patashi: crisp shells filled with cool yogurt and chutneys. Start here."],
        ["Bombay sandwich cart", "Sev puri, which is crisp discs piled with chutneys and crunch. Then the Bombay sandwich, obviously."],
        ["Mamma Tacos", "Tacos. Yes, in Jaipur."],
        ["Shankar Samosa", "One samosa. Just trust me."],
        ["Habitz", "Ice cream, because you earned it"],
      ],
    },
    {
      id: "the-johri", name: "The Johri", short: "The Johri", art: ART.johri, flip: true,
      kind: "Restaurant, old city",
      text: [
        "The hotel it sits in holds a Michelin Key. One dinner here and you get the hint why.",
        "I cannot tell you what to order, and that is the fun of it. The whole menu is fusion, so point at whatever sounds good. Get a cocktail too.",
        "One rule: book a table first. Do not just show up.",
      ],
      slip: {
        items: [["Whatever catches your eye", "it is all fusion"], ["A cocktail"]],
        foot: "Book first. Seriously.",
      },
    },
    {
      id: "naturals-ice-cream", name: "Natural's Ice Cream", short: "Natural's", art: ART.naturals,
      kind: "Ice cream",
      text: [
        "Nothing beats this ice cream. It is so light that one scoop is never enough. I have stopped pretending it is.",
        "I am a fruit over chocolate person. Always. The one exception is their Choco Bite, which I can eat without stopping.",
        "Sitaphal, tender coconut, watermelon, mango and coffee walnut made Natural's what it is today. They still taste like the first time I tried them.",
      ],
      slip: {
        items: [["Sitaphal", "custard apple"], ["Tender coconut"], ["Watermelon"], ["Mango"], ["Coffee walnut"], ["Choco Bite"], ["Jamun or black grapes", "in season"]],
        foot: "I rotate. In season, jamun (a tart purple fruit) and black grapes win.",
      },
    },
    {
      id: "half-light-coffee-roasters", name: "Half Light Coffee Roasters", short: "Half Light", art: ART.halfLight, flip: true,
      kind: "Coffee",
      text: [
        "I come for the smell of freshly roasted coffee. I stay for the vibe.",
        "My lunch formula: a cold brew or the blue pea iced tea, a wrap or a sandwich, and the mini pancake bowl. Lunch, sorted.",
        "Honest note: everyone loves their new sourdough toasts with burrata, basil pesto and sundried tomato pesto. I am the odd one out. The garlic hits too hard for me, and my guess is the germ stays in. Try it and tell me I am wrong.",
      ],
      slip: {
        items: [["Cold brew", "or blue pea iced tea"], ["A wrap or a sandwich"], ["Mini pancake bowl"]],
        foot: "The formula never fails",
      },
    },
    {
      id: "native-cocktail-room", name: "Native Cocktail Room", short: "Native", art: ART.native,
      kind: "Cocktail bar",
      text: [
        "Best cocktails in the city. Best spot for a date night. I said what I said.",
        "You need a reservation here. No booking, no table, so sort that out first.",
        "My order never changes: the fruit punch and the Burmese khao suey dumplings, a coconut curry tucked into dumplings. I am salivating as I type this. The vegetarian menu is short, and everything on it is good.",
        "On date nights my husband and I pick cocktails by mood, and the list is long enough for every mood. The name is not lying. He orders banana chips with assorted dips. I say no, every time. Then I eat half.",
      ],
      slip: {
        items: [["Fruit punch"], ["Burmese khao suey dumplings"], ["A cocktail", "by mood"], ["Banana chips with dips", "I said no. I ate half."]],
        foot: "Reservation needed",
      },
    },
  ],
  skip: {
    title: "Four famous ones I skip",
    lede: "Every list sends you here. I will not. This is only my view, and you are allowed to love them. But your days in Jaipur are few, so spend them well.",
    items: [
      ["Rawat Kachori", "It used to be better. The quality has gone downhill in the last few years, and better kachori exists in this city. A kachori is a fried pastry stuffed with spiced lentils, and Jaipur runs on them."],
      ["Lassiwala", "Nothing great. It is a basic lassi, the thick yogurt drink, and every other shop pours the same. You do not need this exact shop."],
      ["Raj Mandir", "Three hours of a film in a language you may not understand, just to watch the curtains go up and down in an old school cinema hall? You came to see a city. Spend those hours on it."],
      ["Chokhi Dhani", "It is way outside the city. Even from near the airport it takes around 40 minutes. The traditional experience is nice. The food is mid, and pricey if food is all you came for. Honestly, any local family gathering serves better daal baati churma, which is Rajasthan's signature meal of lentils, baked wheat balls and a sweet crumble."],
    ],
    ask: {
      title: "So where instead?",
      text: "Ha. That part I keep for the people I plan trips for. I plan days in Jaipur and trips out to Pushkar, Ajmer, Sariska, Ranthambore and Udaipur, vegetarian or not. Tell me when you are coming, and I will tell you where to go, where to eat, what to skip and when to go.",
      // added by brief 13, when guide 2 went live
      more: { before: "Seeing the sights too? Read ", link: "Jaipur's famous sights, sorted by a local", href: "/jaipur/famous-sights-worth-it", after: "." },
    },
  },
  footer: "Written by Anubha Jasoria, December 2026. Prices are in Indian rupees. Menus and prices change, so check before you go. If a place has gone downhill, tell me. I will sulk, then I will update this.",
};
