// The haveli's markup, copied from docs/haveli-reference.html (lines 306-429).
// It stays an HTML string on purpose: the ported script in HaveliView.tsx drives
// this DOM directly, exactly as in the prototype, and React never re-renders it.
// Only the doors, the role cards and the contact links are built from lib/data.ts.
import { PROGRAMS, PROJECTS, SITE } from "@/lib/data";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The look of each door: colour, canvas painter and button text, from the prototype.
// Keyed by project name so a reordered PROJECTS list keeps each door's look.
const DOOR_LOOK: Record<string, { pc: string; art: string; cta: string }> = {
  "Qualix IT Solutions": { pc: "#1F3CFF", art: "qualix", cta: "Open the site" },
  "Match & Set": { pc: "#00775A", art: "match", cta: "See all work" },
  "Bollywood Mehfil": { pc: "#A8125E", art: "mehfil", cta: "Play the game" },
  Cartographia: { pc: "#1E2A5A", art: "carto", cta: "See all work" },
  "Silica Sand & Quartz Trading": { pc: "#8A4B08", art: "silica", cta: "See all work" },
};
const FALLBACK_LOOK = { pc: "#1E2A5A", art: "carto", cta: "See all work" };

const doors = PROJECTS.map((p) => {
  const look = DOOR_LOOK[p.name] ?? FALLBACK_LOOK;
  const name = esc(p.name);
  const meta = esc([p.category, p.status].filter(Boolean).join(" · "));
  // The prototype sends doors without a live site to the full work page.
  const href = esc(p.url || "/work");
  return `<div><button type="button" class="pdoor" style="--pc:${look.pc}" aria-label="Open ${name}" data-pc="${look.pc}" data-art="${look.art}" data-name="${name}" data-meta="${meta}" data-desc="${esc(p.desc)}" data-href="${href}" data-cta="${look.cta}"><canvas data-art="${look.art}" width="360" height="600"></canvas><i class="pdL"></i><i class="pdR"></i></button><p class="pd-name">${name}</p><p class="pd-meta">${meta}</p></div>`;
}).join("");

// The fort road climbs from the oldest role to the newest, so PROGRAMS (newest first) is reversed.
const oldestFirst = [...PROGRAMS].reverse();
const year = (when: string) => when.match(/\d{4}/)?.[0] ?? "";
const picks = oldestFirst
  .map((p, i) => `<button type="button" role="tab" data-k="${i}">${year(p.when)}</button>`)
  .join("");
const roles = oldestFirst
  .map(
    (p) =>
      `<article class="rc" hidden><p class="rc-when">${esc(p.when)}</p><h3>${esc(p.name)}</h3><p class="rc-co">${esc(p.company)}</p><p class="rc-what">${esc(p.desc)}</p></article>`,
  )
  .join("");

/** The fort has exactly five gates; the ported script assumes five roles. */
export const GATE_YEARS = oldestFirst.map((p) => year(p.when));

export const HAVELI_MARKUP = `<div class="hv">
<section class="hv-scene"><div class="hv-pin">
<div class="l l-sky"><canvas class="stars" width="1200" height="420"></canvas><i class="sun"></i><svg class="moon" viewBox="-50 -50 100 100" aria-hidden="true"><circle class="moon-dark" r="50"/><path class="moon-lit"/></svg><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i><i class="cloud c4"></i>
<svg class="kite" style="left:18%;top:8vh" viewBox="0 0 44 70" aria-hidden="true"><path d="M22 2L40 24L22 46L4 24Z" fill="#D0352B"/><path d="M22 2V46M4 24H40" stroke="#FFF4E4" stroke-width="1.5"/><path d="M22 46Q30 56 20 68" fill="none" stroke="#1E2A5A" stroke-width="1.5"/></svg>
<svg class="kite" style="left:36%;top:4vh;width:32px" viewBox="0 0 44 70" aria-hidden="true"><path d="M22 2L40 24L22 46L4 24Z" fill="#1E2A5A"/><path d="M22 2V46M4 24H40" stroke="#F3B33D" stroke-width="1.5"/><path d="M22 46Q14 56 24 68" fill="none" stroke="#1E2A5A" stroke-width="1.5"/></svg>
<svg class="kite" style="left:82%;top:15vh;width:36px" viewBox="0 0 44 70" aria-hidden="true"><path d="M22 2L40 24L22 46L4 24Z" fill="#F3B33D"/><path d="M22 2V46M4 24H40" stroke="#D0352B" stroke-width="1.5"/><path d="M22 46Q30 56 20 68" fill="none" stroke="#1E2A5A" stroke-width="1.5"/></svg>
</div>
<div class="l l-hills" style="--d:8;--zk:.12"><svg viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true"><path class="f-h1" d="M0 300V190Q180 90 360 170T720 130T1080 170T1440 110V300Z"/><g class="f-h1"><path d="M930 172h320v-24h-12v-10h-16v10h-22v-10h-16v10h-22v-10h-16v10h-22v-10h-16v10h-22v-10h-16v10h-22v-10h-16v10h-22v-10h-16v10h-26Z"/><rect x="952" y="112" width="34" height="48"/><circle cx="969" cy="112" r="17"/><rect x="1074" y="104" width="34" height="56"/><circle cx="1091" cy="104" r="17"/><rect x="1196" y="114" width="34" height="46"/><circle cx="1213" cy="114" r="17"/></g></svg></div>
<div class="l l-city" style="--d:15;--zk:.3"><svg viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true"><path class="f-h2" d="M0 200V120h60v-30h40v30h50V70a25 25 0 0 1 50 0v50h70v-50h30v-20h30v20h30v50h80V90a30 30 0 0 1 60 0v30h60v-40h50v40h70V60a22 22 0 0 1 44 0v60h90v-30h40v30h60V80a28 28 0 0 1 56 0v40h80v-50h36v50h70v-30h50v30h64v-40h60v40h70v-36h40v36h66V200Z"/></svg><i class="mist"></i></div>
<div class="l l-wall" style="--d:24;--zk:1.7"><div class="wallbox"><div class="plinth"></div></div>
<div class="hv-nav"><div class="hv-id"><span class="now-time">Jaipur</span><button type="button" class="now-w" aria-label="Weather. Press to preview another kind of weather.">Clear</button><button type="button" class="now-reset" hidden>Back to now</button></div><nav aria-label="Sections"><a href="#how">How I work</a><a href="#exp">Experience</a><a href="#work">Work</a><a href="#contact">Contact</a></nav></div>
<div class="hero-copy">
<p style="font-weight:500">Full stack developer and team lead, Jaipur</p>
<h1>Anubha Jasoria</h1>
<p class="lede">I take an idea from blank canvas to a live, polished product in React, React Native, Next.js and Firebase.</p>
<div class="hero-cta"><button type="button" class="hv-btn gold enter">Come in</button><a class="hv-btn" href="#contact">Get in touch</a></div>
</div>
<div class="doorbox"><svg class="door" viewBox="0 0 520 680" role="img" aria-label="An arched door. Click it to walk in.">
<defs><clipPath id="arch"><path d="M90 680V300A40 40 0 0 1 104 238A38 38 0 0 1 140 190A40 40 0 0 1 196 160A42 42 0 0 1 260 140A42 42 0 0 1 324 160A40 40 0 0 1 380 190A38 38 0 0 1 416 238A40 40 0 0 1 430 300V680Z"/></clipPath><radialGradient id="glow" cx="0.5" cy="0.62" r="0.7"><stop offset="0" stop-color="#FFF6DC"/><stop offset="0.5" stop-color="#F7C873"/><stop offset="1" stop-color="#C9742B"/></radialGradient></defs>
<rect class="f-wallhi" x="46" y="96" width="428" height="584"/><rect class="s-trim" x="46" y="96" width="428" height="584" stroke-width="3"/>
<g clip-path="url(#arch)"><rect x="80" y="120" width="360" height="560" fill="url(#glow)"/>
<g fill="#B5651D" opacity="0.5"><path d="M122 680V540a38 38 0 0 1 76 0V680Z"/><path d="M222 680V540a38 38 0 0 1 76 0V680Z"/><path d="M322 680V540a38 38 0 0 1 76 0V680Z"/><rect x="80" y="470" width="360" height="14"/></g>
<g class="leafL"><rect class="f-door" x="80" y="120" width="180" height="560"/><g fill="none" stroke="#4455A0" stroke-width="3"><rect x="106" y="320" width="126" height="130"/><rect x="106" y="476" width="126" height="170"/></g><g class="f-gold"><circle cx="124" cy="296" r="5"/><circle cx="169" cy="296" r="5"/><circle cx="214" cy="296" r="5"/><circle cx="242" cy="468" r="9"/></g></g>
<g class="leafR"><rect class="f-door2" x="260" y="120" width="180" height="560"/><g fill="none" stroke="#4455A0" stroke-width="3"><rect x="288" y="320" width="126" height="130"/><rect x="288" y="476" width="126" height="170"/></g><g class="f-gold"><circle cx="306" cy="296" r="5"/><circle cx="351" cy="296" r="5"/><circle cx="396" cy="296" r="5"/><circle cx="278" cy="468" r="9"/></g></g></g>
<path class="s-ink" stroke-width="7" d="M90 680V300A40 40 0 0 1 104 238A38 38 0 0 1 140 190A40 40 0 0 1 196 160A42 42 0 0 1 260 140A42 42 0 0 1 324 160A40 40 0 0 1 380 190A38 38 0 0 1 416 238A40 40 0 0 1 430 300V680"/>
<g class="f-trim"><circle cx="92" cy="150" r="14"/><circle cx="428" cy="150" r="14"/></g><g class="f-wall"><circle cx="92" cy="150" r="6"/><circle cx="428" cy="150" r="6"/></g>
<g class="toran"><path d="M40 70Q260 150 480 70" fill="none" stroke="#3E7A4E" stroke-width="3"/><g class="f-gold"><circle cx="70" cy="80" r="10"/><circle cx="112" cy="92" r="10"/><circle cx="156" cy="101" r="10"/><circle cx="202" cy="107" r="10"/><circle cx="260" cy="110" r="12"/><circle cx="318" cy="107" r="10"/><circle cx="364" cy="101" r="10"/><circle cx="408" cy="92" r="10"/><circle cx="450" cy="80" r="10"/></g><g fill="#F58A2C"><circle cx="91" cy="86" r="7"/><circle cx="134" cy="97" r="7"/><circle cx="179" cy="104" r="7"/><circle cx="231" cy="109" r="7"/><circle cx="289" cy="109" r="7"/><circle cx="341" cy="104" r="7"/><circle cx="386" cy="97" r="7"/><circle cx="429" cy="86" r="7"/></g></g>
</svg></div>
</div>
<div class="l l-fore" style="--d:52;--zk:3.2"><div class="valance"></div>
<svg class="plant pl" viewBox="0 0 200 260" aria-hidden="true"><g class="f-leaf"><ellipse cx="100" cy="110" rx="22" ry="92" transform="rotate(-34 100 190)"/><ellipse cx="100" cy="100" rx="22" ry="100" transform="rotate(-8 100 190)"/><ellipse cx="100" cy="110" rx="22" ry="92" transform="rotate(20 100 190)"/><ellipse cx="100" cy="130" rx="20" ry="74" transform="rotate(46 100 190)"/><ellipse cx="100" cy="130" rx="20" ry="74" transform="rotate(-58 100 190)"/></g><path class="f-trim" d="M52 190h96l-12 70H64Z"/><rect class="f-gold" x="46" y="182" width="108" height="14" rx="4"/></svg>
<svg class="plant pr" viewBox="0 0 200 260" aria-hidden="true"><g class="f-leaf"><ellipse cx="100" cy="110" rx="22" ry="92" transform="rotate(-34 100 190)"/><ellipse cx="100" cy="100" rx="22" ry="100" transform="rotate(-8 100 190)"/><ellipse cx="100" cy="110" rx="22" ry="92" transform="rotate(20 100 190)"/><ellipse cx="100" cy="130" rx="20" ry="74" transform="rotate(46 100 190)"/></g><path class="f-trim" d="M52 190h96l-12 70H64Z"/><rect class="f-gold" x="46" y="182" width="108" height="14" rx="4"/></svg>
</div>
<canvas class="rain" aria-hidden="true"></canvas>
<button class="lamp" type="button" aria-label="Lamp chain. Pull it to move on to the next time of day.">
<svg viewBox="0 0 90 320" aria-hidden="true"><line class="lamp-rod" x1="45" y1="0" x2="45" y2="58"/><g class="lamp-body" transform="translate(45 58)"><circle class="lamp-halo" cy="50" r="70"/><path d="M-10 0h20l9 13h-38Z" fill="#8A5510"/><path d="M-21 13h42l7 66h-56Z" fill="#B9791A"/><path class="lamp-glass" d="M-15 20h30l5 52h-40Z"/><path d="M-24 79h48l-9 15h-30Z" fill="#8A5510"/><line class="lamp-pull" x1="0" y1="94" x2="0" y2="150"/><circle class="lamp-ring" cy="159" r="9"/></g></svg>

</button>

<p class="hv-cue">Click the door, or scroll, to walk in</p>
</div></section>

<section class="hv-court" data-sec="how">
<div class="arcade" aria-hidden="true"></div>
<button type="button" class="street-sign" aria-label="Back to the front door"><span class="arr" aria-hidden="true">&uarr;</span> Front door</button>
<svg class="lantern la" viewBox="0 0 64 150" aria-hidden="true"><path d="M32 0V34" stroke="#B9791A" stroke-width="3"/><path d="M14 44h36l8 60H6Z" fill="#B9791A"/><path class="flame" d="M18 50h28l6 48H12Z"/><path d="M10 104h44l-8 14H18Z" fill="#8A5510"/><path d="M22 34h20l6 10H16Z" fill="#8A5510"/></svg>
<svg class="lantern lb" viewBox="0 0 64 150" aria-hidden="true"><path d="M32 0V34" stroke="#B9791A" stroke-width="3"/><path d="M14 44h36l8 60H6Z" fill="#B9791A"/><path class="flame" d="M18 50h28l6 48H12Z"/><path d="M10 104h44l-8 14H18Z" fill="#8A5510"/><path d="M22 34h20l6 10H16Z" fill="#8A5510"/></svg>
<div class="hv-wrap">
<div class="why">
<div class="why-text"><h2>Why a haveli?</h2>
<p>I live and work in Jaipur. Here a haveli is a house built around a courtyard, made by hand, with a door that stays open for guests. I build products the same way: a clear plan, care in the small details, and room for the people who use them. So this portfolio is a house. Walk around.</p></div>
<nav class="plan" aria-label="House plan"><p>House plan</p>
<a href="#how"><b>The courtyard</b><span>How I work</span></a>
<a href="#exp"><b>The fort road</b><span>Where I've worked</span></a>
<a href="#work"><b>The five doors</b><span>What I've built</span></a>
<a href="#contact"><b>The gate</b><span>Get in touch</span></a>
</nav>
</div>
<div class="court-head"><h2>Obsessive about craft. Honest about the work.</h2><p>Jaipur is known for cutting and polishing gemstones. These are my six facets. Pick one up.</p></div>
<div class="facets">
<div class="gems" role="tablist" aria-label="Six facets of how I work">
<button type="button" role="tab" class="gem" data-g="8,0.39,1,#D0314B" data-d="I stay with a problem until it works. If it ships, it ships polished."><span>Relentless finisher</span></button>
<button type="button" role="tab" class="gem" data-g="8,0.39,1.22,#1F9D6B" data-d="Give me a blank canvas and real constraints. I find the idea that feels effortless."><span>Creative mind</span></button>
<button type="button" role="tab" class="gem" data-g="6,0.52,1,#2C5BD6" data-d="Off spacing, a wrong palette, a janky transition. I catch it before you do."><span>A designer's eye</span></button>
<button type="button" role="tab" class="gem" data-g="10,0.31,1,#E89A12" data-d="New stack, new domain, new tool. I ramp up fast and enjoy it."><span>Always learning</span></button>
<button type="button" role="tab" class="gem" data-g="5,-1.57,1,#8A4FD0" data-d="What I do well, where I'd bring in help, what fits your timeline. No surprises."><span>Honest, always</span></button>
<button type="button" role="tab" class="gem" data-g="12,0.26,1,#2FA9C7" data-d="Wireframe to a live, responsive, accessible product. No handoff gap."><span>End-to-end</span></button>
</div>
<div class="gem-card" role="tabpanel"><h3></h3><p></p></div>
</div>
</div>
<div class="floorbox" aria-hidden="true"><div class="floor"></div></div>
</section>

<section class="hv-roof" data-sec="exp"><div class="hv-wrap">
<div class="work-head"><h2>Where I've worked</h2><p>Five gates on the road up to the fort, one for each role. Drag the elephant along the road, or pick a gate.</p></div>
<div class="roof-grid">
<svg class="fort" viewBox="0 0 560 520" aria-hidden="true">
<defs><clipPath id="win"><path d="M20 520V260A260 250 0 0 1 540 260V520Z"/></clipPath><linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky-a)"/><stop offset="1" style="stop-color:var(--sky-b)"/></linearGradient></defs>
<g clip-path="url(#win)">
<rect width="560" height="520" fill="url(#fsky)"/>
<path class="f-h2" d="M0 520V360Q150 250 300 156Q440 230 560 350V520Z"/>
<g fill="#E2A85C"><rect x="228" y="118" width="144" height="46"/><path d="M228 118v-10h14v10h12v-10h14v10h12v-10h14v10h12v-10h14v10h12v-10h14v10h12v-10h14v10Z"/><rect x="214" y="96" width="30" height="68"/><circle cx="229" cy="96" r="15"/><rect x="356" y="96" width="30" height="68"/><circle cx="371" cy="96" r="15"/></g>
<path d="M288 164v-22a12 12 0 0 1 24 0v22Z" fill="#7A4A1C"/>
<path class="road" d="M70 500L430 452L150 392L410 330L190 268L300 200L300 168" fill="none" stroke="#FFF4E4" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>
<g class="gates"></g>
<g class="ele"><circle class="ele-ring" cy="-26" r="40"/><g class="ele-in">
<path d="M-26 -30q-8 6 -6 16" stroke="#6E7488" stroke-width="3" fill="none" stroke-linecap="round"/>
<g class="legA" fill="#6E7488"><rect x="-19" y="-16" width="8" height="16" rx="3"/><rect x="7" y="-16" width="8" height="16" rx="3"/></g>
<g class="legB" fill="#7D8499"><rect x="-9" y="-16" width="8" height="16" rx="3"/><rect x="16" y="-16" width="8" height="16" rx="3"/></g>
<ellipse cx="0" cy="-27" rx="25" ry="16" fill="#8A91A6"/><circle cx="24" cy="-32" r="13" fill="#8A91A6"/>
<path d="M33 -30q10 6 6 26" stroke="#8A91A6" stroke-width="7" fill="none" stroke-linecap="round"/>
<ellipse cx="17" cy="-32" rx="8" ry="11" fill="#6E7488"/><circle cx="28" cy="-35" r="1.8" fill="#1E2A5A"/>
<path d="M31 -24l7 3" stroke="#FFF4E4" stroke-width="3" stroke-linecap="round"/>
<rect x="-15" y="-43" width="28" height="22" rx="3" fill="#D0352B"/><rect x="-15" y="-25" width="28" height="4" fill="#F3B33D"/>
<path d="M-9 -43v-10a8 8 0 0 1 16 0v10Z" fill="#F3B33D"/><circle cx="24" cy="-44" r="3" fill="#F3B33D"/>
</g></g>
</g>
<path class="s-ink" stroke-width="7" d="M20 520V260A260 250 0 0 1 540 260V520"/>
</svg>
<div class="role-side"><div class="gate-pick" role="tablist" aria-label="Pick a role by year">${picks}</div><div class="role-card" aria-live="polite">${roles}</div></div>
</div>
</div></section>

<section class="hv-work" data-sec="work"><div class="hv-wrap">
<div class="work-head"><h2>Five doors. Open one.</h2><p>Each door leads to a project. Point at one to peek, click to step inside.</p></div>
<div class="pdoors">${doors}</div>
</div></section>

<section class="hv-gate" data-sec="contact">
<svg class="gate-toran" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30Q360 110 720 60T1440 30" fill="none" stroke="#3E7A4E" stroke-width="3"/><g id="gate-beads"></g></svg>
<div class="hv-wrap">
<h2>The door is open.</h2>
<p style="max-width:34em;font-size:21px">Open to freelance projects and full-time roles. Based in India, working remote.</p>
<a class="gate-mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
<div class="gate-links"><a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a><a href="${esc(SITE.github)}" target="_blank" rel="noopener">GitHub</a><a href="${esc(SITE.resumeUrl)}" target="_blank" rel="noopener">Résumé</a></div>
</div>
</section>

<div class="room" role="dialog" aria-modal="true" aria-labelledby="room-title" hidden>
<canvas width="1200" height="800" aria-hidden="true"></canvas>
<div class="room-in"><p class="room-meta"></p><h2 id="room-title"></h2><p class="room-desc"></p>
<div class="room-act"><a class="hv-btn gold room-link" target="_blank" rel="noopener"></a><button type="button" class="hv-btn room-back">Step back out</button></div></div>
</div>
</div>`;
