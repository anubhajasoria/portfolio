// The haveli's behaviour, ported from the <script> in docs/haveli-reference.html
// (lines 474-699). The logic, numbers and timings are kept as they are.
// What changed for the app:
//  - the view switch, localStorage and hash handling moved to components/ViewSwitch.tsx;
//  - every listener, timer, frame loop and request is undone by the returned cleanup,
//    so leaving the page (or React's development double mount) leaves nothing running;
//  - the two DOM insertions (gem pictures, gate beads) are safe to run twice.

import { JAIPUR_PLACES } from "@/lib/data";
import { ART, rnd } from "./art";
import { mapIntro } from "./markup";

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/* My Jaipur: a map with north at the top that fills the page under the sky. Places sit roughly where they are in the city. Distances are squeezed so the far ones fit, but every direction is true. Roads join the places, and the rickshaw drives along them. */
const NODES: Record<string, [number, number]> = {sagar:[1000,108],amber:[1058,170],jal:[922,238],ngate:[890,300],garh:[792,246],mid:[890,338],govind:[840,338],bc:[890,366],cp:[780,366],sgate:[890,420],johri:[890,396],mi0:[890,446],mi1:[790,446],gh:[700,440],xav:[670,405],native:[530,392],aj1:[580,452],meraaki:[415,452],cpw:[680,330],sik:[530,245],school:[390,150],stat:[700,500],half:[625,520],nat:[500,548],opera:[740,548],cpark:[840,520],s2:[890,484],raja:[1004,512],jhalana:[1132,566],
  west:[-14,492],delhi:[1126,-14],agra:[1514,468],tonk:[694,654],sikar:[444,-14],east:[1000,366]}; // the last row are the roads that leave the map
// each road: from, to, 0 for a main road or 1 for a lane, and an optional bend (0 keeps it straight)
const ROADS: [string, string, number, number?][] = [['sagar','amber',0],['amber','jal',0],['jal','ngate',0],['amber','delhi',0,0],['ngate','mid',1,0],['ngate','garh',1],['mid','govind',1,0],['mid','bc',1,0],['bc','cp',1,0],['bc','east',1,0],['bc','johri',1,0],['johri','sgate',1,0],['sgate','mi0',1,0],['mi0','mi1',0,.04],['mi1','gh',0,-.04],['mi0','agra',0,.05],
  ['gh','xav',1],['xav','native',1],['gh','aj1',0,.05],['aj1','meraaki',0,-.04],['meraaki','west',0,.05],['cp','cpw',0],['cpw','sik',0],['sik','school',0],['school','sikar',0],['native','sik',1],['cpw','gh',1],
  ['gh','stat',0,0],['stat','tonk',0,.03],['stat','half',1],['half','nat',1],['stat','cpark',1],['cpark','s2',1],['s2','raja',1],['raja','jhalana',1],['s2','mi0',1,0]];
const PLACES = JAIPUR_PLACES; // kind, name and line are shown in the map's plate; node and art place and draw the marker
const hall = (bg: string, roof: string, flag: string) =>`<rect width="100" height="120" fill="${bg}"/><path d="M50 44v-16" stroke="#1E2A5A" stroke-width="2"/><path d="M50 28h13l-3 4l3 4h-13z" fill="${flag}"/><rect x="18" y="66" width="64" height="44" fill="#FFF4E4"/><path d="M14 66L50 42L86 66Z" fill="${roof}"/><path d="M26 72h6v32h-6zM40 72h6v32h-6zM54 72h6v32h-6zM68 72h6v32h-6z" fill="#D9C9B0"/><path d="M45 110v-14a5 5 0 0 1 10 0v14z" fill="#8A4B2A"/><rect x="10" y="110" width="80" height="6" fill="#D9C9B0"/>`;
const steam='<path d="M38 34q-5-6 0-12M50 32q-5-6 0-12M62 34q-5-6 0-12" fill="none" stroke="#C2504A" stroke-width="3" stroke-linecap="round"/>';
const STOP_ART: Record<string, string> = {
  sagar:'<rect width="100" height="120" fill="#F6C89B"/><path d="M0 84V60Q28 34 52 54Q76 38 100 58V84Z" fill="#C9735F"/><path d="M30 54v-12h5v4h5v-4h5v4h5v-4h5v12z" fill="#F1C27A"/><rect y="80" width="100" height="40" fill="#5FA8D8"/><path d="M14 92h34M52 102h32M24 110h22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>',
  school:hall('#FFE3A8','#1E2A5A','#C2504A')+'<circle cx="50" cy="56" r="5" fill="#FFF4E4"/>',
  jhalana:'<rect width="100" height="120" fill="#CFE3B8"/><path d="M0 120V98Q30 76 54 88Q78 74 100 92V120Z" fill="#8FB37A"/><circle cx="30" cy="44" r="9" fill="#C98A22"/><circle cx="70" cy="44" r="9" fill="#C98A22"/><circle cx="30" cy="45" r="4.5" fill="#3A2408"/><circle cx="70" cy="45" r="4.5" fill="#3A2408"/><ellipse cx="50" cy="66" rx="27" ry="25" fill="#E9AD3C"/><ellipse cx="50" cy="78" rx="13" ry="10" fill="#FFF1D6"/><path d="M45 72h10l-5 6z" fill="#3A2408"/><path d="M50 78v5M50 83q-4 4-8 1M50 83q4 4 8 1" fill="none" stroke="#3A2408" stroke-width="2" stroke-linecap="round"/><ellipse cx="39" cy="62" rx="4" ry="3" fill="#3A2408"/><ellipse cx="61" cy="62" rx="4" ry="3" fill="#3A2408"/><g fill="#3A2408"><circle cx="50" cy="48" r="2.6"/><circle cx="41" cy="50" r="2.2"/><circle cx="59" cy="50" r="2.2"/><circle cx="28" cy="66" r="2.4"/><circle cx="72" cy="66" r="2.4"/><circle cx="31" cy="76" r="2"/><circle cx="69" cy="76" r="2"/></g>',
  garh:'<rect width="100" height="120" fill="#FFD9A8"/><circle cx="70" cy="52" r="17" fill="#F6A23C"/><path d="M0 120V96Q28 58 52 54Q78 60 100 92V120Z" fill="#8FB37A"/><path d="M18 118L34 100L26 92L44 78L38 70L50 58" fill="none" stroke="#FFF4E4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 6"/><path d="M44 56V40Q44 28 52 18Q60 28 60 40V56Z" fill="#C2504A"/><path d="M52 18V8" stroke="#1E2A5A" stroke-width="2"/><path d="M52 8h9l-3 3l3 3h-9z" fill="#E8641E"/><path d="M49 56v-8a3 3 0 0 1 6 0v8z" fill="#FFF4E4"/>',
  raja:'<rect width="100" height="120" fill="#FFE3BA"/>'+steam+'<path d="M24 46v44M76 46v44" stroke="#8A4B2A" stroke-width="3"/><path d="M12 50L22 30H78L88 50Z" fill="#C2504A"/><path d="M31 30L26 50H40L42 30ZM58 30L60 50H74L69 30Z" fill="#FFF4E4"/><rect x="16" y="68" width="68" height="24" rx="3" fill="#1E2A5A"/><rect x="16" y="68" width="68" height="6" fill="#F3B33D"/><circle cx="32" cy="100" r="9" fill="#8A4B2A"/><circle cx="32" cy="100" r="3" fill="#FFF4E4"/><circle cx="68" cy="100" r="9" fill="#8A4B2A"/><circle cx="68" cy="100" r="3" fill="#FFF4E4"/>',
  johri:'<rect width="100" height="120" fill="#F6E3C4"/><path d="M20 78a30 30 0 0 1 60 0z" fill="#1E2A5A"/><circle cx="50" cy="46" r="4.5" fill="#F3B33D"/><path d="M33 68a18 18 0 0 1 11-12" fill="none" stroke="#FFF4E4" stroke-width="3" stroke-linecap="round" opacity=".55"/><rect x="12" y="78" width="76" height="7" rx="3.5" fill="#F3B33D"/><g fill="none" stroke="#8A4B2A" stroke-width="3.2" stroke-linecap="round"><circle cx="36" cy="101" r="5.5"/><path d="M41.5 101h22M57 101v6M63.5 101v6"/></g>',
  govind:'<rect width="100" height="120" fill="#FFD08A"/><path d="M50 26v-14" stroke="#1E2A5A" stroke-width="2"/><path d="M50 12h12l-4 4l4 4h-12z" fill="#E8641E"/><path d="M36 92V68Q36 42 50 24Q64 42 64 68V92Z" fill="#C2504A"/><path d="M18 92V78Q18 64 26 54Q34 64 34 78V92ZM66 92V78Q66 64 74 54Q82 64 82 78V92Z" fill="#D8766D"/><path d="M45 92v-12a5 5 0 0 1 10 0v12z" fill="#FFF4E4"/><path d="M12 92h76v8H12zM6 100h88v8H6z" fill="#FFF4E4"/>',
  meraaki:'<rect width="100" height="120" fill="#CDE8D6"/>'+steam+'<path d="M20 62h60a30 30 0 0 1-60 0z" fill="#C2504A"/><rect x="16" y="58" width="68" height="6" rx="3" fill="#FFF4E4"/><path d="M38 92h24v6H38z" fill="#8E3A45"/><path d="M58 58L86 30M64 58L90 36" stroke="#8A4B2A" stroke-width="3" stroke-linecap="round"/>',
  native:'<rect width="100" height="120" fill="#2A1840"/><path d="M28 38h44L50 66Z" fill="#F3B33D"/><path d="M24 34h52L50 68Z" fill="none" stroke="#FFF4E4" stroke-width="3" stroke-linejoin="round"/><path d="M50 68v28M36 98h28" stroke="#FFF4E4" stroke-width="3" stroke-linecap="round"/><circle cx="66" cy="34" r="7" fill="#C2504A"/><path d="M66 27v-8" stroke="#5DA877" stroke-width="3" stroke-linecap="round"/>',
  xavier:hall('#CFE6F5','#C2504A','#F3B33D'),
  coffee:'<rect width="100" height="120" fill="#EAD7C3"/>'+steam.replace(/#C2504A/g,'#8A4B2A')+'<path d="M70 58h6a9 9 0 0 1 0 18h-8" fill="none" stroke="#FFF4E4" stroke-width="5"/><path d="M26 50h46v18a23 23 0 0 1-46 0z" fill="#FFF4E4"/><ellipse cx="49" cy="51" rx="20" ry="4" fill="#6B3A1E"/><rect x="18" y="96" width="62" height="6" rx="3" fill="#C9A98A"/>',
  opera:'<rect width="100" height="120" fill="#F4E0B8"/><circle cx="50" cy="62" r="36" fill="#D99A4A"/><circle cx="50" cy="62" r="29" fill="#F6CF7A"/><circle cx="40" cy="52" r="6" fill="#C2504A"/><circle cx="62" cy="56" r="6" fill="#C2504A"/><circle cx="48" cy="74" r="6" fill="#C2504A"/><circle cx="66" cy="74" r="4" fill="#C2504A"/><path d="M52 46q6-4 8 2q-6 4-8-2zM34 66q6-4 8 2q-6 4-8-2zM58 82q6-4 8 2q-6 4-8-2z" fill="#3E8A55"/>',
  ice:'<rect width="100" height="120" fill="#FFD3E0"/><path d="M36 62L50 108L64 62Z" fill="#E0A84E"/><path d="M41 78l18-8M45 92l12-6" stroke="#B9822F" stroke-width="2"/><circle cx="50" cy="52" r="17" fill="#F58FB0"/><circle cx="50" cy="32" r="13" fill="#FFF4E4"/><circle cx="56" cy="20" r="4" fill="#C2504A"/>',
  park:'<rect width="100" height="120" fill="#BFE0F2"/><path d="M0 120V90Q50 78 100 90V120Z" fill="#5DA877"/><path d="M26 96V70M74 100V78" stroke="#8A4B2A" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="62" r="15" fill="#3E8A55"/><circle cx="74" cy="72" r="12" fill="#3E8A55"/><path d="M52 98V20" stroke="#1E2A5A" stroke-width="2.5"/><path d="M52 20h22v5H52z" fill="#E8641E"/><path d="M52 25h22v5H52z" fill="#FFF4E4"/><path d="M52 30h22v5H52z" fill="#3E8A55"/>'
};

// showJaipur moves the address to /jaipur through the Next.js router, which also brings the page's own head tags.
// It is used when the roof was opened from an older link; ordinary moves change the address directly (see note below).
export function runHaveli(A: HTMLElement, showJaipur: () => void): () => void {
  const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = A) => r.querySelector(s) as T;
  const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = A) => [...r.querySelectorAll<T>(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  // Cleanup: one abort removes every listener; timers and frames are tracked.
  const ac = new AbortController();
  const on = { signal: ac.signal };
  let alive = true;
  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => { timers.delete(id); if (alive) fn(); }, ms);
    timers.add(id);
    return id;
  };

  $$<HTMLCanvasElement>("canvas[data-art]").forEach((c) => { try { ART[c.dataset.art!](c.getContext("2d")!, c.width, c.height); } catch {} });
  const shownAt = performance.now();

  /* ---------- Haveli view ---------- */
  const hv = $(".hv"), scene = $(".hv-scene"), pin = $(".hv-pin"), doorbox = $(".doorbox"), door = $<SVGSVGElement>(".door"), leafL = $<SVGGElement>(".leafL"), leafR = $<SVGGElement>(".leafR"), wallbox = $(".wallbox");
  const lans = $$<SVGSVGElement>(".lantern"), court = $(".hv-court");
  let dO = 0, dHover = false, lastArrive = "", pv = -1, lastNow = 0, walkScale = 2.5, inside = false, afterIn: (() => void) | null = null; const par = { x: 0, y: 0, tx: 0, ty: 0 };
  // Knock on the door: any [data-bell] asks for the contact form. HaveliView listens and opens BellModal.
  // detail.kind is "bell" (the front door) or "call" (inside the house); detail.el gets focus back on close.
  const openBell = (b: HTMLElement) => window.dispatchEvent(new CustomEvent("haveli:bell", { detail: { el: b, kind: b.dataset.bell } }));
  let knockT = 0;
  // At the front door the ring on the door (the kundi) knocks twice, and then the form opens. Clicks during the knock do nothing.
  const knock = (b: HTMLElement) => {
    if (knockT) return;
    const seen = doorbox.offsetHeight >= 90 && dO < 0.6 && pin.style.visibility !== "hidden"; // no door on screen, or the door already wide open: no knock
    if (RM || !seen) return openBell(b);
    door.classList.remove("knock"); door.getBoundingClientRect(); door.classList.add("knock");
    knockT = later(() => { knockT = 0; door.classList.remove("knock"); openBell(b); }, 660);
  };
  $$("[data-bell]").forEach((b) => b.addEventListener("click", (e) => {
    e.preventDefault();
    if (b.dataset.bell === "bell") knock(b); else openBell(b);
  }, on));
  addEventListener("pointermove", (e) => { par.tx = (e.clientX / innerWidth) * 2 - 1; par.ty = (e.clientY / innerHeight) * 2 - 1; }, { passive: true, signal: ac.signal });
  ((c: HTMLCanvasElement) => { const x = c.getContext("2d")!, r = rnd(5); x.clearRect(0, 0, c.width, c.height); x.fillStyle = "#fff"; for (let i = 0; i < 150; i++) { x.globalAlpha = 0.35 + r() * 0.65; x.beginPath(); x.arc(r() * 1200, r() * 420, r() * 1.6 + 0.4, 0, 7); x.fill(); } })($<HTMLCanvasElement>(".stars"));

  /* The sky follows the clock and the weather in Jaipur. Set USE_VISITOR_TIME to true to follow each visitor's own clock instead.
     Live weather comes from Open-Meteo. Where that request is blocked, the page shows what is usual for the month. */
  const USE_VISITOR_TIME = false as boolean;
  const sunEl = $(".l-sky .sun"), nowTime = $(".now-time"), nowW = $<HTMLButtonElement>(".now-w"), nowReset = $<HTMLButtonElement>(".now-reset"), rainCv = $<HTMLCanvasElement>(".rain"), rctx = rainCv.getContext("2d")!;
  const WX = ["clear", "clouds", "rain", "mist"], WN: Record<string, string> = { clear: "Clear", clouds: "Cloudy", rain: "Rain", mist: "Mist" };
  let tOver: { night: boolean; f: number } | null = null, wOver: string | null = null, wNow = "clear", wLive = false, skyH = 260;
  function clock() { const d = new Date(); if (USE_VISITOR_TIME) return { m: d.getHours() * 60 + d.getMinutes(), mo: d.getMonth() }; const u = new Date(d.getTime() + 330 * 60000); return { m: u.getUTCHours() * 60 + u.getUTCMinutes(), mo: u.getUTCMonth() }; }

  /* The lamp chain is the switch. Pull it past halfway, or press it, and the day moves on one step. The lamp glows brighter toward night. */
  const lamp = $<HTMLButtonElement>(".lamp"), lampBody = $<SVGGElement>(".lamp-body", lamp), lampPull = $<SVGLineElement>(".lamp-pull", lamp), lampRing = $<SVGCircleElement>(".lamp-ring", lamp);
  const PH = ["morning", "noon", "evening", "night"], PF: Record<string, number> = { morning: 0.2, noon: 0.6, evening: 0.9, night: 0.5 }, PNAME: Record<string, string> = { morning: "morning", noon: "afternoon", evening: "evening", night: "night" };

  /* The moon runs the sun's path, a little later each day: the same time as the sun at new moon, 12 hours behind at full moon.
     How far it is round from the sun (its elongation, 0 to 360 degrees) uses the main terms from Meeus, Astronomical Algorithms:
     the moon's orbit is an oval, so a plain 29.53-day average can be nearly a day out. These terms keep the phase within about 1%. */
  const moonEl = $<SVGSVGElement>(".l-sky .moon"), moonLit = $<SVGPathElement>(".moon-lit", moonEl);
  function elongation(t: number) {
    const d = (t - Date.UTC(2000, 0, 1, 12)) / 864e5, s = (x: number) => Math.sin((x * Math.PI) / 180); // days since J2000; angles in degrees
    const Ms = 357.529 + 0.98560028 * d, Ls = 280.459 + 0.98564736 * d + 1.915 * s(Ms) + 0.02 * s(2 * Ms); // the sun
    const L = 218.316 + 13.176396 * d, M = 134.963 + 13.064993 * d, D = 297.85 + 12.190749 * d, F = 93.272 + 13.22935 * d; // the moon
    const Lm = L + 6.289 * s(M) + 1.274 * s(2 * D - M) + 0.658 * s(2 * D) + 0.214 * s(2 * M) - 0.186 * s(Ms) - 0.114 * s(2 * F);
    return (((Lm - Ls) % 360) + 360) % 360;
  }
  const arc = (x: number) => { const s = ((x % 1440) + 1440) % 1440; return s >= 330 && s < 1140 ? (s - 330) / 810 : -1; }; // how far along the day's path at minute x, or -1 when below the horizon (up 5:30 am to 7 pm)
  const place = (el: Element, k: string, f: number) => { (el as HTMLElement).style.setProperty(`--${k}-x`, 8 + 84 * f + "%"); (el as HTMLElement).style.setProperty(`--${k}-y`, skyH * (0.92 - 0.68 * Math.sin(Math.PI * f)) + "px"); };

  function applySky() {
    const { m } = clock(), el = elongation(Date.now()), lag = (el / 360) * 1440; // minutes the moon runs behind the sun
    // Previewing night from the lamp: pick the night hour when tonight's moon stands highest, so it shows if it is up at all.
    const t = (735 + lag - 1140 + 2880) % 1440, moonNight = 1140 + (t <= 630 ? t : t - 630 < 1440 - t ? 600 : 30);
    const sky = tOver ? (tOver.night ? moonNight : 330 + tOver.f * 810) : m, f = arc(sky), night = f < 0;
    const ph = night ? "night" : f < 0.41 ? "morning" : f < 0.815 ? "noon" : "evening";
    ["morning", "noon", "evening", "night"].forEach((p) => hv.classList.toggle("t-" + p, p === ph));
    if (!night) place(sunEl, "sun", f);
    // Tonight's shape: k runs from 1 at new moon to -1 at full. The lit edge is a half circle; the shadow line is a half ellipse k wide.
    const fm = arc(sky - lag), k = Math.cos((el * Math.PI) / 180), wax = el < 180;
    moonLit.setAttribute("d", `M0,-50A50,50 0 0 ${wax ? 1 : 0} 0,50A${(50 * Math.abs(k)).toFixed(1)},50 0 0 ${k > 0 === wax ? 0 : 1} 0,-50`);
    moonEl.classList.toggle("up", fm >= 0); if (fm >= 0) place(moonEl, "moon", fm);
    const hh = Math.floor(m / 60), t12 = ((hh + 11) % 12) + 1 + ":" + String(m % 60).padStart(2, "0") + (hh < 12 ? " am" : " pm");
    lamp.setAttribute("aria-label", "Lamp chain. Pull it for " + PNAME[PH[(PH.indexOf(ph) + 1) % 4]] + ".");
    nowTime.textContent = tOver ? "Showing: " + PNAME[ph] : (USE_VISITOR_TIME ? "Your time: " : "Jaipur, ") + t12;
    const w = wOver || wNow; hv.dataset.w = w; nowW.innerHTML = WN[w] + (wOver || wLive ? "" : "<i>, usual for the season</i>"); nowW.setAttribute("aria-label", nowW.textContent + ". Press to preview another kind of weather."); nowReset.hidden = !(tOver || wOver);
  }
  (() => { const { m, mo } = clock(); wNow = mo >= 6 && mo <= 8 ? "rain" : mo === 5 ? "clouds" : (mo === 11 || mo === 0) && m > 300 && m < 540 ? "mist" : "clear"; })();
  fetch("https://api.open-meteo.com/v1/forecast?latitude=26.91&longitude=75.79&current=weather_code", { signal: ac.signal })
    .then((r) => r.json())
    .then((d) => { if (!alive) return; const c = d.current.weather_code; wNow = c <= 1 ? "clear" : c <= 3 ? "clouds" : c === 45 || c === 48 ? "mist" : "rain"; wLive = true; applySky(); })
    .catch(() => {});
  nowW.addEventListener("click", () => { wOver = WX[(WX.indexOf(wOver || wNow) + 1) % 4]; applySky(); }, on);
  nowReset.addEventListener("click", () => { tOver = null; wOver = null; applySky(); }, on);
  const skyTimer = window.setInterval(() => { if (!tOver) applySky(); }, 30000);

  const phaseNow = () => PH.find((p) => hv.classList.contains("t-" + p)) || "morning";
  function nextPhase() { const n = PH[(PH.indexOf(phaseNow()) + 1) % 4]; tOver = { night: n === "night", f: PF[n] }; applySky(); }
  let ly = 0, lv = 0, la = 0, lav = 0, ldrag: { x: number; y: number; moved: boolean } | null = null;
  lamp.addEventListener("pointerdown", (e) => { ldrag = { x: e.clientX, y: e.clientY, moved: false }; lamp.setPointerCapture(e.pointerId); lamp.style.cursor = "grabbing"; }, on);
  lamp.addEventListener("pointermove", (e) => { if (!ldrag) return; const dy = e.clientY - ldrag.y; if (Math.abs(dy) > 6) ldrag.moved = true; ly = clamp(dy, 0, 90); la = clamp((e.clientX - ldrag.x) * 0.12, -9, 9); lv = 0; }, on);
  lamp.addEventListener("pointerup", () => { if (!ldrag) return; if (ly > 36 || !ldrag.moved) nextPhase(); if (!ldrag.moved) { lv = 11; lav = 1.2; } ldrag = null; lamp.style.cursor = ""; }, on);
  lamp.addEventListener("pointercancel", () => (ldrag = null), on);
  lamp.addEventListener("click", (e) => { if (e.detail === 0) { nextPhase(); lv = 11; } }, on); // keyboard
  // No label on the chain. It swings once on arrival and stirs under the cursor, which is the only clue a visitor gets.
  if (!RM) later(() => { if (!ldrag) { lv = 8; lav = 1.1; } }, 1600);
  lamp.addEventListener("pointerenter", () => { if (!ldrag && !RM && Math.abs(ly) < 1) { lv = 5; lav = 0.7; } }, on);
  function tickLamp() {
    if (!ldrag) { lv += -ly * 0.13; lv *= 0.85; ly += lv; lav += -la * 0.08; lav *= 0.94; la += lav; }
    lampPull.setAttribute("y2", String(150 + ly)); lampRing.setAttribute("cy", String(159 + ly)); lampBody.setAttribute("transform", `translate(45 58) rotate(${la.toFixed(2)})`);
  }
  const drops: { x: number; y: number; v: number; l: number }[] = [];
  function tickRain() {
    if (hv.dataset.w !== "rain" || RM) return; const w = rainCv.clientWidth, h = rainCv.clientHeight; if (rainCv.width !== w || rainCv.height !== h) { rainCv.width = w; rainCv.height = h; }
    while (drops.length < 120) drops.push({ x: Math.random() * w * 1.2, y: Math.random() * h, v: 14 + Math.random() * 10, l: 14 + Math.random() * 16 });
    rctx.clearRect(0, 0, w, h); rctx.strokeStyle = "rgba(235,242,255,.5)"; rctx.lineWidth = 1.3; rctx.beginPath();
    for (const d of drops) { d.y += d.v; d.x -= d.v * 0.22; if (d.y > h) { d.y = -20; d.x = Math.random() * w * 1.2; } rctx.moveTo(d.x, d.y); rctx.lineTo(d.x - d.l * 0.22, d.y + d.l); } rctx.stroke();
  }

  /* Six facets: each gem is drawn from a polygon and shaded as if lit from the top left */
  const gems = $$<HTMLButtonElement>(".gem"), gemCard = $(".gem-card");
  // A brilliant cut seen from above: a ring of bezel facets, a ring of star facets, the upper facets and the flat table, each shaded by how it faces the light
  function gemSVG(n: number, rot: number, sy: number, c: string, id: number) {
    const R = 44 / Math.max(1, sy), st = 6.283 / n, P = (r: number, a: number) => (50 + r * Math.cos(a)).toFixed(1) + " " + (50 + r * sy * Math.sin(a)).toFixed(1), lit = (a: number) => 0.5 + 0.5 * Math.cos(a + 2.3), O: string[] = [], M: string[] = [], T: string[] = []; let h = "", d = "";
    for (let i = 0; i < n; i++) { const a = rot + i * st; O.push(P(R, a)); M.push(P(R * 0.75, a + st / 2)); T.push(P(R * 0.47, a)); }
    const face = (pts: string[], l: number) => { h += `<path d="M${pts.join("L")}Z" fill="${c}" opacity="${(0.5 + 0.5 * l).toFixed(2)}"/>`; if (l < 0.42) d += `<path d="M${pts.join("L")}Z" opacity="${(0.3 * (1 - l / 0.42)).toFixed(2)}"/>`; };
    for (let i = 0; i < n; i++) { const k = (i + 1) % n, a = rot + (i + 0.5) * st; face([O[i], O[k], M[i]], lit(a)); face([O[k], M[i], T[k], M[k]], lit(a + st / 2 + 0.7)); face([M[i], T[i], T[k]], lit(a - 0.9)); }
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="gc${id}"><path d="M${O.join("L")}Z"/></clipPath></defs><path d="M${O.join("L")}Z" fill="#fff"/>${h}<g fill="#0A0F30">${d}</g><path d="M${T.join("L")}Z" fill="${c}"/><path d="M${T.join("L")}Z" fill="#fff" opacity=".26"/><path d="M${T[0]}L${T[1]}L${T[Math.ceil(n / 2)]}Z" fill="#fff" opacity=".16"/><g clip-path="url(#gc${id})"><ellipse class="gl" cx="35" cy="32" rx="15" ry="5.5" fill="#fff" opacity=".5" transform="rotate(-38 35 32)"/></g></svg>`;
  }
  const gemBig = $(".gem-big", gemCard), cab = $(".cab"); let gemNow = -1, cabT = 0;
  // Picking a gem: the glass slides aside, the stone rises out of the tray onto the stand under the lamp, and its tag swings in
  function selectGem(i: number) {
    if (i === gemNow) return; const first = gemNow < 0, from = $("svg", gems[i]).getBoundingClientRect(); gemNow = i;
    gems.forEach((g, k) => { g.setAttribute("aria-selected", String(k === i)); g.tabIndex = k === i ? 0 : -1; });
    gemBig.innerHTML = $("svg", gems[i]).outerHTML;
    $("h3", gemCard).textContent = $("span", gems[i]).textContent; $("p", gemCard).textContent = gems[i].dataset.d!;
    if (first || RM) return;
    cab.classList.add("open"); clearTimeout(cabT); cabT = later(() => cab.classList.remove("open"), 2200);
    // It lifts straight up out of its cushion, then swings across to the stand
    const to = gemBig.getBoundingClientRect(), s = from.width / to.width, dx = from.left + from.width / 2 - to.left - to.width / 2, dy = from.top + from.height / 2 - to.top - to.height / 2;
    gemBig.animate([{ transform: `translate(${dx}px,${dy}px) scale(${s.toFixed(3)}) rotate(-40deg)`, easing: "ease-out" }, { transform: `translate(${dx * 0.8}px,${dy * 0.35}px) scale(${((s + 1) / 2).toFixed(3)}) rotate(-18deg)`, offset: 0.45, easing: "ease-in-out" }, { transform: "translateY(-10px) scale(1.06)", offset: 0.85, easing: "ease-in" }, { transform: "none" }], { duration: 760 });
    gemCard.classList.remove("swap"); void gemCard.offsetWidth; gemCard.classList.add("swap");
  }
  cab.addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; const r = cab.getBoundingClientRect(); cab.style.setProperty("--gx", clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1).toFixed(2)); cab.style.setProperty("--gy", clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1).toFixed(2)); }, on);
  cab.addEventListener("pointerleave", () => { cab.style.setProperty("--gx", "0"); cab.style.setProperty("--gy", "0"); }, on);
  gems.forEach((b, i) => {
    const [n, rot, sy, c] = b.dataset.g!.split(",");
    if (!b.querySelector("svg")) b.insertAdjacentHTML("afterbegin", gemSVG(+n, +rot, +sy, c, i));
    b.addEventListener("click", () => selectGem(i), on);
    b.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); const k = (i + d + 6) % 6; gems[k].focus(); selectGem(k); } }, on);
  });
  selectGem(0);

  /* The courtyard garden. The plants grow one tier of leaves for every 30 seconds this visitor has spent on the site. The count lives in
     their own browser, so it carries on when they come back. At two and a half minutes the plants are full; ten seconds later, once the
     garden is on screen, pruning shears cut them back one after the other and the count starts again. */
  const GRD_MIN = 30000, GRD_FULL = 5, grdPots = $$(".grd-pot"); let grdT = 0, grdStage = -1, grdCutting = false, grdSeen = false, grdTimer = 0;
  let grdIO: IntersectionObserver | null = null;
  try { grdT = Math.max(0, +(localStorage.getItem("aj-garden") ?? 0) || 0); } catch {}
  const grdSave = () => { try { localStorage.setItem("aj-garden", String(grdT)); } catch {} };
  function grdShow(s: number, instant?: boolean, pots = grdPots) {
    pots.forEach((p) => { p.classList.toggle("instant", !!instant); $$(".grd-seg", p).forEach((g, i) => g.classList.toggle("on", i < s)); if (instant) { void p.offsetWidth; p.classList.remove("instant"); } }); grdStage = s;
  }
  // The pruning shears take the plants one at a time: the left one first, then the right one
  function grdCut(k = 0) {
    grdCutting = true; const p = grdPots[k]; if (!p) { grdT = 0; grdSave(); grdStage = 0; grdCutting = false; return; }
    p.classList.add("cut");
    later(() => { grdShow(0, true, [p]); p.classList.remove("cut"); later(() => grdCut(k + 1), RM ? 0 : 350); }, RM ? 0 : 2700);
  }
  function grdTick(ms: number) {
    if (grdCutting) return; grdT += ms; const s = Math.min(GRD_FULL, Math.floor(grdT / GRD_MIN)); if (s !== grdStage) grdShow(s);
    if (grdT >= GRD_FULL * GRD_MIN + 10000 && grdSeen) grdCut(); // they wait in flower until someone is looking
  }
  if (grdPots.length) {
    grdShow(Math.min(GRD_FULL, Math.floor(grdT / GRD_MIN)), true);
    if ("IntersectionObserver" in window) { grdIO = new IntersectionObserver((es) => { grdSeen = es.some((e) => e.isIntersecting); }, { threshold: 0.6 }); grdIO.observe(grdPots[0]); } else grdSeen = true;
    grdTimer = window.setInterval(() => { if (document.hidden) return; grdTick(1000); if (Math.round(grdT / 1000) % 5 === 0) grdSave(); }, 1000);
    addEventListener("pagehide", grdSave, on);
  }

  /* The picture wall: five framed pictures, one for each role. The one you pick hangs straight under its lamp and its story shows on the card below. */
  const rcs = $$(".rc"), pfs = $$<HTMLButtonElement>(".pf"); let roleK = -1;
  function setRole(k: number, quiet?: boolean) {
    if (k === roleK) return; roleK = k;
    rcs.forEach((r, i) => { r.hidden = i !== k; r.classList.toggle("swap", i === k && !quiet); });
    pfs.forEach((b, i) => { b.setAttribute("aria-selected", String(i === k)); b.tabIndex = i === k ? 0 : -1; b.classList.remove("swing"); });
    if (!quiet && !RM) { void pfs[k].offsetWidth; pfs[k].classList.add("swing"); } // a frame swings a little on its cord as it is straightened
  }
  pfs.forEach((b, i) => {
    b.addEventListener("click", () => setRole(i), on);
    b.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); const k = clamp(i + d, 0, pfs.length - 1); pfs[k].focus(); setRole(k); } }, on);
  });
  setRole(pfs.length - 1, true); // the current role is lit first

  /* My Jaipur, the map on the terrace. NODES, ROADS, PLACES and STOP_ART sit above runHaveli. */
  type Pt = [number, number];
  const MW = 1500, MH = 640, mpFrame = $(".mp-frame"), mpIn = $(".mp-in"), mpTip = $(".mp-tip"), mpMap = $<SVGSVGElement>(".mp-map"), mpMarks = $(".mp-marks"), mpNote = $(".mp-note"), mpTourBtn = $<HTMLButtonElement>(".mp-tour"), mpBack = $<HTMLButtonElement>(".mp-back"), mpAuto = $<SVGGElement>(".mp-auto"), mpAutoIn = $<SVGGElement>(".mp-auto-in");
  /* every road is a gentle curve. Its shape is worked out once and used three times: to draw it, to light the route, and to steer the rickshaw */
  const mpGeo: Record<string, { pts: Pt[]; c: Pt; t: number }> = {}, mpNear: Record<string, [string, number][]> = {};
  ROADS.forEach(([a, b, t, k], i) => {
    const P = NODES[a], Q = NODES[b], dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.hypot(dx, dy), bend = (k != null ? k : L > 70 ? (i % 2 ? 1 : -1) * 0.09 : 0) * L, c: Pt = [(P[0] + Q[0]) / 2 - (dy / L) * bend, (P[1] + Q[1]) / 2 + (dx / L) * bend], n = Math.max(2, Math.ceil(L / 12)), pts: Pt[] = [];
    for (let j = 0; j <= n; j++) { const u = j / n, v = 1 - u; pts.push([v * v * P[0] + 2 * v * u * c[0] + u * u * Q[0], v * v * P[1] + 2 * v * u * c[1] + u * u * Q[1]]); }
    mpGeo[a + "|" + b] = { pts, c, t }; mpGeo[b + "|" + a] = { pts: pts.slice().reverse(), c, t };
    (mpNear[a] = mpNear[a] || []).push([b, L]); (mpNear[b] = mpNear[b] || []).push([a, L]);
  });
  (function drawMap() {
    const r = rnd(23), f = (v: number) => v.toFixed(1); let s = `<rect width="${MW}" height="${MH}" fill="var(--m-land)"/>`;
    // hills, drawn as rounded humps with a lit ridge: a far range along the north, then the Amber hills, the eastern hills and the Nahargarh ridge
    const hump = (x: number, by: number, w: number, h: number, c: string) => `<path d="M${f(x - w / 2)} ${f(by)}C${f(x - w / 4)} ${f(by - h * 1.35)} ${f(x + w / 4)} ${f(by - h * 1.35)} ${f(x + w / 2)} ${f(by)}Z" fill="var(${c})"/><path d="M${f(x - w * 0.3)} ${f(by - h * 0.4)}Q${f(x - w * 0.14)} ${f(by - h * 0.92)} ${f(x + w * 0.05)} ${f(by - h * 0.9)}" fill="none" stroke="var(--m-hl)" stroke-width="3" stroke-linecap="round"/>`;
    s += `<rect width="${MW}" height="62" fill="var(--m-hill2)"/>`;
    for (let x = -30; x < MW + 70; x += 86) s += hump(x + r() * 30, 84 + r() * 28, 170 + r() * 50, 50 + r() * 24, "--m-hill2");
    [[1010, 86, 180, 60], [1380, 112, 230, 88], [1250, 152, 230, 94], [1150, 208, 250, 104], [662, 224, 270, 64], [1420, 262, 210, 108], [1300, 302, 230, 100], [1460, 402, 170, 92], [1370, 442, 220, 96]].forEach((h) => (s += hump(h[0], h[1], h[2], h[3], "--m-hill")));
    s += '<path d="M1115 114v-22h10v8h10v-8h10v8h10v-8h10v8h10v-8h10v8h10v-8h10v22z" fill="#E0A84E"/><path d="M1144 114v-8a6 6 0 0 1 12 0v8z" fill="#8A4B2A"/><path d="M641 170v-13h6v5h6v-5h6v5h6v-5h6v5h6v-5h6v13z" fill="#E0A84E"/>';
    // water
    s += '<ellipse cx="968" cy="121" rx="31" ry="12" fill="var(--m-water)"/><path d="M952 121h14M972 125h12" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/>';
    s += '<ellipse cx="986" cy="256" rx="50" ry="27" fill="var(--m-water)"/><path d="M972 260v-11h5v-5h6v5h10v-5h6v5h5v11z" fill="#F1C27A"/><path d="M950 268h20M984 272h26M1008 262h16" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".45"/>';
    s += '<rect x="796" y="486" width="92" height="60" rx="14" fill="var(--m-green)"/>';
    // houses and trees, scattered by a fixed seed so the map is the same on every visit. Nothing lands on a road, a place, water, the old city or a label
    const road: Pt[] = []; ROADS.forEach(([a, b]) => mpGeo[a + "|" + b].pts.forEach((p) => road.push(p)));
    const keep = [[620, 186, 88, 20], [1098, 126, 104, 20], [1040, 246, 84, 20], [1004, 386, 72, 20], [790, 480, 104, 72], [772, 292, 236, 136], [930, 224, 112, 64], [934, 106, 70, 30], [1330, 484, 150, 140]], put: [number, number, number][] = [];
    const free = (x: number, y: number, g: number) => x > 8 && x < MW - 8 && y > 70 && y < MH - 8 && !keep.some((k) => x > k[0] - g && x < k[0] + k[2] + g && y > k[1] - g && y < k[1] + k[3] + g) && !PLACES.some((p) => Math.abs(NODES[p.node][0] - x) < 34 + g && y > NODES[p.node][1] - 36 - g && y < NODES[p.node][1] + 40 + g) && !road.some((p) => (p[0] - x) ** 2 + (p[1] - y) ** 2 < (11 + g) ** 2) && !put.some((p) => (p[0] - x) ** 2 + (p[1] - y) ** 2 < (p[2] + g + 3) ** 2);
    let hs = "", ts = "";
    [[400, 372, 1000, 628, 150], [250, 128, 650, 300, 60], [1010, 300, 1200, 628, 40], [20, 300, 390, 628, 46]].forEach((z) => { for (let k = 0; k < z[4] * 3 && k < 900; k++) { const x = z[0] + r() * (z[2] - z[0]), y = z[1] + r() * (z[3] - z[1]); if (put.length > 260 || !free(x, y, 7)) continue; put.push([x, y, 7]);
      hs += `<path class="hs" d="M${f(x - 5.5)} ${f(y + 6)}v-8h11v8z"/><path class="rf" d="M${f(x - 7.5)} ${f(y - 2)}L${f(x)} ${f(y - 8.5)}L${f(x + 7.5)} ${f(y - 2)}z"/><rect class="lit" x="${f(x - 1.5)}" y="${f(y)}" width="3" height="3"/>`; } });
    for (let k = 0; k < 520; k++) { const x = r() * MW, y = 70 + r() * (MH - 70), q = 4.5 + r() * 3; if (!free(x, y, q)) continue; put.push([x, y, q]); ts += `<circle class="tr" cx="${f(x)}" cy="${f(y)}" r="${f(q)}"/><circle class="tr2" cx="${f(x - q * 0.25)}" cy="${f(y - q * 0.3)}" r="${f(q * 0.5)}"/>`; }
    [[812, 500], [872, 498], [852, 530], [818, 528]].forEach(([x, y]) => (ts += `<circle class="tr2" cx="${x}" cy="${y}" r="7"/><circle class="tr" cx="${x + 2}" cy="${y + 2}" r="4"/>`));
    s += hs + ts;
    // the old city: a walled grid of pink blocks, with a gate on each side and a bastion at each corner
    s += '<rect x="780" y="300" width="220" height="120" rx="5" fill="var(--m-street)" stroke="var(--m-wallc)" stroke-width="5"/><g class="mp-city">';
    [[788, 308, 50], [898, 308, 50], [788, 374, 38], [898, 374, 38]].forEach(([x, y, hh]) => { for (const dx of [0, 33, 66]) for (const dy of hh > 40 ? [0, 27] : [0]) { const bh = hh > 40 ? 23 : hh; s += `<rect x="${x + dx}" y="${y + dy}" width="28" height="${bh}" rx="2.5"/>`; if (r() < 0.8) s += `<rect class="lit" x="${f(x + dx + 5 + r() * 16)}" y="${f(y + dy + 5 + r() * (bh - 13))}" width="3.5" height="5"/>`; } });
    s += "</g>"; [[780, 300], [1000, 300], [780, 420], [1000, 420]].forEach(([x, y]) => (s += `<circle cx="${x}" cy="${y}" r="7" fill="var(--m-wallc)"/>`));
    [[890, 300, 0], [890, 420, 0], [780, 366, 1], [1000, 366, 1]].forEach(([x, y, v]) => (s += v ? `<rect x="${x - 6}" y="${y - 11}" width="12" height="22" rx="3" fill="var(--m-wallc)"/>` : `<rect x="${x - 11}" y="${y - 6}" width="22" height="12" rx="3" fill="var(--m-wallc)"/>`));
    // roads: kerbs first, then the surface, then a centre line on the main roads
    const seg = (c: string, only?: number) => ROADS.map(([a, b, t]) => (only != null && t !== only ? "" : `<path class="${c}${only != null ? "" : t}" d="M${NODES[a].join(" ")}Q${mpGeo[a + "|" + b].c.map(f).join(" ")} ${NODES[b].join(" ")}"/>`)).join("");
    s += '<g class="mp-roads">' + seg("k") + seg("b") + seg("d0", 0) + '</g><path class="mp-route" d=""/>';
    s += '<text class="mp-lab" x="662" y="202" text-anchor="middle">Nahargarh</text><text class="mp-lab" x="1164" y="142" text-anchor="end">Amber Fort</text><text class="mp-lab" x="1044" y="262">Jal Mahal</text><text class="mp-lab" x="1010" y="402">Old city</text><text class="mp-lab" x="150" y="40">Aravalli hills</text>';
    s += '<text class="mp-lab sm" x="456" y="24">to Sikar</text><text class="mp-lab sm" x="1108" y="24" text-anchor="end">to Delhi</text><text class="mp-lab sm" x="14" y="476">to Ajmer</text><text class="mp-lab sm" x="1488" y="452" text-anchor="end">to Agra</text><text class="mp-lab sm" x="706" y="630">to Tonk</text>';
    // the compass rose
    let rose = ""; for (let k = 0; k < 16; k++) { const a = (k * Math.PI) / 8, r1 = k % 4 ? 55 : 51; rose += `<path d="M${f(Math.sin(a) * r1)} ${f(-Math.cos(a) * r1)}L${f(Math.sin(a) * 60)} ${f(-Math.cos(a) * 60)}" stroke="var(--m-label)" stroke-width="${k % 4 ? 1.2 : 2.2}"/>`; }
    s += `<g class="mp-rose" transform="translate(1404 548)"><circle r="68" fill="var(--m-land)" stroke="var(--m-label)" stroke-width="2"/>${rose}<path d="M0 -20L5.5 -5.5L20 0L5.5 5.5L0 20L-5.5 5.5L-20 0L-5.5 -5.5Z" fill="var(--m-kerb)" stroke="var(--m-label)" stroke-width="1.2" transform="rotate(45)"/><path d="M0 -34L7 -7L34 0L7 7L0 34L-7 7L-34 0L-7 -7Z" fill="var(--m-label)"/><path d="M0 -34L7 -7H-7Z" fill="#D0314B"/><text y="-39" text-anchor="middle">N</text><text x="46" y="7" text-anchor="middle">E</text><text y="52" text-anchor="middle">S</text><text x="-46" y="7" text-anchor="middle">W</text></g>`;
    mpMap.innerHTML = s;
    mpMarks.innerHTML = PLACES.map((p, i) => { const n = NODES[p.node]; return `<button type="button" class="mk" data-i="${i}" style="left:${((n[0] / MW) * 100).toFixed(3)}%;top:${((n[1] / MH) * 100).toFixed(3)}%" aria-label="${p.name}. ${p.kind}"><span class="mk-art"><svg viewBox="0 0 100 120" aria-hidden="true">${STOP_ART[p.art]}</svg></span><span class="mk-name">${p.name}</span></button>`; }).join("");
  })();
  const mpRoute = $<SVGPathElement>(".mp-route", mpMap), mks = $$<HTMLButtonElement>(".mk", mpMarks);
  function mpPath(from: string, to: string) { // shortest way along the roads
    const dist: Record<string, number> = { [from]: 0 }, prev: Record<string, string> = {}, open = new Set(Object.keys(NODES));
    while (open.size) { let u: string | null = null; open.forEach((k) => { if (dist[k] != null && (u === null || dist[k] < dist[u])) u = k; }); if (u === null || u === to) break; const at: string = u; open.delete(at);
      (mpNear[at] || []).forEach(([v, d]) => { if (open.has(v) && (dist[v] == null || dist[at] + d < dist[v])) { dist[v] = dist[at] + d; prev[v] = at; } }); }
    const out = [to]; while (out[0] !== from && prev[out[0]]) out.unshift(prev[out[0]]); return out;
  }
  type Drive = { to: string; end: Pt; pts: Pt[]; cum: number[]; len: number; t0: number; dur: number };
  let mpAt = "gh", mpPos: Pt = [...NODES.gh], mpSel = -1, mpDrive: Drive | null = null, mpTour = -1, mpWait = 0;
  const TOUR = ["sagar", "garh", "govind", "johri", "school", "native", "xav", "meraaki", "nat", "half", "cpark", "raja", "jhalana"].map((k) => PLACES.findIndex((p) => p.node === k)); // one loop of the city, north to south
  // Choose your ride. Each one has its own drawing, its own pace and its own words. Drawings face right and stand on the line y=20
  type Ride = { name: string; go: string; speed: number; max: number; k: number; art: string };
  const RIDES: Record<string, Ride> = {
  auto:{name:'Auto',go:'the auto drives you there',speed:330,max:2.6,k:.78,art:`<circle cx="-15" cy="14" r="6.5" fill="#1E2A5A"/><circle cx="15" cy="14" r="6.5" fill="#1E2A5A"/><path d="M-24 12V0q0-4 4-4H18l8 8v8z" fill="#1F7A55"/><path d="M-24 -4v-10q0-6 6-6H10q6 0 9 6l5 10z" fill="#F3B33D"/><path d="M2 -16h8q3 0 5 4l3 6H2z" fill="#CFE6F5"/><circle cx="25" cy="6" r="2.5" fill="#FFF4E4"/><circle cx="-15" cy="14" r="2" fill="#FFF4E4"/><circle cx="15" cy="14" r="2" fill="#FFF4E4"/>`},
  elephant:{name:'Elephant',go:'the elephant carries you there',speed:175,max:4.4,k:.8,art:`<path d="M-24 -6q-4 3-3 9" fill="none" stroke="#6F7391" stroke-width="2.4" stroke-linecap="round"/><path class="lgB" d="M-19 2h8v18h-8z" fill="#6F7391"/><path class="lgA" d="M3 2h8v18h-8z" fill="#6F7391"/><path d="M-24 4v-10q0-13 15-13h9q14 0 14 13v10z" fill="#8A8EAA"/><path class="lgA" d="M-13 2h8v18h-8z" fill="#8A8EAA"/><path class="lgB" d="M9 2h8v18h-8z" fill="#8A8EAA"/><path d="M-14 -19h17v15h-17z" fill="#B5463F"/><path d="M-14 -6.5h17" stroke="#F3B33D" stroke-width="3"/><path d="M-14 -16h17" stroke="#F3B33D" stroke-width="1.6"/><circle cx="17" cy="-8" r="10.5" fill="#8A8EAA"/><path d="M23 -3q7 3 5 15q-.5 3-4 2" fill="none" stroke="#8A8EAA" stroke-width="5.4" stroke-linecap="round"/><path d="M12 -16q-9 0-8 10q5 6 10 1z" fill="#A8ABC6"/><path d="M21 1q4 3 7 1" fill="none" stroke="#FFF4E4" stroke-width="2.2" stroke-linecap="round"/><circle cx="20.5" cy="-10" r="1.6" fill="#1E2A5A"/>`},
  car:{name:'Car',go:'the car drives you there',speed:470,max:2,k:.78,art:`<circle cx="-15" cy="14" r="6.5" fill="#1E2A5A"/><circle cx="16" cy="14" r="6.5" fill="#1E2A5A"/><path d="M-28 13v-9q0-4 4-4h4l6-10q1-3 5-3h13q4 0 6 3l7 10h7q4 0 4 4v9z" fill="#2F6FB7"/><path d="M-12 -1l4-7q1-2 3-2h4v9zM3 -10h6q2 0 3 2l5 7H3z" fill="#CFE6F5"/><path d="M-28 6h56" stroke="#FFF4E4" stroke-width="2"/><circle cx="26" cy="3" r="2.2" fill="#FFE7B0"/><circle cx="-15" cy="14" r="2.2" fill="#FFF4E4"/><circle cx="16" cy="14" r="2.2" fill="#FFF4E4"/>`},
  walk:{name:'Walk',go:'we walk there together',speed:135,max:5,k:.92,art:`<path class="lgB" d="M0 2v17" fill="none" stroke="#A93A27" stroke-width="5" stroke-linecap="round"/><path d="M1 -8l-8 9" fill="none" stroke="#C2452F" stroke-width="4" stroke-linecap="round"/><path d="M-7 -10h7v11h-7z" fill="#FFF4E4" transform="rotate(-6 -3 -4)"/><path d="M1 -9v11" fill="none" stroke="#E8604C" stroke-width="8" stroke-linecap="round"/><path class="lgA" d="M1 2v17" fill="none" stroke="#C2452F" stroke-width="5" stroke-linecap="round"/><path d="M1 -8l8 8" fill="none" stroke="#E8604C" stroke-width="4" stroke-linecap="round"/><circle cx="2" cy="-18" r="5.6" fill="#E9B48C"/><path d="M-3.6 -20q5.6-7 11.2 0q-5.6-2.4-11.2 0z" fill="#3A1612"/>`}};
  let ride = "auto"; try { const s = localStorage.getItem("aj-ride"); if (s && RIDES[s]) ride = s; } catch {}
  const mpRideBox = $(".mp-ride-opts");
  mpRideBox.innerHTML = Object.keys(RIDES).map((k) => `<button type="button" role="radio" data-ride="${k}" aria-label="${RIDES[k].name}" title="${RIDES[k].name}"><svg viewBox="-32 -27 64 50" aria-hidden="true"><g class="ride-${k}">${RIDES[k].art}</g></svg></button>`).join("");
  function setRide(k: string, quiet?: boolean) {
    ride = k; const r = RIDES[k]; mpAutoIn.innerHTML = `<g class="ride-${k}" transform="scale(${r.k})">${r.art}</g>`;
    $$<HTMLButtonElement>("button", mpRideBox).forEach((b) => { const sel = b.dataset.ride === k; b.setAttribute("aria-checked", String(sel)); b.tabIndex = sel ? 0 : -1; });
    if (!quiet) { try { localStorage.setItem("aj-ride", k); } catch {} if (mpSel < 0) mpShow(-1); } // the intro line names the ride, so it is rewritten when nothing else is open
  }
  mpRideBox.addEventListener("click", (e) => { const b = (e.target as Element).closest<HTMLElement>("button"); if (b) setRide(b.dataset.ride!); }, on);
  mpRideBox.addEventListener("keydown", (e) => { const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key]; if (!d) return; e.preventDefault(); const ks = Object.keys(RIDES), k = ks[(ks.indexOf(ride) + d + ks.length) % ks.length]; setRide(k); $<HTMLButtonElement>(`[data-ride="${k}"]`, mpRideBox).focus(); }, on); // arrow keys move through the four, like any group of radio buttons
  const mpPace = (len: number) => clamp(len / RIDES[ride].speed, 0.6, RIDES[ride].max) * 1000;
  const mpPut = (x: number, y: number, left?: boolean | null) => { mpAuto.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); if (left != null) mpAutoIn.setAttribute("transform", `scale(${left ? -1 : 1} 1)`); };
  const mpLine = (ids: string[]) => { let line: Pt[] = [NODES[ids[0]]]; for (let k = 1; k < ids.length; k++) line = line.concat(mpGeo[ids[k - 1] + "|" + ids[k]].pts.slice(1)); return line; };
  const mpDriveAlong = (to: string, pts: Pt[]): Drive => { let len = 0; const cum = [0]; for (let k = 1; k < pts.length; k++) { len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); cum.push(len); } return { to, end: pts[pts.length - 1], pts, cum, len, t0: performance.now(), dur: mpPace(len) }; };
  const mpCentre = (x: number) => { if (mpFrame.scrollWidth > mpFrame.clientWidth) mpFrame.scrollTo({ left: (x / MW) * mpIn.offsetWidth - mpFrame.clientWidth / 2, behavior: RM ? "auto" : "smooth" }); };
  const mpPark = () => { if (mpDrive) { mpPos = mpDrive.end; mpAt = mpDrive.to; mpDrive = null; mpPut(mpPos[0], mpPos[1]); } }; // a drive cut short finishes at once
  // the "Pick a place" tag on the ride: only until the first pick or tour, and only while the plate, which says the same, is off screen
  const mpBox = mpIn.closest<HTMLElement>(".mp-box")!; let mpPicked = false, mpTipSeen = true, mpIO: IntersectionObserver | null = null;
  const mpAsk = () => mpBox.classList.toggle("ask", !mpPicked && !mpTipSeen);
  if ("IntersectionObserver" in window) { mpIO = new IntersectionObserver((es) => { mpTipSeen = es[es.length - 1].intersectionRatio >= 0.35; mpAsk(); }, { threshold: [0, 0.35] }); mpIO.observe(mpTip); }
  const mpPls = $$(".mp-pl", mpNote); // the intro, then one block per place, all already in the page
  function mpShow(i: number) { // -1 is the intro, PLACES.length is the tour's ending
    if (i < 0) $(".mp-line", mpPls[0]).textContent = mapIntro(RIDES[ride].go);
    mpPls.forEach((el, k) => (el.hidden = k !== i + 1));
    mpBack.hidden = i < 0; // the U-turn shows only while a place or the ending is open
    mpNote.classList.remove("swap"); void mpNote.offsetWidth; mpNote.classList.add("swap");
  }
  function mpStopTour() { clearTimeout(mpWait); timers.delete(mpWait); mpTour = -1; mpTourBtn.textContent = "Take the tour"; mpTourBtn.setAttribute("aria-pressed", "false"); }
  function mpEnd() { mpStopTour(); mks.forEach((b) => b.classList.remove("on")); mpRoute.setAttribute("d", ""); mpShow(PLACES.length); } // a finished tour ends on the invitation. The ride stays where it stopped
  function mpArrived() { if (mpTour < 0) return; mpWait = later(() => { if (mpTour < 0) return; if (++mpTour >= TOUR.length) return mpEnd(); mpGo(TOUR[mpTour], true); }, RM ? 2600 : 2100); } // on a tour, stay a moment and move on
  function mpGo(i: number, tour?: boolean) {
    if (!tour) mpStopTour();
    mpPicked = true; mpAsk();
    mpPark();
    mpSel = i; const p = PLACES[i], ids = mpPath(mpAt, p.node), park: Pt = [NODES[p.node][0] + 54, NODES[p.node][1] + 4], line = mpLine(ids);
    mks.forEach((b) => b.classList.toggle("on", +b.dataset.i! === i));
    mpRoute.setAttribute("d", line.length > 1 ? "M" + line.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join("L") : "");
    mpCentre(NODES[p.node][0]);
    mpShow(i);
    if (ids.length < 2) return mpArrived();
    // the drive starts where the rickshaw stands and ends at its parking spot beside the place, so there is no jump at either end
    const pts = line.slice(); pts[0] = [...mpPos]; pts.pop(); pts.push(park);
    if (RM) { mpPos = park; mpAt = p.node; mpPut(park[0], park[1]); return mpArrived(); }
    mpDrive = mpDriveAlong(p.node, pts);
  }
  function tickMap(now: number) {
    mpAuto.classList.toggle("go", !!mpDrive); // legs move only while travelling
    if (!mpDrive) return;
    const d = mpDrive, u = clamp((now - d.t0) / d.dur), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, s = e * d.len; let k = 1; while (k < d.cum.length - 1 && d.cum[k] < s) k++;
    const a = d.pts[k - 1], b = d.pts[k], g = clamp((s - d.cum[k - 1]) / Math.max(0.01, d.cum[k] - d.cum[k - 1]));
    mpPut(a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g, Math.abs(b[0] - a[0]) > 1.5 ? b[0] < a[0] : null);
    if (u >= 1) { mpPos = d.end; mpAt = d.to; mpDrive = null; mpArrived(); }
  }
  // true when the map is held back by the screen height, so its edges fade out
  const layoutMap = () => { mpBox.classList.toggle("cap", mpIn.offsetWidth > 0 && mpIn.offsetWidth < mpFrame.clientWidth - 2); };
  // the plate sits under the map, so a pick brings it into view
  const mpReveal = () => { const r = mpTip.getBoundingClientRect(); if (r.bottom > innerHeight - 70 || r.top < 0) mpTip.scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" }); };
  mpMarks.addEventListener("click", (e) => { const b = (e.target as Element).closest<HTMLElement>(".mk"); if (b) { mpGo(+b.dataset.i!); mpReveal(); } }, on);
  mpTourBtn.addEventListener("click", () => { if (mpTour >= 0) return mpStopTour(); mpTour = 0; mpTourBtn.textContent = "Stop the tour"; mpTourBtn.setAttribute("aria-pressed", "true"); mpGo(TOUR[0], true); }, on);
  function mpHome() { // the U-turn: the intro comes back and the rickshaw drives home to where the visit started
    mpStopTour(); mpPark();
    mpSel = -1; mks.forEach((b) => b.classList.remove("on")); mpRoute.setAttribute("d", ""); mpShow(-1);
    const ids = mpPath(mpAt, "gh"), home: Pt = [...NODES.gh]; if (ids.length < 2) return;
    mpCentre(home[0]);
    if (RM) { mpPos = home; mpAt = "gh"; return mpPut(home[0], home[1]); }
    const pts = mpLine(ids); pts[0] = [...mpPos];
    mpDrive = mpDriveAlong("gh", pts);
  }
  mpBack.addEventListener("click", () => { mpHome(); mpTourBtn.focus({ preventScroll: true }); }, on);
  setRide(ride, true); mpPut(mpPos[0], mpPos[1], false); mpShow(-1);

  /* The sky over the terrace is the same sky as the front of the house. Its pieces are moved here while the terrace is open and put back on the way out. */
  const trClip = $(".tr-sky-clip"), trSky = $(".tr-sky"), trBar = $(".tr-bar"), terrace = $(".hv-terrace");
  const skyParts = ([[".l-sky", trClip], [".l-hills", trClip], [".l-city", trClip], [".rain", terrace], [".lamp", trSky], [".hv-id", trBar]] as const).map(([s, to]) => { const el = $(s); return { el, to, home: el.parentNode!, next: el.nextSibling }; });
  const moveSky = (up: boolean) => skyParts.forEach((o) => (up ? o.to.appendChild(o.el) : o.home.insertBefore(o.el, o.next)));
  function tickTerrace(now: number) {
    par.x += (par.tx - par.x) * 0.06; par.y += (par.ty - par.y) * 0.06;
    trSky.style.setProperty("--px", RM ? "0" : par.x.toFixed(3)); trSky.style.setProperty("--py", RM ? "0" : par.y.toFixed(3));
    tickRain(); tickLamp(); tickMap(now);
  }

  function layoutA() {
    // Walking in is a camera moving toward one point. Pick that point and the final zoom so the walk ends with the open
    // doorway bigger than the screen and centred on it: you pass through the arch. The clear part of the doorway, inside
    // the open leaves and below the scalloped top, is x 114-406, y 300-680 of the door's 520x680 drawing.
    const m = getComputedStyle(pin).getPropertyValue("--stack").trim() === "1"; // set in the styles: 1 when the text sits above the door
    const plinth = $(".plinth"), potL = $(".plant.pl"); plinth.style.height = ""; potL.style.display = "";
    if (m) {
      // the door takes the room left under the text, and steps aside when there is none
      const copy = $(".hero-copy"), sw = document.querySelector(".vsw"), box = pin.getBoundingClientRect(), room = pin.clientHeight - (copy.offsetTop + copy.offsetHeight) - 14;
      // The view switch floats over the bottom of a phone screen. The door and both pots stand clear of it when that still
      // leaves a door of 120px; on a shorter screen the switch may overlap, as before. Measured, not 100vh, so it is right
      // while Safari's toolbar shows; Safari fires a resize when the toolbar hides or shows, which runs this again.
      let lift = sw && sw.getClientRects().length ? Math.max(0, box.bottom - sw.getBoundingClientRect().top + 8) : 0;
      if (room - lift < 120) lift = Math.max(0, room - 120);
      const fit = Math.min(pin.clientHeight * 0.37, room - lift), on = fit >= 90; if (!on) lift = 0;
      doorbox.style.height = (on ? fit : 0) + "px"; pin.style.setProperty("--lift", lift + "px");
      // the pots follow the door: about a third of its height on a tall door, never under 40 or over 130 px wide, standing
      // just beside it with a gap of at least 10 px, and never past the screen edge. The door is 520 wide for every 680 tall
      const dw = on ? fit * 520 / 680 : 0, W = pin.clientWidth;
      const potw = on ? Math.round(Math.max(40, Math.min(130, fit * 0.34, (W / 2 - dw / 2 - 8) / 0.88))) : 96;
      pin.style.setProperty("--potw", potw + "px");
      pin.style.setProperty("--potx", Math.round(on ? Math.min(dw / 2 + Math.max(10, dw * 0.16), W / 2 - potw * 0.88) : W / 2 - potw * 0.88) + "px");
      if (lift) { const r = plinth.getBoundingClientRect(); plinth.style.height = Math.max(r.height, r.bottom - (box.bottom - lift - 18)) + "px"; } // the floor rises with them, so the door still stands on it
      if (!on || potL.getBoundingClientRect().top < copy.getBoundingClientRect().bottom + 6) potL.style.display = "none"; // the left pot shows only when it clears the buttons
    } else { doorbox.style.height = ""; ["--lift", "--potw", "--potx"].forEach((v) => pin.style.removeProperty(v)); }
    const W = pin.clientWidth, H = pin.clientHeight, u = doorbox.offsetHeight / 680;
    if (u) {
    const dx = doorbox.offsetLeft + (m ? doorbox.offsetWidth * 0.5 : 0), dy = doorbox.offsetTop; // stacked, the door is centred with translateX(50%), which offsetLeft leaves out
    const L = dx + 114 * u, R = dx + 406 * u, T = dy + 300 * u, B = dy + 680 * u;
    walkScale = 1.06 * Math.max(W / (R - L), H / (B - T), 1.5);
    // Scaling around (ox, oy) moves the doorway's centre to the screen's centre at walkScale. Kept on screen, so no layer edge ever shows.
    pin.style.setProperty("--ox", clamp((walkScale * (L + R) / 2 - W / 2) / (walkScale - 1), 0, W) + "px");
    pin.style.setProperty("--oy", clamp((walkScale * (T + B) / 2 - H / 2) / (walkScale - 1), 0, H) + "px");
    } // no size while you are inside and the street is folded away; stepping out measures again
    skyH = wallbox.offsetTop || 260; applySky();
    const sv = $<SVGSVGElement>(".gate-toran"), w = sv.clientWidth || 1440, q = (a: number, b: number, c: number, u: number) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * c; let h = "";
    sv.setAttribute("viewBox", `0 0 ${w} 120`); $("path", sv).setAttribute("d", `M0 30Q${w * 0.25} 110 ${w * 0.5} 60T${w} 30`);
    const n = Math.round(w / 36);
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * 2, s = t >= 1 ? 1 : 0, u = t >= 2 ? 1 : t - s, x = s ? q(w * 0.5, w * 0.75, w, u) : q(0, w * 0.25, w * 0.5, u), y = s ? q(60, 10, 30, u) : q(30, 110, 60, u);
      h += `<circle cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" r="${i % 2 ? 7 : 10}" fill="${i % 2 ? "#F58A2C" : "#F3B33D"}"/>`;
    }
    $("#gate-beads").innerHTML = h;
  }
  function tween(to: number, ms: number, done?: () => void) {
    const from = scrollY, t0 = performance.now(); if (!ms) { scrollTo(0, to); done?.(); return; }
    const step = (now: number) => { if (!alive) return; const k = clamp((now - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, from + (to - from) * e); if (k < 1) requestAnimationFrame(step); else done?.(); };
    requestAnimationFrame(step);
  }
  // The address says where you are: /jaipur on the roof, /haveli?view=courtyard inside, and plain /haveli out on the street.
  // Coming down from the roof also lands inside on plain /haveli; that history entry keeps { hv: "courtyard" } in its state,
  // so back, forward and a reload still know you are inside. Older links (/haveli?view=terrace, /haveli#jaipur) mean the roof.
  const urlView = (): string | null =>
    location.pathname === "/jaipur" || location.hash === "#jaipur" ? "terrace" : new URLSearchParams(location.search).get("view") ?? history.state?.hv ?? null;
  // A move you make yourself adds a new address to the history, so the back button undoes it. A move made by the back button
  // finds the address already right, and adds nothing.
  const note = (view: string | null, down = false) => {
    if (urlView() === view) return;
    if (view === "terrace") history.pushState(null, "", "/jaipur");
    else if (down) history.pushState({ hv: "courtyard" }, "", "/haveli");
    else history.pushState(null, "", view ? "/haveli?view=" + view : "/haveli");
  };
  const toJaipur = () => { if (location.pathname !== "/jaipur") showJaipur(); }; // an older roof link shows the roof's own address
  // Walk through the door. While the walk plays, scroll input is held so a fast flick cannot skip it.
  const sceneEnd = () => scene.getBoundingClientRect().top + scrollY + scene.offsetHeight - innerHeight;
  let walking: false | "in" | "out" = false;
  // then runs once you are standing inside, after the street has folded away.
  const enter = (then?: () => void) => {
    if (inside) { then?.(); return; } if (walking) return; afterIn = then ?? null;
    const end = sceneEnd(), left = clamp((end - scrollY) / Math.max(1, end));
    if (left <= 0) { if (RM) goInside(); return; }
    // Input stays held after the scroll stops, until goInside: a flick up in that last moment would rewind you to the street.
    // The timer only lets go if goInside somehow never comes, so the page can never stay frozen.
    walking = "in"; tween(end, RM ? 0 : Math.max(700, 1900 * left), () => { if (RM) { walking = false; goInside(); } else later(() => { if (walking === "in") walking = false; }, 1000); });
  };
  // Once inside, the street folds away so scrolling up stops at the courtyard. The courtyard keeps its place on screen.
  function goInside(byYou = true) {
    if (inside) return; if (byYou) note("courtyard"); const before = court.getBoundingClientRect().top;
    inside = true; walking = false; hv.classList.add("inside"); scrollTo(0, scrollY + court.getBoundingClientRect().top - before);
    const then = afterIn; afterIn = null; then?.();
  }
  // The left doorway in the courtyard: unfold the street above it, then walk back out through the front door.
  function stepOut() {
    if (walking) return; note(null);
    if (inside) { const y = scrollY; inside = false; hv.classList.remove("inside"); layoutA(); scrollTo(0, sceneEnd() + y); pv = 1; }
    walking = "out"; tween(0, RM ? 0 : 2000, () => { walking = false; $<HTMLButtonElement>(".enter").focus({ preventScroll: true }); });
  }
  door.addEventListener("click", () => enter(), on); $(".enter").addEventListener("click", () => enter(), on); $(".outdoor").addEventListener("click", stepOut, on);
  if (!RM) {
    const inScene = () => scrollY < sceneEnd() - 2;
    const stop = (e: Event) => { if (e.cancelable) e.preventDefault(); };
    const hold = (e: Event) => { stop(e); if (!walking) enter(); };
    const live = { passive: false, signal: ac.signal };
    addEventListener("wheel", (e) => { if (walking) stop(e); else if (e.deltaY > 0 && inScene()) hold(e); }, live);
    let ty = 0; addEventListener("touchstart", (e) => (ty = e.touches[0].clientY), { passive: true, signal: ac.signal });
    addEventListener("touchmove", (e) => { if (walking) stop(e); else if (ty - e.touches[0].clientY > 6 && inScene()) hold(e); }, live);
    addEventListener("keydown", (e) => {
      const t = e.target as HTMLElement, typing = t.closest("input,textarea,select,[contenteditable]"), space = e.key === " " && t.closest("button,a,[role=button]");
      if (typing || space || e.altKey || e.ctrlKey || e.metaKey || !["ArrowDown", "PageDown", " "].includes(e.key)) return;
      if (walking) stop(e); else if (inScene()) hold(e);
    }, live);
  }
  door.addEventListener("pointerenter", () => (dHover = true), on); door.addEventListener("pointerleave", () => (dHover = false), on);

  /* Project doors open into rooms: a circle grows from the door you clicked until the room fills the screen. */
  const room = $(".room"), roomCv = $<HTMLCanvasElement>("canvas", room), roomBack = $<HTMLButtonElement>(".room-back", room); let roomFrom: HTMLElement | null = null;
  const pdoors = $$<HTMLButtonElement>(".pdoor"), roomPls = $$(".room-pl", room), roomLinks = $$(".room-link", room);
  function openRoom(btn: HTMLButtonElement) {
    const r = btn.getBoundingClientRect(), d = btn.dataset, i = pdoors.indexOf(btn); roomFrom = btn;
    room.style.setProperty("--rx", r.left + r.width / 2 + "px"); room.style.setProperty("--ry", r.top + r.height / 2 + "px"); room.style.setProperty("--pc", d.pc!);
    try { ART[d.art!](roomCv.getContext("2d")!, 1200, 800); } catch {}
    roomPls.forEach((el, k) => (el.hidden = k !== i)); roomLinks.forEach((el, k) => (el.hidden = k !== i)); room.setAttribute("aria-labelledby", "room-title-" + i);
    room.hidden = false; room.getBoundingClientRect(); room.classList.add("open"); root.style.overflow = "hidden"; roomBack.focus({ preventScroll: true });
  }
  function closeRoom() {
    if (room.hidden || !room.classList.contains("open")) return; room.classList.remove("open"); root.style.overflow = "";
    later(() => { room.hidden = true; if (roomFrom) roomFrom.focus({ preventScroll: true }); }, RM ? 0 : 870);
  }
  pdoors.forEach((b) => b.addEventListener("click", () => openRoom(b), on)); roomBack.addEventListener("click", closeRoom, on);
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeRoom(); }, on);

  function tickA(now: number) {
    const vh = innerHeight; par.x += (par.tx - par.x) * 0.06; par.y += (par.ty - par.y) * 0.06;
    const sr = scene.getBoundingClientRect(), sp = inside ? 1 : RM ? 0 : clamp(-sr.top / Math.max(1, Math.floor(sr.height - vh))); // floor: the page scrolls in whole pixels, so 1905 must count as the end of 1905.2
    // The walk chases the scroll position with a short lag, so a quick scroll still plays it instead of jumping.
    const dt = Math.min(100, lastNow ? now - lastNow : 0); lastNow = now;
    pv = pv < 0 ? sp : pv + (sp - pv) * (1 - Math.exp(-dt / 220)); if (Math.abs(sp - pv) < 0.0005) pv = sp;
    const p = pv;
    // You are in as soon as the street has faded out (98%, see opacity below). Waiting for exactly 100% left a second and
    // more while p crept up, and a quick scroll up in that gap walked you back out to the street.
    if (!RM && !inside && walking !== "out" && sp >= 1 && p >= 0.98) goInside();
    if (!inside && sr.bottom > -60) {
      const ps = pin.style, w = clamp(p / 0.86), e = w * w * (3 - 2 * w);
      // Size grows as 1 / distance, so the door swells faster the closer you get, like a real approach. Full size by 86% of the walk.
      const wall = 1 / (1 - (1 - 1 / walkScale) * e);
      ps.setProperty("--px", RM ? "0" : par.x.toFixed(3)); ps.setProperty("--py", RM ? "0" : par.y.toFixed(3)); ps.setProperty("--zoom", ((wall - 1) / 1.7).toFixed(4)); // 1.7 is the wall layer's --zk in markup.ts
      ps.setProperty("--fade", clamp(1 - p * 3).toFixed(3));
      // Stepping into the doorway light dazzles for a moment, the way eyes do coming in from the dark; then the courtyard settles in.
      ps.setProperty("--glare", Math.pow(clamp((p - 0.72) / 0.14), 1.6).toFixed(3));
      ps.opacity = p > 0.86 ? clamp(1 - (p - 0.86) / 0.12).toFixed(3) : "";
      ps.visibility = p >= 0.999 ? "hidden" : "";
      const target = Math.max(clamp(p / 0.4), dHover ? 1 : 0, clamp((now - shownAt - 600) / 900) * 0.3); // ajar on arrival, wide open as you walk in
      dO = RM ? target : dO + (target - dO) * 0.1; leafL.style.transform = leafR.style.transform = `scaleX(${(1 - 0.82 * dO).toFixed(3)})`; tickRain(); tickLamp();
    }
    // The words wait until you are standing inside. Updated outside the block above so a jump straight past the scene still shows them.
    const arrive = RM ? "1" : clamp((p - 0.93) / 0.07).toFixed(3);
    if (arrive !== lastArrive) { hv.style.setProperty("--arrive", arrive); lastArrive = arrive; }
    const ct = court.getBoundingClientRect().top; lans.forEach((l, i) => (l.style.transform = RM ? "" : `translateY(${clamp(-ct * (i ? 0.03 : 0.05), -12, 26).toFixed(1)}px)`)); // a small drift only, so the lanterns stay up in the arches and never cross the text
  }

  /* My Jaipur is a page of its own inside the haveli. It has its own address, /jaipur, and the browser's back button leaves it. */
  let onTerrace = false, busy = false;
  function setTerrace(up: boolean) {
    onTerrace = up; hv.classList.toggle("on-terrace", up); moveSky(up); layoutMap();
    if (!up) mpStopTour(); else if (mpFrame.scrollWidth > mpFrame.clientWidth && mpSel < 0) mpFrame.scrollLeft = 0.44 * mpIn.offsetWidth - mpFrame.clientWidth / 2;
  }
  const climb = $(".climb"), clDoor = $(".cl-door", climb), stairs = $(".stairs"), stFig = $<SVGGElement>(".st-fig", stairs), stDoor = $(".st-door", stairs), stTreads = $$(".st-tread", stairs);
  const ST_PTS: Pt[] = [[10, 424], ...Array.from({ length: 8 }, (_, i): Pt => [30 + 16 * i, 394 - 30 * i]), [172, 184]]; // the floor, the eight treads, and the landing in front of the door
  let stT: number[] = [], skipClimb: (() => void) | null = null, climbAt = 0, seenDown = false;
  try { seenDown = sessionStorage.getItem("aj-down") === "1"; } catch {} // storage can be blocked, and then it is once a page load
  const stLater = (fn: () => void, ms: number) => stT.push(later(fn, ms)); // the climb's own timers, so a skip can cancel just these
  function figWalk(down: boolean, ms: number, delay: number) { // she steps from tread to tread, rising out of each step and settling into the next, and each tread lights as her foot lands
    const pts = down ? ST_PTS.slice().reverse() : ST_PTS, n = pts.length - 1, kf: Keyframe[] = [];
    pts.forEach((p, i) => { if (i) { const q = pts[i - 1]; kf.push({ transform: `translate(${(q[0] + p[0]) / 2}px,${Math.min(q[1], p[1]) - 4}px)`, offset: (i - 0.5) / n, easing: "ease-in" }); } kf.push({ transform: `translate(${p[0]}px,${p[1]}px)`, offset: i / n, easing: "ease-out" }); });
    stairs.style.setProperty("--step", (ms / n / 1000).toFixed(3) + "s");
    stTreads.forEach((t, i) => { if (i < 8) { const at = delay + (ms * (down ? 8 - i : i + 1)) / n; stLater(() => t.classList.add("lit"), at - 30); stLater(() => t.classList.remove("lit"), at + 240); } });
    stFig.animate(kf, { duration: ms, delay, fill: "both" });
  }
  function faceDoor() { // if the terrace door is not fully on screen, bring it to the middle first, so the climb is seen
    const r = stairs.getBoundingClientRect(); if (r.top >= 60 && r.bottom <= innerHeight - 8) return 0;
    scrollTo({ top: Math.max(0, scrollY + r.top - (innerHeight - r.height) / 2), behavior: "smooth" }); return 460;
  }
  function doorOpen() { // the screen-sized door starts exactly on top of the small door in the picture
    const r = stDoor.getBoundingClientRect(); Object.assign(clDoor.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    return `translate(${innerWidth / 2 - r.left - r.width / 2}px,${innerHeight / 2 - r.top - r.height / 2}px) scale(${(2.8 * Math.max(innerWidth / r.width, innerHeight / r.height)).toFixed(2)})`;
  }
  // Puts the climb back to rest: used when it ends, when it is skipped, and on cleanup.
  function climbRest() {
    stT.forEach((id) => { clearTimeout(id); timers.delete(id); }); stT = []; skipClimb = null;
    climb.classList.remove("on", "sky", "out", "cut", "quick"); stairs.classList.remove("walk", "dn"); stTreads.forEach((t) => t.classList.remove("lit"));
    [clDoor, stFig].forEach((e) => e.getAnimations().forEach((a) => a.cancel())); clDoor.style.opacity = ""; busy = false;
  }
  function climbStairs(down: boolean, swap: () => void) {
    if (RM) return swap();
    busy = true; climbAt = performance.now(); const cs = getComputedStyle(hv); ["sky-a", "sky-b"].forEach((k) => climb.style.setProperty("--c-" + k, cs.getPropertyValue("--" + k).trim())); // the sky behind the door is the sky the house has right now
    const full = !down || !seenDown; if (down) { seenDown = true; try { sessionStorage.setItem("aj-down", "1"); } catch {} } // going up always shows the climb. Walking back down is shown once a visit, then the door just closes
    climb.classList.toggle("night", hv.classList.contains("t-night")); climb.classList.toggle("down", down); climb.classList.toggle("quick", !full); climb.classList.add("on"); stairs.classList.toggle("dn", down);
    let swapped = false; const doSwap = () => { if (!swapped) { swapped = true; swap(); } };
    const done = () => { climbRest(); route(); }; // a back or forward press that came while the door was moving is picked up here
    skipClimb = () => { doSwap(); done(); }; // any click, or Escape, jumps straight to where you were going
    if (!down) {
      const lead = faceDoor(), t = lead + (full ? 1120 : 0);
      stairs.classList.add("walk"); figWalk(false, 1000, lead + 120); // she climbs every time
      stLater(() => { stairs.classList.remove("walk"); const to = doorOpen(); clDoor.style.opacity = "1"; // she steps into the door, and the door comes to you
        clDoor.animate([{ transform: "none" }, { transform: to }], { duration: 400, easing: "cubic-bezier(.6,0,.9,.4)", fill: "forwards" }); }, t);
      stLater(() => climb.classList.add("sky"), t + 330);
      stLater(() => { doSwap(); clDoor.style.opacity = "0"; }, t + 550); // the page changes while the sky fills the screen
      stLater(() => climb.classList.add("out"), t + (full ? 760 : 650)); stLater(done, t + (full ? 1220 : 940));
    } else {
      climb.classList.add("sky");
      stLater(() => { doSwap(); const from = doorOpen(); clDoor.style.opacity = "1";
        clDoor.animate([{ transform: from }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.1,.6,.3,1)", fill: "forwards" }); climb.classList.add("cut"); climb.classList.remove("sky"); }, 240);
      stLater(() => { clDoor.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" }); if (full) { stairs.classList.add("walk"); figWalk(true, 800, 0); } }, 680); // the door closes back to its place, and the first time she walks down
      if (full) { stLater(() => stairs.classList.remove("walk"), 1500); stLater(done, 1700); } else stLater(done, 830);
    }
  }
  climb.addEventListener("click", () => { if (skipClimb && performance.now() - climbAt > 350) skipClimb(); }, on);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && skipClimb) skipClimb(); }, on);
  function goTerrace(up: boolean) {
    if (up === onTerrace || busy) return;
    climbStairs(!up, () => {
      setTerrace(up);
      if (up) { layoutA(); scrollTo({ top: 0, behavior: "instant" }); return; }
      goInside(false); layoutA(); // coming down always lands inside, in front of the terrace door, even if the visit started on the terrace
      const r = stairs.getBoundingClientRect(), top = court.getBoundingClientRect().top + scrollY + 2;
      scrollTo({ top: Math.max(top, r.top + scrollY - (innerHeight - r.height) / 2), behavior: "instant" });
      stairs.focus({ preventScroll: true }); // keyboard users land back on the door they went up through
    });
  }
  // Takes you to wherever the address says. Each move ends by calling it again, so a quick double back press still ends up right.
  function route() {
    const want = urlView();
    if (want === "terrace") { toJaipur(); goTerrace(true); }
    else if (onTerrace) goTerrace(false);
    else if (want === "courtyard") enter();
    else if (inside) stepOut();
  }
  addEventListener("popstate", route, on); // the back and forward buttons

  // In-page links (#how, #exp, #work, #contact) scroll to the matching [data-sec] section.
  function goSec(name: string) {
    const el = $(`[data-sec=${name}]`); if (!el) return;
    if (!inside) { enter(() => goSec(name)); return; } // from the street, walk in first
    scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: RM ? "auto" : "smooth" });
  }
  A.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"], a.stairs, a.tr-back'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // a new tab gets the real link
    e.preventDefault();
    // The stairs and the way down change the address first, then route() climbs.
    if (a === stairs) { note("terrace"); route(); }
    else if (a.classList.contains("tr-back")) { note("courtyard", true); route(); }
    else goSec(a.getAttribute("href")!.slice(1));
  }, on);
  let rz = 0; addEventListener("resize", () => { clearTimeout(rz); rz = window.setTimeout(() => { layoutA(); layoutMap(); }, 120); }, on);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (alive) { layoutA(); layoutMap(); } });
  // Scrolling past either end of the page (the bounce on a trackpad or a phone) opens a gap that shows the body's colour.
  // So the body takes the colour of the edge you are nearer. At the top: the street's awning, the courtyard's arcade once
  // you are inside, the sky on the terrace. At the bottom: the gate, or the terrace's own floor. Read every frame, so it
  // follows the 0.9s change of time.
  const hvStyle = getComputedStyle(hv); let edge = "";
  function paintEdge() {
    const low = scrollY * 2 > root.scrollHeight - innerHeight;
    const c = hvStyle.getPropertyValue(low ? (onTerrace ? "--court" : "--door") : onTerrace ? "--sky-a" : inside ? "--wall" : "--wall-deep");
    if (c !== edge) document.body.style.backgroundColor = edge = c;
  }
  let raf = 0;
  function frame(now: number) { if (onTerrace) tickTerrace(now); else tickA(now); paintEdge(); raf = requestAnimationFrame(frame); }
  // A link straight to the terrace or the courtyard opens it, with no climb and no walk in.
  layoutA(); const startAt = urlView();
  if (startAt === "terrace") { toJaipur(); setTerrace(true); scrollTo({ top: 0, behavior: "instant" }); }
  else if (startAt === "courtyard") { goInside(false); layoutA(); scrollTo({ top: court.getBoundingClientRect().top + scrollY + 2, behavior: "instant" }); }
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false;
    ac.abort();
    cancelAnimationFrame(raf);
    clearInterval(skyTimer);
    clearInterval(grdTimer); grdIO?.disconnect(); mpIO?.disconnect(); grdSave();
    clearTimeout(rz);
    timers.forEach(clearTimeout);
    climbRest(); if (onTerrace) { moveSky(false); hv.classList.remove("on-terrace"); } // leave the markup as it came: a dev remount runs on the same nodes
    root.style.overflow = "";
    document.body.style.backgroundColor = ""; // the Resume page keeps its own white
  };
}
