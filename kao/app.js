// The page is read like a proof. Each statement asks the same shards to take the arrangement that shows it.
//   words.js    vocabulary and what rests on what
//   stage.js    shards that fly between shapes
//   scenes.js   one arrangement per statement
//   figures.js  small figures in the text, and the drawer
import {AKA, FN, LENS, PREMISE, RING, TRAD, UNIT} from './words.js?v=4a3b2813';
import {RI, RO, Stage, clamp, crackle, ease, facing, fine, unit} from './stage.js?v=4a3b2813';
import {SCENE, brief, esc, glyph, stance, stanceName} from './scenes.js?v=4a3b2813';
import {FIG, details, life, shared, sure} from './figures.js?v=4a3b2813';

const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches || document.hidden, flat = () => matchMedia('(max-width:959px) and (min-height:521px),(max-width:639px)').matches; // flat: the stage lies above the text, as in style.css
const fonts = $('#fonts'), dress = () => { fonts.media = 'all'; }; if (fonts.sheet) dress(); else fonts.addEventListener('load', dress); // it arrives as a sheet for print, so a slow font server cannot hold the page back
const get = f => fetch(f).then(r => { if (!r.ok) throw Error(f + ' ' + r.status); return r.json(); });
const [S, O, R] = await Promise.all(['systems.json?v=4a3b2813', 'rest.json?v=4a3b2813', 'results.json?v=4a3b2813'].map(get)).catch(e => { $('#wait').textContent = '数据没有载入。刷新一下再试。'; throw e; });

// ---- the doctrines, with the shapes they need ------------------------------------------------------------------------------
const by = Object.fromEntries(S.map(s => [s.id, s])), net = {nodes: [], links: [], edges: []}, has = id => Object.hasOwn(by, id), seen = new Set();
S.forEach((s, i) => { s.i = i; s.abs = crackle(s.poly); s.q = unit(s.F); s.fine = fine(s.tile); s.to = []; s.foes = new Set(s.against);
  s.corner = s.poly.map(([x, y]) => { let n = net.nodes.findIndex(q => Math.hypot(q[0] - x, q[1] - y) < 1.2); if (n < 0) { n = net.nodes.push([x, y]) - 1; net.links.push(new Set()); } return n; });
  s.corner.forEach((n, k) => { const m = s.corner[(k + 1) % s.corner.length], key = Math.min(n, m) + ',' + Math.max(n, m), rim = [n, m].map(v => Math.hypot(...net.nodes[v])); if (m === n) return; net.links[n].add(m); net.links[m].add(n);
    if (!seen.has(key) && !rim.every(r => r > RO - 2) && !rim.every(r => r < RI + 2)) net.edges.push(crackle([net.nodes[n], net.nodes[m]], true)); seen.add(key); }); });
S.forEach(s => { s.from.forEach(id => by[id].to.push(s.id)); s.against.forEach(id => by[id].foes.add(s.id)); });

// ---- state ------------------------------------------------------------------------------------------------------------------
const SHOW = {open: 'whole', a1: 'cracks', a2: 'moons', d1: 'sift', d2: 'theatre', d3: 'cuts', p1: 'tree', d4: 'ways', d5: 'three', p2: 'disc', d6: 'dispute', d7: 'needles', p3: 'needles', d8: 'globe', p4: 'stances', p5: 'rivers',
  d9: 'six', d10: 'groups', d11: 'hundred', d12: 'board', p6: 'board', p7: 'strands', p8: 'hundred', p9: 'odds', d13: 'lanes', p10: 'lanes', p11: 'net', p12: 'you', end: 'end'};
const SET = {d7: {bundle: false}, p3: {bundle: true}, p6: {mix: null}, d11: {lit: false}, p8: {lit: true}, d13: {twins: false}, p10: {twins: true}}; // what a statement fixes about its scene
const FAIR = new Set(['d10', 'd11', 'd12', 'p6', 'p7', 'p8', 'p9']); // here the fairest way of typing comes first
const none = {L: [null, null, null], F: [0, 0, 0]}, store = {set: v => { try { localStorage.setItem('slices-you', JSON.stringify(v)); } catch { /* private window: nothing is kept */ } },
  get: () => { try { const v = JSON.parse(localStorage.getItem('slices-you')), ok = (a, f) => Array.isArray(a) && a.length === 3 && a.every(f); return v && ok(v.L, x => x === null || typeof x === 'boolean') && ok(v.F, x => typeof x === 'number' && Math.abs(x) <= 2) ? {L: v.L, F: v.F} : none; } catch { return none; } }};
const st = {sel: 'buddha', unit: 'open', lens: 'type', own: 'type', test: 0, layer: 0, cut: 1, f: 'Se', view: 0, j: 0, bundle: false, yaw: 0, pitch: 0, mix: null, strand: [2, 1], hold: 'nothing', lit: false, factor: 'tradition', twins: false, pair: Math.max(0, R.pairs.findIndex(p => p.a === 'heraclitus' || p.b === 'heraclitus')), zoom: null, enter: false, look: null, you: store.get()};
const probe = document.body.appendChild(Object.assign(document.createElement('i'), {hidden: true})), ink = {};
const tone = n => ink[n] ||= (probe.style.color = `var(--${n})`, getComputedStyle(probe).color.match(/[\d.]+/g).slice(0, 3).map(Number));
const X = {S, O, R, by, net, st, tone, spin: false, draws: [], reach: Math.max(...S.map(s => Math.hypot(...s.F))), get s() { return by[st.sel]; }, get i() { return by[st.sel].i; },
  fnBy: (s, k) => s[k] ? s[k].slice(0, 2) : null, fn: s => X.fnBy(s, st.lens), hue: s => tone(X.fn(s) || 'none'), deep: s => tone('t' + (X.fn(s) || 'none')), home: s => s.type.slice(0, 2), trad: s => TRAD[s.trad]};

// ---- the stage ----------------------------------------------------------------------------------------------------------------
const plot = $('#plot'), over = $('#over'), lay = $('#lay'), stage = new Stage($('#cv')); let scene = null, air = 0;
const name = () => st.unit === 'p11' && st.enter ? 'globe' : st.unit === 'p4' && st.view ? 'glass' : SHOW[st.unit], ball = () => !!scene?.spin;
function fitStage() { X.W = plot.clientWidth; X.H = plot.clientHeight; X.slim = X.W < 520 || X.H < 440; stage.resize(X.W, X.H); return X.W && X.H; }
function put(n) { over.setAttribute('viewBox', `0 0 ${X.W} ${X.H}`); over.innerHTML = n.over || ''; lay.innerHTML = n.html || ''; }
function draw(ms = 1300) {
  if (!fitStage()) return; const n = SCENE[name()](X), old = stage.rest, mid = P => [P.reduce((a, p) => a + p[0], 0) / P.length, P.reduce((a, p) => a + p[1], 0) / P.length];
  const far = !old || old.tiles.some((t, i) => { const m = n.tiles[i]; if (t.hide !== m.hide || (t.a ?? 1) !== (m.a ?? 1) || t.c.some((v, k) => v !== m.c[k])) return true; const a = mid(t.P), b = mid(m.P); return Math.hypot(a[0] - b[0], a[1] - b[1]) > 1.5; });
  const time = still() || !far && !stage.fly ? 0 : ms && (n.ms || ms), no = ++air; scene = n; plot.setAttribute('aria-label', n.say || ''); $('#wait').hidden = true; hint(-1);
  plot.classList.toggle('ball', !!n.spin); $('#stage').classList.toggle('quiet', !!n.dead); back(); if (time) plot.classList.add('air'); else put(n);
  stage.to(n, time, () => { if (no !== air) return; if (time) put(n); plot.classList.remove('air'); }); }
function spin() { const n = SCENE[name()](X); scene = n; stage.to(n, 0); put(n); } // one frame of a turning ball
let turning = 0;
function turnTo([yaw, pitch], ms = 1100) { // roll the ball until a direction faces the reader
  const a = st.yaw, b = st.pitch, d = Math.atan2(Math.sin(yaw - a), Math.cos(yaw - a)), no = ++turning, t0 = performance.now(), land = () => { X.spin = false; st.yaw = yaw; st.pitch = pitch; draw(0); }; if (still()) return land(); X.spin = true; air++; plot.classList.remove('air');
  const step = now => { if (no !== turning) return; const t = Math.min(1, (now - t0) / ms), e = ease(t); st.yaw = a + d * e; st.pitch = b + (pitch - b) * e; if (t < 1) { spin(); requestAnimationFrame(step); } else land(); }; requestAnimationFrame(step); setTimeout(() => { if (no === turning && X.spin && !held?.moved) { turning++; land(); } }, ms + 700); }
const stop = () => { turning++; X.spin = false; };
function aim() { // where the ball should look for the statement being read
  if (st.unit === 'd7' || st.unit === 'p3') return [.62, .34]; if (st.unit === 'p4') { const [y, p] = facing(X.s.q); return [y + 1.02, p * .7]; }
  if (st.unit === 'p12') return facing(Math.hypot(...st.you.F) ? unit(st.you.F) : R.page.direction); return facing(X.s.q); }
function back() { const b = $('#back'), t = st.unit === 'p2' && st.zoom ? '回到整块璧' : st.unit === 'p11' && st.enter ? '回到一整张网' : ''; b.hidden = !t; b.textContent = t; }

// ---- colours follow the theme ---------------------------------------------------------------------------------------------------
function theme() { for (const k in ink) delete ink[k]; stage.ground = `rgb(${tone('bg')})`; stage.gold = `rgb(${tone('gold')})`; stage.dark = tone('bg')[0] < 90; if (stage.rest) draw(0); }
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme); new MutationObserver(theme).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme', 'data-skin', 'class', 'style']});

// ---- figures in the text -----------------------------------------------------------------------------------------------------------
const FIGS = ['disputes', 'sides', 'loads', 'six', 'luck', 'bits', 'threads', 'factors', 'share', 'twins'];
function refill(el, html) { const mark = b => JSON.stringify(b.dataset) + b.getAttribute('href'), on = el.contains(document.activeElement) ? mark(document.activeElement) : null; el.innerHTML = html; if (on) ($$('button,a,[tabindex]', el).find(b => mark(b) === on) || $('[data-more]', el))?.focus({preventScroll: true}); } // whoever held the keyboard focus gets it back
function figure(...names) { for (const k of names) { const el = $('#f-' + k); refill(el, FIG[k](X, el.clientWidth)); } }
function proof() { const el = $('#f-proof'); refill(el, FIG.proof(X, el.clientWidth)); }
function rail() { const el = $('#rail'); refill(el, FIG.rail(X, el.clientHeight, flat())); if (flat()) { const i = st.unit === 'end' ? 99 : Object.keys(UNIT).indexOf(st.unit); el.scrollTo({left: 20 + i * 33 - el.clientWidth / 2, behavior: still() ? 'auto' : 'smooth'}); } }
function card() {
  const s = X.s, f = X.fn(s); refill($('#card'), `${glyph(f, s.F, {w: 40, h: 5, g: 5})}<h4>${esc(s.zh)}<small>${esc(s.by)}，${life(s)}</small></h4><p>${esc(s.says)}</p><p class="not">看不见　${esc(s.misses[0])}</p><div class="to"><button type="button" data-more>详情</button><button type="button" data-go="${s.opp}">正对面 <b>${esc(brief(by[s.opp]))}</b></button>${s.twin ? `<button type="button" data-go="${s.twin}">孪生 <b>${esc(brief(by[s.twin]))}</b></button>` : ''}</div>`); }
const tick = k => $$('#lens input').forEach(i => { i.checked = i.value === k; });

// ---- changes ------------------------------------------------------------------------------------------------------------------------
function select(id, jump) {
  if (!has(id)) return; const was = st.sel; st.sel = id; if (st.zoom && X.home(X.s) !== st.zoom) st.zoom = null; card(); figure('six'); $('#live').textContent = `${X.s.zh}，${X.s.by}。${X.s.says}`; if (jump) { $('#find').value = ''; miss(''); }
  if (was !== id && ball() && !['p12', 'd7', 'p3'].includes(st.unit)) turnTo(aim()); else { stop(); draw(800); } if ($('#more').open) more(); }
function wear(k) { st.lens = k; card(); figure('six', 'bits', 'threads', 'share'); tick(k); } // colour everything by one way of typing
function lens(k, own = true) { if (own) st.own = k; if (st.lens !== k) { wear(k); stop(); draw(800); } if (st.unit === 'd5') $$('#d5 [data-step]').forEach(s => s.classList.toggle('on', s.dataset.step === 'lens:' + k)); }
const away = () => { const r = plot.getBoundingClientRect(); return scene?.dead || r.bottom < 60 || r.top > innerHeight - 60; }; // the picture cannot show who was chosen
function more() { const d = $('#more'), was = d.open; if (!was) d.showModal(); d.innerHTML = details(X, Math.min(500, d.clientWidth - 2 * clamp(innerWidth * .04, 20, 40))); d.scrollTop = 0; $('#who').focus({preventScroll: true}); }
function shuffle(n) { // deal the labels again, over all that were used; the stage shows the last deal
  const used = [...S, ...O].filter(s => s.used), a = used.map(s => RING.indexOf(X.fnBy(s, 'typeBlind'))), b = used.map(s => stance(s.F)); for (let k = 0; k < n; k++) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } X.draws.push(shared(a, b)); }
  st.mix = {}; used.forEach((s, i) => { st.mix[s.id] = a[i]; }); figure('luck'); draw(); }
let told = 0; function reader() { // the reader's answers, kept in this browser only
  const L = [0, 1, 2].map(i => { const e = $(`#you [name=l${i}]:checked`); return e ? e.value === '1' : null; }), F = [0, 1, 2].map(i => +$('#q' + i).value); st.you = {L, F}; store.set(st.you); $('#found').innerHTML = FIG.you(X); clearTimeout(told); told = setTimeout(() => { $('#live').textContent = $$('#found p').map(p => { const b = $$('button', p); return b.length ? p.firstChild.textContent + b.map(q => q.textContent).join('、') + '。' : p.textContent; }).join(''); }, 700); if (st.unit === 'p12') { stop(); [st.yaw, st.pitch] = aim(); draw(500); } }

// ---- reading position ------------------------------------------------------------------------------------------------------------------
const units = $$('.u'), light = (box, on) => $$('[data-step]', box).forEach(s => s.classList.toggle('on', s === on)); let goal = 'open', wait = 0;
function set(step) { const i = step.dataset.step.indexOf(':'), k = step.dataset.step.slice(0, i), v = step.dataset.step.slice(i + 1); if (k === 'lens') { if (v !== st.lens) wear(v); } else st[k] = k === 'f' ? v : +v; }
function enter(id, step) { // a new statement is being read
  st.unit = id; stop(); st.zoom = null; st.enter = false; if (id !== 'd12') st.mix = null; Object.assign(st, SET[id]); const box = $('#' + id); step ||= $('[data-step]', box); if (step) { light(box, step); set(step); }
  const k = FAIR.has(id) ? 'typeBlind' : st.own; if (!step?.dataset.step.startsWith('lens') && k !== st.lens) wear(k);
  if (['needles', 'globe', 'glass', 'you'].includes(name())) [st.yaw, st.pitch] = aim(); draw(); rail(); }
function follow(id, step) { if (id !== st.unit) return enter(id, step); if (!step || step.classList.contains('on')) return; light($('#' + id), step); set(step); stop(); if (name() === 'glass') [st.yaw, st.pitch] = aim(); draw(900); }
function visit(el) { const id = el.closest('.u')?.id; if (id && id !== st.unit) { clearTimeout(wait); enter(id); } } // something in another statement was pressed: show that one until another comes to reading height
function read() { // which statement, and which step of it, is at reading height?
  const top = flat() ? $('#rail').getBoundingClientRect().bottom : 0, line = flat() ? top + (innerHeight - top) * .4 : innerHeight * .46; let now = units[0]; for (const u of units) if (u.getBoundingClientRect().top + (u.id === 'open' ? 0 : innerHeight * .1) <= line) now = u;
  const steps = $$('[data-step]', now); let step = steps[0]; for (const s of steps) if (s.getBoundingClientRect().top <= line) step = s; const key = now.id + (step ? ' ' + step.dataset.step : ''); if (key === goal) return; goal = key; clearTimeout(wait); wait = setTimeout(() => follow(now.id, step), 110); }
let due = 0; addEventListener('scroll', () => { if (!due) due = requestAnimationFrame(() => { due = 0; read(); }); }, {passive: true});
const go = id => document.getElementById(id)?.scrollIntoView({behavior: still() ? 'auto' : 'smooth', block: 'start'});
function route(first) { let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { return; } if (has(h)) { select(h); if (first) go('p2'); } else if (first && h && document.getElementById(h)) requestAnimationFrame(() => document.getElementById(h).scrollIntoView()); }
addEventListener('hashchange', () => route(false));

// ---- pointer and keys on the stage ---------------------------------------------------------------------------------------------------------
const tip = $('#tip'); let held = null;
function hint(i, x = 0, y = 0) { tip.classList.toggle('on', i >= 0); plot.classList.toggle('hand', i >= 0); if (i < 0) return; const s = S[i], f = X.fn(s); tip.innerHTML = `<b>${esc(s.zh)}</b>${esc(s.by)}，把握 ${sure(s)}<br>${f ? `<span class="sci">${f}</span> ${FN[f].zh}` : '看法判不了'}，${stanceName(stance(s.F)).join('')}`; const w = tip.offsetWidth, h = tip.offsetHeight; tip.style.left = clamp(x + 16, 0, X.W - w) + 'px'; tip.style.top = (y + h + 24 > X.H ? Math.max(0, y - h - 14) : y + 18) + 'px'; }
const where = e => { const b = plot.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
const drop = () => { if (held?.moved) { X.spin = false; plot.classList.remove('held'); draw(0); setTimeout(() => { held = null; }, 0); } else held = null; };
plot.addEventListener('pointerdown', e => { if (e.button || e.target.closest('#back')) return; held = {x: e.clientX, y: e.clientY, moved: false}; });
addEventListener('pointermove', e => {
  if (held && e.pointerType === 'mouse' && !e.buttons) return drop(); // the button was let go outside the window
  if (held && ball()) { const dx = e.clientX - held.x, dy = e.clientY - held.y, touch = e.pointerType !== 'mouse'; if (!held.moved && Math.hypot(dx, dy) > 5 && (!touch || Math.abs(dx) > Math.abs(dy))) { Object.assign(held, {moved: true, yaw: st.yaw, pitch: st.pitch, x: e.clientX, y: e.clientY}); turning++; air++; X.spin = true; plot.classList.remove('air'); plot.classList.add('held'); hint(-1); return; }
    if (held.moved) { const r = Math.min(X.W, X.H) * .42; st.yaw = held.yaw + dx / r; st.pitch = clamp(held.pitch + (touch ? 0 : dy / r), -1.45, 1.45); spin(); } return; }
  if (e.pointerType === 'mouse' && plot.contains(e.target)) { const [x, y] = where(e); hint(stage.at(x, y), x, y); } });
addEventListener('pointerup', drop); addEventListener('pointercancel', drop); plot.addEventListener('pointerleave', () => hint(-1));
plot.addEventListener('click', e => { if (held?.moved || e.target.closest('#back')) return; const m = e.target.closest('[data-fn],[data-lens],[data-pair]'); if (m) { if (m.dataset.fn) { st.zoom = st.zoom === m.dataset.fn ? null : m.dataset.fn; draw(); } else if (m.dataset.lens) lens(m.dataset.lens); else pair(+m.dataset.pair); return; }
  const [x, y] = where(e), i = stage.at(x, y); if (i < 0) return; if (st.unit === 'p11' && !st.enter) walk(S[i].id); else if (S[i].id === st.sel) more(); else select(S[i].id); });
function walk(id) { st.sel = id; card(); figure('six'); st.enter = true; [st.yaw, st.pitch] = facing(X.s.q); draw(); $('#live').textContent = `走进${X.s.zh}。`; } // step inside one jewel of the net
$('#back').addEventListener('click', () => { st.zoom = null; st.enter = false; stop(); draw(); plot.focus({preventScroll: true}); });
plot.addEventListener('keydown', e => { if (e.target !== plot) return; const d = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key]; if (e.key === 'Enter') { if (st.unit === 'p11' && !st.enter) walk(st.sel); else more(); return; }
  if (e.key === ' ' && st.unit === 'p2') { e.preventDefault(); st.zoom = st.zoom ? null : X.home(X.s); draw(); return; } if (!d || scene?.dead) return; e.preventDefault(); if (!stage.rest || stage.fly) return; const a = stage.spot(X.i) || [X.W / 2, X.H / 2]; let best = null, m = 1e9;
  for (const i of stage.order) { if (i === X.i) continue; const b = stage.spot(i), u = (b[0] - a[0]) * d[0] + (b[1] - a[1]) * d[1], v = Math.abs((b[0] - a[0]) * d[1]) + Math.abs((b[1] - a[1]) * d[0]); if (u < 3 || v > u * 1.6) continue; const c = u + v * 1.5; if (c < m) { m = c; best = i; } } if (best != null) select(S[best].id); });
const pair = n => { st.pair = n; figure('twins'); draw(400); };

// ---- everything else that can be pressed ------------------------------------------------------------------------------------------------------
document.addEventListener('click', e => {
  if (e.target.closest('#plot')) return; const t = e.target.closest('button,a,[data-step]'); if (!t) return; const d = t.dataset;
  if (d.go) { e.preventDefault(); select(d.go); if (!t.closest('#more') && away()) more(); }
  else if ('more' in d) more(); else if ('shut' in d) $('#more').close();
  else if (d.dispute) { visit(t); st.j = +d.dispute; figure('disputes'); draw(); } else if (d.factor) { visit(t); st.factor = d.factor; figure('factors'); draw(); } else if (d.pair) { visit(t); pair(+d.pair); }
  else if (d.hold) { visit(t); st.hold = d.hold; figure('threads'); } else if (d.shuffle) { visit(t); shuffle(+d.shuffle); } else if (d.lens) { visit(t); lens(d.lens, !FAIR.has(st.unit)); }
  else if (d.look) { if (st.look !== d.look && matchMedia('(hover:none)').matches) { e.preventDefault(); st.look = d.look; proof(); } } else if (d.step && !e.target.closest('a')) follow(t.closest('.u').id, t); });
const strand = g => { visit(g); st.strand = g.dataset.strand.split(',').map(Number); figure('threads'); draw(); };
$('#f-threads').addEventListener('click', e => { const g = e.target.closest('[data-strand]'); if (g) strand(g); });
$('#f-threads').addEventListener('keydown', e => { const g = e.target.closest('[data-strand]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); strand(g); } });
$('#f-proof').addEventListener('pointerover', e => { const a = e.target.closest('[data-look]'); if (e.pointerType !== 'mouse' || !a || a.dataset.look === st.look) return; st.look = a.dataset.look; proof(); }); $('#f-proof').addEventListener('pointerleave', e => { if (st.look && e.pointerType === 'mouse') { st.look = null; proof(); } });
$('#f-proof').addEventListener('focusin', e => { const a = e.target.closest('[data-look]'); if (a && a.matches(':focus-visible') && a.dataset.look !== st.look) { st.look = a.dataset.look; proof(); } });
$('#lens').addEventListener('change', e => lens(e.target.value)); $('#you').addEventListener('input', reader); $('#you').addEventListener('submit', e => e.preventDefault());
$('#more').addEventListener('click', e => { if (e.target === $('#more')) $('#more').close(); }); $('#more').addEventListener('close', () => { if (document.activeElement === document.body || $('#more').contains(document.activeElement)) $('#card [data-more]')?.focus({preventScroll: true}); });
$('#names').innerHTML = S.flatMap(s => [s.zh, s.by]).filter((v, i, a) => a.indexOf(v) === i).map(v => `<option value="${esc(v)}">`).join('');
const miss = t => { $('#miss').textContent = t; $('#miss').hidden = !t; if (t) $('#live').textContent = t; }, plain = t => t.toLowerCase().replace(/[\s·.,'’()（）—–-]/g, ''), keys = s => [s.zh, s.by, s.en, s.byEn, ...(AKA[s.id] || [])].map(plain), whose = s => { const by = s.by.replace(/（.*/, ''); return s.id === 'zhouyi' || s.zh.includes(by) ? s.zh : `${by}的${s.zh}`; };
function seek(v, sureOfIt) { // a full name is taken at once unless it begins another one; Enter also takes a part of a name, or a phrase with a name in it. The kept come first each time
  const t = plain(v); miss(''); if (!t) return; const tries = [k => k === t, ...(sureOfIt ? [k => k.includes(t), k => k.length > 1 && t.includes(k)] : [])], who = (L, ok) => L.filter(s => keys(s).some(ok)), ok = tries.find(ok => who(S, ok).length || who(O, ok).length); if (!ok) return sureOfIt && miss('没有这一家');
  const s = who(S, ok)[0]; if (!sureOfIt && S.some(q => q !== s && keys(q).some(k => k !== t && k.startsWith(t)))) return; if (s) { select(s.id, true); $('#find').blur(); if (away()) more(); return; }
  const out = who(O, ok).sort((a, b) => b.sure - a.sure), kin = who(S, k => k.includes(t)); miss(`${out.slice(0, 3).map(whose).join('、')}${out.length > 3 ? '等' : ''}${out.length > 1 ? '都' : ''}没有留下，把握${out.length > 1 ? '最高' : ''} ${sure(out[0])}。${kin.length ? `留下的有${kin.map(s => s.zh).join('、')}。` : ''}`); }
for (const k of ['input', 'compositionend']) $('#find').addEventListener(k, e => { if (!e.isComposing) seek(e.target.value, false); }); $('#find').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) seek(e.target.value, true); }); $('#find').addEventListener('blur', () => miss(''));

// ---- first paint -----------------------------------------------------------------------------------------------------------------------------
$('#eight').innerHTML = FIG.eight(X); $$('.echo[data-echo]').forEach(p => p.insertAdjacentHTML('beforeend', `<button type="button" data-go="${p.dataset.echo}">${esc(by[p.dataset.echo].by)}</button>`));
for (const id in PREMISE) if (PREMISE[id].length) $('#' + id).insertAdjacentHTML('beforeend', `<p class="by"><b>依</b>${PREMISE[id].map(k => `<a href="#${k}">${UNIT[k][0]}</a>`).join('')}</p>`);
$$('#you input').forEach(e => { if (e.type === 'range') e.value = st.you.F[+e.id[1]]; else { const v = st.you.L[+e.name[1]]; e.checked = v != null && (e.value === '1') === v; } }); $('#found').innerHTML = FIG.you(X); $('#rows').innerHTML = FIG.table(X); $$('a[href^=http]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
const prompt = () => { $('#find').placeholder = innerWidth < 640 ? '找一家' : '找一家，比如 庄子'; }; tick('type'); theme(); card(); figure(...FIGS); proof(); rail(); prompt(); draw(0); route(true); read();
let size = [plot.clientWidth, plot.clientHeight].join(), page = [innerWidth, innerHeight].join(); // the ball keeps turning when only the stage changes; the figures are drawn again only when the window does
new ResizeObserver(() => { const p = [plot.clientWidth, plot.clientHeight].join(), w = [innerWidth, innerHeight].join(); if (p === size && w === page) return; if (p !== size) { if (X.spin) fitStage(); else draw(0); } size = p; if (w !== page) { page = w; figure(...FIGS); proof(); rail(); prompt(); read(); } }).observe(plot);
