// The haveli's behaviour, ported from the <script> in docs/haveli-reference.html
// (lines 474-699). The logic, numbers and timings are kept as they are.
// What changed for the app:
//  - the view switch, localStorage and hash handling moved to components/ViewSwitch.tsx;
//  - every listener, timer, frame loop and request is undone by the returned cleanup,
//    so leaving the page (or React's development double mount) leaves nothing running;
//  - the two DOM insertions (gem pictures, gate beads) are safe to run twice.
import { GATE_YEARS } from "./markup";

type Painter = (x: CanvasRenderingContext2D, w: number, h: number) => void;

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const rnd = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const ART: Record<string, Painter> = {
  qualix(x, w, h) {
    const r = rnd(7);
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#0a1470"); g.addColorStop(1, "#1f3cff"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.lineWidth = 2;
    for (let i = 0; i < 34; i++) {
      let px = r() * w, py = r() * h; x.strokeStyle = "rgba(127,227,255,.4)"; x.beginPath(); x.moveTo(px, py);
      for (let j = 0; j < 4; j++) { if (j % 2) py += (r() - 0.5) * 220; else px += (r() - 0.5) * 280; x.lineTo(px, py); }
      x.stroke(); x.fillStyle = "#7fe3ff"; x.fillRect(px - 4, py - 4, 8, 8);
    }
    x.fillStyle = "#060b3a"; x.fillRect(w * 0.34, h * 0.12, w * 0.32, h * 0.76); x.strokeStyle = "#7fe3ff"; x.lineWidth = 3; x.strokeRect(w * 0.34, h * 0.12, w * 0.32, h * 0.76);
    [0.28, 0.5, 0.72].forEach((f, n) => {
      const cx = w * 0.5, cy = h * f, R = h * 0.085; x.strokeStyle = ["#7fe3ff", "#ff5fd2", "#ffd35f"][n]; x.lineWidth = 5; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
      for (let b = 0; b < 6; b++) { x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, R * 0.82, b * 1.047, b * 1.047 + 0.5); x.closePath(); x.globalAlpha = 0.55; x.fillStyle = x.strokeStyle; x.fill(); x.globalAlpha = 1; }
    });
  },
  match(x, w, h) {
    x.fillStyle = "#00774f"; x.fillRect(0, 0, w, h); const r = rnd(11), cs = w / 9;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) {
      x.fillStyle = "rgba(255,255,255,.1)"; x.beginPath(); x.roundRect(i * cs + 6, j * cs + 6, cs - 12, cs - 12, 10); x.fill();
      const q = r(); if (q > 0.62) { x.fillStyle = q > 0.82 ? "#ff4b2b" : "#ffd23f"; x.beginPath(); x.arc(i * cs + cs / 2, j * cs + cs / 2, cs * 0.26, 0, 7); x.fill(); }
    }
    [-0.28, 0, 0.28].forEach((a, n) => {
      x.save(); x.translate(w * 0.5, h * 0.92); x.rotate(a); x.fillStyle = "#fff"; x.shadowColor = "rgba(0,0,0,.4)"; x.shadowBlur = 24; x.beginPath(); x.roundRect(-70, -330, 140, 200, 14); x.fill();
      x.shadowBlur = 0; x.fillStyle = ["#ff4b2b", "#0a0a0a", "#1f3cff"][n]; x.beginPath(); x.arc(0, -230, 30, 0, 7); x.fill(); x.restore();
    });
  },
  mehfil(x, w, h) {
    const g = x.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, w * 0.7); g.addColorStop(0, "#ff3d9a"); g.addColorStop(1, "#7a003d"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5;
    for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.283; x.fillStyle = i % 2 ? "#ffd35f" : "#fff6d6"; x.beginPath(); x.arc(cx + Math.cos(a) * h * 0.44, cy + Math.sin(a) * h * 0.44, 7, 0, 7); x.fill(); }
    x.fillStyle = "#14060d"; x.beginPath(); x.arc(cx, cy, h * 0.36, 0, 7); x.fill(); x.strokeStyle = "rgba(255,255,255,.14)"; x.lineWidth = 1.5;
    for (let R = h * 0.13; R < h * 0.35; R += 7) { x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke(); }
    x.fillStyle = "#ffd35f"; x.beginPath(); x.arc(cx, cy, h * 0.11, 0, 7); x.fill(); x.fillStyle = "#14060d"; x.beginPath(); x.arc(cx, cy, 8, 0, 7); x.fill();
  },
  carto(x, w, h) {
    x.fillStyle = "#0a1040"; x.fillRect(0, 0, w, h); const cx = w * 0.5, cy = h * 0.52, R = h * 0.38, r = rnd(23);
    x.strokeStyle = "rgba(127,227,255,.55)"; x.lineWidth = 1.6; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
    for (let i = 1; i < 6; i++) {
      x.beginPath(); x.ellipse(cx, cy, (R * i) / 6, R, 0, 0, 7); x.stroke(); const yy = R * (i / 6); const rr = Math.sqrt(R * R - yy * yy);
      x.beginPath(); x.ellipse(cx, cy - yy, rr, rr * 0.16, 0, 0, 7); x.stroke(); x.beginPath(); x.ellipse(cx, cy + yy, rr, rr * 0.16, 0, 0, 7); x.stroke();
    }
    const pins: [number, number][] = [];
    for (let i = 0; i < 7; i++) { const a = r() * 6.283, d = r() * R * 0.8; pins.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d]); }
    x.strokeStyle = "#ffd35f"; x.lineWidth = 2;
    pins.forEach((p, i) => { if (i) { const q = pins[i - 1]; x.beginPath(); x.moveTo(q[0], q[1]); x.quadraticCurveTo((p[0] + q[0]) / 2, Math.min(p[1], q[1]) - 60, p[0], p[1]); x.stroke(); } });
    pins.forEach((p) => { x.fillStyle = "rgba(255,211,95,.25)"; x.beginPath(); x.arc(p[0], p[1], 14, 0, 7); x.fill(); x.fillStyle = "#ffd35f"; x.beginPath(); x.arc(p[0], p[1], 5, 0, 7); x.fill(); });
  },
  silica(x, w, h) {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#f6c66b"); g.addColorStop(1, "#b3520a"); x.fillStyle = g; x.fillRect(0, 0, w, h); const r = rnd(31);
    for (let i = 0; i < 5200; i++) {
      const t = r(), px = w * (0.18 + 0.5 * t) + (r() + r() + r() - 1.5) * 70 * (1 + t * 1.2), py = h * t * t * 1.05 + (r() - 0.5) * 30;
      x.fillStyle = r() > 0.5 ? "rgba(255,244,214,.85)" : "rgba(120,56,6,.5)"; x.fillRect(px, py, 2.2, 2.2);
    }
    ([[0.68, 0.6, 120], [0.84, 0.72, 90], [0.58, 0.82, 70]] as const).forEach(([fx, fy, s]) => {
      const px = w * fx, py = h * fy; x.fillStyle = "rgba(255,255,255,.72)"; x.beginPath(); x.moveTo(px, py - s); x.lineTo(px + s * 0.45, py - s * 0.3); x.lineTo(px + s * 0.3, py + s * 0.6); x.lineTo(px - s * 0.3, py + s * 0.6); x.lineTo(px - s * 0.45, py - s * 0.3); x.closePath(); x.fill();
      x.fillStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.moveTo(px, py - s); x.lineTo(px + s * 0.45, py - s * 0.3); x.lineTo(px, py + s * 0.6); x.closePath(); x.fill();
    });
  },
};

export function runHaveli(A: HTMLElement): () => void {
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
  const fort = $<SVGSVGElement>(".fort"), aRoad = $<SVGPathElement>(".road"), ele = $<SVGGElement>(".ele"), eleIn = $<SVGGElement>(".ele-in"), legA = $<SVGGElement>(".legA"), legB = $<SVGGElement>(".legB"), lans = $$<SVGSVGElement>(".lantern"), court = $(".hv-court");
  let dO = 0, dHover = false, lastArrive = "", pv = -1, lastNow = 0, walkScale = 2.5, inside = false, afterIn: (() => void) | null = null; const par = { x: 0, y: 0, tx: 0, ty: 0 };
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
    const w = wOver || wNow; hv.dataset.w = w; nowW.innerHTML = WN[w] + (wOver || wLive ? "" : "<i>, usual for the season</i>"); nowReset.hidden = !(tOver || wOver);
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
  function gemSVG(n: number, rot: number, sy: number, c: string) {
    const R = 44 / Math.max(1, sy), O: string[] = [], I: string[] = [], f = (v: number) => v.toFixed(1); let h = "";
    for (let i = 0; i < n; i++) { const a = rot + (i / n) * 6.283; O.push(f(50 + R * Math.cos(a)) + " " + f(50 + R * sy * Math.sin(a))); I.push(f(50 + R * 0.5 * Math.cos(a)) + " " + f(50 + R * 0.5 * sy * Math.sin(a))); }
    for (let i = 0; i < n; i++) { const k = (i + 1) % n, l = 0.5 + 0.5 * Math.cos(rot + ((i + 0.5) / n) * 6.283 + 2.3); h += `<path d="M${O[i]}L${O[k]}L${I[k]}L${I[i]}Z" fill="${c}" opacity="${(0.5 + 0.5 * l).toFixed(2)}"/>`; }
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M${O.join("L")}Z" fill="#fff"/>${h}<path d="M${I.join("L")}Z" fill="${c}"/><path d="M${I.join("L")}Z" fill="#fff" opacity=".3"/></svg>`;
  }
  function selectGem(i: number) {
    gems.forEach((g, k) => { g.setAttribute("aria-selected", String(k === i)); g.tabIndex = k === i ? 0 : -1; });
    $("h3", gemCard).textContent = $("span", gems[i]).textContent; $("p", gemCard).textContent = gems[i].dataset.d!;
    gemCard.classList.remove("swap"); void gemCard.offsetWidth; gemCard.classList.add("swap");
  }
  gems.forEach((b, i) => {
    const [n, rot, sy, c] = b.dataset.g!.split(",");
    if (!b.querySelector("svg")) b.insertAdjacentHTML("afterbegin", gemSVG(+n, +rot, +sy, c));
    b.addEventListener("click", () => selectGem(i), on);
    b.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); const k = (i + d + 6) % 6; gems[k].focus(); selectGem(k); } }, on);
  });
  selectGem(0);

  /* The fort road: five gates sit on the road. Drag the elephant along it, or pick a gate, to read that role. */
  const GF = [0.02, 0.26, 0.5, 0.74, 0.93], YRS = GATE_YEARS, rcs = $$(".rc"), picks = $$<HTMLButtonElement>(".gate-pick button"), samples: [number, number][] = [];
  let roadL = 0, eT = GF[4], eGoal = GF[4], eDrag = false, eDir = 1, roleK = -1;
  const nearGate = (t: number) => GF.reduce((b, f, i) => (Math.abs(f - t) < Math.abs(GF[b] - t) ? i : b), 0);
  function setRole(k: number) {
    if (k === roleK) return; roleK = k;
    rcs.forEach((r, i) => { r.hidden = i !== k; r.classList.toggle("swap", i === k); }); picks.forEach((b, i) => { b.setAttribute("aria-selected", String(i === k)); b.tabIndex = i === k ? 0 : -1; });
    $$(".gates g").forEach((g, i) => g.classList.toggle("on", i === k));
  }
  function buildGates() {
    if (roadL) return; try { roadL = aRoad.getTotalLength(); } catch { return; }
    for (let i = 0; i <= 240; i++) { const p = aRoad.getPointAtLength((roadL * i) / 240); samples.push([p.x, p.y]); }
    $(".gates").innerHTML = GF.map((f, i) => {
      const p = aRoad.getPointAtLength(roadL * f);
      return `<g data-k="${i}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><path d="M-12 4V-14a12 12 0 0 1 24 0V4Z" fill="#1E2A5A" stroke="#F3B33D" stroke-width="2"/><rect x="-22" y="-48" width="44" height="20" rx="10" fill="#FFF4E4"/><text y="-33.5" text-anchor="middle" font-family="Hanken Grotesk, sans-serif" font-weight="600" font-size="13" fill="#1E2A5A">${YRS[i]}</text></g>`;
    }).join("");
    roleK = -1; setRole(nearGate(eT));
  }
  const used = () => fort.classList.add("used");
  $(".gates").addEventListener("click", (e) => { const g = (e.target as Element).closest<SVGGElement>("g[data-k]"); if (g) { eGoal = GF[+g.dataset.k!]; used(); } }, on);
  picks.forEach((b, i) => {
    b.addEventListener("click", () => { eGoal = GF[i]; used(); }, on);
    b.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); const k = clamp(i + d, 0, 4); picks[k].focus(); eGoal = GF[k]; used(); } }, on);
  });
  ele.addEventListener("pointerdown", (e) => { eDrag = true; ele.setPointerCapture(e.pointerId); fort.classList.add("dragging"); used(); e.preventDefault(); }, on);
  ele.addEventListener("pointermove", (e) => {
    if (!eDrag || !roadL) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(fort.getScreenCTM()!.inverse()), c = Math.round(eGoal * 240); let b = c, bd = 1e9;
    for (let i = Math.max(0, c - 55); i <= Math.min(240, c + 55); i++) { const d = (samples[i][0] - pt.x) ** 2 + (samples[i][1] - pt.y) ** 2; if (d < bd) { bd = d; b = i; } } // search near the elephant so it cannot jump between bends
    eGoal = b / 240;
  }, on);
  (["pointerup", "pointercancel"] as const).forEach((n) => ele.addEventListener(n, () => { if (!eDrag) return; eDrag = false; fort.classList.remove("dragging"); eGoal = GF[nearGate(eGoal)]; }, on));
  function tickFort() {
    if (!roadL) return; const d = eGoal - eT; eT = RM ? eGoal : eT + d * (eDrag ? 0.35 : 0.12);
    const a = aRoad.getPointAtLength(roadL * eT), b = aRoad.getPointAtLength(roadL * Math.min(1, eT + 0.012)), fwd = b.x + 0.01 >= a.x ? 1 : -1, moving = Math.abs(d) > 0.003;
    if (moving) eDir = d > 0 ? fwd : -fwd; const bob = moving ? Math.sin(eT * 110) * 1.7 : 0;
    ele.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)})`); eleIn.setAttribute("transform", `scale(${eDir * 1.3} 1.3)`);
    legA.setAttribute("transform", `translate(0 ${bob.toFixed(2)})`); legB.setAttribute("transform", `translate(0 ${(-bob).toFixed(2)})`);
    setRole(nearGate(eT));
  }

  function layoutA() {
    // Walking in is a camera moving toward one point. Pick that point and the final zoom so the walk ends with the open
    // doorway bigger than the screen and centred on it: you pass through the arch. The clear part of the doorway, inside
    // the open leaves and below the scalloped top, is x 114-406, y 300-680 of the door's 520x680 drawing.
    const m = matchMedia("(max-width:820px)").matches, W = pin.clientWidth, H = pin.clientHeight, u = doorbox.offsetHeight / 680;
    if (u) {
    const dx = doorbox.offsetLeft + (m ? doorbox.offsetWidth * 0.5 : 0), dy = doorbox.offsetTop; // on phones the door is centred with translateX(50%), which offsetLeft leaves out
    const L = dx + 114 * u, R = dx + 406 * u, T = dy + 300 * u, B = dy + 680 * u;
    walkScale = 1.06 * Math.max(W / (R - L), H / (B - T), 1.5);
    // Scaling around (ox, oy) moves the doorway's centre to the screen's centre at walkScale. Kept on screen, so no layer edge ever shows.
    pin.style.setProperty("--ox", clamp((walkScale * (L + R) / 2 - W / 2) / (walkScale - 1), 0, W) + "px");
    pin.style.setProperty("--oy", clamp((walkScale * (T + B) / 2 - H / 2) / (walkScale - 1), 0, H) + "px");
    } // no size while you are inside and the street is folded away; stepping out measures again
    skyH = wallbox.offsetTop || 260; applySky(); buildGates(); hangSign();
    const sv = $<SVGSVGElement>(".gate-toran"), w = sv.clientWidth || 1440, q = (a: number, b: number, c: number, u: number) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * c; let h = "";
    sv.setAttribute("viewBox", `0 0 ${w} 120`); $("path", sv).setAttribute("d", `M0 30Q${w * 0.25} 110 ${w * 0.5} 60T${w} 30`);
    const n = Math.round(w / 36);
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * 2, s = t >= 1 ? 1 : 0, u = t >= 2 ? 1 : t - s, x = s ? q(w * 0.5, w * 0.75, w, u) : q(0, w * 0.25, w * 0.5, u), y = s ? q(60, 10, 30, u) : q(30, 110, 60, u);
      h += `<circle cx="${x.toFixed(1)}" cy="${(y + 2).toFixed(1)}" r="${i % 2 ? 7 : 10}" fill="${i % 2 ? "#F58A2C" : "#F3B33D"}"/>`;
    }
    $("#gate-beads").innerHTML = h;
  }
  function hangSign() {
    // The "Front door" plate hangs centred under the first arch whose opening starts right of the left lantern, or right
    // of the heading's left edge on phones, where that lantern is hidden. Arches repeat every 150px from the arcade's left
    // edge, each opening 120px wide in the middle of its tile (haveli.css, .arcade); the arcade starts at -4%, so which arch
    // that is changes with the window width.
    const cl = court.getBoundingClientRect().left, la = $(".la").getBoundingClientRect(), lb = $(".lb").getBoundingClientRect();
    const a0 = $(".arcade").offsetLeft + 75, lo = (la.width ? la.right : $(".why h2").getBoundingClientRect().left) - cl;
    let c = a0 + 150 * Math.ceil((lo + 60 - a0) / 150);
    if (c + 60 > lb.left - cl) c -= 150; // very narrow phones: that arch would reach the right lantern, so take the one before
    $(".street-sign").style.left = c + "px";
  }
  function tween(to: number, ms: number, done?: () => void) {
    const from = scrollY, t0 = performance.now(); if (!ms) { scrollTo(0, to); done?.(); return; }
    const step = (now: number) => { if (!alive) return; const k = clamp((now - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, from + (to - from) * e); if (k < 1) requestAnimationFrame(step); else done?.(); };
    requestAnimationFrame(step);
  }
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
  function goInside() {
    if (inside) return; const before = court.getBoundingClientRect().top;
    inside = true; walking = false; hv.classList.add("inside"); scrollTo(0, scrollY + court.getBoundingClientRect().top - before);
    const then = afterIn; afterIn = null; then?.();
  }
  // The hanging sign: unfold the street above the courtyard, then walk back out through the door.
  function stepOut() {
    if (walking) return;
    if (inside) { const y = scrollY; inside = false; hv.classList.remove("inside"); layoutA(); scrollTo(0, sceneEnd() + y); pv = 1; }
    walking = "out"; tween(0, RM ? 0 : 2000, () => { walking = false; $<HTMLButtonElement>(".enter").focus({ preventScroll: true }); });
  }
  door.addEventListener("click", () => enter(), on); $(".enter").addEventListener("click", () => enter(), on); $(".street-sign").addEventListener("click", stepOut, on);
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
  function openRoom(btn: HTMLButtonElement) {
    const r = btn.getBoundingClientRect(), d = btn.dataset, a = $<HTMLAnchorElement>(".room-link", room); roomFrom = btn;
    room.style.setProperty("--rx", r.left + r.width / 2 + "px"); room.style.setProperty("--ry", r.top + r.height / 2 + "px"); room.style.setProperty("--pc", d.pc!);
    try { ART[d.art!](roomCv.getContext("2d")!, 1200, 800); } catch {}
    $(".room-meta", room).textContent = d.meta!; $("#room-title").textContent = d.name!; $(".room-desc", room).textContent = d.desc!; a.href = d.href!; a.textContent = d.cta!;
    room.hidden = false; room.getBoundingClientRect(); room.classList.add("open"); root.style.overflow = "hidden"; roomBack.focus({ preventScroll: true });
  }
  function closeRoom() {
    if (room.hidden || !room.classList.contains("open")) return; room.classList.remove("open"); root.style.overflow = "";
    later(() => { room.hidden = true; if (roomFrom) roomFrom.focus({ preventScroll: true }); }, RM ? 0 : 870);
  }
  $$<HTMLButtonElement>(".pdoor").forEach((b) => b.addEventListener("click", () => openRoom(b), on)); roomBack.addEventListener("click", closeRoom, on);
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
    tickFort();
    const ct = court.getBoundingClientRect().top; lans.forEach((l, i) => (l.style.transform = RM ? "" : `translateY(${clamp(-ct * (i ? 0.03 : 0.05), -12, 26).toFixed(1)}px)`)); // a small drift only, so the lanterns stay up in the arches and never cross the text
  }

  // In-page links (#how, #exp, #work, #contact) scroll to the matching [data-sec] section.
  function goSec(name: string) {
    const el = $(`[data-sec=${name}]`); if (!el) return;
    if (!inside) { enter(() => goSec(name)); return; } // from the street, walk in first
    scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: RM ? "auto" : "smooth" });
  }
  A.addEventListener("click", (e) => {
    const a = (e.target as Element).closest('a[href^="#"]'); if (a) { e.preventDefault(); goSec(a.getAttribute("href")!.slice(1)); }
  }, on);
  let rz = 0; addEventListener("resize", () => { clearTimeout(rz); rz = window.setTimeout(layoutA, 120); }, on);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (alive) layoutA(); });
  let raf = 0;
  function frame(now: number) { tickA(now); raf = requestAnimationFrame(frame); }
  layoutA(); raf = requestAnimationFrame(frame);

  return () => {
    alive = false;
    ac.abort();
    cancelAnimationFrame(raf);
    clearInterval(skyTimer);
    clearTimeout(rz);
    timers.forEach(clearTimeout);
    root.style.overflow = "";
  };
}
