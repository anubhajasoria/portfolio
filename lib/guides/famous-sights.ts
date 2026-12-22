// Guide 2, "Jaipur's famous sights, sorted by a local". Every word is copied from docs/guide-famous-sights.html:
// do not rewrite, shorten or correct it, the verdicts are Anubha's own. Word changes are made here, in this file.
// The page is app/jaipur/famous-sights-worth-it/page.tsx, drawn by the shared parts in components/guide/Guide.tsx.
import type { Guide } from "./types";

// The fort on its hill beside the title, copied from the guide. It is drawn on a 200 by 240 picture.
const FORT = `<rect width="200" height="240" fill="#FCE3CF"/><circle cx="142" cy="70" r="26" fill="#F3B33D"/><path d="M0 170q40-46 86-30t114-34v134H0z" fill="#B5463F"/><path d="M0 196q60-30 110-14t90-10v68H0z" fill="#8C2F2F"/><g fill="#1E2A5A"><path d="M34 150h132v-18h-10v8h-12v-8h-12v8h-12v-8h-12v8h-12v-8h-12v8H62v-8H50v8H44v-8H34z"/><rect x="34" y="150" width="132" height="34"/><rect x="24" y="118" width="22" height="66"/><rect x="154" y="118" width="22" height="66"/><path d="M20 118h30l-15-16zM150 118h30l-15-16z"/></g><path d="M88 184v-16a12 12 0 0124 0v16z" fill="#FFF4E4"/><g fill="#F3B33D"><rect x="31" y="130" width="8" height="12" rx="4"/><rect x="161" y="130" width="8" height="12" rx="4"/></g>`;

// The smaller fort on this guide's card on the My Jaipur shelf (GUIDES in lib/data.ts), copied from docs/haveli-prototype.html.
export const CARD_ART = `<rect width="100" height="120" fill="#FCE3CF"/><circle cx="71" cy="34" r="13" fill="#F3B33D"/><path d="M0 86q20-23 43-15t57-17v66H0z" fill="#B5463F"/><path d="M0 98q30-15 55-7t45-5v34H0z" fill="#8C2F2F"/><g fill="#1E2A5A"><path d="M17 75h66v-9h-5v4h-6v-4h-6v4h-6v-4h-6v4h-6v-4h-6v4h-6v-4h-6v4h-3v-4h-4z"/><rect x="17" y="75" width="66" height="17"/><rect x="12" y="59" width="11" height="33"/><rect x="77" y="59" width="11" height="33"/><path d="M10 59h15l-7.500-8zM75 59h15l-7.500-8z"/></g><path d="M44 92v-8a6 6 0 0112 0v8z" fill="#FFF4E4"/>`;

export const FAMOUS_SIGHTS: Guide = {
  slug: "famous-sights-worth-it",
  published: "2026-12-17",
  modified: "2026-12-17",
  title: "Jaipur's famous sights, sorted by a local",
  crumb: "Famous sights, sorted",
  about: ["Amber Fort", "Jaigarh Fort", "Jantar Mantar, Jaipur", "Hawa Mahal", "Jal Mahal", "Birla Mandir, Jaipur", "Patrika Gate", "Bapu Bazaar", "Johri Bazaar"],
  dek: "Three are worth a whole morning. One you can do from a car window. One I have never been inside. Here is the honest list.",
  byline: "By Anubha Jasoria, who lives here. Written December 2026.",
  art: FORT,
  artBox: "0 0 200 240",
  slipTitle: "The verdict",
  intro: {
    lead: "Every list tells you to see everything. You do not have the days for that, and half of it is not worth your feet.",
    rest: ["I live here. So this is what I tell friends who visit: where to go, where to slow down, and where to keep the car running. Nobody pays me to say any of it."],
  },
  places: [
    {
      id: "amber-fort",
      name: "Amber Fort",
      board: "Go, in daylight",
      stamp: { text: "Go. In daylight.", look: "go" },
      kind: "Fort, on the hills north of the city",
      text: [
        "Yes, it is on every list. This once, the lists are right.",
        "Go during the day. You are here for the architecture, and it needs the sun on it to show off.",
        "About the elephant ride up to the gate: your call. It is not like you can ride an elephant everywhere.",
      ],
      slip: {
        items: [["Worth it?", "Yes"], ["When", "Daytime"], ["Elephant ride", "Your call"]],
        foot: "Come for the architecture",
      },
    },
    {
      id: "jaigarh-fort",
      name: "Jaigarh Fort",
      board: "Go, most people do not",
      stamp: { text: "Go. Most people do not.", look: "go" },
      kind: "Fort, right above Amber",
      flip: true,
      text: [
        "Tours skip Jaigarh for Amber next door. Do not copy them. This fort is soaked in history and politics.",
        "Here is the story I would tell you up on the wall. In 1976, during the Emergency, Indira Gandhi sent the army in to dig for treasure. The fort still belonged to Jaipur's royal family, and Maharani Gayatri Devi was in jail at the time.",
        "The story goes that Raja Man Singh hid his war loot here centuries ago, maybe in the water tanks. They dug from June to November. Pakistan's prime minister even wrote in to ask for a share. The official answer was: we found nothing. Ask around in Jaipur and you will hear a few other endings.",
        "While you are up there, find Jaivana. It was cast right here in 1720, and it was once the biggest cannon on wheels in the world. It has been fired exactly once, as a test. Then ask about the tunnel that runs down to Amber.",
      ],
      slip: {
        items: [["Worth it?", "Yes"], ["Look for", "Jaivana, the giant cannon"], ["Ask about", "The tunnel to Amber"]],
        foot: "Never captured. Not once.",
      },
    },
    {
      id: "jantar-mantar",
      name: "Jantar Mantar",
      board: "Go, with a guide",
      stamp: { text: "Go. Take a guide.", look: "go" },
      kind: "Observatory, old city",
      text: [
        "On your own, this is a yard full of strange stone shapes. With a guide, it is the cleverest thing in the city.",
        "Sawai Jai Singh, the king who founded Jaipur, finished it in 1734. The big sundial stands 27 metres tall and tells the time to within two seconds. It still works.",
        "Small catch. It shows Jaipur's own sun time, not the time on your phone. So people read the shadow, check their phone, and decide the thing is broken. It is not. A guide shows you the correction, and then you read the right time off a stone that is nearly 300 years old.",
        "So get a guide here. Then make them let you read the time yourself.",
      ],
      slip: {
        items: [["Worth it?", "Yes"], ["You need", "A guide"], ["Do this", "Read the time yourself"]],
        foot: "Two seconds. On a stone.",
      },
    },
    {
      id: "hawa-mahal",
      name: "Hawa Mahal",
      board: "No idea, never been inside",
      stamp: { text: "Never been inside", look: "meh" },
      kind: "Palace front, old city",
      flip: true,
      text: [
        "There is an inside joke in Jaipur. A true native has never seen Hawa Mahal from the inside.",
        "It is true for me too.",
        "So I cannot tell you if the inside is worth it. Ask a tourist. They have all been.",
      ],
      slip: {
        items: [["Inside", "Never been"], ["Who has", "Every tourist"], ["Me", "A proud Jaipurite"]],
        foot: "I will go one day. Probably not.",
      },
    },
    {
      id: "jal-mahal",
      name: "Jal Mahal",
      board: "Ten minutes, from the road",
      stamp: { text: "Five to ten minutes", look: "meh" },
      kind: "Palace in a lake",
      text: [
        "See it from the road. Stand there for five to ten minutes. Take the photo.",
        "Done. Next.",
      ],
      slip: {
        items: [["Where from", "The road"], ["How long", "5 to 10 minutes"]],
        foot: "That is the whole visit",
      },
    },
    {
      id: "birla-mandir",
      name: "Birla Mandir",
      board: "Only if you have time",
      stamp: { text: "If you have time", look: "meh" },
      kind: "Temple",
      flip: true,
      text: [
        "Scenic and calm. Nothing too special.",
        "If your day has a gap, this is a peaceful way to fill it. If it does not, you have missed nothing.",
      ],
      slip: {
        items: [["Scenic", "Yes"], ["Calm", "Yes"], ["Special", "Not really"]],
        foot: "A gap filler, and a nice one",
      },
    },
    {
      id: "patrika-gate",
      name: "Patrika Gate",
      board: "Skip, wave from the car",
      stamp: { text: "From the car" },
      kind: "Gate, south of the city",
      text: [
        "It is not historic. Influencers and pre wedding shoots made it famous.",
        "It is pretty, I will give it that. But you can admire the same thing from a car window. No need to get out.",
      ],
      slip: {
        items: [["Historic", "No"], ["Pretty", "Yes"], ["Get out of the car", "No"]],
        foot: "Roll the window down, at most",
      },
    },
    {
      id: "bapu-bazaar-johri-bazaar",
      name: "Bapu Bazaar and Johri Bazaar",
      board: "Go, but never with a guide",
      stamp: { text: "Go. Without a guide.", look: "go" },
      kind: "Shopping, old city",
      flip: true,
      text: [
        "This is where Jaipur shops. Jewellery, bangles, and every kind of traditional clothing.",
        "One mistake ruins it: walking into the shop your guide takes you to. He is not being helpful. He earns a commission on whatever you buy.",
        "So go on your own, and pick the shops yourself.",
      ],
      slip: {
        items: [["Buy", "Jewellery, bangles, traditional clothes"], ["Avoid", "Any shop a guide walks you into"]],
        foot: "His cousin does not own the best shop",
      },
    },
  ],
  skip: {
    title: "Which sights belong on your trip?",
    lede: "Which fort first? Where is lunch in between? What time beats the tour buses? That depends on your dates, your feet and your appetite, and that is the part I plan for you.",
    ask: {
      title: "Tell me when you are coming",
      text: "Tell me what caught your eye. I’ll plan your days around that and leave a little room to wander. I can also plan trips out to Pushkar, Ajmer, Sariska, Ranthambore and Udaipur. No commissions. No cousin’s shop.",
      more: { before: "Hungry already? Read ", link: "where a local eats in Jaipur", href: "/jaipur/where-locals-eat", after: "." },
    },
  },
  footer: "Written by Anubha Jasoria, December 2026. These are my own views, and you are allowed to disagree. Opening hours and ticket prices change, so check before you go.",
};
