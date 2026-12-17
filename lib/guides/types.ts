// The shape of one traveller guide's words. Each guide is one file in lib/guides, and the shared parts in
// components/guide/Guide.tsx draw any of them the same way. A drawing (art) is the inside of a 100 by 120 picture.

export type GuidePlace = {
  id: string; // the section's anchor, so other pages can link to it
  name: string;
  short: string; // the name under its tile in the row at the top
  art: string;
  kind: string;
  text: string[];
  flip?: boolean; // the slip sits on the left
  slip?: { items: [string, string?][]; foot: string }; // her order: each line is a dish, then an optional note
  lane?: [string, string][]; // a walk down one street instead of a slip: each stop is a name, then what to eat
};

export type Guide = {
  slug: string; // the page lives at /jaipur/<slug>
  published: string;
  modified: string;
  title: string; // the H1
  dek: string;
  byline: string;
  art: string;
  intro: { lead: string; rest: string[] };
  places: GuidePlace[];
  skip: { title: string; lede: string; items: [string, string][]; ask: { title: string; text: string } };
  footer: string;
};
