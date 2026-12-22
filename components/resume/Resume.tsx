import { PAGES } from "@/lib/data";
import { EDUCATION, PROGRAMS, RESUME, SITE, SKILLS } from "@/lib/data";
import Link from "next/link";
import { Fragment } from "react";
import ContactButton from "./ContactButton";
import "./resume.css";

// The Resume view: the PDF résumé (public/Anubha-Jasoria-Resume.pdf) as a web page,
// in the same order and words, in the haveli's type and colours. A server component:
// it is plain HTML with no JavaScript of its own.

const ext = { target: "_blank", rel: "noopener" } as const;
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function Resume() {
  return (
    <main className="rv">
      <header className="rv-head">
        <div>
          <h1>{SITE.name}</h1>
          <p className="rv-title">{RESUME.title}</p>
          <p className="rv-contact">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <span>{SITE.location}</span>
            <a href={SITE.linkedin} {...ext}>{bare(SITE.linkedin)}</a>
            <a href={SITE.github} {...ext}>{bare(SITE.github)}</a>
            <Link className="rv-hire" href="/hire">Work with me</Link>
          </p>
        </div>
        <div className="rv-acts">
          <ContactButton />
          <a className="rv-btn" href={SITE.resumeUrl} {...ext}>Download PDF</a>
        </div>
      </header>

      <section id="summary" aria-labelledby="h-summary">
        <h2 id="h-summary">Summary</h2>
        <p>{RESUME.summary}</p>
      </section>

      <section id="skills" aria-labelledby="h-skills">
        <h2 id="h-skills">Skills</h2>
        <dl className="rv-skills">
          {SKILLS.map((g) => (
            <div key={g.group}><dt>{g.group}</dt><dd>{g.items.join(", ")}</dd></div>
          ))}
        </dl>
      </section>

      <section id="experience" aria-labelledby="h-exp">
        <h2 id="h-exp">Experience</h2>
        {PROGRAMS.map((p) => (
          <Fragment key={p.org}>
            {p.org === RESUME.careerBreak.before && (
              <div className="rv-row rv-job">
                <h3>{RESUME.careerBreak.name}</h3>
                <p className="rv-when">{RESUME.careerBreak.when}</p>
              </div>
            )}
            <article className="rv-job">
              <div className="rv-row">
                <h3>{p.name}, <span className="rv-at">{p.org}</span></h3>
                <p className="rv-when">{p.when} | {p.place}</p>
              </div>
              <ul>
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </article>
          </Fragment>
        ))}
      </section>

      <section id="projects" aria-labelledby="h-proj">
        <h2 id="h-proj">Selected projects</h2>
        <ul className="rv-proj">
          {RESUME.projects.map((r) => (
            <li key={r.name}>
              <b>{r.name}:</b> {r.line} <span className="rv-muted">{r.stack}</span>
              {r.name === "Qualix IT Solutions" && <> <Link prefetch={false} href="/case-studies/qualix">Read the case study</Link></>}
              {r.link && <> <a href={r.link} {...ext}>{bare(r.link)}</a></>}
            </li>
          ))}
        </ul>
      </section>

      <section id="education" aria-labelledby="h-edu">
        <h2 id="h-edu">Education</h2>
        {EDUCATION.map((e) => (
          <div className="rv-row rv-edu" key={e.name}>
            <h3>{e.name}, <span className="rv-plain">{e.school}</span></h3>
            <p className="rv-when">{e.when}</p>
          </div>
        ))}
      </section>
      <section className="web-only">
        <h2>Freelance projects and remote roles</h2>
        <p>I work from Jaipur with teams worldwide. <Link prefetch={false} href="/hire">Check availability and call times</Link> or explore my <Link prefetch={false} href="/services">development services</Link>.</p>
        <nav className="shelf" aria-label="Portfolio"><Link prefetch={false} href="/case-studies">Case studies</Link><Link prefetch={false} href="/blog">Engineering notes</Link><a href={PAGES.haveli.path}>Walking tour</a></nav>
      </section>
    </main>
  );
}
