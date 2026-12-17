// The shape of one traveller guide's words. Each guide is one file in lib/guides, and the shared parts in
// components/guide/Guide.tsx draw any of them the same way. A drawing (art) is the inside of a 100 by 120 picture.
// Some parts are options, used by one guide and free for later ones: guide 1 has small arches, guide 2 a verdict
// board and stamps.

export type GuidePlace = {
  id: string; // the section's anchor, so other pages can link to it
  name: string;
  short?: string; // the name under its tile in the row of small arches at the top
  art?: string; // without one, the section has no small arch beside its words
  board?: string; // the verdict beside its name on the board at the top, in place of the row of arches
  stamp?: { text: string; look?: "go" | "meh" }; // above the name: navy for go, mustard for in between, red for skip
  kind: string;
  text: string[];
  flip?: boolean; // the slip sits on the left
  slip?: { items: [string, string?][]; foot: string }; // the slip: each line is a label (a dish), then an optional note
  lane?: [string, string][]; // a walk down one street instead of a slip: each stop is a name, then what to eat
};

export type Guide = {
  slug: string; // the page lives at /jaipur/<slug>
  published: string;
  modified: string;
  title: string; // the H1
  crumb?: string; // its name in the breadcrumb trail, if shorter than the title
  about?: string[]; // the sights it is about, for the structured data; without them it is about the city
  dek: string;
  byline: string;
  art: string;
  artBox?: string; // the drawing's viewBox, if it is not 100 by 120
  slipTitle?: string; // the heading on every slip, "My usual" unless set
  intro: { lead: string; rest: string[] };
  places: GuidePlace[];
  skip: {
    title: string;
    lede: string;
    items?: [string, string][]; // the famous places she skips
    // the invitation, and an optional line under it that links to another page: before, the link, after
    ask: { title: string; text: string; more?: { before: string; link: string; href: string; after: string } };
  };
  footer: string;
};
