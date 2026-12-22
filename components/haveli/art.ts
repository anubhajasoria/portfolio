// The canvas paintings for each project, on the haveli's doors and in its rooms.
// DOOR_LOOK pairs each project (by name, so a reordered PROJECTS list keeps its look)
// with its colour, its painting and the words on its link.

export type Painter = (x: CanvasRenderingContext2D, w: number, h: number) => void;

export const rnd = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;

export const ART: Record<string, Painter> = {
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
  letshang(x, w, h) { // a calendar that fills up: two or three events a week at the top, one or two a day by the bottom
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#7A1620"); g.addColorStop(1, "#F0553A"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const r = rnd(11), cell = Math.max(34, Math.min(w, h) / 8.2), rows = Math.ceil(h / cell) + 1, x0 = (w % cell) / 2 - cell / 2;
    for (let j = 0; j < rows; j++) {
      const fill = 0.22 + 0.78 * Math.pow(j / (rows - 1), 1.25);
      for (let i = 0; i * cell < w + cell; i++) {
        const cx = x0 + i * cell + cell / 2, cy = j * cell + cell * 0.35, on = r() < fill;
        x.beginPath(); x.arc(cx, cy, cell * 0.3, 0, 7);
        if (on) { x.fillStyle = r() < 0.22 ? "#F3B33D" : "#FFF4E4"; x.fill(); } else { x.strokeStyle = "rgba(255,244,228,.3)"; x.lineWidth = 2; x.stroke(); }
      }
    }
  },
};


export type Look = { pc: string; art: string; cta: string };
const DOOR_LOOK: Record<string, Look> = {
  "Let's Hang": { pc: "#C2362B", art: "letshang", cta: "Open Let's Hang" },
  "Qualix IT Solutions": { pc: "#1F3CFF", art: "qualix", cta: "Open the site" },
  "Match & Set": { pc: "#00775A", art: "match", cta: "View on GitHub" },
  "Bollywood Mehfil": { pc: "#A8125E", art: "mehfil", cta: "Play the game" },
  Cartographia: { pc: "#1E2A5A", art: "carto", cta: "View on GitHub" },
};
const FALLBACK_LOOK: Look = { pc: "#1E2A5A", art: "carto", cta: "See all work" };
export const lookFor = (name: string) => DOOR_LOOK[name] ?? FALLBACK_LOOK;

// Where a project's link goes: the live site; with no live site yet, its code on GitHub;
// with neither, the projects list on the Resume page.
export const projectHref = (p: { url: string; repo: string }) => p.url || p.repo || "/resume#projects";
