import ContactButton from "@/components/resume/ContactButton";
import Link from "next/link";
import { PAGES, PROJECT_MAILTO, ROLE_MAILTO, SITE } from "@/lib/data";
import { hireJsonLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { CityHours, YourHours } from "@/components/hire/Hours";
import "./hire.css";

export const metadata = pageMetadata(PAGES.hire);

// Built ahead as plain HTML, and built again at most a day later, so the city hours below match today's clocks
// even for a visitor with scripts off. (The browser also works them out again on load.)
export const revalidate = 86400;

// A doorknocker, drawn above each door's heading. --knob is the colour of the door behind it.
const Knock = () => (
  <svg className="knock" viewBox="0 0 48 60" aria-hidden="true">
    <circle cx="24" cy="40" r="15.5" fill="none" stroke="currentColor" strokeWidth="4.5" />
    <path d="M17 4h14v10q0 7-7 7t-7-7z" fill="currentColor" />
    <circle cx="24" cy="12" r="2.6" fill="var(--knob)" />
  </svg>
);

const ext = { rel: "noopener" } as const;
// The links to the haveli are plain links that load the page fresh, as the guides' are: a client-side move
// (Next's <Link>) keeps this page's scroll, and the house, which has no element of its own page to scroll to,
// then opens part way down instead of on the street.

// /hire: for clients who need something built and for anyone hiring a developer. Words and styles from
// docs/work-with-me.html and docs/work-with-me.css. Outside app/(haveli), so it is a page of its own, and the
// view switch leaves it alone.
export default function HirePage() {
  return (
    <div className="wm">
      <JsonLd data={hireJsonLd()} />
      <a className="skip" href="#hire-main">Skip to content</a>
      <header className="top">
        <div className="wrap">
          <a className="name" href={PAGES.home.path}>{SITE.name}</a>
          <nav aria-label="Site"><Link href="/resume">Resume</Link><a href={PAGES.home.path}>Walking tour</a></nav>
          <a className="btn sm gold" href="#enquiries">Contact me</a>
        </div>
        <span className="scallop" aria-hidden="true" />
      </header>
      <main id="hire-main">
        <section className="hero">
          <div className="wrap">
            <p className="role">Freelance projects and remote roles</p>
            <h1>Hire a remote full stack developer.</h1>
            <p className="lede">I’m Anubha. I build web and mobile apps from Jaipur, India. I’ve worked remotely with teams in the US and France. I’m open to projects and roles worldwide, including the UK, Canada, Australia and Western Europe. Whether you’re a founder testing a first idea or a team hiring a React engineer, tell me what you need built.</p>
          </div>
        </section>
        <div className="wrap">
          <div className="doors" id="enquiries">
            <section className="door in" aria-labelledby="d1">
              <Knock />
              <p className="kind">For business owners and founders</p>
              <h2 id="d1">Let’s build your project</h2>
              <ul>
                <li>Websites that do not look like a template</li>
                <li>Web apps with logins, dashboards and payments</li>
                <li>Online stores your team can run without a developer</li>
                <li>Mobile apps for iPhone and Android, in React Native</li>
              </ul>
              <p className="fine">I give a project 8 to 12 hours a week, and more when it needs it.</p>
              <div className="acts"><a className="btn gold" href={PROJECT_MAILTO}>Request a project quote</a><a className="btn" href={PAGES.home.path}>See my work</a></div>
            </section>
            <section className="door out" aria-labelledby="d2">
              <Knock />
              <p className="kind">For recruiters and hiring teams</p>
              <h2 id="d2">Hire me for a remote role</h2>
              <ul>
                <li>4+ years in React, React Native, TypeScript and Next.js</li>
                <li>Promoted to team lead twice. I lead 6 engineers today</li>
                <li>Firebase and Node.js on the back end</li>
                <li>Remote with teams in the US and France</li>
              </ul>
              <p className="fine">The full story, role by role, is on my resume.</p>
              <div className="acts"><Link className="btn" href="/resume">See my resume</Link><a className="btn" href={ROLE_MAILTO}>Send me a role</a></div>
            </section>
          </div>
          <nav className="explore" aria-label="Explore my work">
            <Link prefetch={false} href="/services">Services <span aria-hidden="true">→</span></Link>
            <Link prefetch={false} href="/case-studies">Case studies <span aria-hidden="true">→</span></Link>
            <Link prefetch={false} href="/blog">Engineering notes <span aria-hidden="true">→</span></Link>
          </nav>
          <p className="notfor"><b>One honest note.</b> I build custom, in code. If a WordPress or Shopify theme does the job, you do not need me, and I will tell you so. If you have outgrown your theme, I can build you a custom storefront with Shopify still running behind it. That is called <Link href="/services/shopify">headless Shopify</Link>.</p>
        </div>
        <section className="sec tint" aria-labelledby="h-how">
          <div className="wrap">
            <h2 id="h-how">How a project runs</h2>
            <ol className="steps">
              <li><h3>You email me what you need</h3><p>A few lines is plenty. A link to your current site helps.</p></li>
              <li><h3>I reply within a day</h3><p>With questions, or with a quote and a timeline.</p></li>
              <li><h3>We agree it in writing</h3><p>What I will build, the price and the dates, before any work starts.</p></li>
              <li><h3>I build, you watch</h3><p>You get a live preview link early, and an update every week.</p></li>
            </ol>
          </div>
        </section>
        <section id="hours" className="sec" aria-labelledby="h-when">
          <div className="wrap">
            <h2 id="h-when">When you can reach me</h2>
            <div className="hours">
              <div>
                <p className="big">Calls from 9 am to 9 pm India time, Monday to Saturday.</p>
                <YourHours />
                <p className="note">On the US West Coast our days barely meet, so email works best. I reply within a day.</p>
              </div>
              <div><CityHours day={new Date().toISOString()} /></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="contact">
        <div className="wrap">
          <h2>The door is open.</h2>
          <p>Tell me about your project and timeline, or send the role description and the hours your team needs to overlap.</p>
          <a className="mail" href={PROJECT_MAILTO}>{SITE.email}</a>
          <div className="acts"><a className="btn gold" href={PROJECT_MAILTO}>Request a project quote</a><a className="btn" href={ROLE_MAILTO}>Send me a role</a><ContactButton className="btn gold" /></div>
          <p className="links"><a href={SITE.linkedin} {...ext}>LinkedIn</a><a href={SITE.github} {...ext}>GitHub</a><Link href="/resume">Resume</Link></p>
        </div>
      </footer>
    </div>
  );
}
