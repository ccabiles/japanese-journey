// Background tunes and sound effects, all made in the browser: there are no sound files. Every tune is our own.
const TUNES = {
  // Each land: beats per minute, key (MIDI note), lead sound, chord sound, chord for each bar, melody (one character per half beat), drums, extras.
  // Melody: 1-7 are the notes of the scale, 8 and 9 go on above it, a and b are the two notes below 1, - is a rest.
  // Drums: k low drum, s shaker, w wood block, h hand drum.
  umi: [96, 60, 'pluck', 'strum', [1, 5, 6, 4], '5-35-8--7-5-2---6-53-1--2-4-6-5-', 'k-s-k-s-', { sea: 1 }],
  kazu: [120, 67, 'toy', 'strum', [1, 1, 4, 5], '1-1-3-3-5-5-3---4-4-6-6-5-7-2---', 'w---w---'],
  iro: [104, 62, 'marimba', 'pad', [1, 4, 5, 1], '1-3-5-3-4-6-8-6-5-7-9-7-8-5-3---', '--s---s-'],
  doko: [88, 57, 'marimba', 'none', [1, 4, 1, 5], '1--3--5--4--6-4-3-1-5-3-2--a----', 'w--w--w-', { minor: 1 }],
  oekaki: [96, 67, 'pluck', 'pad', [1, 4, 2, 5], '3-5-8---6-5-4---2-4-6---7-5-2---', '--s---s-'],
  puuru: [106, 65, 'marimba', 'strum', [1, 6, 4, 5], '5-3-5-8-6-5-3---4-6-8-6-5-7-2---', 'k-s-k-s-', { sea: 1 }],
  sakkaa: [140, 62, 'chip', 'stab', [1, 4, 5, 1], '1-1-5---4-4-6---5-5-7-9-8---8---', 'k-ksk-ks'],
  hiiroo: [128, 60, 'chip', 'stab', [1, 5, 6, 4], '1--15-5-2--27-7-3-5-8-8-6---4---', 'k-sskks-'],
  tairu: [112, 64, 'marimba', 'pluck', [1, 5, 6, 4], '1-3-5-3-2-5-7---6-8-6-5-4-6-5---', 'k-w-k-ww'],
  tokei: [100, 67, 'marimba', 'pluck', [1, 4, 5, 1], '5-3-5-3-6-4-6-4-7-5-7-5-8-5-3-1-', 'w-w-w-w-'],
  tenki: [94, 65, 'bell', 'pluck', [1, 6, 4, 5], '5-3-5-6-5-3-2---4-2-4-5-4-2-1---', 'w---w-w-'],
  kyouryuu: [86, 50, 'marimba', 'stab', [1, 1, 4, 5], '1---1-3-5---5-3-4---4-6-5-3-2---', 'k-w-k-ww'],
  dansu: [122, 57, 'chip', 'stab', [1, 6, 4, 5], '1-13-5-31-16-5-64-46-8-65-55-7--', 'k-s-k-ss', { minor: 1 }],
  densha: [132, 60, 'pluck', 'strum', [1, 4, 5, 1], '1-35-5-34-68-8-65-79-7-58-5-3-1-', 'kssskss-'],
  korokoro: [116, 65, 'marimba', 'none', [1, 5, 1, 5], '1353135327572757135313587-5-2---', 'w-w-w-ww'],
  inu: [110, 67, 'flute', 'strum', [1, 4, 1, 5], '5-5-3-1-6-6-4-1-5-3-5-8-7-5-2---', 'k-s-k-s-'],
  bike: [138, 62, 'pluck', 'stab', [1, 6, 4, 5], '1-3-5-8-8-6-3-6-4-6-8-6-7-5-2-5-', 'ksskksss'],
  zoo: [100, 60, 'marimba', 'none', [1, 1, 4, 5], '1--3--5-3--5--3-4--6--8-7--5--2-', 'h-wh-hw-'],
  pan: [92, 65, 'bell', 'strum', [1, 6, 4, 5], '5-3-5-6-3-1-4-6-8-7-5-2-', 'k-s-s-'],
  ryouri: [118, 58, 'pluck', 'none', [1, 4, 2, 5], '1-33-5--4-66-8--2-44-6--5-77-2--', 'wsw-wsww'],
  oyatsu: [112, 67, 'bell', 'strum', [1, 5, 4, 5], '5-535-8-7-575-2-6-646-8-5-7-2---', '--s---s-'],
  yama: [84, 62, 'flute', 'pad', [1, 4, 1, 5], '1---5---6---4---5---8---7-5-2---', '--------', { birds: 1 }],
  tsuki: [72, 64, 'bell', 'pad', [1, 6, 4, 5], '8---5-3---6-1---4-2---5-', '------', { stars: 1 }],
  jump: [144, 60, 'chip', 'stab', [1, 4, 1, 5], '5-8-5-3-4-6-8---3-5-8-5-7-2-5---', 'k-s-k-s-'],
  yuki: [80, 57, 'bell', 'pad', [1, 6, 4, 5], '5-3-1-3-3-1-b-1-1-4-6-4-5-2-7---', 's-s-s-s-'],
  kisetsu: [90, 62, 'koto', 'open', [1, 5, 4, 1], '5-6-8-6-5---2---1-2-4-5-6-5-2-1-', 'h-------'],
  sekai: [108, 60, 'pluck', 'strum', [1, 4, 5, 1], '1-1-5-5-6-8-6-4-5-7-9-7-8-5-3-1-', 'h-hsh-hs']
};
const Music = (() => {
  const SCALE = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10] };
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  let hiss = new WeakMap();
  const noise = c => { if (!hiss.has(c)) { const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; hiss.set(c, b); } return hiss.get(c); };
  // One note: it can slide from f to g, and fades out over its length.
  const note = (c, out, f, t, len, vol, type = 'triangle', g = f, attack = .006) => {
    const o = c.createOscillator(), a = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (g !== f) o.frequency.exponentialRampToValueAtTime(g, t + len);
    a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(vol, t + attack); a.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(a).connect(out); o.start(t); o.stop(t + len + .02);
  };
  const puff = (c, out, t, len, freq, vol, to = freq, type = 'bandpass', attack = .004, q = 1) => {
    const s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(); s.buffer = noise(c); s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(to, t + len);
    a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(vol, t + attack); a.gain.exponentialRampToValueAtTime(.0001, t + len);
    s.connect(f).connect(a).connect(out); s.start(t, Math.random()); s.stop(t + len + .02);
  };
  const LEAD = {
    pluck: (c, o, f, t, v) => { note(c, o, f, t, .55, v); note(c, o, f * 2, t, .22, v * .35, 'sine'); },
    koto: (c, o, f, t, v) => { note(c, o, f * 1.02, t, 1.1, v, 'triangle', f); note(c, o, f * 3, t, .3, v * .2, 'sine'); },
    toy: (c, o, f, t, v) => { note(c, o, f, t, .4, v, 'sine'); note(c, o, f * 3, t, .14, v * .35, 'sine'); note(c, o, f * 6, t, .05, v * .15, 'sine'); },
    marimba: (c, o, f, t, v) => { note(c, o, f, t, .34, v * 1.15, 'sine'); note(c, o, f * 4, t, .07, v * .4, 'sine'); },
    bell: (c, o, f, t, v) => { note(c, o, f * 2, t, 1.3, v * .6, 'sine'); note(c, o, f * 6, t, .45, v * .13, 'sine'); },
    flute: (c, o, f, t, v, len) => { note(c, o, f, t, len, v, 'sine', f, .06); note(c, o, f * 2, t, len * .8, v * .2, 'sine', f * 2, .06); },
    chip: (c, o, f, t, v) => note(c, o, f, t, .2, v * .38, 'square')
  };
  const drum = (c, o, k, t) => {
    if (k === 'k') note(c, o, 120, t, .16, .34, 'sine', 48);
    if (k === 'h') note(c, o, 210, t, .2, .26, 'sine', 130);
    if (k === 'w') note(c, o, 980, t, .06, .1, 'sine', 820);
    if (k === 's') puff(c, o, t, .06, 7000, .055, 7000, 'highpass');
  };
  // Plays one half beat of a tune. The melody goes round four ways, so it does not tire the ear.
  function step(c, out, id, n, t) {
    const [bpm, key, lead, chord, bars, mel, beat, x = {}] = TUNES[id], half = 30 / bpm, per = mel.length / 4, i = n % mel.length, bar = Math.floor(i / per), s = i % per, round = Math.floor(n / mel.length) % 4;
    const sc = SCALE[x.minor ? 'minor' : 'major'], at = d => key + sc[((d - 1) % 7 + 7) % 7] + 12 * Math.floor((d - 1) / 7), root = bars[bar];
    const m = mel[i], d = m === 'a' ? -2 : m === 'b' ? -1 : +m;
    if (m !== '-' && !(round === 2 && s % 4) && !(round === 3 && bar < 2)) {
      let len = 1; while (len < 4 && mel[i + len] === '-') len++;
      LEAD[lead](c, out, hz(at(d) + (round === 1 && lead !== 'bell' && lead !== 'flute' && s % 4 === 0 && key < 62 ? 12 : 0)), t, .3, Math.max(.35, len * half * .95));
    }
    if (s === 0 || (s === per / 2 && per === 8)) note(c, out, hz(at(s && !x.sea ? root + 4 : root) - 24 + (key < 62 ? 12 : 0)), t, half * 3, .26, 'triangle');
    const tri = chord === 'open' ? [root, root + 4] : [root, root + 2, root + 4];
    if (chord === 'pad' && s === 0) tri.forEach(q => note(c, out, hz(at(q)), t, half * per * 1.05, .06, 'sine', hz(at(q)), half));
    if (chord === 'strum' && s % 2 === 0 && s) tri.forEach((q, j) => note(c, out, hz(at(q)), t + j * .016, .26, .06));
    if (chord === 'stab' && s % 4 === 2) tri.forEach(q => note(c, out, hz(at(q)), t, .13, .035, 'square'));
    if (chord === 'open' && s === 0) tri.forEach((q, j) => note(c, out, hz(at(q)), t + j * .05, 1.2, .08));
    drum(c, out, beat[s % beat.length], t);
    if (x.sea && i % 16 === 0) puff(c, out, t, half * 15, 420, .1, 900, 'lowpass', half * 7, .3);
    if (x.birds && s === 4 && Math.random() < .6) [0, .13, .26].forEach(q => note(c, out, 2300 + Math.random() * 500, t + q, .09, .035, 'sine', 3100));
    if (x.stars && Math.random() < .22) note(c, out, hz(at([8, 10, 12, 15][n % 4]) + 12), t, 1.2, .03, 'sine');
  }

  let ctx, room, live = null, quiet = false; const leaving = new Set();
  const LOUD = .34, CROSS = 2.4;
  const level = (v, secs) => { if (!room) return; const t = ctx.currentTime; room.gain.cancelScheduledValues(t); room.gain.setTargetAtTime(v, t, secs / 3); };
  // A smooth fade that keeps the total loudness even while two tunes overlap.
  const fade = (p, to, secs) => {
    const t = ctx.currentTime, from = p.bus.gain.value, curve = Float32Array.from({ length: 33 }, (_, i) => { const x = i / 32 * Math.PI / 2; return to ? from + (to - from) * Math.sin(x) : from * Math.cos(x); });
    p.bus.gain.cancelScheduledValues(0); p.bus.gain.setValueCurveAtTime(curve, t, secs);
  };
  const end = p => { clearInterval(p.timer); clearTimeout(p.end); p.bus.disconnect(); leaving.delete(p); };
  // The old tune keeps playing while it fades away.
  function leave(secs) {
    const p = live; live = null; if (!p) return;
    [...leaving].forEach(end); leaving.add(p); // when he scrolls fast, never more than two tunes at once
    fade(p, 0, secs); p.end = setTimeout(() => end(p), secs * 1000 + 60);
  }
  const stop = () => { leave(.4); };
  function play(id, c) {
    if (live?.id === id || !TUNES[id]) return; const crossing = !!live; leave(CROSS);
    if (ctx !== c) { ctx = c; room = c.createGain(); room.gain.value = quiet ? 0 : LOUD; const soft = c.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 5200; room.connect(soft).connect(c.destination); }
    const p = live = { id, n: 0, next: c.currentTime + .15, bus: c.createGain() }; p.bus.gain.value = 0; p.bus.connect(room); fade(p, 1, crossing ? CROSS : 1.2);
    const fill = () => { if (c.state !== 'running') return; if (p.next < c.currentTime) p.next = c.currentTime + .05; while (p.next < c.currentTime + .45) { step(c, p.bus, id, p.n++, p.next); p.next += 30 / TUNES[id][0]; } };
    fill(); p.timer = setInterval(fill, 110);
  }
  // Silent while Japanese is being spoken, so every word is clear.
  const hush = on => { quiet = on; level(on ? 0 : LOUD, on ? .15 : .9); };

  const run = (c, o, list, v, len = .18, gap = .1, type = 'triangle') => list.forEach((f, i) => note(c, o, f, c.currentTime + i * gap, len, v, type));
  const FX = {
    thump: (c, o, t) => note(c, o, 150, t, .16, .32, 'sine', 65),
    pop: (c, o, t) => note(c, o, 380, t, .12, .22, 'sine', 900),
    boing: (c, o, t) => { note(c, o, 170, t, .3, .26, 'triangle', 520); note(c, o, 480, t + .16, .22, .14, 'triangle', 260); },
    snip: (c, o, t) => [0, .2].forEach(q => { puff(c, o, t + q, .04, 4200, .3); puff(c, o, t + q + .06, .05, 6200, .35); }),
    twinkle: (c, o) => run(c, o, [1568, 2093, 2637, 3136], .08, .3, .07, 'sine'),
    splash: (c, o, t) => { puff(c, o, t, .5, 2600, .28, 500); note(c, o, 500, t + .1, .16, .1, 'sine', 1100); },
    bell: (c, o, t) => [0, .22].forEach(q => { note(c, o, 1760, t + q, .7, .13, 'sine'); note(c, o, 4400, t + q, .3, .04, 'sine'); }),
    horn: (c, o, t) => [0, .22].forEach(q => [392, 494].forEach(f => note(c, o, f, t + q, .17, .08, 'square'))),
    ship: (c, o, t) => [110, 165].forEach(f => note(c, o, f, t, 1.1, .16, 'sawtooth', f * .98, .1)),
    toot: (c, o, t) => { [0, .16, .32].forEach(q => puff(c, o, t + q, .12, 900, .28)); [[.5, .16], [.72, .6]].forEach(([q, l]) => [622, 740, 932].forEach(f => note(c, o, f, t + q, l, .055, 'square', f * .97, .03))); },
    whoosh: (c, o, t) => puff(c, o, t, .75, 400, .34, 3800, 'bandpass', .3, 1.4),
    drum: (c, o, t) => [0, .22, .33].forEach(q => note(c, o, 170, t + q, .24, .4, 'sine', 62)),
    strum: (c, o, t) => [196, 247, 294, 392, 494].forEach((f, i) => note(c, o, f, t + i * .035, .8, .11)),
    piano: (c, o) => run(c, o, [523, 659, 784, 1047], .16, .4, .12),
    chirp: (c, o, t) => [0, .15, .3].forEach(q => note(c, o, 2300, t + q, .1, .1, 'sine', 3300)),
    bark: (c, o, t) => [0, .24].forEach(q => { note(c, o, 420, t + q, .13, .16, 'sawtooth', 190); puff(c, o, t + q, .1, 900, .2, 500); }),
    roar: (c, o, t) => { note(c, o, 130, t, .8, .16, 'sawtooth', 62, .1); puff(c, o, t, .8, 500, .3, 180, 'bandpass', .12); },
    trumpet: (c, o, t) => { note(c, o, 330, t, .22, .1, 'sawtooth', 620, .03); note(c, o, 620, t + .2, .5, .1, 'sawtooth', 520, .03); },
    ribbit: (c, o, t) => [0, .3].forEach(q => [0, .045, .09, .135].forEach(z => note(c, o, 260, t + q + z, .04, .16, 'square', 340))),
    chatter: (c, o, t) => [0, .12, .24, .36].forEach((q, i) => note(c, o, 620 + i * 60, t + q, .1, .12, 'triangle', 1150)),
    buzz: (c, o, t) => note(c, o, 205, t, .7, .09, 'sawtooth', 240, .08),
    crunch: (c, o, t) => [0, .13, .27].forEach(q => puff(c, o, t + q, .07, 2400, .4, 1300)),
    sizzle: (c, o, t) => puff(c, o, t, .9, 6000, .14, 4200, 'highpass', .08),
    wobble: (c, o, t) => [0, .12, .24, .36].forEach((q, i) => note(c, o, 300 - i * 25, t + q, .12, .2, 'sine', 380 - i * 25)),
    coin: (c, o, t) => { note(c, o, 1175, t, .07, .09, 'square'); note(c, o, 1760, t + .07, .4, .09, 'square'); },
    beep: (c, o, t) => [0, .25].forEach(q => { note(c, o, 1319, t + q, .1, .09, 'sine'); note(c, o, 1047, t + q + .1, .1, .09, 'sine'); }),
    cheer: (c, o) => run(c, o, [523, 659, 784, 1047, 1319], .15, .3, .09),
    rocket: (c, o, t) => { puff(c, o, t, 1.2, 200, .36, 2600, 'bandpass', .5); note(c, o, 90, t, 1.1, .12, 'sawtooth', 420, .2); },
    clack: (c, o, t) => [0, .09, .18, .27, .36, .45].forEach((q, i) => note(c, o, 760 + i * 90, t + q, .05, .2, 'sine')),
    marble: (c, o, t) => [0, .11, .2, .27, .33, .38, .42].forEach(q => note(c, o, 1900, t + q, .05, .12, 'sine', 1600)),
    ufo: (c, o, t) => [0, .16, .32, .48].forEach(q => note(c, o, 700, t + q, .15, .09, 'sine', 1200))
  };
  const fx = (name, c) => { try { (FX[name] || FX.pop)(c, c.destination, c.currentTime + .01); } catch {} };
  return { play, stop, hush, fx, step, FX, playing: () => live?.id || null, mix: () => [live, ...leaving].filter(Boolean).map(p => [p.id, +p.bus.gain.value.toFixed(2)]) };
})();
