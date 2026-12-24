// Everything that has a page, and what ties one to another. Ids are "laozi", "laozi.wu", "way.Ni", "land.cn", "ask.root", "cause", "mirror"; the address writes the dot as a hyphen.
import {HUB, IDEA as FIRST} from './words.js?v=4a3b2813';
import {EAST} from './east.js?v=4a3b2813';
import {WEST} from './west.js?v=4a3b2813';
import {MODERN} from './modern.js?v=4a3b2813';
import {MORE} from './more.js?v=4a3b2813';
import {ASK, BOND, CAUSE, LAND, MIRROR, PART, WAY} from './frame.js?v=4a3b2813';

export const IDEA = {...FIRST, ...EAST, ...WEST, ...MODERN};
export const S = await (await fetch('systems.json?v=4a3b2813')).json(), by = Object.fromEntries(S.map(s => [s.id, s])), node = {};
const add = (id, kind, more) => { node[id] = {id, kind, hub: id, ties: [], leaves: {}, ...more}; return node[id]; };
for (const id in HUB) add(id, 'hub', {s: by[id], word: HUB[id][0], line: HUB[id][1], leaves: {yi: MORE[id]?.[0], xing: MORE[id] && [MORE[id][1]]}});
for (const id in IDEA) { const {word, line, yi, wen, xing} = IDEA[id], n = node[id] || add(id, 'idea', {hub: id.split('.')[0], s: by[id.split('.')[0]], word, line}); for (const [k, v] of Object.entries({yi, wen, xing})) if (v) n.leaves[k] = v; }
export const hubs = Object.keys(HUB), OF = {}, kin = hub => OF[hub] ||= Object.values(node).filter(n => n.hub === hub).map(n => n.id);

export const WAYS = Object.keys(WAY), LANDS = ['cn', 'in', 'af', 'me', 'eu', 'en'], wayOf = id => by[id].type.slice(0, 2), landOf = id => LANDS.find(k => LAND[k].of.includes(by[id].trad)), old = (a, b) => by[a].born - by[b].born;
const COUNT = '〇一二三四五六七八九十'.split(''), count = n => n > 10 ? `十${n % 10 ? COUNT[n % 10] : ''}` : COUNT[n];
for (const k of WAYS) { const own = hubs.filter(h => wayOf(h) === k); add('way.' + k, 'way', {word: WAY[k].word, line: WAY[k].line, by: `${WAY[k].zh}　${k}`, of: own.length ? own : hubs.filter(h => by[h].type.endsWith(k)), leaves: {yi: WAY[k].yi, xing: WAY[k].xing, jie: WAY[k].jie}}); }
for (const k of LANDS) { const own = hubs.filter(h => landOf(h) === k).sort(old); add('land.' + k, 'land', {word: LAND[k].word, line: LAND[k].line, by: `${count(own.length)}家`, of: own, leaves: {yi: LAND[k].yi}}); }
for (const k in ASK) { const q = ASK[k], row = [...hubs].sort((a, b) => by[a].F[q.k] - by[b].F[q.k]); add('ask.' + k, 'ask', {word: q.word, line: q.line, by: q.ends.join('　'), k: q.k, ends: q.ends, parts: q.parts, of: [...row.slice(0, 3), ...row.slice(-3)], leaves: {yi: q.yi}}); }
add('cause', 'cause', {word: CAUSE.word, line: CAUSE.line, by: '看法的来处', share: CAUSE.share, of: [], leaves: {yi: CAUSE.yi}});
add('mirror', 'mirror', {word: MIRROR.word, line: MIRROR.line, by: '', of: []});

export const path = id => id.replace('.', '-'), PATH = Object.fromEntries(Object.keys(node).map(id => [path(id), id]));

// ---- ties: written by hand first, then the plain relations, said through the dispute that shows them best ----------------
const has = (a, b) => node[a].ties.some(t => t.id === b), one = (a, b, say) => { if (a !== b && !has(a, b)) node[a].ties.push({id: b, say}); }, tie = (a, b, say) => { one(a, b, say); one(b, a, say); };
for (const id in IDEA) for (const [to, say] of Object.entries(IDEA[id].to || {})) if (node[to]) tie(id, to, say);
const side = (id, k) => PART[k][by[id].ax[k] < 0 ? 1 : 3];
const same = (a, b) => { let best = null, m = .9; PART.forEach((_, k) => { const x = by[a].ax[k], y = by[b].ax[k]; if (x == null || y == null || x * y <= 0) return; const v = Math.min(Math.abs(x), Math.abs(y)) + (Math.abs(x) + Math.abs(y)) / 10; if (v > m) { m = v; best = k; } }); return best; };
const apart = (a, b) => { let best = null, m = 1.4; PART.forEach((_, k) => { const x = by[a].ax[k], y = by[b].ax[k]; if (x == null || y == null || x * y >= 0) return; const v = Math.abs(x - y); if (v > m) { m = v; best = k; } }); return best; };
const both = (a, b, say, k) => tie(a, b, k == null ? `${say}。` : `${say}，都主「${side(a, k)}」。`);
const split = (a, b, say) => { const k = apart(a, b); for (const [p, q] of [[a, b], [b, a]]) one(p, q, k == null ? `${say}。` : `${say}在${PART[k][0]}：这里「${side(p, k)}」，那里「${side(q, k)}」。`); };
for (const s of S) { s.from.forEach(f => both(s.id, f, '一脉相承', same(s.id, f))); s.against.forEach(f => split(s.id, f, '相争')); if (s.twin) both(s.id, s.twin, '不相往来', same(s.id, s.twin)); }
export const facing = id => { const o = by[id].opp, k = o && apart(id, o); return o && [o, k == null ? '' : `这里「${side(id, k)}」，那里「${side(o, k)}」。`]; };
for (const [a, b, say] of BOND) tie(a, b, say);
for (const k in ASK) { const n = node['ask.' + k]; [n.of[0], n.of[5]].forEach((h, i) => one(n.id, h, `四十九家里，离${n.ends[i]}最近。`)); }

const pairs = {}; for (const h of hubs) for (const i of kin(h)) for (const t of node[i].ties) { const o = node[t.id].hub; if (o < h && by[o]) pairs[o + ',' + h] = (pairs[o + ',' + h] || 0) + 1; }
export const LINKS = Object.entries(pairs).map(([k, n]) => [...k.split(','), n]).filter(l => l[2] > 1); // two systems are joined on the water when at least two threads run between them; the rest show when a word is touched
export const HEIRS = S.flatMap(s => s.from.map(f => [f, s.id]));
export const answer = id => { const n = node[id]; if (n.of) return n.of; const set = new Set((n.kind === 'hub' ? kin(id) : [id]).flatMap(i => node[i].ties.map(t => node[t.id].hub))); set.delete(n.hub); return [...set]; };

// ---- the reader's own six lines ---------------------------------------------------------------------------------------------
const spread = k => Math.sqrt(S.reduce((a, s) => a + s.F[k] ** 2, 0) / S.length), LONG = [0, 1, 2].map(spread);
export const wayFrom = ([first, how, out]) => (first ? (how ? 'T' : 'F') : (how ? 'N' : 'S')) + (out ? 'e' : 'i');
const lines = w => [/^[TF]/.test(w), /^[TN]/.test(w), w[1] === 'e'];
export const reading = me => { const far = id => lines(wayOf(id)).reduce((a, v, i) => a + (v !== me[i] ? .8 : 0), 0) + by[id].F.reduce((a, f, k) => a + ((me[k + 3] ? -1 : 1) - Math.max(-1.5, Math.min(1.5, f / LONG[k]))) ** 2, 0); const row = [...hubs].sort((a, b) => far(a) - far(b)); return {way: 'way.' + wayFrom(me), near: row.slice(0, 3), far: row.at(-1)}; };
