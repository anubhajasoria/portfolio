import type { Guide as GuideWords, GuidePlace } from "@/lib/guides/types";
import { TRIP_MAILTO } from "@/lib/data";
import SlipReveal from "./SlipReveal";

// The layout every traveller guide shares, copied from docs/guide-where-locals-eat.html: the canopy, the top bar,
// the hero, one section per place with her order on a slip, the panel of places she skips, and the footer.
// The words come from one file per guide in lib/guides. All of it is server HTML; only SlipReveal runs in the browser.
// The links back to My Jaipur are plain links, so the haveli starts fresh on the terrace as on a direct visit.
// The styles are app/jaipur/guide.css, which only applies inside .gd.

// An arched picture tile. Its drawing is our own markup from lib/guides, never visitor input.
function Tile({ art, className = "tile" }: { art: string; className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice" dangerouslySetInnerHTML={{ __html: art }} />
    </span>
  );
}

function Canopy() {
  return <div className="canopy" aria-hidden="true" />;
}

function TopBar() {
  return (
    <div className="top">
      <a className="back" href="/jaipur"><span aria-hidden="true">←</span> My Jaipur</a>
    </div>
  );
}

function Hero({ g }: { g: GuideWords }) {
  return (
    <div className="hero">
      <div>
        <h1>{g.title}</h1>
        <p className="dek">{g.dek}</p>
        <p className="who">{g.byline}</p>
        <ul className="strip">
          {g.places.map((p) => <li key={p.id}><Tile art={p.art} /><span>{p.short}</span></li>)}
        </ul>
      </div>
      <Tile art={g.art} className="tile hero-art" />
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

// Her order, on a paper slip. Each line is a dish and, sometimes, a note beside it.
function Slip({ slip }: { slip: NonNullable<GuidePlace["slip"]> }) {
  return (
    <aside className="chit-w">
      <div className="chit">
        <h3>My usual</h3>
        <ul>{slip.items.map(([dish, note]) => <li key={dish}><span>{dish}</span>{note && <em>{note}</em>}</li>)}</ul>
        <p className="chit-foot">{slip.foot}</p>
      </div>
    </aside>
  );
}

function Place({ p }: { p: GuidePlace }) {
  const cls = ["place", p.flip && "flip", p.lane && "lane-sec"].filter(Boolean).join(" ");
  return (
    <section id={p.id} className={cls}>
      <div className="place-main">
        <Tile art={p.art} />
        <div>
          <p className="kind">{p.kind}</p>
          <h2>{p.name}</h2>
          {p.text.map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>
      {p.lane && <ol className="lane">{p.lane.map(([stop, what]) => <li key={stop}><b>{stop}</b><span>{what}</span></li>)}</ol>}
      {p.slip && <Slip slip={p.slip} />}
    </section>
  );
}

// The famous places she skips, and the invitation to write to her. "Tell me when" opens the same email as the
// button on My Jaipur (TRIP_MAILTO).
function Skip({ g }: { g: GuideWords }) {
  return (
    <section className="skip" aria-labelledby="skip-h">
      <h2 id="skip-h">{g.skip.title}</h2>
      <p className="skip-lede">{g.skip.lede}</p>
      <ul>{g.skip.items.map(([name, why]) => <li key={name}><h3>{name}</h3><p>{why}</p></li>)}</ul>
      <div className="ask">
        <div><h3>{g.skip.ask.title}</h3><p>{g.skip.ask.text}</p></div>
        <a className="btn" href={TRIP_MAILTO}>Tell me when</a>
      </div>
    </section>
  );
}

function Footer({ g }: { g: GuideWords }) {
  return (
    <footer className="wrap foot"><span>{g.footer}</span><a href="/jaipur">Back to My Jaipur</a></footer>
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
        {g.places.map((p) => <Place key={p.id} p={p} />)}
        <Skip g={g} />
      </main>
      <Footer g={g} />
      <SlipReveal />
    </div>
  );
}
