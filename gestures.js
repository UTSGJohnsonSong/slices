// The moving figures of the frame: eight ways of attending, six lands, three questions, the sources, and the reader's six lines.
import {FIGURE, T, rnd, soft, wave} from './figures.js?v=4a3b2813';
const {sin, cos, abs, min, max, hypot, floor, PI, exp, sqrt, sign} = Math;
const chord = (y, e = .88) => sqrt(max(0, e * e - y * y));

Object.assign(FIGURE, {
  // many small waters, one river
  'way.Ni'(p, t, r) {
    const n = 13, way = i => { const y = (i / (n - 1) - .5) * 1.5, x = -chord(y), meet = -.18 + .5 * abs(y); return s => { const u = x + (.88 - x) * s, k = soft((u - x) / (meet - x)); return [u * r, (y * (1 - k) + .03 * sin(u * 5 + 1) * k) * r]; }; };
    for (let i = 0; i < n; i++) p.curve(60, way(i), .3, 1.1);
    for (let i = 0; i < n; i++) { const u = (t / 9 + rnd(i) * .5) % 1; p.curve(12, s => way(i)(min(1, max(0, u - .08 + s * .08))), .8 * sin(u * PI), 1.5, u > .62); }
    p.curve(30, s => way(6)(.62 + .38 * s), .85, 2.2, 1);
  },
  // one light, and door after door
  'way.Ne'(p, t, r) {
    const u = t / 16 % 1, out = 1 - soft((u - .88) / .12), n0 = floor(t / 16);
    const grow = (x, y, a, d, born, seed) => { if (d > 3) return; const k = soft((u - born) / .16), L = (.36 - .055 * d) * r, X = x + cos(a) * L, Y = y + sin(a) * L; if (k <= 0) return;
      p.curve(12, s => [x + (X - x) * s * k + sin(a) * sin(s * PI) * L * .12, y + (Y - y) * s * k - cos(a) * sin(s * PI) * L * .12], (.7 - .13 * d) * out, 1.3 - .2 * d); if (k > .9) p.dot(X, Y, 2.6 - .4 * d, .85 * out, d === 3 && seed % 5 === 0);
      const m = d ? 2 : 3; for (let i = 0; i < m; i++) grow(X, Y, a + (i - (m - 1) / 2) * (.95 - .1 * d) + (rnd(seed + i + n0) - .5) * .35, d + 1, born + .15 + .04 * i, seed * 3 + i + 1); };
    for (let i = 0; i < 4; i++) grow(0, 0, i / 4 * T + .5 + n0, 0, .03 * i, i + 1); p.dot(0, 0, 4, 1, 1);
  },
  // it moves, and the other answers
  'way.Fe'(p, t, r) {
    const A = [-.42, .1], B = [.42, -.1], u = t / 10 % 1;
    for (const [c, from] of [[A, 0], [B, .5]]) { const age = (u - from + 1) % 1; for (let k = 0; k < 3; k++) { const q = age * 1.5 - k * .09; if (q > 0 && q < 1) p.arc(c[0] * r, c[1] * r, r * (.09 + .78 * q), 0, T, .6 * (1 - q) ** 1.5, 1.3, k === 0); } const met = exp(-((((u - from - .5 + 1) % 1) - .06) ** 2) * 260); p.arc(c[0] * r, c[1] * r, r * (.085 + .025 * met), 0, T, .9, 1.6 + met); p.dot(c[0] * r, c[1] * r, 2.4 + 1.6 * met, .9, met > .3); }
  },
  // ten thousand things go by, and one is kept
  'way.Fi'(p, t, r) {
    const R = .2; for (let i = 0; i < 70; i++) { const y0 = (rnd(i) - .5) * 1.6, w = chord(y0), u = (t * (.03 + .02 * rnd(i + 9)) + rnd(i + 50)) % 1, x = -w + 2 * w * u, g = R * R * 1.7 * (y0 || .01) / (x * x + y0 * y0 + .03), y = y0 + g; if (hypot(x, y) > .9) continue; p.dot(x * r, y * r, 1.5, .5 * sin(u * PI)); }
    p.arc(0, 0, r * R, 0, T, .75, 1.4); p.dot(0, 0, 5 + .8 * sin(t * 1.1), 1, 1);
  },
  // the finger never leaves the edge
  'way.Se'(p, t, r) {
    const f = x => (.2 * sin(x * 3.1 + t * .33) + .11 * sin(x * 7.3 - t * .47) + .05 * sin(x * 15 + t * .9)); for (let k = 0; k < 5; k++) { const d = k * .13; p.curve(110, s => { const w = chord(d * .8 + .1), x = -w + 2 * w * s; return [x * r, (f(x) * (1 - k * .12) + d) * r]; }, k ? .3 - k * .05 : .85, k ? 1 : 1.6); }
    const x = .72 * sin(t * .42), y = f(x), n = (f(x + .01) - f(x - .01)) / .02, a = Math.atan2(n, 1); p.line((x - cos(a) * .13) * r, (y - sin(a) * .13) * r, (x + cos(a) * .13) * r, (y + sin(a) * .13) * r, .9, 1.4, 1); p.dot(x * r, y * r - 5, 4, 1, 1);
  },
  // each ring remembers the one before
  'way.Si'(p, t, r) {
    const u = t / 5, n = floor(u), f = soft(u - n), ring = (k, a) => { let v = .5; for (let j = 0; j < 4; j++) v += .5 * .5 * (rnd(j * 7 + 3) - .5) * sin(a * (j + 2) + j * 1.7 + k * .09); return v; };
    for (let k = 0; k < 9; k++) { const q = (k + f) / 9; p.curve(100, s => { const a = s * T, v = ring(n - k, a) * 1.72 * q * r; return [cos(a) * v, sin(a) * v]; }, (k === 0 ? f : 1) * (.72 - .55 * q) * (k === 8 ? 1 - f : 1) + .06, 1.2); }
    const a = t * .5; p.curve(26, s => { const b = a - .7 * s, v = ring(n - 4, b) * 1.72 * (4 + f) / 9 * r; return [cos(b) * v, sin(b) * v]; }, .95, 1.9, 1);
  },
  // cut, and cut again, until it stands by itself
  'way.Ti'(p, t, r) {
    const u = t / 18 % 1, out = 1 - soft((u - .92) / .08), G = (sqrt(5) - 1) / 2; let w = 1.42, h = w * G, x = -w / 2, y = -h / 2; const box = (a, b, c, d, al, wd, g) => { p.line(a, b, a + c, b, al, wd, g); p.line(a + c, b, a + c, b + d, al, wd, g); p.line(a + c, b + d, a, b + d, al, wd, g); p.line(a, b + d, a, b, al, wd, g); };
    box(x * r, y * r, w * r, h * r, .85 * out, 1.5); for (let k = 0; k < 8; k++) { const m = soft((u - .05 - k * .085) / .08) * out; if (m <= 0) break; const d = k % 4; if (d === 0) { p.line((x + h) * r, y * r, (x + h) * r, (y + h * m) * r, .7, 1.2); x += h; w -= h; } else if (d === 1) { p.line((x + w) * r, (y + w) * r, (x + w - w * m) * r, (y + w) * r, .7, 1.2); y += w; h -= w; } else if (d === 2) { p.line((x + w - h) * r, (y + h) * r, (x + w - h) * r, (y + h - h * m) * r, .7, 1.2); w -= h; } else { p.line(x * r, (y + h - w) * r, (x + w * m) * r, (y + h - w) * r, .7, 1.2); h -= w; } }
    box(x * r, y * r, w * r, h * r, soft((u - .72) / .08) * out, 1.8, 1);
  },
  // it swings, and it settles
  'way.Te'(p, t, r) {
    const n = floor(t / 9), u = t % 9, d = (rnd(n) - .5) * .5, e = (rnd(n - 1) - .5) * .5, a = d + (e - d) * exp(-u * .55) * cos(u * 2.1), L = .68;
    p.line(0, -r * .36, 0, r * .62, .6, 1.4); p.line(-r * .2, r * .62, r * .2, r * .62, .6, 1.4); const X = cos(a) * L, Y = sin(a) * L; p.line(-X * r, (-.36 - Y) * r, X * r, (-.36 + Y) * r, .9, 1.8); p.dot(0, -r * .36, 3.6, 1, 1);
    for (const s of [-1, 1]) { const x = s * X, y = -.36 + s * Y; p.line(x * r, y * r, (x - .17) * r, (y + .42) * r, .35, 1); p.line(x * r, y * r, (x + .17) * r, (y + .42) * r, .35, 1); p.arc(x * r, (y + .42) * r, .17 * r, 0, PI, .75, 1.4); const m = 3 + floor(3 * (.5 + s * d)); for (let i = 0; i < m; i++) p.dot((x + (i - (m - 1) / 2) * .055) * r, (y + .455) * r, 2.6, .85, s > 0 && i === 0); }
  },
  // from the hearth outward, square within round
  'land.cn'(p, t, r) {
    p.arc(0, 0, r * .88, 0, T, .4, 1.2); for (let k = 0; k < 6; k++) { const q = .1 + k * .1, l = exp(-((((t / 9) % 1) * 8 - k - .6) ** 2) * 1.4); for (let j = 0; j < 4; j++) { const a = j * PI / 2, g = .16 * q; const at = (x, y) => [(x * cos(a) - y * sin(a)) * r, (x * sin(a) + y * cos(a)) * r]; const A = at(-q, -q), B = at(-g, -q), C = at(g, -q), D = at(q, -q); p.line(...A, ...B, .3 + .6 * l, 1.2 + .6 * l, k === 0); p.line(...C, ...D, .3 + .6 * l, 1.2 + .6 * l, k === 0); } }
    p.dot(0, 0, 3, 1, 1);
  },
  // petals open round a still middle
  'land.in'(p, t, r) {
    const open = soft(wave(t, 22)); for (let k = 0; k < 3; k++) { const n = 8 + k * 4, R = (.36 + .25 * k) * (.82 + .18 * open), w = PI / n * 1.25, z = .12 + .1 * k; for (let i = 0; i < n; i++) { const a = (i + k * .5) / n * T + t * .02 * (k % 2 ? 1 : -1); for (const s of [-1, 1]) p.curve(16, q => { const v = z + (R + .06 - z) * q, b = a + s * w * sin(q * PI) * (.55 + .3 * (1 - q)); return [cos(b) * v * r, sin(b) * v * r]; }, .62 - .13 * k, 1.2); } }
    p.arc(0, 0, r * .1, 0, T, .5 + .4 * wave(t, 7), 1.5, 1);
  },
  // harbours about one sea, and boats between them
  'land.me'(p, t, r) {
    const n = 9, port = i => { const a = i / n * T + .3 * sin(i * 2.1), q = .74 + .1 * sin(i * 3.7); return [cos(a) * q, sin(a) * q * .82]; }; p.curve(120, s => { const a = s * T, q = .84 + .05 * sin(a * 3 + 1) + .035 * sin(a * 7); return [cos(a) * q * r, sin(a) * q * .84 * r]; }, .4, 1.3);
    for (let i = 0; i < 14; i++) { const a = port(i % n), b = port((i * 4 + 3 + (i > 8 ? 2 : 0)) % n), u = (t * (.035 + .015 * rnd(i)) + rnd(i + 4)) % 1, at = s => { const m = .3 * sin(s * PI); return [(a[0] + (b[0] - a[0]) * s) * (1 - m) * r, (a[1] + (b[1] - a[1]) * s) * (1 - m) * r]; }; p.curve(24, at, .13, 1); p.curve(10, s => at(min(1, max(0, u - .13 + s * .13))), .7 * sin(u * PI), 1.4, i % 5 === 0); p.dot(...at(u), 2.2, .9 * sin(u * PI), i % 5 === 0); }
    for (let i = 0; i < n; i++) p.dot(port(i)[0] * r, port(i)[1] * r, 3, .85);
  },
  // no ring stands without its neighbours
  'land.af'(p, t, r) {
    const n = 8; for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const a = i / n * T + t * .03 * (k ? -1 : 1) + k * PI / n, q = k ? .3 : .6, R = k ? .19 : .3, l = exp(-((((t / 10) % 1) * n - i + n) % n) * .9); p.arc(cos(a) * q * r, sin(a) * q * r, R * r, 0, T, .38 + .5 * l, 1.3 + .5 * l, !k && l > .6); }
  },
  // what stood falls, and is raised again
  'land.eu'(p, t, r) {
    const u = t / 17 % 1, n0 = floor(t / 17); for (let i = 0; i < 15; i++) { const x = (i / 14 - .5) * 1.5, h = (.5 + .42 * cos(x * 1.9)) * (.92 + .16 * rnd(i + n0)), fall = soft((u - .3 - .2 * rnd(i + 5)) / .16), rise = soft((u - .66 - .18 * rnd(i + 11)) / .14), k = fall * (1 - rise), a = -PI / 2 + k * (x > 0 ? -1 : 1) * (PI / 2 - .05 - .12 * rnd(i + 2)), g = .5; p.line(x * r, g * r, (x + cos(a) * h) * r, (g + sin(a) * h) * r, .85 - .45 * k, 1.7, i === 7 && rise > .5); }
    p.line(-r * .74, r * .51, r * .74, r * .51, .4, 1.1);
  },
  // try, correct, try again
  'land.en'(p, t, r) {
    const N = 26, u = t / 20 % 1, n0 = floor(t / 20), m = max(2, floor(u / .85 * N)), out = 1 - soft((u - .93) / .07), P = Array.from({length: N}, (_, i) => { const x = (rnd(i + n0 * 31) - .5) * 1.35; return [x, -.42 * x + .1 * sin(x * 3) + (rnd(i + 99 + n0) - .5) * .34]; });
    const fit = k => { let a = 0, b = 0, c = 0, d = 0; for (let i = 0; i < k; i++) { a += P[i][0]; b += P[i][1]; c += P[i][0] ** 2; d += P[i][0] * P[i][1]; } const s = (k * d - a * b) / (k * c - a * a || 1e-6); const v = max(-2, min(2, s)); return [v, (b - v * a) / k]; };
    p.line(-r * .74, r * .6, r * .74, r * .6, .35, 1.1); p.line(-r * .74, r * .6, -r * .74, -r * .6, .35, 1.1); for (let i = 0; i < m && i < N; i++) p.dot(P[i][0] * r, P[i][1] * r, 2.6, .75 * out); for (let k = 0; k < 6; k++) { const q = min(N, m) - k; if (q < 2) break; const [s, c] = fit(q), w = .72; p.line(-w * r, max(-.8, min(.58, c - s * w)) * r, w * r, max(-.8, min(.58, c + s * w)) * r, (k ? .22 - .035 * k : .95) * out, k ? 1 : 1.8, !k); }
  },
  // stems above the line, roots below it: where each view stands
  'ask.root'(p, t, r, F) {
    const n = F.length; p.curve(60, s => { const x = (s - .5) * 1.7; return [x * r, .012 * sin(x * 9 + t * .7) * r]; }, .55, 1.2); F.forEach((f, i) => { const x = ((i * 19 % n) / (n - 1) - .5) * 1.5, h = -f * .7 * (chord(x, .9) / .9), k = .02 * sin(t * .5 + i); p.curve(14, s => [(x + (k + .03 * sin(i)) * sin(s * 2)) * r, -h * s * r], f < 0 ? .7 : .4, 1.2); if (f < 0) p.dot((x + (k + .03 * sin(i)) * sin(2)) * r, -h * r, 2.5, .9, i < 3); else for (const d of [-1, 1]) p.line((x + (k + .03 * sin(i)) * sin(1.4)) * r, -h * .7 * r, (x + d * .035) * r, -h * 1.02 * r, .35, 1, i > n - 4); });
  },
  // one road is ruled, the other is walked
  'ask.know'(p, t, r, F) {
    F.forEach((f, i) => { const y = ((i * 19 % F.length) / (F.length - 1) - .5) * 1.5, x = f * chord(y, .88), u = (t * .06 + rnd(i)) % 1, at = s => [x * s * r, (y * soft(s * 1.6) + (f > 0 ? .055 * sin(s * 11 + i) * s * (1.4 - s) : 0)) * r]; p.curve(f > 0 ? 34 : 14, f > 0 ? at : s => [x * s * r, y * s * r], .3, 1.1); p.dot(...(f > 0 ? at(1) : [x * r, y * r]), 2.4, .85, i < 3 || i > F.length - 4); const [a, b] = f > 0 ? at(u) : [x * u * r, y * u * r]; p.dot(a, b, 1.3, .6 * sin(u * PI)); }); p.dot(0, 0, 3.6, 1, 1);
  },
  // islands above, one ground below
  'ask.self'(p, t, r) {
    const tide = .02 + .36 * soft(wave(t, 24)), land = x => .47 - .5 * exp(-(((x + .56) / .12) ** 2)) - .78 * exp(-(((x + .1) / .15) ** 2)) - .42 * exp(-(((x - .28) / .1) ** 2)) - .56 * exp(-(((x - .62) / .11) ** 2)) - .16 * exp(-((x / .7) ** 4)) + .012 * sin(x * 23); p.curve(120, s => { const w = .84, x = -w + 2 * w * s; return [x * r, min(chord(x, .9), land(x)) * r]; }, .3, 1.2); let on = null; for (let i = 0; i <= 160; i++) { const x = -.84 + 1.68 * i / 160, y = land(x), q = [x * r, y * r]; if (y < tide && on) p.line(...on, ...q, .95, 1.9); on = y < tide ? q : null; }
    for (let k = 0; k < 6; k++) { const y = tide + k * .085, w = chord(y, .87); if (w > .1) p.curve(70, s => { const x = -w + 2 * w * s; return [x * r, (y + .008 * sin(x * 16 + t + k)) * r]; }, k ? .24 - .03 * k : .8, k ? 1 : 1.4, !k); }
  },
  // eight streams come in; most of the water rises from below
  cause(p, t, r, share) {
    const c = p.c, total = share.reduce((a, [, v]) => a + v, 0), pool = .4; p.arc(0, 0, pool * r, 0, T, .55, 1.3); let a0 = -PI / 2 - share[0][1] / total * PI;
    share.forEach(([name, v], i) => { const w = v / total * T, a = i === 0 ? -PI / 2 : a0 + w / 2 + (i > 4 ? (i - 4) * .1 : 0), b = a + .22; a0 += w; const at = (s, d) => { const q = .92 + (pool - .92) * s, z = a + (b - a) * sin(s * PI / 2); return [(cos(z) * q - sin(z) * d) * r, (sin(z) * q + cos(z) * d) * r]; }, half = v * .0125; for (let k = 0; k < max(2, Math.round(v * 2)); k++) { const m = max(2, Math.round(v * 2)), d = (k / (m - 1) - .5) * 2 * half; p.curve(26, s => at(s, d), .42, 1.1, name === '观'); const u = (t * .11 + rnd(k + i * 9)) % 1; p.curve(8, s => at(min(1, max(0, u - .12 + s * .12)), d), .8 * sin(u * PI), 1.5, name === '观'); }
      c.globalAlpha = .95; c.fillStyle = name === '观' ? p.gold : p.ink; c.font = `15px ${c.serif || 'serif'}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${name} ${v.toFixed(1)}%`, cos(a) * r * (1.12 + .1 * abs(cos(a))), sin(a) * r * 1.13); });
    for (let i = 0; i < 16; i++) { const u = (t * .09 + rnd(i)) % 1, q = sqrt(rnd(i + 20)) * pool * .74, a = rnd(i + 40) * T; p.arc(cos(a) * q * r, sin(a) * q * r, r * (.01 + .1 * u), 0, T, .6 * (1 - u), 1.2); }
  },
  // six lines, laid from the bottom
  mirror(p, t, r, me) {
    for (let i = 0; i < 6; i++) { const y = (.5 - i * .2) * r, w = .5 * r, v = me[i]; if (v == null) { p.line(-w, y, w, y, me.length === i ? .3 + .25 * wave(t, 4) : .13, 1); continue; } const last = i === me.length - 1; if (v) p.line(-w, y, w, y, .9, r * .045, last); else { p.line(-w, y, -w * .16, y, .9, r * .045, last); p.line(w * .16, y, w, y, .9, r * .045, last); } }
  },
});
