// One set of shards, many arrangements. Any convex tile can fly into any other shape.

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;

// ---- cracks: every line is cut into short pieces and pushed about by one smooth field, so both sides of a crack still fit ----------------
export const RO = 500, RI = 100; // the jade disc: its body is twice as wide as its hole
const wave = (x, y, s) => Math.sin(x * .023 + y * .011 + s) + .7 * Math.sin(y * .047 - x * .019 + s * 2.1) + .45 * Math.sin(x * .093 + y * .071 + s * 3.7);
export const warp = ([x, y]) => { const r = Math.hypot(x, y), m = 4.6 * clamp((r - RI) / 60) * clamp((RO - r) / 60); return [x + m * wave(x, y, 1.3), y + m * wave(y, x, 4.4)]; };
export const crackle = (P, open) => P.flatMap((a, i) => { if (open && i === P.length - 1) return [warp(a)]; const b = P[(i + 1) % P.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 13)); return Array.from({length: n}, (_, j) => warp([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n])); });

// ---- the ball: question 1 runs left to right, question 3 bottom to top, question 2 from the back to the viewer --------------------------------
export const mul = (M, v) => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];
const mm = (A, B) => { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o.push(A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]); return o; };
export const turn = (yaw, pitch) => { const c = Math.cos(yaw), s = Math.sin(yaw), d = Math.cos(pitch), e = Math.sin(pitch); return mm([1, 0, 0, 0, d, -e, 0, e, d], mm([c, 0, s, 0, 1, 0, -s, 0, c], [1, 0, 0, 0, 0, 1, 0, 1, 0])); };
export const facing = q => [Math.atan2(-q[0], q[1]), Math.atan2(q[2], Math.hypot(q[0], q[1]))]; // the turn that brings a direction to the front
export const unit = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
export const angle = (a, b) => Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)) * 180 / Math.PI;
export const between = (a, b, n = 24) => { const w = angle(a, b) * Math.PI / 180, s = Math.sin(w) || 1; return Array.from({length: n + 1}, (_, i) => { const t = i / n, p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return a.map((x, k) => x * p + b[k] * q); }); };
const sway = v => unit([v[0] + .012 * wave(v[1] * 260, v[2] * 260, 1.1), v[1] + .012 * wave(v[2] * 260, v[0] * 260, 2.9), v[2] + .012 * wave(v[0] * 260, v[1] * 260, 4.7)]);
export const fine = (poly, step = 3.2) => poly.flatMap((a, i) => { const b = poly[(i + 1) % poly.length], n = Math.max(1, Math.ceil(angle(a, b) / step)); return Array.from({length: n}, (_, j) => sway(unit(a.map((x, k) => x * (1 - j / n) + b[k] * j / n)))); });
export function onBall(tile, M, R, x, y, glass) { // a tile as the viewer sees it; corners behind the edge slide onto the edge unless the ball is glass
  let z = 0, front = false; const P = tile.map(v => { const p = mul(M, v); z += p[2]; if (p[2] > 0) front = true; return p; });
  return {z: z / P.length, front, P: P.map(p => { if (glass || !front || p[2] >= 0) return [x + p[0] * R, y - p[1] * R]; const l = Math.hypot(p[0], p[1]) || 1; return [x + p[0] / l * R, y - p[1] / l * R]; })}; }

// ---- tiles --------------------------------------------------------------------------------------------------------------
const K = 48, DIR = Array.from({length: K}, (_, k) => [Math.cos(k / K * 2 * Math.PI), Math.sin(k / K * 2 * Math.PI)]);
export const box = (x, y, w, h = w) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const round = (x, y, r, n = 40) => Array.from({length: n}, (_, k) => [x + r * Math.cos(k / n * 2 * Math.PI), y + r * Math.sin(k / n * 2 * Math.PI)]);
export function middle(P) { // the centre of gravity; a tile that straddles the rim of the ball can fold over, then the mean of its corners is safer
  let A = 0, x = 0, y = 0, l = 1e9, t = 1e9, r = -1e9, b = -1e9, sx = 0, sy = 0; const n = P.length;
  for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n], c = p[0] * q[1] - q[0] * p[1]; A += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; sx += p[0]; sy += p[1]; l = Math.min(l, p[0]); r = Math.max(r, p[0]); t = Math.min(t, p[1]); b = Math.max(b, p[1]); }
  x /= 3 * A; y /= 3 * A; return Math.abs(A) > 1e-6 && x >= l && x <= r && y >= t && y <= b ? [x, y] : [sx / n, sy / n]; }
export const inside = (x, y, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
function polar(P) { // centre, and how far the edge lies in each of K directions
  const [x, y] = middle(P), n = P.length, r = new Float32Array(K);
  for (let i = 0; i < n; i++) {
    const p = P[i], q = P[(i + 1) % n], ax = p[0] - x, ay = p[1] - y, ex = q[0] - p[0], ey = q[1] - p[1];
    for (let k = 0; k < K; k++) { const u = DIR[k][0], v = DIR[k][1], d = u * ey - v * ex; if (d > -1e-9 && d < 1e-9) continue; const t = (ax * ey - ay * ex) / d, s = (ax * v - ay * u) / d; if (t > r[k] && s >= -1e-6 && s <= 1 + 1e-6) r[k] = t; }
  }
  return {x, y, r}; }

export class Stage {
  constructor(canvas) { this.cv = canvas; this.g = canvas.getContext('2d'); this.rest = null; this.fly = null; this.turnNo = 0; }
  resize(W, H) { const d = Math.min(devicePixelRatio || 1, 2); if (W === this.W && H === this.H && d === this.d) return; this.W = W; this.H = H; this.d = d; this.cv.width = Math.round(W * d); this.cv.height = Math.round(H * d); }
  // next: {tiles: [{P, c, a, z, hide}], gap, seam, line, base, under, gloss, sel}; ms 0 puts the tiles down at once
  to(next, ms, done) {
    const from = this.fly ? this.fly.now : this.rest && this.rest.tiles.map(t => ({...polar(t.P), c: t.c, a: t.hide ? 0 : t.a ?? 1, z: t.z || 0})), old = this.fly ? this.fly.next : this.rest, no = ++this.turnNo;
    if (!ms || !from) { this.fly = null; this.rest = next; this.paint(); done?.(); return; }
    const goal = next.tiles.map(t => ({...polar(t.P), c: t.c, a: t.hide ? 0 : t.a ?? 1, z: t.z || 0}));
    this.fly = {from, goal, next, old, now: from}; const t0 = performance.now(); let last = t0;
    const land = () => { if (no !== this.turnNo) return; this.fly = null; this.rest = next; this.paint(); done?.(); };
    const step = now => { if (no !== this.turnNo) return; last = now; const t = (now - t0) / ms; if (t >= 1) return land(); this.frame(Math.max(0, t)); requestAnimationFrame(step); };
    requestAnimationFrame(step);
    const guard = () => { if (no !== this.turnNo || !this.fly) return; performance.now() - last > 500 ? land() : setTimeout(guard, 300); }; setTimeout(guard, ms + 300); // a hidden page gets no frames
  }
  frame(t) { // everything in the air at moment t, 0 to 1
    const {from, goal, next, old} = this.fly, n = goal.length, lag = next.lag ?? .35, now = goal.map((b, i) => {
      const a = from[i], w = lag * (next.wait ? next.wait[i] : (i * 19 % n) / n), u = ease(clamp((t - w) / (1 - lag))), dx = b.x - a.x, dy = b.y - a.y, far = Math.min(1, Math.hypot(dx, dy) / 90), up = Math.sin(Math.PI * u) * far, r = new Float32Array(K);
      for (let k = 0; k < K; k++) r[k] = (a.r[k] + (b.r[k] - a.r[k]) * u) * (1 - .22 * up);
      return {x: a.x + dx * u - dy * .1 * up, y: a.y + dy * u + dx * .1 * up, r, c: a.c.map((v, k) => v + (b.c[k] - v) * u), a: a.a + (b.a - a.a) * u, z: a.z + (b.z - a.z) * u, u}; });
    this.fly.now = now; const g = this.g; this.clear();
    const base = (old?.base ? clamp(1 - t * (next.base ? 0 : 5)) : 0) || (next.base ? clamp(t * 5 - 4) : 0); if (base) this.disc(next.base || old.base, base);
    if (next.under && t > .6) { g.save(); g.globalAlpha = (t - .6) / .4; next.under(g, (t - .6) / .4); g.restore(); }
    const ga = old?.gap ?? 1, gb = next.gap ?? 1, seam = (t < .5 ? old?.seam : next.seam) || this.ground;
    for (const i of [...now.keys()].sort((a, b) => now[a].z - now[b].z)) { const q = now[i]; if (q.a < .02) continue; g.beginPath(); for (let k = 0; k < K; k++) g[k ? 'lineTo' : 'moveTo'](q.x + q.r[k] * DIR[k][0], q.y + q.r[k] * DIR[k][1]); g.closePath(); this.ink(q.c, q.a, ga + (gb - ga) * q.u, seam); }
    if (next.gloss && t > .7) this.shine(next.gloss, (t - .7) / .3);
    if (next.sel != null && now[next.sel].a > .3) { const q = now[next.sel]; g.beginPath(); for (let k = 0; k < K; k++) g[k ? 'lineTo' : 'moveTo'](q.x + (q.r[k] + .8) * DIR[k][0], q.y + (q.r[k] + .8) * DIR[k][1]); g.closePath(); g.globalAlpha = 1; g.lineWidth = 2; g.strokeStyle = this.gold; g.stroke(); }
  }
  clear() { const g = this.g; g.setTransform(this.d, 0, 0, this.d, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, this.W, this.H); g.lineJoin = 'round'; }
  disc([x, y, r, c], a) { const g = this.g; g.globalAlpha = a; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = `rgb(${c})`; g.fill(); g.globalAlpha = 1; }
  shine([x, y, r, most = 1], a) { // the glaze: a little light from the upper left, a little depth at the lower right; most keeps the light low where names are written on the tiles
    const g = this.g, l = g.createRadialGradient(x - r * .42, y - r * .5, r * .05, x - r * .2, y - r * .25, r * 1.15), k = Math.min(most, this.dark ? .5 : 1); l.addColorStop(0, `rgba(255,255,255,${.26 * k})`); l.addColorStop(.45, `rgba(255,255,255,${.06 * k})`); l.addColorStop(.75, 'rgba(20,34,34,0)'); l.addColorStop(1, 'rgba(20,34,34,.13)');
    g.save(); g.globalAlpha = a; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = l; g.fill(); g.restore(); }
  ink(c, a, gap, seam) { const g = this.g; g.globalAlpha = a; g.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; g.fill(); if (gap > .05) { g.globalAlpha = seam === this.ground ? 1 : a; g.lineWidth = gap; g.strokeStyle = seam; g.stroke(); } }
  paint() { // at rest: exact corners
    const n = this.rest, g = this.g, seam = n.seam || this.ground; this.clear(); if (n.base) this.disc(n.base, 1); if (n.under) { g.save(); n.under(g, 1); g.restore(); }
    const put = P => { g.beginPath(); P.forEach((p, k) => g[k ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); };
    if (n.cover) { // a drawing too heavy to repeat: made once, then reused
      if (!n.sheet) { n.sheet = document.createElement('canvas'); n.sheet.width = this.cv.width; n.sheet.height = this.cv.height; const h = n.sheet.getContext('2d'); h.setTransform(this.d, 0, 0, this.d, 0, 0); h.lineJoin = 'round'; n.cover(h); }
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(n.sheet, 0, 0); this.order = [...n.tiles.keys()]; return; }
    this.order = [...n.tiles.keys()].filter(i => !n.tiles[i].hide).sort((a, b) => (n.tiles[a].z || 0) - (n.tiles[b].z || 0));
    for (const i of this.order) { const t = n.tiles[i]; put(t.P); this.ink(t.c, t.a ?? 1, t.gap ?? n.gap ?? 1, seam); }
    if (n.gloss) this.shine(n.gloss, 1);
    const s = n.sel != null && n.tiles[n.sel]; if (s && !s.hide) { put(s.P); g.globalAlpha = 1; g.lineWidth = n.line ?? 2; g.strokeStyle = this.gold; g.stroke(); }
  }
  at(x, y) { // the tile under a point, or a small one close by
    if (!this.rest || this.fly || this.rest.dead) return -1; const T = this.rest.tiles; for (const i of [...this.order].reverse()) if (inside(x, y, T[i].P)) return i;
    let best = -1, m = 13; for (const i of this.order) { const [a, b] = middle(T[i].P), d = Math.hypot(a - x, b - y); if (d < m) { m = d; best = i; } } return best; }
  spot(i) { const t = this.rest?.tiles[i]; return t && !t.hide ? middle(t.P) : null; }
}
