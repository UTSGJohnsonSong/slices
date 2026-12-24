// Where the 49 words lie on the screen in each of the four gatherings. Everything here is in pixels; app.js sets it down on the water.
import {S, by, hubs, landOf, LANDS, node, old, WAYS, wayOf} from './data.js?v=4a3b2813';
import {WAY} from './frame.js?v=4a3b2813';

const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), wide = w => [...w].length;
const rank = k => { const v = {}; [...S].sort((a, b) => a.F[k] - b.F[k]).forEach((s, i) => { v[s.id] = i / (S.length - 1); }); return v; }, span = k => [Math.min(...S.map(s => s.F[k])), Math.max(...S.map(s => s.F[k]))];
const up = rank(0), across = rank(1), [y0, y1] = span(0), [x0, x1] = span(1);

// The standing place of every page between the four shores, 0 to 1. The frame's own pages stand in the middle of what belongs to them.
export const seat = Object.fromEntries(S.map(s => [s.id, [.45 * (s.F[1] - x0) / (x1 - x0) + .55 * across[s.id], .3 * (s.F[0] - y0) / (y1 - y0) + .7 * up[s.id]]]));
for (const n of Object.values(node)) if (n.of) seat[n.id] = n.of.length ? [0, 1].map(i => n.of.reduce((a, h) => a + seat[h][i], 0) / n.of.length) : [.5, .5];

export const typeOf = (mode, W, H) => { const small = W <= 1000; return !small ? H < 620 && W < 1240 ? 15 : mode === 'all' ? 20 : mode === 'land' ? 18 : 19 : H < 480 ? H < 380 ? 13 : 14 : W > 600 ? mode === 'all' ? 18 : 17 : mode === 'all' ? 16 : 14; };
const edge = f => ({L: f.small ? 8 : 74, R: f.W - (f.small ? 8 : 74), top: f.H * (f.small ? .13 : .17), low: f.H - (f.small ? 124 : 132)});
const box = (id, f, x, y, pad = f.small ? 12 : 30) => ({id, x, y, w: wide(node[id].word) * f.type * (f.small ? 1.05 : 1.14) + pad, h: f.small ? 40 : 52});

const GATHER = {
  // the far shore above, the near one below; reasons to the left, witness to the right
  all(f) { const {L, R, top, low} = edge(f); return {P: hubs.map(h => box(h, f, L + 30 + seat[h][0] * (R - L - 60), top + seat[h][1] * (low - top))), top, low, L, R, pools: []}; },

  // eight ways about an empty middle
  gaze(f) {
    const {L, R} = edge(f), top = f.H * (f.small ? .12 : .13), low = f.H - (f.small ? 84 : 92), wing = f.small ? .333 : .36, need = f.type * 1.2 + (f.small ? 4 : 8), groups = [0, 1, 2].map(col => WAYS.filter(k => WAY[k].at[0] === col).sort((a, b) => WAY[a].at[1] - WAY[b].at[1]).map(k => ({k, of: hubs.filter(h => wayOf(h) === k).sort(old)})));
    const lay = ([many, few, head, gap]) => { // so many words in a row, for large groups and for small ones
      const P = [], pools = [], half = [0, 0, 0]; let least = 1e9;
      groups.forEach((G, col) => {
        const cx = L + (R - L) * (.5 + (col - 1) * wing), per = g => g.of.length > 5 ? many : few, rows = g => Math.ceil(g.of.length / per(g)), total = G.reduce((a, g) => a + rows(g), 0), room = (low - top - head * G.length - gap * (G.length - 1)) / total; least = Math.min(least, room);
        const step = clamp(room, 26, f.small ? 34 : 46), H = G.map(g => head + rows(g) * step), Y = G.length < 3 ? [top, low - H[1]] : [top, top + H[0] + (low - top - H[0] - H[1] - H[2]) / 2, low - H[2]];
        G.forEach((g, i) => { let broad = 0; for (let r = 0; r < rows(g); r++) { const row = g.of.slice(r * per(g), (r + 1) * per(g)).map(h => box(h, f, 0, 0, f.small ? 6 : 20)), long = row.reduce((a, b) => a + b.w, 0); let x = cx - long / 2 + (f.small ? 0 : r % 2 ? 9 : -9); broad = Math.max(broad, long + (f.small ? 0 : 18)); for (const b of row) { b.x = x + b.w / 2; b.y = Y[i] + head + r * step + 4; b.h = step; x += b.w; P.push(b); } }
          half[col] = Math.max(half[col], broad / 2); pools.push({id: 'way.' + g.k, x: cx, y: Y[i], tall: H[i], broad: g.of.length ? Math.max(broad, f.small ? 104 : 250) : 70}); }); });
      const apart = (R - L) * wing; return {P, pools, fits: least >= need && half[0] + half[1] <= apart && half[1] + half[2] <= apart && Math.max(half[0], half[2]) <= (R - L) / 2 - apart + (f.small ? 6 : 60)}; };
    // a low window gets longer rows and closer headings
    const wide = f.small ? [[3, 3, 48, 10], [4, 4, 46, 8], [5, 5, 40, 6], [6, 5, 36, 4], [7, 5, 34, 2]] : [[4, 3, 62, 24], [5, 3, 58, 16], [5, 4, 54, 12], [6, 5, 50, 8], [7, 5, 46, 6]]; let g; for (const w of wide) { g = lay(w); if (g.fits) break; } if (!g.fits) g = lay(wide[0]);
    return {...g, L, R, top, low: low + 10, heart: [f.W / 2, (top + low) / 2, Math.min(f.W * .11, f.H * .1)], still: true};
  },

  // six rivers, old water first
  land(f) {
    const {L} = edge(f), R = edge(f).R - (f.small && f.H < 480 ? 150 : 0), top = f.H * (f.small ? .19 : .16), low = f.H - (f.small ? 96 : 104), all = [...hubs].sort(old), long = f.small ? low - top : R - L - 96;
    const size = b => f.small ? f.type + 13 : b.w, run = rows => { const end = {}, at = {}; let now = 0; for (const h of all) { const k = landOf(h), b = box(h, f, 0, 0, f.small ? 8 : 16), E = end[k] ??= Array(rows[k]).fill(0), r = E.indexOf(Math.min(...E)), start = Math.max(E[r], now); at[h] = {b, r, t: start + size(b) / 2}; E[r] = start + size(b); now = start + (f.small ? 4 : 8); } return {at, far: Math.max(...Object.values(end).flat())}; };
    const TRY = f.small ? [{cn: 1, in: 1, af: 1, me: 1, eu: 2, en: 2}] : [{cn: 2, in: 1, af: 1, me: 1, eu: 2, en: 2}, {cn: 2, in: 1, af: 1, me: 2, eu: 3, en: 3}, {cn: 3, in: 2, af: 1, me: 2, eu: 4, en: 4}]; let rows, plan; for (rows of TRY) { plan = run(rows); if (plan.far <= long) break; }
    const sum = LANDS.reduce((a, k) => a + rows[k] + .35, 0), room = f.small ? R - L : low - top, unit = room / sum, P = [], pools = [], flows = []; let c = f.small ? L : top;
    for (const k of LANDS) { const broad = (rows[k] + .35) * unit, mid = c + broad / 2; for (const h of hubs.filter(h => landOf(h) === k)) { const {b, r, t} = plan.at[h], d = c + (r + .675) * unit, q = t * long / plan.far; b.h = f.small ? f.type + 11 : Math.min(46, unit); if (f.small) { b.x = d; b.y = top + q; } else { b.x = L + 96 + q; b.y = d - 10; } b.lane = [c, c + broad]; P.push(b); }
      pools.push({id: 'land.' + k, x: f.small ? mid : L + 34, y: f.small ? top - 62 : mid - 26}); flows.push({mid, broad: broad * .5}); c += broad; }
    return {P, pools, flows, L: f.small ? L : L + 80, R, top: top - 6, low: low + 6, lane: !f.small};
  },

  // one dispute, two banks; those who say nothing of it stand aside. A low window has several ways to set its columns: [height of a row, space between columns, one more row]
  part(f, k, w) { const {L, R} = edge(f), flat = f.H < (f.small ? 480 : 620), top = f.H * (f.small ? .13 : .17), low = f.H - (f.small ? flat ? 184 : 212 : 222), [tall, gap, more] = w || PARTS(f)[0], cap = Math.max(1, Math.floor((low - top) / tall) + more), mid = f.W / 2, half = (R - L) / 2 - 46, G = {}; for (const h of hubs) (G[by[h].ax[k] ?? 0] ??= []).push(h);
    const P = Object.entries(G).flatMap(([v, own]) => own.sort((a, b) => seat[a][1] - seat[b][1]).map((h, i) => { const cols = Math.ceil(own.length / cap), c = i % cols, out = +v ? -Math.sign(+v) * c : c - (cols - 1) / 2; return {...box(h, f, mid + Math.sign(+v) * (.16 + .42 * Math.abs(v)) * half + out * gap, top + (i + .5) / own.length * (low - top), f.small ? 8 : 20), h: tall}; })); return {P, pools: [], L, R, top, low}; },
};
const PARTS = f => f.small ? [[32, 44, 1], [26, 48, 1], [26, 48, 0], [26, 56, 0], [25, 40, 0], [24, 44, 1]] : [[46, 78, 1], [38, 78, 1], [34, 78, 0], [34, 66, 0], [32, 72, 1], [30, 60, 0], [30, 84, 0]];

const lap = (P, f) => { // how many pairs of words touch as they are drawn
  const w = f.type * (f.small ? 1.04 : 1.12), h = f.type * 1.2 + (f.small ? 5 : 9); let n = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) if ((wide(node[P[i].id].word) + wide(node[P[j].id].word)) * w / 2 - Math.abs(P[i].x - P[j].x) > 1 && h - Math.abs(P[i].y - P[j].y) > 1) n++; return n; };
export function gather(mode, f, k) { // the first way in which no two words touch, or else the one with the fewest that do
  let best, few = 1e9; for (const w of mode === 'part' ? PARTS(f) : [null]) { const g = spread(GATHER[mode](f, k, w)), n = lap(g.P, f); if (n < few) { best = g; few = n; } if (!n) break; } return best; }
function spread(g) { // pushed apart until no two words touch
  const {P, L, R, top, low} = g; for (let n = 0; n < 700 && !g.still; n++) { let moved = 0;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], dx = b.x - a.x, dy = b.y - a.y, ox = (a.w + b.w) / 2 - Math.abs(dx), oy = (a.h + b.h) / 2 - Math.abs(dy); if (ox <= .5 || oy <= .5) continue; moved++; if (ox < oy * 1.15 || g.lane) { const m = (ox / 2 + .3) * (dx < 0 ? -1 : 1) * .5; a.x -= m; b.x += m; } else { const m = (oy / 2 + .3) * (dy < 0 ? -1 : 1) * .5; a.y -= m; b.y += m; } }
    for (const p of P) { p.x = clamp(p.x, L + p.w / 2, R - p.w / 2); p.y = clamp(p.y, top, low); } if (!moved) break; }
  return g;
}
