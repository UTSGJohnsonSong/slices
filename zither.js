// A guzheng made from arithmetic: no recording is used. Twenty-one strings, tuned to the pentatonic scale on D.
// A string is a short burst of noise going round a loop that dulls it a little each time (Karplus and Strong, 1983).
// The left hand is done with the playback rate: a note can be pressed up from the one below, or trembled.
const STEP = [0, 2, 4, 7, 9], ROOT = 73.42; // D2
export const STRINGS = 21;
export const pitch = i => ROOT * 2 ** (Math.floor(i / 5) + STEP[i % 5] / 12);

export function string(rate, f, seconds = 6) { // one plucked string, as samples between -1 and 1
  const dull = .5 - .44 * Math.min(1, f / 600), loop = rate / f - dull, N = Math.floor(loop), part = loop - N, out = new Float32Array(Math.floor(rate * seconds)), line = new Float32Array(N);
  let seed = Math.round(f * 1000), low = 0; const noise = () => (seed = (seed * 16807) % 2147483647) / 1073741824 - 1;
  const soft = .3 + .4 * Math.min(1, f / 900), raw = Float32Array.from({length: N}, () => low += soft * (noise() - low)), at = Math.max(1, Math.round(N * .13)); // plucked close to the bridge
  for (let i = 0; i < N; i++) line[i] = raw[i] - raw[(i - at + N) % N]; const mean = line.reduce((a, v) => a + v, 0) / N; for (let i = 0; i < N; i++) line[i] -= mean;
  const ring = 2.6 + 5.4 * Math.exp(-f / 420), turn = 1 - Math.cos(2 * Math.PI * f / rate), lost = Math.sqrt((1 - 2 * dull * (1 - dull) * turn) * (1 - 2 * part * (1 - part) * turn)), keep = Math.min(.99995, 10 ** (-3 / (f * ring)) / lost); // what the loop itself takes from the fundamental is given back
  let older = 0, was = 0;
  for (let n = 0, p = 0; n < out.length; n++, p = (p + 1) % N) { const a = line[p], read = a + part * (older - a); older = a; line[p] = keep * ((1 - dull) * read + dull * was); was = read; out[n] = a; } // the delay is N and a part, plus what the dulling adds
  let top = 0; for (const v of out) top = Math.max(top, Math.abs(v)); const fade = rate * .25; for (let n = 0; n < out.length; n++) out[n] *= Math.min(1, n / 40, (out.length - n) / fade) / top; return out;
}

function hall(ctx, seconds = 5) { // a valley: noise that dies away, the high part first
  const b = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let low = 0; for (let n = 0; n < d.length; n++) { const t = n / d.length; low += (.55 * (1 - t) ** 2 + .03) * (Math.random() * 2 - 1 - low); d[n] = low * Math.exp(-5.5 * t) * Math.min(1, n / (ctx.sampleRate * .03)); } } return b;
}

// Phrases of our own, slow and with room between them: [string, second, loudness, hand]. Hands: p pressed up from below, v trembled
const PHRASES = [
  [[0, 0, .5], [10, .04, .55, 'v'], [13, 1.9, .5, 'p'], [12, 3, .4], [11, 3.7, .38], [8, 5.2, .5, 'v']],
  [[15, 0, .42, 'v'], [14, 1.7, .36], [13, 2.4, .36], [11, 3.6, .46, 'p'], [10, 5.2, .42], [5, 5.26, .4]],
  [[3, 0, .45], [8, .7, .4], [11, 1.4, .4], [13, 2.1, .42], [16, 3.4, .44, 'v']],
  [[18, 0, .24], [16, 1.2, .24], [13, 2.7, .28], [1, 4.3, .45, 'v']],
  [[20, 0, .13], [19, .13, .13], [18, .27, .14], [17, .42, .15], [16, .58, .16], [15, .76, .18], [14, .97, .2], [13, 1.22, .22], [12, 1.52, .24], [11, 1.9, .28], [10, 2.4, .34], [5, 3.6, .5, 'v']],
  [[11, 0, .44, 'p'], [11, 1.2, .3], [13, 1.8, .38], [11, 2.9, .34], [10, 3.7, .36], [8, 4.7, .46, 'v'], [0, 6.6, .46]],
  [[5, 0, .42], [12, .06, .4, 'v'], [15, 2.3, .4, 'p'], [16, 3.4, .32], [13, 4.6, .4, 'v']],
];

export class Zither {
  constructor(ctx) {
    this.ctx = ctx; this.kept = new Map(); this.playing = false;
    this.out = ctx.createGain(); this.out.gain.value = 0; const limit = ctx.createDynamicsCompressor(); limit.threshold.value = -14; limit.ratio.value = 4; this.out.connect(limit).connect(ctx.destination);
    const body = [[210, 1.1, 4], [520, 1.4, 2.5], [2600, .9, -5]].map(a => peak(ctx, ...a)); body.reduce((a, b) => (a.connect(b), b)); this.in = body[0]; const last = body.at(-1);
    const dry = ctx.createGain(), wet = ctx.createGain(), room = ctx.createConvolver(); dry.gain.value = .62; wet.gain.value = .85; room.buffer = hall(ctx); last.connect(dry).connect(this.out); last.connect(room).connect(wet).connect(this.out);
  }
  sample(i) { if (!this.kept.has(i)) { const d = string(this.ctx.sampleRate, pitch(i)), b = this.ctx.createBuffer(1, d.length, this.ctx.sampleRate); b.copyToChannel(d, 0); this.kept.set(i, b); } return this.kept.get(i); }
  pluck(i, when = 0, loud = .5, hand = '') {
    i = Math.max(0, Math.min(STRINGS - 1, Math.round(i))); const c = this.ctx, t = c.currentTime + when, s = c.createBufferSource(), g = c.createGain(), side = c.createStereoPanner(); s.buffer = this.sample(i); g.gain.value = loud; side.pan.value = (i / (STRINGS - 1) - .5) * .7;
    if (hand === 'p' && i) { const from = pitch(i - 1) / pitch(i); s.playbackRate.setValueAtTime(from, t); s.playbackRate.setValueAtTime(from, t + .16); s.playbackRate.exponentialRampToValueAtTime(1, t + .4); }
    if (hand === 'v') { const curve = Float32Array.from({length: 64}, (_, k) => 1 + .0085 * Math.sin(k / 63 * Math.PI * 2 * 9) * Math.sin(k / 63 * Math.PI)); s.playbackRate.setValueCurveAtTime(curve, t + .35, 1.9); }
    s.connect(g).connect(side).connect(this.in); s.start(t); }
  start() { if (this.playing) return; this.playing = true; this.ctx.resume(); this.out.gain.setTargetAtTime(.9, this.ctx.currentTime, .5); this.next(1.2); }
  stop() { this.playing = false; clearTimeout(this.timer); this.out.gain.setTargetAtTime(0, this.ctx.currentTime, .35); }
  hush() { if (this.playing) this.next(9 + Math.random() * 4); } // the reader has touched a string: the piece waits
  next(after) { clearTimeout(this.timer); this.timer = setTimeout(() => { if (!this.playing) return; if (this.ctx.state !== 'running') return this.next(2); let k; do k = Math.floor(Math.random() * PHRASES.length); while (k === this.last); this.last = k; const p = PHRASES[k]; for (const [i, at, loud, hand] of p) this.pluck(i, at + (Math.random() - .5) * .05, loud * .62, hand); this.next(p.at(-1)[1] + 4.5 + Math.random() * 4); }, after * 1000); }
}
function peak(ctx, f, q, d) { const b = ctx.createBiquadFilter(); b.type = 'peaking'; b.frequency.value = f; b.Q.value = q; b.gain.value = d; return b; }
