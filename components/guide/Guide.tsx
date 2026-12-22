import { PAGES } from "@/lib/data";
import type { Guide as GuideWords, GuidePlace } from "@/lib/guides/types";
import { TRIP_MAILTO } from "@/lib/data";
import SlipReveal from "./SlipReveal";

// The layout every traveller guide shares, copied from docs/guide-where-locals-eat.html: the canopy, the top bar,
// the hero, one section per place with her order on a slip, the panel of places she skips, and the footer.
// The options guide 2 added (docs/guide-famous-sights.html) are the verdict board, the stamps and places with
// no small drawing; each shows only when a guide's words have it.
// The words come from one file per guide in lib/guides. All of it is server HTML; only SlipReveal runs in the browser.
// The links back to My Jaipur are plain links, so the haveli starts fresh on the terrace as on a direct visit.
// The styles are app/jaipur/guide.css, which only applies inside .gd.

// An arched picture tile. Its drawing is our own markup from lib/guides, never visitor input.
function Tile({ art, className = "tile", box = "0 0 100 120" }: { art: string; className?: string; box?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox={box} preserveAspectRatio="xMidYMid slice" dangerouslySetInnerHTML={{ __html: art }} />
    </span>
  );
}

function Canopy() {
  return <div className="canopy" aria-hidden="true" />;
}

function TopBar() {
  return (
    <div className="top">
      <a className="back" href={PAGES.jaipur.path}><span aria-hidden="true">←</span> My Jaipur</a>
      <a className="back" href="#itinerary">Custom itinerary ↓</a>
    </div>
  );
}

// Under the byline: the verdict board if the places carry verdicts, otherwise the row of small arches.
function Hero({ g }: { g: GuideWords }) {
  const board = g.places.some((p) => p.board);
  return (
    <div className={board ? "hero has-board" : "hero"}>
      <div>
        <h1>{g.title}</h1>
        <p className="dek">{g.dek}</p>
        <p className="who">{g.byline}</p>
        {board ? (
          <ul className="board">
            {g.places.map((p) => <li key={p.id}><a href={`#${p.id}`}><b>{p.name}</b><span>{p.board}</span></a></li>)}
          </ul>
        ) : (
          <ul className="strip">
            {g.places.map((p) => <li key={p.id}>{p.art && <Tile art={p.art} />}<span>{p.short}</span></li>)}
          </ul>
        )}
      </div>
      <Tile art={g.art} box={g.artBox} className="tile hero-art" />
    </div>
  );
}

function Intro({ g }: { g: GuideWords }) {
  return (
    <div className="intro">
      <p><strong>{g.intro.lead}</strong></p>
      {g.intro.rest.map((t) => <p key={t}>{t}</p>)}
    </div>
  );
}

// A paper slip: her order (each line a dish and, sometimes, a note beside it), or her verdict.
function Slip({ slip, title }: { slip: NonNullable<GuidePlace["slip"]>; title: string }) {
  return (
    <aside className="chit-w">
      <div className="chit">
        <h3>{title}</h3>
        <ul>{slip.items.map(([dish, note]) => <li key={dish}><span>{dish}</span>{note && <em>{note}</em>}</li>)}</ul>
        <p className="chit-foot">{slip.foot}</p>
      </div>
    </aside>
  );
}

function Place({ p, slipTitle }: { p: GuidePlace; slipTitle: string }) {
  const cls = ["place", p.flip && "flip", p.lane && "lane-sec"].filter(Boolean).join(" ");
  return (
    <section id={p.id} className={cls}>
      <div className={p.art ? "place-main" : "place-main solo"}>
        {p.art && <Tile art={p.art} />}
        <div>
          {p.stamp && <p className={["stamp", p.stamp.look].filter(Boolean).join(" ")}>{p.stamp.text}</p>}
          <p className="kind">{p.kind}</p>
          <h2>{p.name}</h2>
          {p.text.map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>
      {p.lane && <ol className="lane">{p.lane.map(([stop, what]) => <li key={stop}><b>{stop}</b><span>{what}</span></li>)}</ol>}
      {p.slip && <Slip slip={p.slip} title={slipTitle} />}
    </section>
  );
}

// The navy panel: the famous places she skips, if the guide has them, and the invitation to write to her.
// "Write to me" opens the same email as the button on My Jaipur (TRIP_MAILTO). The line under the invitation
// links to another guide, in the same tab.
function Skip({ g }: { g: GuideWords }) {
  const { items, ask } = g.skip;
  return (
    <section className="skip" aria-labelledby="skip-h">
      <h2 id="skip-h">{g.skip.title}</h2>
      <p className="skip-lede">{g.skip.lede}</p>
      {items && <ul>{items.map(([name, why]) => <li key={name}><h3>{name}</h3><p>{why}</p></li>)}</ul>}
      <div className="ask" id="itinerary">
        <div>
          <h3>{ask.title}</h3><p>{ask.text}</p>
          {ask.more && <p className="more">{ask.more.before}<a href={ask.more.href}>{ask.more.link}</a>{ask.more.after}</p>}
        </div>
        <a className="btn" href={TRIP_MAILTO}>Write to me</a>
      </div>
    </section>
  );
}

function Footer({ g }: { g: GuideWords }) {
  return (
    <footer className="wrap foot"><span>{g.footer}</span><a href={PAGES.jaipur.path}>Back to My Jaipur</a></footer>
  );
}

export default function Guide({ g }: { g: GuideWords }) {
  return (
    <div className="gd">
      <Canopy />
      <header className="wrap">
        <TopBar />
        <Hero g={g} />
      </header>
      <main className="wrap">
        <Intro g={g} />
        {g.places.map((p) => <Place key={p.id} p={p} slipTitle={g.slipTitle ?? "My usual"} />)}
        <Skip g={g} />
      </main>
      <Footer g={g} />
      <SlipReveal />
    </div>
  );
}
