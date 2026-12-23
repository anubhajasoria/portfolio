import Link from "next/link";
import { PAGES } from "@/lib/data";
import { notFound } from "next/navigation";
import StorefrontComparison from "@/components/hire/StorefrontComparison";
import RugComparison from "@/components/hire/RugComparison";
import JsonLd from "@/components/JsonLd";
import { PROJECT_MAILTO, SITE } from "@/lib/data";
import { pages, sections } from "@/lib/library";
import { libraryJsonLd, pageMetadata } from "@/lib/seo";
import "../../hire/hire.css";
import "./reading.css";

type Props = { params: Promise<{ section: string; slug?: string[] }> };
export function generateStaticParams() {
  return pages.map(({section, entry}) => ({ section, slug: entry ? [entry.slug] : [] }));
}
async function resolvePage({params}: Props) {
  const { section, slug = [] } = await params;
  return pages.find(p => p.path === "/" + [section, ...slug].join("/")) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return pageMetadata(await resolvePage(props));
}

export default async function Reading(props: Props) {
  const page = await resolvePage(props);
  const { entry, section, label, description } = page;
  const links = entry
    ? entry.related.map(slug => pages.find(p => p.entry?.slug === slug)!)
    : pages.filter(p => p.section === section && p.entry);
  return (
    <div className="wm reading">
      <JsonLd data={libraryJsonLd(page, links)} />
      <a href="#read" className="skip">Skip to content</a>
      <header className="top">
        <div className="wrap">
          <a className="name" href={PAGES.home.path}>{SITE.name}</a>
          <nav aria-label="Sections">
            {(["services", "case-studies", "blog"] as const).map((key, i) =>
              <Link key={key} prefetch={false} href={"/" + key} aria-current={section === key ? "location" : undefined}>
                {["Services", "Case studies", "Blog"][i]}
              </Link>)}
          </nav>
          <Link prefetch={false} className="btn sm gold" href="/hire">Work with me</Link>
        </div>
        <span className="scallop" aria-hidden="true"/>
      </header>
      <main id="read" className="wrap">
        <article>
          <header className="hero">
          {entry && <p className="role"><Link prefetch={false} href={"/" + section}>{sections[section][0]}</Link></p>}
          <h1>{label}</h1>
          <p className="lede">{description}</p>
          {page.type === "article" && <p>By <Link prefetch={false} href="/resume">{SITE.name}</Link></p>}
          </header>
          {entry?.slug === "shopify" && <><StorefrontComparison /><RugComparison /></>}
          {entry?.parts.map(([heading, body]) => <section className="chapter" key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
          {entry?.reference && <p className="shelf"><a href={entry.reference[1]}>{entry.reference[0]}</a></p>}
        </article>
        {entry?.brief && <aside><h2>What to send me</h2><p>{entry.brief}</p>
          <a className="btn gold" href={PROJECT_MAILTO}>Email me about a project</a>
          <p>Working remotely from Jaipur, India. <Link prefetch={false} href="/hire#hours">Check our call times</Link>.</p></aside>}
        {entry && <h2>Related work and reading</h2>}
        <ul className="directory">
          {links.map(p => (
            <li key={p.path}>
              <Link prefetch={false} href={p.path}>
                {entry ? <h3>{p.label}</h3> : <h2>{p.label}</h2>}
                <p>{p.description}</p><span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <footer className="contact"><div className="wrap">
        <h2>Have something in mind?</h2>
        <p><Link prefetch={false} href="/hire">Discuss a project or remote role</Link> · <Link prefetch={false} href="/resume">Resume</Link> · <a href={PAGES.home.path}>Walking tour</a></p>
        <nav className="links" aria-label="More work">
          <Link href="/services">Services</Link><Link href="/case-studies">Case studies</Link><Link href="/blog">Blog</Link>
        </nav>
      </div></footer>
    </div>
  );
}
