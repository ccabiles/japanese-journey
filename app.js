{
const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const wait = ms => new Promise(r => setTimeout(r, ms));
const toKata = s => s.replace(/[ぁ-ん]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
const toHira = s => s.replace(/[ァ-ン]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const ico = { mic: 'M15 4a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V8a4 4 0 0 1 4-4zM7 14a8 8 0 0 0 16 0M15 22v4M11 26h8', home: 'M4 14L15 4l11 10M7 12v14h16V12', play: 'M5 11v8h5l7 6V5l-7 6zM22 10q4 5 0 10', next: 'M6 15h18m-8-8l8 8-8 8', back: 'M24 15H6m8-8l-8 8 8 8', star: 'M15 4l3.400 7 7.600 1-5.500 5.300 1.400 7.700L15 21.300 8.100 25l1.400-7.700L4 12l7.600-1z', ok: 'M5 16l7 7L25 7', again: 'M25 15a10 10 0 1 1-3-7m3-4v6h-6' };
const I = n => `<svg class="i" viewBox="0 0 30 30" aria-hidden="true"><path d="${ico[n]}"/></svg>`;
const pics = c => { if (c[0] === '#') return `<span class="num">${c.slice(1)}</span>`; const [id, n = 1] = c.split('*'); return `<span class="pics${n > 1 ? ' m' : ''}">${`<img src="${src(id)}" alt="">`.repeat(n)}</span>`; };

/* ---------- progress ---------- */
const KEY = 'tsan-yomu-v1';
const fresh = () => ({ epoch: 0, days: [], read: {}, words: {}, kana: {}, kanji: {}, talk: {}, found: {}, path: {}, math: {}, sung: {}, badges: {}, look: {}, poked: {}, beat: {}, rolled: {}, seen: {}, pref: {}, drawn: {}, again: {}, last: {}, known: {}, later: {}, bonus: 0, pocket: {}, picked: {}, mane: {}, log: {}, music: true, all: false, voice: 'computer' });
let S = fresh();
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
// Progress only grows, so two copies combine by taking the larger count of each thing.
function merge(a, b) {
  if ((a.epoch || 0) !== (b.epoch || 0)) return { ...fresh(), ...(a.epoch > b.epoch ? a : b) };
  const o = { ...fresh(), ...b, ...a, days: [...new Set([...(a.days || []), ...(b.days || [])])].sort() };
  for (const k of ['read', 'talk', 'found', 'path', 'sung', 'poked', 'beat', 'rolled', 'seen', 'drawn', 'again', 'known', 'later', 'pocket', 'picked', 'mane']) { o[k] = { ...b[k] }; for (const i in a[k]) o[k][i] = Math.max(a[k][i], o[k][i] || 0); }
  for (const k of ['words', 'kana', 'kanji', 'math', 'pref']) { o[k] = { ...b[k] }; for (const i in a[k]) { const v = o[k][i] || { ok: 0, miss: 0 }; o[k][i] = { ok: Math.max(v.ok, a[k][i].ok), miss: Math.max(v.miss, a[k][i].miss) }; } }
  o.look = Object.keys(a.look || {}).length ? a.look : b.look || {};
  o.badges = { ...a.badges, ...b.badges };
  o.bonus = Math.max(a.bonus || 0, b.bonus || 0); o.last = { ...b.last }; for (const i in a.last) if (!(o.last[i] > a.last[i])) o.last[i] = a.last[i];
  o.log = { ...b.log }; for (const d in a.log) { const x = a.log[d], y = o.log[d] || {}, big = k => { const m = { ...y[k] }; for (const i in x[k]) m[i] = Math.max(x[k][i], m[i] || 0); return m; }; o.log[d] = { r: big('r'), ok: big('ok'), miss: big('miss') }; }
  return o;
}
let doc = null, voiceCol = null, recs = {}, ready = false, timer, writing = false, cloud = 'wait';
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  if (!ready) return;
  clearTimeout(timer); timer = setTimeout(push, 700);
}
async function push() {
  if (writing) { timer = setTimeout(push, 700); return; }
  writing = true;
  try { await doc.set(JSON.parse(JSON.stringify(S))); cloud = 'ok'; } catch { cloud = 'fail'; }
  writing = false;
}
async function connect() {
  try {
    const db = await window.claude?.use('db'), user = await window.claude?.use('user');
    const id = await user?.id();
    if (!db || !id) { cloud = 'none'; await local(); if (view === 'parent') show(); return; }
    doc = db.doc(`data/users/${id}/progress`);
    voiceCol = db.collection(`data/users/${id}/lists/voice`);
    const pull = async () => {
      const snap = await doc.get();
      if (snap.metadata?.fromCache) return false;
      if (snap.exists) { S = merge(S, snap.data()); settle(); }
      return ready = true;
    };
    for (let n = 0; n < 5 && !await pull(); n++) await wait(3000);
    cloud = ready ? 'ok' : 'fail';
    if (ready) { markDay(); save(); }
    const all = await voiceCol.get();
    all.docs.forEach(d => recs[d.id] = d.data().audio);
  } catch { if (cloud === 'wait') cloud = 'fail'; }
  if (['start', 'home', 'parent'].includes(view)) show();
}
// Outside Claude (for example on GitHub Pages) recordings stay in this browser.
async function local() {
  if (!navigator.mediaDevices || !window.MediaRecorder) return;
  try {
    const dbx = await new Promise((r, j) => { const q = indexedDB.open('tsan-voice', 1); q.onupgradeneeded = () => q.result.createObjectStore('v'); q.onsuccess = () => r(q.result); q.onerror = j; });
    const run = (m, f) => new Promise((r, j) => { const q = f(dbx.transaction('v', m).objectStore('v')); q.onsuccess = () => r(q.result); q.onerror = j; });
    const ks = await run('readonly', s => s.getAllKeys()), vs = await run('readonly', s => s.getAll());
    ks.forEach((k, i) => recs[k] = vs[i]);
    voiceCol = { doc: k => ({ set: d => run('readwrite', s => s.put(d.audio, k)), delete: () => run('readwrite', s => s.delete(k)) }) };
  } catch {}
}
function markDay() { const d = today(); if (!S.days.includes(d)) { S.days.push(d); save(); } }
// A short diary for the weekly note: what was read, answered and missed on each day. Four weeks are kept.
function diary(k, key) {
  const d = S.log[today()] ||= { r: {}, ok: {}, miss: {} }; d[k][key] = (d[k][key] || 0) + 1;
  Object.keys(S.log).sort().slice(0, -28).forEach(x => delete S.log[x]);
}
const mark = (group, key, ok) => { if (/^(words|kana|kanji)$/.test(group)) diary(ok ? 'ok' : 'miss', group + ':' + key); const v = S[group][key] ||= { ok: 0, miss: 0 }; v[ok ? 'ok' : 'miss']++; save(); };
const lineKey = (s, i) => `${s.id}-${i}${s.pages[i].v || ''}`;
// One land opens for each day he plays. A land that was added to the game behind him is always open and never holds him up.
const rank = li => LANDS.slice(0, li).filter(l => !S.later[l.story]).length;
const landOpen = li => S.all || li < LANDS.length && !!S.later[LANDS[li].story] || rank(li) < Math.max(1, S.days.length) + (S.bonus || 0);
// One new land opens a day. "もっと あそぶ" opens the next one now, and S.flow (Grown-ups) does so every time.
const openLand = li => { if (landOpen(li)) return; S.bonus = Math.max(S.bonus || 0, rank(li) + 1 - Math.max(1, S.days.length)); save(); };
const levelOpen = i => S.all || i === 0 || LEVELS[i].free || LEVELS[i - 1].words.filter(w => S.words[w[0]]?.ok).length >= NEED;

/* ---------- sound ---------- */
let ac;
function tone(notes, type = 'triangle') {
  try {
    ac ||= new AudioContext(); ac.resume();
    notes.forEach(([f, at, len = .18]) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
    });
  } catch {}
}
const yay = () => tone([[659, 0], [784, .1], [1047, .2, .35]]);
const oops = () => tone([[260, 0, .16], [220, .13, .22]], 'sine');
const tap = () => tone([[520, 0, .07]]);
const fanfare = () => tone([[523, 0], [659, .14], [784, .28], [1047, .42, .5], [784, .42, .5], [1319, .7, .7]]);

let tts = null, voices = [], playing = null, talkId = 0, loading = false, stopClip = null;
/* The voice: every line is recorded ahead (make-voices.py). voice/index.json gives each line's pack and place in it. */
let CLIPS = null; const packs = {}, player = new Audio(), HUSH = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACA' + 'gICA'.repeat(133);
const clipsReady = fetch('voice/index.json').then(r => r.ok ? r.json() : null).then(j => { CLIPS = j; if (j) setTimeout(() => pack('common'), 1500); }, () => {});
const pack = p => packs[p] ||= fetch(`voice/${p}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(() => { delete packs[p]; return null; });
// A 1 at the end of an entry marks a very short sound that came out unclear: a voice on the device says it better, so the clip is only for when there is none.
const clipOf = text => { const c = S.speaker !== 'device' && CLIPS?.[text.replace(/\s/g, '')]; return c && !(c[3] && (voices.length || tts)) ? c : null; };
// iPhones let a player start on its own only after it has once played from a tap.
const wake = () => { if (!playing) { player.src = HUSH; player.play().catch(() => {}); } };
addEventListener('pointerup', wake, { once: true, capture: true }); addEventListener('keydown', wake, { once: true, capture: true });
const play = (url, ms) => new Promise((r, j) => {
  const a = playing = player, end = f => () => { clearTimeout(t); stopClip = a.onended = a.onerror = null; f(); }, t = setTimeout(() => { a.pause(); end(r)(); }, ms);
  stopClip = end(r); a.onended = end(r); a.onerror = end(j); a.src = url; a.play().catch(() => stopClip && end(j)());
});
const loadVoices = () => { voices = window.speechSynthesis?.getVoices().filter(v => /^ja/i.test(v.lang)) || []; };
loadVoices(); window.speechSynthesis?.addEventListener?.('voiceschanged', loadVoices);
window.claude?.use('tts').then(t => { tts = t; if (view === 'parent') show(); }, () => {});
function hush() {
  talkId++; loading = false; player.pause(); stopClip?.(); playing = null;
  window.speechSynthesis?.cancel(); try { tts?.stop(); } catch {}
}
// Family recording first, then the recorded voice, then the computer's Japanese voice, then Claude's.
async function speak(text, key) {
  hush(); const me = talkId; Music.hush(true);
  try {
    if (key && recs[key]) { await play(recs[key], 20000); if (me === talkId) Music.hush(false); return me === talkId; }
    if (!CLIPS) { loading = true; await Promise.race([clipsReady, wait(2500)]); if (me !== talkId) return false; loading = false; }
    const c = clipOf(text);
    if (c) {
      loading = true; const b = await Promise.race([pack(c[0]), wait(6000)]); if (me !== talkId) return false; loading = false;
      if (b) {
        const url = URL.createObjectURL(new Blob([b.slice(c[1], c[1] + c[2])], { type: 'audio/mpeg' })); let ok = true;
        try { await play(url, 20000); } catch { ok = false; } URL.revokeObjectURL(url);
        if (ok || me !== talkId) { if (me === talkId) Music.hush(false); return me === talkId; }
      }
    }
    if (voices.length && (S.voice !== 'claude' || !tts)) {
      await new Promise(r => {
        const u = new SpeechSynthesisUtterance(text);
        u.voice = voices.find(v => /natural|google|o-ren|kyoko/i.test(v.name)) || voices[0];
        u.lang = 'ja-JP'; u.rate = .8; u.pitch = 1.1; u.onend = u.onerror = r;
        speechSynthesis.speak(u); setTimeout(r, 2500 + text.length * 420);
      });
    } else if (tts) await tts.speak(text, { language: 'ja', rate: .8 });
  } catch {}
  if (me === talkId) Music.hush(false);
  return me === talkId;
}

/* ---------- music on the path: each land has its own tune ---------- */
const sound = () => { ac ||= new AudioContext(); ac.resume(); return ac; };
function tune() {
  if (view !== 'home' || !S.music || document.hidden) return Music.stop();
  const map = $('.map'); if (!map || !navigator.userActivation?.hasBeenActive) return; // browsers allow sound only after a click or a key
  const y = scrollY + innerHeight * .5 - map.offsetTop, l = LANDS.findLast(l => l.top <= y) || LANDS[0];
  try { Music.play(l.story, sound()); } catch {}
}
let tuneTimer;
const tuneSoon = () => { clearTimeout(tuneTimer); tuneTimer = setTimeout(tune, 350); };
addEventListener('scroll', tuneSoon, { passive: true });
document.addEventListener('visibilitychange', tune);
document.addEventListener('pointerup', tuneSoon); document.addEventListener('keyup', tuneSoon);

/* ---------- words on screen ---------- */
const plain = t => t.replace(/\{(.+?)\|(.+?)\}/g, '$2').replace(/\^は/g, 'わ').replace(/[「」。、！？]/g, '');
const markup = t => t.replace(/\{(.+?)\|(.+?)\}/g, '<ruby>$1<rt>$2</rt></ruby>').replace(/\^は/g, '<span class="wa">は</span>');
const wordsHtml = t => t.split(' ').map(w => `<span class="w" data-a="word" data-v="${plain(w)}">${markup(w)}</span>`).join('');
const beats = w => plain(w).length + (/[。！？、]/.test(w) ? 2 : 0);
let lit = null;
async function readLine(el, text, say, key) {
  clearInterval(lit);
  const ws = [...el.querySelectorAll('.w')], parts = text.split(' '), total = parts.reduce((a, w) => a + beats(w), 0);
  let i = -1, end = 0, t0 = performance.now(); const on = n => ws.forEach((w, j) => w.classList.toggle('on', j === n));
  const mine = lit = setInterval(() => {
    if (loading) { t0 = performance.now(); return; } // the words light up with the voice, not before it
    const len = playing?.duration > 0 && isFinite(playing.duration) ? playing.duration * 1000 : total * 185;
    if (performance.now() - t0 >= end && i < ws.length - 1) { i++; end += beats(parts[i]) / total * len; on(i); }
  }, 40);
  const done = await speak(say, key);
  clearInterval(mine); if (done) on(-1); return done;
}

/* ---------- screens ---------- */
let view = 'home', arg = {}, screens = {}, act = {}, keys = null;
const UNDER = { hira: 'moji', kata: 'moji', kanji: 'moji', math: 'more', map: 'more', art: 'more', songs: 'more', find: 'more', badges: 'more', parent: 'more' }; // screens reached through another one go back to it
const head = (t, to = UNDER[view] || 'home') => (arg.node && (to = 'home'), `<header><button data-a="go" data-v="${to}" aria-label="もどる">${I(to === 'home' ? 'home' : 'back')}</button><h1>${markup(t)}</h1></header>`);
function show(enter = '') { keys = null; app.innerHTML = `<main class="${enter}">${screens[view]()}</main>`; }
function go(v, a = {}) {
  if (rec) stopRec(true);
  stopMine(true);
  stopSong();
  hush(); clearInterval(lit); view = screens[v] ? v : 'home'; arg = a; if (view === 'home') arg.fresh = 1; show(view === 'story' ? 'openbook' : 'enter'); scrollTo(0, 0); Music.hush(false); if (view !== 'home') Music.stop(); tuneSoon();
  const h = view === 'home' || view === 'start' ? '' : view; if (location.hash.slice(1) !== h) history.replaceState(null, '', '#' + h);
}
act.go = v => { tap(); go(v); };

const badgeWaiting = () => BADGES.some(b => !S.badges[b[0]] && b[3](S));
function cheer(title, next, label = 'つぎへ') {
  fanfare(); confetti();
  const d = document.createElement('div'); d.className = 'pop'; d.setAttribute('role', 'dialog');
  const newOnes = BADGES.filter(b => !S.badges[b[0]] && b[3](S));
  newOnes.forEach(b => S.badges[b[0]] = today()); if (newOnes.length) save();
  d.innerHTML = `<div>${newOnes.length ? `<div class="row" style="margin:0">${newOnes.map(b => `<div class="medal"><img src="${src(b[2])}" alt=""></div>`).join('')}</div><h1>${newOnes.map(b => b[1]).join('<br>')}</h1><p>バッジを もらったよ！</p>` : `${meSvg('cheer', 'jump')}<h1>${title}</h1>`}<button class="big sun">${label} ${I('next')}</button></div>`;
  document.body.append(d); const b = $('button', d); b.focus(); keys = { ' ': () => b.click(), Enter: () => b.click() };
  speak(newOnes.length ? 'すごい！バッジをもらったよ！' : title.replace(/ /g, ''));
  b.onclick = () => { d.remove(); document.querySelectorAll('.bit').forEach(x => x.remove()); next(); };
}
function confetti() {
  for (let i = 0; i < 40; i++) {
    const b = document.createElement('i'); b.className = 'bit';
    b.style.cssText = `left:${Math.random() * 100}vw;background:${pick(['#ffcb1f', '#e2553f', '#6fcfd6', '#fff'])};animation-delay:${Math.random()}s`;
    document.body.append(b); setTimeout(() => b.remove(), 4000);
  }
}

const meSvg = (pose, move) => dressed(S.look, () => heroSvg(pose, move)); // him, in the clothes he chose
/* start page: the first click also lets the browser play sound */
screens.start = () => {
  keys = { ' ': act.begin, Enter: act.begin };
  return `<section class="start">${dressed(S.look, () => scene({ who: ['cheer', 600, 'jump'], one: [450, 'hop'], ichigo: [705, 'bob'], props: [['1f980', 880, 510, 56, 'side'], ['1f41a', 330, 525, 42]], cam: [600, 1.02] }, 'beach'))}
    <div class="title"><h1>Tちゃんと よもう</h1><button class="big" data-a="begin">${Object.keys(S.path).length ? 'つづきから' : 'はじめる'} ${I('next')}</button></div>
    <button class="adults" data-a="go" data-v="parent">Grown-ups</button></section>`;
};
act.begin = () => { fanfare(); go('home'); };

/* the adventure path */
const STEP = 118, TOP = 150;
const NODES = []; let mapH = 0;
LANDS.forEach((l, li) => {
  l.top = mapH; l.s = STORIES.find(s => s.id === l.story);
  const kinds = ['words', 'kana', 'story', ...(l.math ? ['math'] : []), ...(l.song ? ['song'] : []), 'kanji', ...(l.scene ? ['talk'] : [])];
  kinds.forEach((k, i) => { const g = NODES.length; NODES.push({ id: `${l.story}-${i === kinds.length - 1 ? 'end' : k}`, k, l, li, x: 50 + 21 * Math.sin(g * 1.05), y: mapH + TOP + i * STEP }); });
  l.h = TOP + kinds.length * STEP + 10; mapH += l.h;
});
const did = n => S.path[n.id] || S.path[n.l.story + '-end']; // a step added to a finished land counts as done
// His next step. After a step in a land that was added behind him, that land comes first (from); otherwise such lands wait until the end.
const nodeAt = from => {
  const f = from && NODES.find(n => n.id === from), here = f && S.later[f.l.story] ? NODES.findIndex(n => n.li === f.li && !did(n)) : -1; if (here >= 0) return here;
  const i = NODES.findIndex(n => !did(n) && !S.later[n.l.story]); if (i >= 0) return i;
  const j = NODES.findIndex(n => !did(n)); return j < 0 ? NODES.length - 1 : j;
};
const nodeOpen = i => { const n = NODES[i]; return S.path[n.id] || S.all || landOpen(n.li) && (i === nodeAt() || !!S.later[n.l.story] && i === NODES.findIndex(m => m.li === n.li && !did(m))); };
// Runs when progress is loaded: finds lands that were added since last time, and marks those behind him so that he keeps his place.
const RECENT = ['oekaki', 'puuru', 'sakkaa', 'hiiroo', 'tairu', 'tokei', 'tenki', 'kyouryuu'];
function settle() {
  if (!Object.keys(S.known).length) LANDS.forEach(l => { if (!Object.keys(S.path).length || !RECENT.includes(l.story) || NODES.some(n => n.l === l && S.path[n.id])) S.known[l.story] = 1; });
  const old = l => S.known[l.story] && !S.later[l.story], at = NODES.find(n => old(n.l) && !did(n)), li = at ? at.li : Object.keys(S.path).length ? LANDS.length : 0;
  LANDS.forEach((l, i) => { if (!S.known[l.story]) { if (i < li) S.later[l.story] = 1; S.known[l.story] = 1; } });
}
settle();
const face = n => ({ words: '<b>ことば</b>', kana: `<b>${n.l.kana[0] ? 'ア' : 'あ'}</b>`, story: `<img src="${src(n.l.s.pic)}" alt="">`, kanji: `<b>${n.l.kanji[0]}</b>`, math: `<img src="${src({ where: 'ichigo', koe: '1f438', rhythm: '1f941', marble: 'bidama', map: '1f5fe', clock: 'tokei', tenki: '1f324' }[n.l.math] || 'one')}" alt="">`, song: '<img src="img/1f3b5.webp" alt="">', talk: '<img src="img/1f4ac.webp" alt="">' })[n.k];
const label = n => ({ words: 'ことば', kana: n.l.kana[0] ? 'カタカナ' : 'ひらがな', story: 'おはなし', kanji: 'かんじ', song: 'うた', math: { where: 'ばしょ', koe: 'どうぶつの こえ', rhythm: 'リズムよみ', marble: 'ころころ', map: 'にほんちず', clock: 'とけい', tenki: 'てんき' }[n.l.math] || 'かず', talk: 'おしゃべり' })[n.k];
screens.home = () => {
  const cur = nodeAt(arg.from), at = NODES[cur], from = arg.from ? NODES.find(n => n.id === arg.from) : at;
  const place = (v, img, t) => `<button data-a="go" data-v="${v}">${img.length > 2 ? `<img src="${src(img)}" alt="">` : `<b>${img}</b>`}<span>${t}</span></button>`;
  const line = a => a.map((n, i) => i ? `C${a[i - 1].x} ${a[i - 1].y + 60} ${n.x} ${n.y - 60} ${n.x} ${n.y}` : `M${n.x} ${n.y}`).join('');
  const pal = ITEMS.find(x => x[0] === S.look.with);
  arg.cur = cur; if (S.flow && !S.path[at.id]) openLand(at.li); const waiting = !landOpen(at.li) && !S.path[at.id], memo = oldStory(waiting);
  keys = { ' ': act.walkon, Enter: act.walkon };
  setTimeout(() => {
    const t = $('.walker'); if (!t) return;
    antics(1); palMoves();
    // Only the lands on screen move, so the laptop has less to do.
    const eye = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), { rootMargin: '80px' });
    document.querySelectorAll('.land').forEach(x => eye.observe(x));
    if (arg.fresh) { arg.fresh = 0; scrollTo(0, Math.max(0, $('.map').offsetTop + at.y - innerHeight * .55)); }
    if (from !== at) { t.style.left = at.x + '%'; t.style.top = at.y + 'px'; const svg = $('svg', t), rest = svg.innerHTML; svg.innerHTML = `<g ${at.x < from.x ? 'transform="translate(240 0) scale(-1 1)"' : ''}>${dressed(S.look, () => S.look.with === 'bike' ? hero('point', 'walk fast', 'bike') : hero('run', 'walk'))}</g>`; t.classList.add('going'); setTimeout(() => { t.classList.remove('going'); if (svg.isConnected) svg.innerHTML = rest; }, 1500); // on his bike if he chose it, otherwise on foot
      arg.from = null; }
  }, 60);
  return `<nav class="places">${place('shelf', '1f4d6', 'おはなし')}${place('words', '1f34e', 'ことば')}${place('moji', 'あ', 'もじ')}${place('talk', '1f4ac', 'おしゃべり')}${place('kigae', '1f381', 'きせかえ')}${place('more', '1f9f8', 'もっと')}</nav>
  <section class="map" style="height:${mapH}px">${LANDS.map(floorArt).join('')}${LANDS.map((l, i) => `<div class="land${l.story === 'tsuki' ? ' dark' : ''}" style="top:${l.top}px;height:${l.h}px">
      ${scenery(l, i)}${findArt(l, i)}
      ${l.story === 'iro' ? easel() : ''}
      <h2>${markup(l.s.title)}${S.path[l.story + '-end'] ? `<em>${I('star')}</em>` : S.later[l.story] ? '<i class="fresh">あたらしい！</i>' : ''}</h2></div>`).join('')}
    <svg class="road" viewBox="0 0 100 ${mapH}" preserveAspectRatio="none" aria-hidden="true">${LANDS.map((l, i) => { const a = NODES.findIndex(n => n.li === i), b = NODES.findLastIndex(n => n.li === i); return roadArt(line(NODES.slice(a, b + 2)), SCENERY[l.story].road); }).join('')}<path d="${line(NODES.slice(0, cur + 1))}" stroke="#8a5a00" stroke-width="20"/><path d="${line(NODES.slice(0, cur + 1))}" stroke="#ffcb1f" stroke-width="14"/><path class="march" d="${line(NODES.slice(0, cur + 1))}" stroke="#fff" stroke-width="6" stroke-dasharray="0 26"/></svg>
    ${NODES.map((n, i) => `<button class="node ${S.path[n.id] ? 'done' : i === cur && !waiting ? 'now' : ''}" style="left:${n.x}%;top:${n.y}px" data-a="node" data-n="${n.id}" data-v="${i}" aria-label="${n.l.s.title.replace('^', '')} ${label(n)}" ${nodeOpen(i) ? '' : 'disabled'}>${face(n)}</button>`).join('')}
    <div class="walker${from.x > 60 ? ' atright' : ''}" style="left:${from.x}%;top:${from.y}px"><button class="me" data-a="go" data-v="kigae" aria-label="きせかえ">${meSvg(waiting ? 'wave' : 'peace')}</button>${pal ? palArt(pal) : ''}${waiting ? '<p>また あした！</p><button class="more-play" data-a="goon">もっと あそぶ！</button>' : ''}</div></section>
  ${memo ? `<button class="memo" data-a="reread" data-v="${memo.id}"><img src="img/ichigo.svg" alt=""><span class="cov"><img src="${src(memo.pic)}" alt=""></span><b>また よもう！</b></button>` : ''}
  <button class="tunes-btn ${S.music ? '' : 'off'}" data-a="music" aria-pressed="${S.music}" aria-label="おんがく"><img src="img/1f3b5.webp" alt=""></button>
  <div class="grown"><button data-a="go" data-v="parent">Grown-ups</button></div>`;
};
act.music = (_, b) => { S.music = !S.music; save(); b.setAttribute('aria-pressed', S.music); b.classList.toggle('off', !S.music); tune(); };
/* tap anything along the path: it makes its sound, jumps, and says its name */
const bubble = (el, name, says) => {
  const map = $('.map') || $('.stage') || $('.start'), m = map.getBoundingClientRect(), r = el.getBoundingClientRect(); $('.poke-say')?.remove();
  map.insertAdjacentHTML('beforeend', `<div class="poke-say" aria-live="polite"><b>${name}</b>${says ? `<span>${says}</span>` : ''}</div>`);
  const b = $('.poke-say'), w = b.offsetWidth / 2 + 8; b.style.left = Math.min(m.width - w, Math.max(w, r.left + r.width / 2 - m.left)) + 'px'; 
  const high = r.top - b.offsetHeight - 6 < ($('.places') ? $('.places').getBoundingClientRect().bottom : m.top); // no room above it: the bubble goes below
  b.style.top = (high ? r.bottom + b.offsetHeight + 8 : r.top - 6) - m.top + 'px';
  return b;
};
// The acorn or stone in a land: tapping it puts it in his pocket. It is back, as another kind, the next day.
const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const findArt = (l, i) => { if (S.picked[l.story] === dayNo()) return ''; const [x, y] = findSpot(l, NODES.filter(n => n.li === i).map(n => [n.x, (n.y - l.top) / l.h * 100])), f = FINDS[(i + dayNo()) % 4]; return `<div class="scenery"><div class="thing ground find" data-a="pocket" data-v="${i}" style="left:${x}%;top:${y}%"><img src="${src(f[0])}" alt="${f[1]}" draggable="false"></div></div>`; };
act.pocket = async (v, el) => {
  const l = LANDS[+v], f = FINDS[(+v + dayNo()) % 4]; if (S.picked[l.story] === dayNo()) return; hush();
  S.picked[l.story] = dayNo(); S.pocket[f[0]] = (S.pocket[f[0]] || 0) + 1; save();
  const n = Object.values(S.pocket).reduce((a, b) => a + b, 0), says = `ポケットに ${n}こ！`, b = bubble(el, f[1], says); setTimeout(() => b.remove(), 3600);
  el.classList.add('got'); setTimeout(() => el.remove(), 700); try { Music.fx('coin', sound()); } catch {}
  const me = talkId; Music.hush(true); await wait(650); if (me !== talkId || view !== 'home') return;
  if (await speak(f[1])) await speak(says);
};
act.look = async v => { const f = FINDS.find(x => x[0] === v); tap(); if (await speak(f[1])) speak(S.pocket[v] + 'こ'); };
act.poke = async (v, el) => {
  const [name, fx, says] = POKE[v].split('|'); hush();
  el.classList.remove('poked'); void el.getBoundingClientRect(); el.classList.add('poked'); setTimeout(() => el.classList.remove('poked'), 800);
  const b = bubble(el, name, says); setTimeout(() => b.remove(), 3600);
  try { Music.fx(fx, sound()); } catch {}
  S.poked[v] = (S.poked[v] || 0) + 1; save();
  const me = talkId; Music.hush(true); await wait(650); if (me !== talkId || view !== 'home') return;
  await speak(name + (says ? '。' + says : ''));
};
// The same inside a story picture.
act.touch = async (v, el) => {
  if (v === 'me') { try { Music.fx('boing', sound()); } catch {} } const [name, fx, says] = POKE[v].split('|'); hush(); clearInterval(lit);
  el.classList.remove('poked'); void el.getBoundingClientRect(); el.classList.add('poked'); setTimeout(() => el.classList.remove('poked'), 800);
  const b = bubble(el, name, says), at = view; setTimeout(() => b.remove(), 3000); if (v !== 'me') try { Music.fx(fx, sound()); } catch {}
  S.poked[v] = (S.poked[v] || 0) + 1; save();
  const me = talkId; await wait(450); if (me === talkId && view === at) speak((v === 'me' ? says : name + (says ? '。' + says : '')).replace(/ /g, ''));
};
act.pal = () => {
  const el = $('.walker .pal'), list = PAL_MOVES[S.look.with], x = ITEMS.find(i => i[0] === S.look.with); tap();
  if (list && !el.dataset.move) palDo(el, ...pick(list)); else if (!list) bubble(el, x[1], '');
  speak(x[1].replace(/ /g, ''));
};
// Every so often he does something silly on the path, never the same thing twice running.
let anticTimer, lastAntic;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
/* friends who are alive have moves of their own: [move, what they say, ms]. They can also climb on him, and the crab does choki with him. */
const DUO = new Set(['climb', 'choki']);
const PAL_MOVES = {
  rajikon: [['zoom', 'ブーン！', 2800], ['flip', 'くるりん！', 2000], ['twirl', 'キキーッ！', 2600]],
  neko: [['hops', 'ニャー！', 2600], ['twirl', 'にゃんにゃん♪', 2600], ['squash', 'ごろごろ…', 3200]],
  booru: [['hops', 'ポーン！', 2600], ['flip', 'コロコロ！', 2000]],
  kani: [['scuttle', '', 3200], ['snip', 'チョキ チョキ！', 2800], ['hops', 'ぶくぶく…', 2600]],
  wan: [['flip', 'くるん！', 2000], ['hops', 'いち！ いち！', 2600], ['twirl', '', 2400]],
  ichigo: [['upside', 'たすけてー！', 4200], ['squash', 'かくれんぼ！', 3200], ['scuttle', 'のそ のそ…', 5200]],
  inu: [['zoom', '', 2800], ['hops', 'ワン！ ワン！', 2600], ['twirl', 'しっぽ まてー！', 2600]],
  tori: [['loop', '', 2800], ['hops', 'オハヨー！', 2600], ['waddle', 'ピピピ♪', 2600]],
  tirano: [['hops', 'ガオー！', 2600], ['waddle', 'どし どし', 3000], ['squash', 'おなか すいた！', 3000]],
  pengin: [['slide', 'つるーん！', 3200], ['waddle', 'よち よち', 3000], ['hops', '', 2600]]
};
let palTimer, lastPal;
function palDo(el, move, says, ms) {
  clearTimeout(palTimer); if (!el) return;
  el.dataset.move = move; $('.says', el).textContent = says;
  palTimer = setTimeout(() => { delete el.dataset.move; $('.says', el).textContent = ''; palMoves(); }, ms);
}
function palMoves() {
  clearTimeout(palTimer);
  palTimer = setTimeout(() => {
    const el = $('.walker .pal'), list = PAL_MOVES[S.look.with]; if (view !== 'home' || !el || !list || calm.matches) return;
    if (document.hidden || el.dataset.move || $('.walker').classList.contains('going')) return palMoves();
    lastPal = pick(list.filter(m => m !== lastPal)); palDo(el, ...lastPal);
  }, 4000 + Math.random() * 6000);
}
function antics(first) {
  clearTimeout(anticTimer);
  anticTimer = setTimeout(() => {
    const el = $('.walker svg'); if (view !== 'home' || !el) return;
    if (document.hidden) return antics();
    // Now and then he and the friend beside him do something together.
    const pal = $('.walker .pal'), duo = !calm.matches && !DUO.has(lastAntic) && PAL_MOVES[S.look.with] ? S.look.with === 'kani' ? ['climb', 'choki'] : S.look.with === 'rajikon' ? [] : ['climb'] : [];
    const k = lastAntic = duo.length && Math.random() < .35 ? pick(duo) : pick(Object.keys(ANTICS).filter(k => k !== lastAntic && !DUO.has(k) && (k !== 'bike' || S.look.with === 'bike') && (!calm.matches || k === 'smile' || k === 'funny'))), rest = el.innerHTML;
    el.innerHTML = dressed(S.look, ANTICS[k][1]); el.dataset.antic = k; $('.walker').classList.toggle('riding', k === 'bike');
    if (DUO.has(k)) palDo(pal, k, k === 'choki' ? 'チョキ！' : '', ANTICS[k][0]);
    anticTimer = setTimeout(() => { if (el.isConnected) { el.innerHTML = rest; delete el.dataset.antic; $('.walker').classList.remove('riding'); } antics(); }, ANTICS[k][0]);
  }, first ? 3000 : 5000 + Math.random() * 7000);
}
act.walkon = () => { const i = arg.cur ?? nodeAt(); if (nodeOpen(i)) act.node(i); };
act.node = i => {
  const n = NODES[+i], { l } = n; if (!nodeOpen(+i)) return; tap();
  if (n.k === 'words') { const v = LEVELS[l.words[0]]; go('blend', { node: n.id, l: v, n: 0, j: 0, list: weigh(v.words.slice(l.words[1], l.words[2]), w => S.words[w[0]]).slice(0, 5) }); }
  if (n.k === 'kana') { const k = l.kana[0]; go('kanaquiz', { node: n.id, k, n: 0, list: weigh([...l.kana[1]], c => S.kana[k ? toKata(c) : c]).slice(0, 5) }); setTimeout(act.askkana, 250); }
  if (n.k === 'song') go('sing', { node: n.id, s: SONGS.find(x => x.id === l.song) });
  if (n.k === 'math') l.math === 'map' ? startMapQuiz(n.id) : l.math === 'marble' ? startMarble(LEVELS.filter((x, i) => levelOpen(i)).flatMap(x => x.words), n.id) : l.math === 'rhythm' ? startRhythm(LEVELS[l.words[0]].words.slice(l.words[1], l.words[2]), n.id) : startMath(l.math, n.id);
  if (n.k === 'story') go('story', { node: n.id, s: l.s, p: 0, w: -1 });
  if (n.k === 'kanji') { // this land's kanji twice, plus up to two from earlier lands
    const fresh2 = [...l.kanji], old = shuffle([...LANDS.slice(0, n.li).map(x => x.kanji).join('')]).slice(0, 2);
    go('kjquiz', { node: n.id, n: 0, list: [...fresh2, ...old, ...fresh2].slice(0, 6).map(c => KANJI.find(q => q[0] === c)) });
  }
  if (n.k === 'talk') { go('scene', { node: n.id, s: SCENES.find(x => x.id === l.scene), n: 0 }); act.them(); }
};
// End of any activity: on the path, walk to the next step; otherwise return to its own section.
function finish(title, to) {
  arg.busy = 1; // a quick extra tap must not answer a question that isn't there
  const id = arg.node; if (!id) return cheer(title, () => go(to));
  const again = S.path[id]; S.path[id] = 1; save();
  const gifts = again || !id.endsWith('-end') ? [] : ITEMS.filter(x => id === x[4] + '-end').map(x => x[0]);
  cheer(id.endsWith('-end') && !again ? LANDS.find(l => id.startsWith(l.story)).s.title.replace('^', '') + ' クリア！' : title, () => gifts.length ? go('kigae', { gifts, back: id }) : go('home', { from: again ? null : id }));
}

/* presents: dress up, and choose who walks along */
const palArt = x => `<div class="pal pal-${x[0]}${S.look.head ? ' hatted' : ''}" data-a="pal"><div class="bod"><img src="${src(x[3])}" alt="${x[1]}">${x[0] === 'kani' ? claws : ''}</div><b class="says" aria-hidden="true"></b></div>`;
const owned = x => S.all || S.path[x[4] + '-end'];
const SLOTS = { head: 'ぼうし', wear: 'ふく', feet: 'くつ', extra: 'アクセサリー', hand: 'てに もつ', with: 'いっしょに あるく' };
const itemArt = x => x[3] ? `<img src="${src(x[3])}" alt="">` : x[2] === 'head' ? `<svg viewBox="-14 ${x[0] === 'masuku' ? 30 : -72} 268 180">${HEAD[x[0]]}</svg>` : `<svg ${x[2] === 'feet' ? 'viewBox="56 322 128 88" style="overflow:hidden"' : 'viewBox="-4 -26 250 436"'}>${dressed({ [x[2]]: x[0] }, () => hero())}</svg>`;
screens.kigae = () => {
  const gifts = arg.gifts || [], pal = ITEMS.find(x => x[0] === S.look.with);
  const next = () => act.dressed(); keys = { ' ': next, Enter: next };
  return head(gifts.length ? 'プレゼントを もらったよ！' : 'きせかえ') + `<div class="wrap closet"><div class="mirror">${meSvg(gifts.length ? 'cheer' : 'peace')}${pal ? palArt(pal) : ''}<button class="big" data-a="dressed">できた！ ${I('next')}</button></div>
    <div>${Object.entries(SLOTS).map(([k, t]) => { const list = ITEMS.filter(x => x[2] === k).sort((a, b) => gifts.includes(b[0]) - gifts.includes(a[0])); return `<h2>${t}</h2><div class="rackrow">${list.map(x => owned(x)
      ? `<button class="hang ${S.look[k] === x[0] ? 'on' : ''} ${gifts.includes(x[0]) ? 'gift' : ''}" data-a="put" data-v="${x[0]}" aria-pressed="${S.look[k] === x[0]}">${itemArt(x)}<span>${x[1]}</span></button>`
      : `<button class="hang" disabled aria-label="まだ">${itemArt(x)}<span><img src="${src(STORIES.find(s => s.id === x[4]).pic)}" alt="">${markup(STORIES.find(s => s.id === x[4]).title)}</span></button>`).join('')}</div>`; }).join('')}<h2>ポケット</h2><div class="pocket">${FINDS.some(f => S.pocket[f[0]]) ? FINDS.filter(f => S.pocket[f[0]]).map(f => `<button data-a="look" data-v="${f[0]}"><img src="${src(f[0])}" alt=""><b>${S.pocket[f[0]]}</b><span>${f[1]}</span></button>`).join('') : '<p>まだ からっぽ</p>'}</div></div></div>`;
};
act.put = id => { const x = ITEMS.find(i => i[0] === id), y = scrollY; tap(); S.look = { ...S.look, [x[2]]: S.look[x[2]] === id ? '' : id }; save(); show(); scrollTo(0, y); speak(x[1].replace(/ /g, '')); };
act.dressed = () => { tap(); go('home', { from: arg.back || null }); };

screens.shelf = () => { const can = STORIES.map((_, i) => landOpen(i)); return head('おはなし') + `<div class="wrap levels">${STORIES.map((s, i) => `<button class="card" data-a="story" data-v="${s.id}" ${can[i] ? '' : 'disabled'}><img src="${src(s.pic)}" alt=""><span>${can[i] ? markup(s.title) : 'また あした'}</span><span class="dots">${[1, 2, 3].map(k => `<i class="${(S.read[s.id] || 0) >= k ? 'star' : ''}"></i>`).join('')}</span></button>`).join('')}</div>`; };

/* the letters, and everything else that is not on the short top menu */
const shelfOf = (t, list) => head(t) + `<div class="wrap levels">${list.map(([v, img, n]) => `<button class="card" data-a="go" data-v="${v}">${img.length > 2 ? `<img src="${src(img)}" alt="">` : `<b class="glyph">${img}</b>`}<span>${n}</span></button>`).join('')}</div>`;
screens.moji = () => shelfOf('もじ', [['hira', 'あ', 'ひらがな'], ['kata', 'ア', 'カタカナ'], ['kanji', '山', 'かんじ']]);
screens.more = () => shelfOf('もっと', [['songs', '1f3b5', 'うた'], ['art', '1f3a8', 'おえかき'], ['math', 'one', 'かず'], ['map', '1f5fe', 'ちず'], ['find', '1f50d', 'さがそう'], ['badges', '1f3c5', 'バッジ'], ['parent', '1f511', 'Grown-ups']]);

/* Reading an old story again builds speed. Every second day he plays, and whenever today's land is finished, Ichigo-san offers the one he has not read for longest. */
const daysAgo = d => d ? Math.round((new Date(today()) - new Date(d)) / 864e5) : 99;
function oldStory(waiting) {
  const list = STORIES.filter(s => S.read[s.id]);
  if (list.length < 3 || S.again[today()] || !(waiting || S.days.length % 2 === 0)) return null;
  return list.filter(s => daysAgo(S.last[s.id]) >= 2).sort((a, b) => daysAgo(S.last[b.id]) - daysAgo(S.last[a.id]) || S.read[a.id] - S.read[b.id])[0] || null;
}
act.reread = id => { tap(); go('story', { s: STORIES.find(s => s.id === id), p: 0, w: -1, again: 1 }); };

/* story reader */
act.story = id => { tap(); go('story', { s: STORIES.find(s => s.id === id), p: 0, w: -1 }); };
screens.story = () => {
  if (!arg.s) arg = { s: STORIES[0], p: 0, w: -1 };
  const { s, p } = arg, pg = s.pages[p]; if (S.speaker !== 'device') pack(s.id);
  keys = { ArrowRight: act.step, ' ': act.step, ArrowLeft: act.prev, ArrowUp: act.hear, Enter: act.hear };
  return `<section class="story"><div class="stage"><button class="out" data-a="go" data-v="${arg.node ? 'home' : 'shelf'}" aria-label="もどる">${I(arg.node ? 'home' : 'back')}</button>${scene(pg, s.bg)}</div><div class="text"><p class="line">${wordsHtml(pg.t)}</p>
    <div class="bar"><button class="big sun" data-a="prev" aria-label="まえ" ${p ? '' : 'disabled'}>${I('back')}</button><button class="big sun" data-a="hear">${I('play')} きく</button>${canRecord ? `<button class="big mic" data-a="manepage" aria-label="まねっこ">${I('mic')}</button>` : ''}
    <span class="dots">${s.pages.map((_, i) => `<i class="${i <= p ? 'on' : ''}"></i>`).join('')}</span><button class="big" data-a="turn">つぎ ${I('next')}</button></div></div></section>`;
};
act.hear = () => { arg.w = -1; const { s, p } = arg, pg = s.pages[p]; readLine($('.line'), pg.t, pg.say, lineKey(s, p)); };
act.word = (v, el) => { clearInterval(lit); document.querySelectorAll('.w.on').forEach(w => w.classList.remove('on')); el.classList.add('on'); speak(v); };
// Space or right arrow moves the highlight one whole word at a time, then turns the page.
act.step = () => {
  hush(); clearInterval(lit); const ws = [...document.querySelectorAll('.line .w')];
  arg.w++; if (arg.w >= ws.length) return act.turn();
  ws.forEach((w, i) => w.classList.toggle('on', i === arg.w));
};
act.turn = () => { tap(); hush(); clearInterval(lit); arg.w = -1; if (++arg.p < arg.s.pages.length) flip(''); else { go('ask', { s: arg.s, node: arg.node, again: arg.again }); } };
// The old picture turns away like the page of a book, and the new one is already underneath.
function flip(way) {
  const old = $('.stage .scene')?.cloneNode(true); show(); if (!old || calm.matches) return;
  const l = document.createElement('div'); l.className = 'leaf ' + way; l.append(old); $('.stage').append(l); fx('whoosh'); setTimeout(() => l.remove(), 720);
}
act.prev = () => { if (arg.p) { tap(); hush(); clearInterval(lit); arg.p--; arg.w = -1; flip('back'); } };
screens.ask = () => {
  if (!arg.s) arg = { s: STORIES[0] }; const { s } = arg;
  return head(s.title, 'shelf') + `<div class="wrap game"><h1 class="line">${wordsHtml(s.q.t)}</h1><div class="opts">${s.q.o.map(([c, t]) => `<button class="opt" data-a="answer" data-v="${c}">${pics(c)}${t}</button>`).join('')}</div></div>`;
};
act.answer = async (v, el) => {
  if (arg.busy) return; if (v !== arg.s.q.a) { oops(); el.classList.add('bad'); return; }
  arg.busy = 1; el.classList.add('good'); yay(); const s = arg.s; await speak(s.q.o.find(o => o[0] === v)[1]);
  if (arg.s === s && view === 'ask') go('chat', { s, node: arg.node, again: arg.again });
};
screens.chat = () => {
  if (!arg.s) arg = { s: STORIES[0] }; const t = arg.s.talk;
  return head('おうちの ひとと はなそう', 'shelf') + `<div class="wrap game"><div class="duo">${meSvg('wave', 'talk')}<p class="bub">${markup(t.ask)}</p></div><button class="big sun" data-a="askhear">${I('play')} きく</button><p class="bub" style="border-style:dashed">${t.frame}</p><button class="big" data-a="chatted">${I('ok')} はなした！</button></div>`;
};
act.askhear = () => speak(arg.s.talk.say, arg.s.id + '-ask');
act.chatted = () => { const id = arg.s.id; S.read[id] = (S.read[id] || 0) + 1; S.last[id] = today(); diary('r', id); if (arg.again) { S.again[today()] = 1; S.talk['story-' + id] = 1; save(); hush(); return finish('すらすら よめたね！', 'home'); } S.talk['story-' + id] = 1; save(); hush(); finish('ぜんぶ よめたね！', 'shelf'); };

/* word blending */
screens.words = () => head('ことば') + `<div class="wrap levels"><button class="card" data-a="rhythmgo"><img src="img/1f941.webp" alt=""><small>リズムよみ</small></button><button class="card" data-a="marblego"><img src="img/bidama.svg" alt=""><small>ことば ころころ</small></button><button class="card" data-a="go" data-v="coaster"><img src="img/1f3a2.webp" alt=""><small>コースを つくろう</small></button>${canRecord ? '<button class="card" data-a="manego"><img src="img/1f3a4.webp" alt=""><small>まねっこ</small></button>' : ''}${LEVELS.map((l, i) => { const n = l.words.filter(w => S.words[w[0]]?.ok).length; return `<button class="card" data-a="blend" data-v="${i}" ${levelOpen(i) ? '' : 'disabled'}><img src="${src(l.words[0][1])}" alt="">${l.free ? '' : `<span>レベル ${i + 1}</span>`}<small>${l.name}</small><span class="track"><i style="width:${n / l.words.length * 100}%"></i></span></button>`; }).join('')}<button class="card" data-a="mathgo" data-v="where"><img src="img/ichigo.svg" alt=""><small><span>${markup(GAMES.where[0])}</span></small></button><button class="card" data-a="mathgo" data-v="tenki"><img src="${src(GAMES.tenki[1])}" alt=""><small>${GAMES.tenki[0]}</small></button><button class="card" data-a="mathgo" data-v="koe"><img src="${src(GAMES.koe[1])}" alt=""><small>${GAMES.koe[0]}</small></button></div>`;
/* まねっこ: hear a word or a page, say it, then hear the two one after the other. No right or wrong, and his voice stays in this page's memory: it is never saved or sent. */
const canRecord = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
let mine = null; // the recording under way
const forgetMine = () => { if (arg.url) URL.revokeObjectURL(arg.url); arg.url = null; };
function stopMine(drop) { const m = mine; if (!m) return; if (drop) m.drop = 1; m.off = 1; if (m.mr?.state === 'recording') m.mr.stop(); }
const maneWords = () => weigh(LEVELS.filter((l, i) => levelOpen(i)).flatMap(l => l.words), w => S.mane[w[0]] && { ok: S.mane[w[0]], miss: 0 }).slice(0, 5).map(([w, c]) => ({ t: w, say: w, c }));
act.manego = () => { tap(); go('mane', { list: maneWords(), n: 0 }); act.model(); };
act.manepage = () => { tap(); const a = arg, p = a.s.pages[a.p]; go('mane', { list: [{ t: p.t, say: p.say, key: lineKey(a.s, a.p), p }], n: 0, story: { s: a.s, p: a.p, w: -1, node: a.node, again: a.again } }); act.model(); };
act.maneback = () => { tap(); const b = arg.story; forgetMine(); go(b ? 'story' : 'words', b || {}); };
screens.mane = () => {
  if (!arg.list) { view = 'words'; return screens.words(); }
  const a = arg, x = a.list[a.n], last = a.n === a.list.length - 1, on = a.state === 'rec', busy = a.state === 'ask';
  keys = { ' ': act.mane, Enter: () => a.url && !on && act.manenext(), ArrowUp: act.model, ArrowRight: () => a.url && !on && act.manenext() };
  return `<header><button data-a="maneback" aria-label="もどる">${I('back')}</button><h1>まねっこ</h1></header><div class="wrap game mane">${a.list.length > 1 ? `<span class="dots">${a.list.map((_, i) => `<i class="${i < a.n ? 'star' : i === a.n ? 'on' : ''}"></i>`).join('')}</span>` : ''}
    <div class="maneword${x.p ? ' long' : ''}">${x.p ? `<div class="stage">${scene(x.p, a.story.s.bg)}</div>` : pics(x.c)}<p class="line">${wordsHtml(x.t)}</p></div>
    <div class="pair"><button data-a="model" ${on ? 'disabled' : ''}><img src="img/ichigo.svg" alt=""><span>${I('play')} おてほん</span></button><button data-a="mineplay" ${a.url && !on ? '' : 'disabled'}>${meSvg('wave', 'talk')}<span>${I('play')} きみの こえ</span></button></div>
    <div class="acts"><button class="speaker rec${on ? ' on' : ''}" data-a="mane" ${busy ? 'disabled' : ''} aria-label="${on ? 'とめる' : 'ろくおん'}">${on ? '<b></b>' : I('mic')}</button>${a.url && !on ? `<button class="big sun" data-a="both">${I('again')} くらべる</button><button class="big" data-a="manenext">${last ? `${I('ok')} できた！` : `つぎ ${I('next')}`}</button>` : ''}</div>
    <p class="cue" role="status">${a.oops === 'quiet' ? 'きこえなかったよ。 もういちど！' : a.oops ? '<span lang="en">Grown-ups: the microphone is off. Allow it for this page in the browser, then press the button again.</span>' : on ? 'どうぞ！ おわったら おしてね。' : a.url ? 'ふたつの こえを きいて みよう！' : 'きいてから、 マイクを おして いってみよう！'}</p></div>`;
};
const glow = who => { document.querySelectorAll('.pair button').forEach((b, i) => b.classList.toggle('on', i === who)); };
// Each returns false when something else was pressed meanwhile.
async function sayModel() { const a = arg, x = a.list[a.n]; glow(0); const ok = x.p ? await readLine($('.line'), x.t, x.say, x.key) : await speak(x.say); if (ok && arg === a) glow(-1); return ok && arg === a; }
async function sayMine() { const a = arg; hush(); clearInterval(lit); glow(1); const me = talkId; try { await play(a.url, 25000); } catch {} if (me !== talkId || arg !== a) return false; playing = null; glow(-1); return true; }
act.model = () => { if (!mine) return sayModel(); };
act.mineplay = () => { if (!mine && arg.url) return sayMine(); };
act.both = async () => { const a = arg; if (mine || !a.url) return; if (await sayModel()) { await wait(350); if (arg === a && !mine) await sayMine(); } };
act.manenext = () => { const a = arg; tap(); hush(); forgetMine(); if (++a.n < a.list.length) { a.state = a.oops = null; show(); act.model(); } else if (a.story) { a.n--; act.maneback(); } else finish('まねっこ できたね！', 'words'); };
act.mane = async () => {
  if (mine) return mine.mr ? stopMine() : 0; const a = arg, x = a.list[a.n], m = mine = {}; hush(); clearInterval(lit); a.oops = null; a.state = 'ask'; show();
  let st, tick; const done = () => { clearInterval(tick); st?.getTracks().forEach(t => t.stop()); if (mine === m) mine = null; };
  try {
    st = await navigator.mediaDevices.getUserMedia({ audio: true }); if (m.off || arg !== a) { done(); return; }
    const mr = m.mr = new MediaRecorder(st), bits = [], c = sound(), ear = c.createAnalyser(), from = c.createMediaStreamSource(st), buf = new Float32Array(ear.fftSize = 1024); from.connect(ear);
    let loud = 0, quietAt = 0, floor = .02; const t0 = performance.now(), most = x.p ? Math.min(20000, 6000 + x.say.length * 450) : 6000;
    mr.ondataavailable = e => bits.push(e.data);
    mr.onstop = async () => {
      from.disconnect(); done(); if (m.drop || arg !== a) return; a.state = null;
      if (loud < 3) { a.oops = 'quiet'; return show(); }
      forgetMine(); a.url = URL.createObjectURL(new Blob(bits, { type: mr.mimeType })); S.mane[x.p ? x.key : x.say] = (S.mane[x.p ? x.key : x.say] || 0) + 1; save(); show(); await wait(250);
      if (arg === a && !mine && await sayMine()) { await wait(350); if (arg === a && !mine) sayModel(); }
    };
    mr.start(); a.state = 'rec'; show();
    tick = setInterval(() => { // the ring grows with his voice; two quiet seconds after he has spoken end it, and a slow reader can pause between sounds
      ear.getFloatTimeDomainData(buf); const v = Math.sqrt(buf.reduce((s, y) => s + y * y, 0) / buf.length), now = performance.now(); if (now - t0 < 200) floor = Math.min(.05, Math.max(.012, v * 2.2));
      $('.rec')?.style.setProperty('--v', Math.min(1, v * 7).toFixed(2)); if (v > floor) { loud++; quietAt = now; }
      if (now - t0 > most || loud > 3 && now - quietAt > (x.p ? 2600 : 1700) || !loud && now - t0 > 6000) stopMine();
    }, 60);
  } catch { done(); if (arg === a) { a.state = null; a.oops = 'off'; show(); } }
};
document.addEventListener('visibilitychange', () => { if (document.hidden && mine) { const a = arg; stopMine(true); a.state = null; if (view === 'mane') show(); } });
act.blend = i => { tap(); const l = LEVELS[+i]; go('blend', { l, n: 0, list: weigh(l.words, w => S.words[w[0]]).slice(0, 5), j: 0 }); };
// Unread and often-missed items come first.
const weigh = (a, f) => shuffle(a).sort((x, y) => { const v = k => { const r = f(k); return r ? r.ok - r.miss * 1.5 : -1; }; return v(x) - v(y); });
screens.blend = () => {
  if (!arg.l) { view = 'words'; return screens.words(); }
  const [w, c] = arg.list[arg.n], ts = w.match(/.[ゃゅょャュョァィゥェォ]?/g);
  arg.o ||= shuffle([c, ...shuffle(arg.l.words.filter(x => x[1] !== c)).slice(0, 2).map(x => x[1])]);
  keys = { ' ': () => arg.j < 2 && act.join(), ArrowRight: () => arg.j < 2 && act.join() };
  return head(arg.l.name, 'words') + `<div class="wrap game"><span class="dots">${arg.list.map((_, i) => `<i class="${i < arg.n ? 'star' : i === arg.n ? 'on' : ''}"></i>`).join('')}</span>
    <div class="tiles j${arg.j}">${ts.map(t => `<span>${t}</span>`).join('')}</div>
    ${arg.j < 2 ? `<button class="big" data-a="join">くっつけよう！ ${I('next')}</button>` : `<h2>よんでみよう。 どれかな？</h2><div class="opts">${arg.o.map(x => `<button class="opt" data-a="match" data-v="${x}">${pics(x)}</button>`).join('')}</div>`}</div>`;
};
act.join = () => { tone([[330 + arg.j * 110, 0, .15]]); arg.j++; const t = $('.tiles'); t.className = 'tiles j' + arg.j; if (arg.j === 2) { const a = arg; setTimeout(() => arg === a && show(), 550); } };
act.match = async (v, el) => {
  if (arg.busy) return; const [w, c] = arg.list[arg.n], a = arg;
  if (v !== c) { oops(); el.classList.add('bad'); if (!arg.miss) { arg.miss = 1; mark('words', w, false); } return; }
  a.busy = 1; el.classList.add('good'); yay(); mark('words', w, true); await wait(350); if (arg !== a) return; await speak(w); await wait(350);
  if (arg !== a) return; a.busy = 0; a.o = null; a.j = 0; a.miss = 0; if (++a.n < a.list.length) show(); else finish('ことばが よめたね！', 'words');
};

/* rhythm reading: one tap for each beat, first one by one, then to a beat, then fast. っ ー and ん are beats too. It cannot be failed. */
const morae = w => w.match(/.[ゃゅょャュョァィゥェォ]?/g);
const SPEEDS = [['1f422', 'ゆっくり', 0], ['1f407', 'リズムで', 640], ['1f685', 'はやく！', 360]];
const SCALE5 = [262, 294, 330, 392, 440, 523, 587, 659];
function startRhythm(words, node) {
  const list = weigh(words.filter(w => w[0].length > 1 && morae(w[0]).length <= 7), w => S.beat[w[0]] ? { ok: S.beat[w[0]], miss: 0 } : null).slice(0, 4).sort((a, b) => a[0].length - b[0].length);
  go('rhythm', { node, list, n: 0, r: 0, i: 0, hits: [] });
}
act.rhythmgo = () => { tap(); startRhythm(LEVELS.filter((l, i) => levelOpen(i)).flatMap(l => l.words)); };
screens.rhythm = () => {
  if (!arg.list) { view = 'words'; return screens.words(); }
  const [w, c] = arg.list[arg.n], gap = SPEEDS[arg.r][2]; keys = { ' ': beat, Enter: beat };
  return head('リズムよみ', 'words') + `<div class="wrap game rhythm"><span class="dots">${arg.list.map((_, i) => `<i class="${i < arg.n ? 'star' : i === arg.n ? 'on' : ''}"></i>`).join('')}</span>
    <div class="speeds">${SPEEDS.map(([p, t], i) => `<span class="${i === arg.r ? 'on' : i < arg.r ? 'did' : ''}"><img src="${src(p)}" alt="">${t}</span>`).join('')}</div>
    <div class="beats r${arg.r}">${morae(w).map(t => `<b class="${/[っッ]/.test(t) ? 'rest' : ''}">${t}</b>`).join('')}<i class="ball"></i></div>
    <div class="band"><div class="who">${meSvg('clap')}</div><button class="drum ${gap ? 'pulse' : ''}" style="--b:${gap}ms" data-beat aria-label="たいこ"><img src="img/1f941.webp" alt="" draggable="false"></button><div class="prize">${pics(c)}</div></div>
    <p class="cue">${['たいこを たたいて、 1つずつ よもう！', 'ボールと いっしょに！', 'もっと はやく！'][arg.r]}</p></div>`;
};
const lightBeat = i => {
  const ts = [...document.querySelectorAll('.beats b')], t = ts[i], ball = $('.ball'); if (!t) return;
  ts.forEach((x, j) => { x.classList.toggle('on', j === i); if (j < i) x.classList.add('past'); });
  ball.style.left = t.offsetLeft + t.offsetWidth / 2 + 'px'; ball.style.top = t.offsetTop + 'px'; ball.classList.remove('hopping'); void ball.offsetWidth; ball.classList.add('hopping');
};
const beatSound = i => { const rest = $(`.beats b:nth-child(${i + 1})`)?.classList.contains('rest'); try { Music.fx('thump', sound()); } catch {} if (!rest) tone([[SCALE5[i % 8] * (arg.r === 2 ? 1.26 : 1), 0, .22]]); };
// The first tap starts the ball. After that it hops by itself, and taps close to a hop earn a star.
function beat() {
  if (view !== 'rhythm' || arg.rest || !$('.drum') || $('.pop')) return; const a = arg, n = morae(a.list[a.n][0]).length, gap = SPEEDS[a.r][2], d = $('.drum');
  d.classList.remove('hit'); void d.offsetWidth; d.classList.add('hit'); $('.who').classList.toggle('up');
  if (!gap) { lightBeat(a.i); beatSound(a.i); a.hits[a.i] = 1; star(a.i); if (++a.i >= n) endRound(650); return; }
  const now = performance.now();
  if (!a.t0) {
    a.t0 = now; d.classList.remove('pulse'); lightBeat(0); beatSound(0); a.hits[0] = 1; star(0);
    const hop = i => { a.hop = setTimeout(() => { if (arg !== a || view !== 'rhythm') return; if (i >= n) return endRound(200); lightBeat(i); if (!a.hits[i]) beatSound(i); hop(i + 1); }, Math.max(0, a.t0 + i * gap - performance.now())); };
    return hop(1);
  }
  const x = (now - a.t0) / gap, i = Math.round(x);
  if (i > 0 && i < n && !a.hits[i] && Math.abs(x - i) < .42) { a.hits[i] = 1; star(i); if (x < i) beatSound(i); }
}
const star = i => $(`.beats b:nth-child(${i + 1})`)?.classList.add('star');
async function endRound(ms) {
  const a = arg, [w] = a.list[a.n], n = morae(w).length, good = a.r && a.hits.filter(Boolean).length / n >= .7; a.rest = 1;
  await wait(ms); if (arg !== a) return;
  document.querySelectorAll('.beats b').forEach(b => b.classList.remove('on')); $('.ball').classList.add('gone');
  const cue = t => { $('.cue').textContent = t; };
  if (a.r < 2) { cue(good ? 'ぴったり！' : 'いいね！'); tone([[659, 0], [880, .1, .25]]); await wait(900); if (arg !== a) return; Object.assign(a, { r: a.r + 1, i: 0, hits: [], t0: 0, rest: 0 }); return show(); }
  // All together now: the tiles close up, the word is spoken, and the picture appears.
  $('.beats').classList.add('joined'); $('.prize').classList.add('show'); cue(good ? 'ぴったり！ よめたね！' : 'よめたね！'); yay();
  S.beat[w] = (S.beat[w] || 0) + 1; save(); await wait(500); if (arg !== a) return; await speak(w); await wait(900); if (arg !== a) return;
  if (++a.n >= a.list.length) return finish('リズムで よめたね！', 'words');
  Object.assign(a, { r: 0, i: 0, hits: [], t0: 0, rest: 0 }); show();
}

/* marble run. Each piece is a list of points for the marble, starting at 0,0 and ending at 270,34, plus the bits of track to draw. */
const span = (a, b, f, n = 24) => [...Array(n + 1)].map((_, i) => { const t = i / n; return [a + (b - a) * t, f(t)]; });
const PIECES = {
  saka: ['さか', 'marble', () => { const p = span(0, 270, t => 34 * t * t * (3 - 2 * t)); return [p, [p]]; }],
  nami: ['なみ', 'splash', () => { const p = span(0, 270, t => 34 * t + 17 * Math.sin(t * Math.PI * 4), 40); return [p, [p]]; }],
  loop: ['くるりん', 'whoosh', () => { const a = span(0, 135, t => 34 * t * (2 - t)), b = span(135, 270, () => 34, 6), c = [...Array(33)].map((_, i) => { const q = i / 32 * Math.PI * 2; return [135 + 46 * Math.sin(q), -12 + 46 * Math.cos(q)]; }); return [[...a, ...c, ...b], [a, c, b]]; }],
  dan: ['かいだん', 'clack', () => { const s = [0, 1, 2, 3].map(i => [i * 67.5, i * 11.3]); return [s.flatMap(([x, y]) => span(x, x + 67.5, t => y + 11.3 * t - 60 * t * (1 - t), 10)), [[...s.flatMap(([x, y]) => [[x, y], [x + 67.5, y]]), [270, 34]]]]; }],
  tora: ['トランポリン', 'boing', () => { const a = span(0, 70, t => 12 * t, 8), b = span(70, 125, t => 12 + 38 * t * t, 12), c = span(125, 215, t => 50 - 20 * t - 300 * t * (1 - t), 24), d = span(215, 270, t => 30 + 4 * t, 6); return [[...a, ...b, ...c, ...d], [a, d], '<ellipse cx="125" cy="66" rx="42" ry="9" fill="#33231b"/><ellipse cx="125" cy="63" rx="38" ry="6" fill="#5bb8e8"/>']; }],
};
const DROP = 34, X0 = 140, CW = 270;
const cellAt = i => { const r = Math.floor(i / 3), c = i % 3; return { d: r % 2 ? -1 : 1, x: r % 2 ? X0 + CW * (3 - c) : X0 + CW * c, y: 84 + r * 272 + c * DROP }; };
const turned = (p, { d, x, y }) => p.map(([a, b]) => [x + d * a, y + b]);
// The whole ride: a way in, each piece, a turn at the end of a row, and a hop into the box.
function course(kinds) {
  const pts = [[84, 34, -1], ...span(84, X0, t => 34 + 50 * t * t, 8).map(p => [...p, -1])], ends = [], track = [];
  kinds.forEach((k, i) => {
    const c = cellAt(i), [p, bits, extra = ''] = PIECES[k][2]();
    pts.push(...turned(p, c).map(q => [...q, i])); track[i] = { bits: bits.map(b => turned(b, c)), extra: extra && `<g transform="translate(${c.x} ${c.y}) scale(${c.d} 1)">${extra}</g>`, c };
    if (i % 3 === 2 && i < kinds.length - 1) { const e = pts.at(-1), n = cellAt(i + 1), bend = [...Array(21)].map((_, j) => { const q = j / 20 * Math.PI; return [e[0] + 80 * Math.sin(q), e[1] + (n.y - e[1]) * (1 - Math.cos(q)) / 2]; }); pts.push(...bend.map(q => [...q, i])); ends.push(bend); }
  });
  const e = pts.at(-1), d = cellAt(kinds.length - 1).d;
  pts.push(...span(0, 78, t => 46 * t * t - 60 * t * (1 - t), 14).map(([x, y]) => [e[0] + d * x, e[1] + y, kinds.length]));
  return { pts, track, ends, box: [e[0] + d * 78, e[1] + 46], h: Math.max(...kinds.map((_, i) => cellAt(i).y)) + 156 };
}
const rail = (p, ghost) => { const d = 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${(y + 17).toFixed(1)}`).join('L'); return ghost ? `<path d="${d}" class="ghost"/>` : `<path d="${d}" stroke="#7a4a1e" stroke-width="15"/><path d="${d}" stroke="#e0a558" stroke-width="10"/><path d="${d}" stroke="#ffe0a8" stroke-width="3" transform="translate(0 -3)"/>`; };
const block = (c, inside, a, cls = '') => `<g transform="translate(${c.x + c.d * CW / 2} ${c.y + 60})"><g class="blk ${cls}" ${a}>${inside}</g></g>`;
const cubeFace = (t, color) => `<path d="M-40 10L-30 0H50L40 10Z" fill="#fff3d6"/><path d="M40 10L50 0V72L40 82Z" fill="#a8713a"/><rect x="-40" y="10" width="80" height="72" rx="6" fill="${color}"/><text y="${46 + (t.length > 1 ? 13 : 17)}" font-size="${t.length > 1 ? 38 : 50}" text-anchor="middle">${t}</text>`;
const WOOD = ['#ffd257', '#ff9d8a', '#8fd694', '#7cc0f0', '#c9a2ee', '#ffb066'];
const board = (k, ghostAt, blocks, prize) => `<svg class="mrun" viewBox="0 0 1110 ${k.h}" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${rail([[70, 30], [84, 34]])}${rail(span(84, X0, t => 34 + 50 * t * t, 8))}${k.ends.map(e => rail(e)).join('')}${k.track.map((t, i) => t.bits.map(b => rail(b, ghostAt(i))).join('')).join('')}</g>${k.track.map((t, i) => ghostAt(i) ? '' : t.extra).join('')}${blocks}
  <g transform="translate(${k.box.join(' ')})"><image class="gift" href="img/1f381.webp" x="-52" y="-34" width="104" height="104"/><g class="won">${prize}</g></g><g class="mb" transform="translate(84 34)"><circle r="17" fill="url(#mbg)"/><path d="M-9 -3Q0 -13 9 -2Q0 5 -9 -3Z" fill="#fff8"/></g><defs><radialGradient id="mbg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#8fe0ff"/><stop offset=".75" stop-color="#1b78d6"/><stop offset="1" stop-color="#0c3a78"/></radialGradient></defs></svg>`;
const fx = n => { try { Music.fx(n, sound()); } catch {} };
// Rolls the marble: faster downhill, slower uphill. stopAt is the first piece that is not right, where it falls off.
function roll(k, stopAt, onPiece) {
  const a = arg, el = $('.mb'), at = k.pts, len = [0]; for (let i = 1; i < at.length; i++) len[i] = len[i - 1] + Math.hypot(at[i][0] - at[i - 1][0], at[i][1] - at[i - 1][1]);
  return new Promise(done => {
    let s = 0, v = 260, i = 0, seen = -1, last = 0, fall = null, turn = 0;
    const frame = now => {
      if (arg !== a || !el.isConnected) return done(false);
      const dt = Math.min(.04, last ? (now - last) / 1000 : .016); last = now;
      if (fall) { fall.v += 1500 * dt; fall.y += fall.v * dt; fall.x += fall.d * 60 * dt; el.setAttribute('transform', `translate(${fall.x} ${fall.y}) rotate(${turn += 9})`); return fall.y > k.h + 40 ? done(false) : requestAnimationFrame(frame); }
      const [p, q] = [at[i], at[i + 1]], slope = (q[1] - p[1]) / (len[i + 1] - len[i] || 1); v = Math.max(230, Math.min(620, v + (1100 * slope - .35 * v + 90) * dt)); s += v * dt;
      while (i < at.length - 2 && s >= len[i + 1]) i++;
      const f = Math.min(1, (s - len[i]) / (len[i + 1] - len[i] || 1)), x = at[i][0] + (at[i + 1][0] - at[i][0]) * f, y = at[i][1] + (at[i + 1][1] - at[i][1]) * f, cell = at[i + 1][2];
      el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn += v * dt * 2.5})`);
      if (cell !== seen) { seen = cell; if (cell === stopAt) fall = { x, y, v: 0, d: cellAt(cell).d }; else if (cell < k.track.length) onPiece(cell); }
      if (s >= len.at(-1)) { el.style.opacity = 0; return done(true); }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}
const prizeUp = () => { $('.gift').classList.add('open'); $('.won').classList.add('show'); fx('bell'); };

/* spell a word on the marble run: the pieces hold up the track, so the right ones carry the marble all the way */
function startMarble(words, node) {
  const list = weigh(words.filter(w => { const n = morae(w[0]).length; return !/ /.test(w[0]) && n > 1 && n < 7; }), w => S.rolled[w[0]] ? { ok: S.rolled[w[0]], miss: 0 } : null).slice(0, 3).sort((a, b) => morae(a[0]).length - morae(b[0]).length);
  go('marble', { node, list, n: 0 });
}
act.marblego = () => { tap(); startMarble(LEVELS.filter((l, i) => levelOpen(i)).flatMap(l => l.words)); };
screens.marble = () => {
  if (!arg.list) { view = 'words'; return screens.words(); }
  const [w, c] = arg.list[arg.n], ts = morae(w), a = arg;
  if (!a.k) { a.kinds = ts.map((_, i) => i && Math.random() < .3 ? 'saka' : pick(Object.keys(PIECES))); a.k = course(a.kinds); a.put = ts.map(() => null);
    const more = Object.keys(S.rolled).length < 5 ? [] : [pick([...'あかさたなまやいきしちにみ'].filter(x => !ts.includes(x)))]; do a.tray = shuffle([...ts, ...more]); while (ts.length > 1 && a.tray.slice(0, ts.length).join() === ts.join()); }
  const full = a.put.every(v => v !== null); keys = { ' ': () => full ? act.mroll() : speak(w), Enter: () => full && act.mroll() };
  return head('ことば ころころ', 'words') + `<div class="wrap wide game mgame"><span class="dots">${a.list.map((_, i) => `<i class="${i < a.n ? 'star' : i === a.n ? 'on' : ''}"></i>`).join('')}</span>
    ${board(a.k, i => a.put[i] === null, a.put.map((v, i) => { const q = cellAt(i); return v === null ? block(q, '<rect x="-40" y="10" width="80" height="72" rx="8" class="hole"/>', '') : block(q, cubeFace(a.tray[v], WOOD[i]), `data-a="mback" data-v="${i}"`, `${a.just === i ? 'drop' : ''} b${i}`); }).join(''), c[0] === '#' ? `<text y="24" font-size="64" text-anchor="middle">${c.slice(1)}</text>` : `<image href="${src(c.split('*')[0])}" x="-62" y="-60" width="124" height="124"/>`)}
    <div class="tray" data-word="${w}"><button class="hint" data-a="sound" data-v="${w}" aria-label="きく">${pics(c)}${I('play')}</button><div class="bits">${a.tray.map((t, i) => `<button data-a="mput" data-v="${i}" ${a.put.includes(i) ? 'disabled' : ''}>${t}</button>`).join('')}</div><button class="big sun" data-a="mroll" ${full ? '' : 'disabled'}>ころがそう！</button></div></div>`;
};
act.mput = v => { const a = arg, i = a.put.indexOf(null); if (a.busy || i < 0 || a.put.includes(+v)) return; a.put[i] = +v; a.just = i; fx('pop'); show(); };
act.mback = v => { const a = arg; if (a.busy) return; a.put[+v] = null; a.just = -1; tap(); show(); };
act.mroll = async () => {
  const a = arg; if (a.busy || !a.put || a.put.includes(null)) return; a.busy = 1; a.just = -1; keys = null;
  const [w] = a.list[a.n], ts = morae(w), bad = ts.findIndex((t, i) => a.tray[a.put[i]] !== t); fx('marble');
  const ok = await roll(a.k, bad, i => { const b = $('.b' + i); b?.classList.add('lit'); tone([[SCALE5[i], 0, .3]]); if (a.kinds[i] !== 'saka') fx(PIECES[a.kinds[i]][1]); }); if (arg !== a) return;
  if (!ok) { $('.b' + bad)?.classList.add('tip'); fx('wobble'); await wait(700); if (arg !== a) return; a.put = a.put.map((v, i) => i >= bad ? null : v); a.busy = 0; return show(); }
  prizeUp(); yay(); S.rolled[w] = (S.rolled[w] || 0) + 1; save(); await wait(350); if (arg !== a) return; await speak(w); await wait(800); if (arg !== a) return;
  if (++a.n >= a.list.length) return finish('ころころ できたね！', 'words'); a.k = null; a.busy = 0; show();
};

/* build your own marble run: tap a piece to change it */
screens.coaster = () => {
  const a = arg, all = Object.keys(PIECES); if (!S.track || S.track.length !== 6 || S.track.some(k => !PIECES[k])) S.track = ['saka', 'loop', 'dan', 'tora', 'nami', 'saka'];
  a.k = course(S.track); a.prize ||= pick(['ichigo', 'one', '1f427', '1f99c', '1f369', '1f680', '1f34c']); keys = { ' ': () => act.croll(), Enter: () => act.croll() };
  return head('コースを つくろう', 'words') + `<div class="wrap wide game mgame">${board(a.k, () => false, S.track.map((k, i) => block(cellAt(i), `<rect x="-66" y="16" width="132" height="58" rx="14" fill="${WOOD[all.indexOf(k)]}"/><text y="54" font-size="${PIECES[k][0].length > 5 ? 21 : 28}" text-anchor="middle">${PIECES[k][0]}</text>`, `data-a="cswap" data-v="${i}"`, `${a.just === i ? 'drop' : ''} b${i}`)).join(''), `<image href="${src(a.prize)}" x="-62" y="-60" width="124" height="124"/>`)}
    <div class="tray"><p class="cue">なまえを おすと、 かわるよ！</p><button class="big sun" data-a="croll">ころがそう！</button></div></div>`;
};
act.cswap = v => { const a = arg, all = Object.keys(PIECES); if (a.busy) return; const k = all[(all.indexOf(S.track[+v]) + 1) % all.length]; S.track[+v] = k; save(); a.just = +v; fx(PIECES[k][1]); show(); speak(PIECES[k][0]); };
act.croll = async () => {
  const a = arg; if (a.busy) return; a.busy = 1; a.just = -1; fx('marble');
  const ok = await roll(a.k, -2, i => { $('.b' + i)?.classList.add('lit'); fx(PIECES[S.track[i]][1]); }); if (arg !== a || !ok) return;
  prizeUp(); yay(); await wait(2200); if (arg !== a) return; a.busy = 0; a.prize = null; show();
};

/* map of Japan */
const FULL = [100, -4, 342, 398];
const regionBox = r => { const b = [...document.querySelectorAll(`.jp .top .g${r}`)].map(x => x.getBBox()), x = Math.min(...b.map(q => q.x)), y = Math.min(...b.map(q => q.y)), w = Math.max(...b.map(q => q.x + q.width), r === 7 ? 248 : 0) - x, h = Math.max(...b.map(q => q.y + q.height)) - y, p = Math.max(w, h) * .07; return [x - p, y - p, w + 2 * p, h + 2 * p]; };
const prefById = id => PREF.find(p => p[0] === id);
// o: r = region shown, on = prefecture to light up, among = the ones that can be answered, names = write them on the map
const japan = o => `<svg class="jp${o.r == null ? '' : ' near'}" viewBox="${(arg.vb || FULL).join(' ')}" role="img" aria-label="にほんちず"><rect x="177" y="341" width="70" height="50" rx="5" class="inset"/><g class="under">${PREF.map(p => `<path d="${p[10]}"/>`).join('')}</g><g class="top">${PREF.map(p => `<path d="${p[10]}" class="g${p[3]} ${S.seen[p[0]] ? 'seen' : ''} ${o.r != null && o.r !== p[3] ? 'far' : ''} ${o.on === p[0] ? 'on' : ''} ${o.among ? o.among.includes(p[0]) ? 'cand' : 'dim' : ''}" style="--c:${REGIONS[p[3]][1]}" data-a="${o.act}" data-v="${p[0]}"/>`).join('')}</g><g class="names"></g></svg>`;
// Writes the names once the zoom has settled, sized to the view.
function mapNames(o) {
  const g = $('.jp .names'); if (!g) return; const vb = arg.vb || FULL, u = vb[3] / 100;
  if (o.r == null) { g.innerHTML = o.quiet ? '' : [[372, 62], [345, 170], [326, 262], [273, 226], [240, 285], [168, 270], [192, 319], [135, 346]].map(([x, y], i) => `<text x="${x}" y="${y}" font-size="11.5">${REGIONS[i][0].split('と ')[0]}</text>`).join(''); return; }
  const list = PREF.filter(p => p[3] === o.r), wide = $('.jp').clientWidth / $('.jp').clientHeight * vb[3], size = Math.max(vb[3], vb[2] / wide * vb[3]) / 100;
  g.innerHTML = list.map(p => { const s = Math.min(9 * size, p[9] * 1.25), f = Math.min(4.4 * size, Math.max(3 * size, p[9] * .55)), show = S.seen[p[0]] && !o.quiet; return (show ? `<image data-a="mapgo" data-v="${p[0]}" href="${src(p[4])}" x="${p[7] - s / 2}" y="${p[8] - s * .85}" width="${s}" height="${s}"/>` : '') + (o.quiet ? '' : `<text data-a="mapgo" data-v="${p[0]}" x="${p[7]}" y="${p[8] + (show ? s * .15 + f : f * .35)}" font-size="${f}">${p[1]}</text>`); }).join('');
}
function zoomTo(o) {
  const a = arg, svg = $('.jp'); if (!svg) return; const from = a.vb || FULL, to = o.r == null ? FULL : regionBox(o.r), t0 = performance.now(), ms = calm.matches || from.every((v, i) => Math.abs(v - to[i]) < .5) ? 0 : 650;
  const f = now => { if (arg !== a || !svg.isConnected) return; const t = ms ? Math.min(1, (now - t0) / ms) : 1, e = t * t * (3 - 2 * t); a.vb = from.map((v, i) => v + (to[i] - v) * e); svg.setAttribute('viewBox', a.vb.map(v => v.toFixed(2)).join(' ')); if (t < 1) requestAnimationFrame(f); else mapNames(o); };
  requestAnimationFrame(f);
}
screens.map = () => {
  const p = arg.p && prefById(arg.p), n = Object.keys(S.seen).length, o = { r: arg.r, on: arg.p, act: 'mapgo' }; requestAnimationFrame(() => zoomTo(o));
  keys = { Escape: () => act.mapout() };
  return head('にほんちず') + `<div class="wrap wide atlas">${japan(o)}<div class="mside">${p ? `<div class="pcard" style="--c:${REGIONS[p[3]][1]}"><img src="${src(p[4])}" alt=""><h2>${p[1]}</h2><span class="kj">${p[2]}</span><p>${p[5]}</p><button class="big sun" data-a="mapsay" aria-label="きく">${I('play')}</button></div>` : `<div class="guide">${meSvg('wave')}<p class="bub">${arg.r == null ? 'どこに いく？' : REGIONS[arg.r][0] + '^は ここ！'.replace('^は', '<span class="wa">は</span>')}</p></div>`}
    <div class="count"><b>${n}</b> / 47<span class="track"><i style="width:${n / 47 * 100}%"></i></span></div>
    <div class="acts">${arg.r == null ? '' : `<button class="big" data-a="mapout">${I('back')} ぜんぶ みる</button>`}<button class="big sun" data-a="mapquiz">${I('star')} クイズ</button></div></div></div>`;
};
act.mapgo = async id => {
  const p = prefById(id), a = arg; if (a.r !== p[3]) { a.r = p[3]; a.p = null; fx('whoosh'); show(); return speak(REGIONS[p[3]][0].replace('きゅうしゅうと おきなわ', '九州と、沖縄')); }
  a.p = id; const first = !S.seen[id]; S.seen[id] = 1; const all = first && Object.keys(S.seen).length === 47; save(); fx(first ? 'twinkle' : 'pop'); show(); await act.mapsay(); if (all && arg === a && view === 'map') cheer('にほん いっしゅう！', show);
};
act.mapsay = async () => { const a = arg, id = a.p, p = prefById(id); await speak(p[2]); await wait(200); if (arg === a && a.p === id && view === 'map') await speak(plain2(p[5])); };
act.mapout = () => { if (arg.r == null) return; arg.r = arg.p = null; tap(); show(); };
// Quiz: read the name of the prefecture that lights up, or find the one named. It starts with places he has visited and the best-known ones.
const KNOWN = ['tokyo', 'hokkaido', 'okinawa', 'osaka', 'kyoto', 'aomori', 'chiba', 'kanagawa', 'fukuoka', 'nagano'];
function startMapQuiz(node) {
  const pool = PREF.filter(p => S.seen[p[0]] || KNOWN.includes(p[0]) || S.pref[p[0]]?.ok);
  go('mapquiz', { node, n: 0, list: weigh(pool, p => S.pref[p[0]]).slice(0, 5) }); act.mapask();
}
act.mapquiz = () => { tap(); startMapQuiz(); };
screens.mapquiz = () => {
  if (!arg.list) { view = 'map'; return screens.map(); }
  const a = arg, p = a.list[a.n], near = PREF.filter(q => q[3] === p[3] && q !== p), find = a.n % 2 && near.length > 1;
  a.o ||= shuffle([p, ...shuffle(near.length > 1 ? near : PREF.filter(q => q[3] === 1)).slice(0, 2)]);
  const o = find ? { r: p[3], among: a.o.map(q => q[0]), act: 'mappick', quiet: 1 } : { r: p[3], on: p[0], act: 'none', quiet: 1 };
  if (a.busy) o.on = p[0]; requestAnimationFrame(() => zoomTo(o)); keys = { ' ': act.mapask };
  return head('ちず クイズ', 'map') + `<div class="wrap wide atlas quiz">${japan(o)}<div class="mside"><span class="dots">${a.list.map((_, i) => `<i class="${i < a.n ? 'star' : i === a.n ? 'on' : ''}"></i>`).join('')}</span><p class="bub">${find ? `${p[1]}<span class="wa">は</span> どこ？` : 'ここ<span class="wa">は</span> どこ？'}</p>${find ? `<button class="big sun" data-a="mapask" aria-label="きく">${I('play')}</button><p class="cue">ちずを おしてね！</p>` : `<div class="opts">${a.o.map(q => `<button class="opt kn ${a.busy && q === p ? 'good' : ''}" data-a="mappick" data-v="${q[0]}">${q[1]}</button>`).join('')}</div>`}</div></div>`;
};
act.mapask = () => { const a = arg; if (!a.list) return; const p = a.list[a.n], near = PREF.filter(q => q[3] === p[3]).length > 2; speak(a.n % 2 && near ? p[2] + 'は、どこ？' : 'ここは、どこ？'); };
act.mappick = async (id, el) => {
  const a = arg, p = a.list[a.n]; if (a.busy || (el.closest('.jp') && !el.classList.contains('cand'))) return;
  if (id !== p[0]) { oops(); el.classList.add('bad'); if (!a.miss) { a.miss = 1; mark('pref', p[0], false); } return; }
  a.busy = 1; el.classList.add(el.closest('.jp') ? 'on' : 'good'); yay(); S.seen[p[0]] = 1; mark('pref', p[0], true); await wait(300); if (arg !== a) return;
  const g = $('.jp .names'), s = Math.max(9, p[9] * 1.8); g.innerHTML = `<image class="popin" href="${src(p[4])}" x="${p[7] - s / 2}" y="${p[8] - s / 2}" width="${s}" height="${s}"/>`;
  await speak(p[2]); await wait(700); if (arg !== a) return; a.busy = a.miss = 0; a.o = null; if (++a.n < a.list.length) { show(); act.mapask(); } else finish('ちずが よめたね！', 'map');
};

/* drawing: read a word and draw it, trace a letter, or draw anything. Finished pictures hang in the museum, in this browser only. */
const PAINTS = [['あか', '#e23b2a'], ['オレンジ', '#ff8a1f'], ['きいろ', '#ffd21f'], ['みどり', '#3aa84f'], ['みずいろ', '#5cc3f0'], ['あお', '#2458d3'], ['むらさき', '#8b46c9'], ['ピンク', '#ff86b6'], ['ちゃいろ', '#8a5230'], ['くろ', '#2a2220'], ['しろ', '#ffffff'], ['にじいろ', 'rainbow']];
const PENS = [8, 20, 44], ARTKEY = KEY + '-art', WALL = 40, CWID = 960, CHGT = 600;
const artAll = () => { try { return JSON.parse(localStorage.getItem(ARTKEY) || '[]'); } catch { return []; } };
const artSave = l => { try { localStorage.setItem(ARTKEY, JSON.stringify(l)); return true; } catch { return false; } };
const pen = { color: 0, size: 1, easy: false };
const artWord = () => pick(LEVELS.filter((l, i) => levelOpen(i) && i !== 10).flatMap(l => l.words).filter(w => !/[#*]/.test(w[1]) && w[0].length < 8));
function drawStroke(g, s) {
  if (s.clear) { g.fillStyle = '#fff'; g.fillRect(0, 0, CWID, CHGT); return; }
  g.lineCap = g.lineJoin = 'round'; g.lineWidth = s.w; const p = s.p, one = p.length === 1;
  if (s.c === 'rainbow') { for (let i = one ? 0 : 1; i < p.length; i++) { const a = p[Math.max(0, i - 1)]; g.strokeStyle = `hsl(${i * 7 % 360} 90% 58%)`; g.beginPath(); g.moveTo(...a); g.lineTo(p[i][0] + (one ? .1 : 0), p[i][1]); g.stroke(); } return; }
  g.strokeStyle = s.c; g.beginPath(); g.moveTo(...p[0]); if (one) g.lineTo(p[0][0] + .1, p[0][1]); for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(...p[i], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); if (!one) g.lineTo(...p.at(-1)); g.stroke();
}
// Lines are see-through paper on screen, so a letter to trace shows underneath; white paper is added when the picture is hung.
function repaint() { const c = $('.paper canvas'); if (!c) return; const g = c.getContext('2d'); g.clearRect(0, 0, CWID, CHGT); const from = arg.lines.findLastIndex(s => s.clear) + 1; arg.lines.slice(from).forEach(s => drawStroke(g, s)); }
function wirePaper() {
  const c = $('.paper canvas'), a = arg; if (!c) return; let s = null, stuck = false, moved = 0; repaint();
  const at = e => { const r = c.getBoundingClientRect(); return [+((e.clientX - r.left) / r.width * CWID).toFixed(1), +((e.clientY - r.top) / r.height * CHGT).toFixed(1)]; };
  const start = e => { s = { c: PAINTS[pen.color][1], w: PENS[pen.size], p: [at(e)] }; a.lines.push(s); moved = 0; repaint(); buttons(); };
  const stop = () => { s = null; stuck = false; c.classList.remove('stuck'); };
  const buttons = () => { const n = a.lines.length > 0; document.querySelectorAll('[data-a=undo],[data-a=wipe],[data-a=hang]').forEach(b => b.disabled = !n); };
  c.onpointerdown = e => { if (e.button > 0) return; e.preventDefault(); if (stuck) return stop(); c.setPointerCapture(e.pointerId); start(e); };
  c.onpointermove = e => { if (!s) return; for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = at(q), l = s.p.at(-1), d = Math.hypot(p[0] - l[0], p[1] - l[1]); if (d > 2) { s.p.push(p); moved += d; } } repaint(); };
  c.onpointerup = () => { if (s && pen.easy && moved < 14 && !stuck) { stuck = true; c.classList.add('stuck'); } else stop(); };
  c.onpointercancel = stop; c.onpointerleave = () => { if (stuck) stop(); }; buttons();
}
screens.art = () => {
  const a = arg; a.lines ||= []; a.mode ||= 'word'; if (!a.w) { a.w = artWord(); a.l = pick([...ASKABLE]); } keys = { z: () => act.undo() }; requestAnimationFrame(wirePaper);
  const ask = { word: `<b>${a.w[0]}</b><span>を かこう！</span>`, kana: `<b>${a.l}</b><span>を なぞろう！</span>`, free: '<span>すきな ものを かこう！</span>' }[a.mode];
  return head('おえかき') + `<div class="wrap wide studio"><div class="ask"><div class="modes">${[['word', 'ことば'], ['kana', 'もじ'], ['free', 'じゆう']].map(([m, t]) => `<button data-a="artmode" data-v="${m}" class="${a.mode === m ? 'on' : ''}">${t}</button>`).join('')}</div><p class="bub">${ask}</p>${a.mode === 'free' ? '' : `<button class="big sun" data-a="artsay" aria-label="きく">${I('play')}</button><button class="big" data-a="artnext">ほかの</button>`}<button class="big" data-a="go" data-v="museum"><img src="img/1f5bc.webp" alt=""> びじゅつかん</button></div>
    <div class="desk"><div class="paints">${PAINTS.map(([n, c], i) => `<button data-a="paint" data-v="${i}" class="${pen.color === i ? 'on' : ''}" style="--c:${c === 'rainbow' ? 'conic-gradient(#f44,#fc3,#4c5,#3bf,#a5f,#f44)' : c}" aria-label="${n}"></button>`).join('')}</div>
    <div class="paper">${a.mode === 'kana' ? `<i>${a.l}</i>` : ''}<canvas width="${CWID}" height="${CHGT}" aria-label="かみ"></canvas><span class="pname">${PAINTS[pen.color][0]}</span></div>
    <div class="tools">${PENS.map((w, i) => `<button data-a="pensize" data-v="${i}" class="${pen.size === i ? 'on' : ''}" aria-label="${['ほそい', 'ふつう', 'ふとい'][i]}"><i style="width:${w * .8 + 4}px;height:${w * .8 + 4}px"></i></button>`).join('')}<button data-a="easy" class="txt ${pen.easy ? 'on' : ''}" aria-pressed="${pen.easy}">らくらく<br>ペン</button><button data-a="undo" class="txt">もどす</button><button data-a="wipe" class="txt">ぜんぶ<br>けす</button><button data-a="hang" class="txt done">できた！</button></div></div></div>`;
};
act.artmode = m => { tap(); arg.mode = m; show(); }; act.artnext = () => { tap(); arg.w = artWord(); arg.l = pick([...ASKABLE]); show(); act.artsay(); };
act.artsay = () => speak(arg.mode === 'kana' ? arg.l : arg.w[0]);
act.paint = i => { pen.color = +i; fx('pop'); document.querySelectorAll('.paints button').forEach((b, j) => b.classList.toggle('on', j === +i)); $('.pname').textContent = PAINTS[i][0]; speak(PAINTS[i][0]); };
act.pensize = i => { pen.size = +i; tap(); document.querySelectorAll('[data-a=pensize]').forEach((b, j) => b.classList.toggle('on', j === +i)); };
act.easy = (v, b) => { pen.easy = !pen.easy; tap(); b.classList.toggle('on', pen.easy); b.setAttribute('aria-pressed', pen.easy); };
act.undo = () => { if (!arg.lines?.length) return; arg.lines.pop(); tap(); wirePaper(); };
act.wipe = () => { if (arg.lines.length && !arg.lines.at(-1).clear) { arg.lines.push({ clear: 1 }); fx('whoosh'); repaint(); } };
act.hang = () => {
  const a = arg, l = artAll(); if (!a.lines.length || a.lines.at(-1).clear) return;
  const name = a.mode === 'word' ? a.w[0] : a.mode === 'kana' ? a.l : 'じゆう', full = document.createElement('canvas'), g = full.getContext('2d'); full.width = CWID / 2; full.height = CHGT / 2; g.fillStyle = '#fff'; g.fillRect(0, 0, 480, 300); g.drawImage($('.paper canvas'), 0, 0, 480, 300);
  const d = full.toDataURL('image/webp', .85); if (l.length >= WALL || !artSave([{ id: Date.now(), t: name, d }, ...l])) return go('museum', { full: 1, back: a });
  S.drawn[name] = (S.drawn[name] || 0) + 1; save(); go('hung', { t: name, d, w: a.mode === 'word' ? a.w : null });
  if (badgeWaiting()) return cheer('できた！', show);
  fanfare(); wait(900).then(async () => { if (view === 'hung' && (name === 'じゆう' || await speak(name)) && view === 'hung') speak('すごい！げいじゅつかだね！'); });
};
const framed = (x, attr = '') => `<figure class="framed" ${attr}><img src="${x.d}" alt="${x.t}"><figcaption>${x.t}</figcaption></figure>`;
screens.hung = () => {
  if (!arg.d) { view = 'art'; return screens.art(); }
  keys = { ' ': () => go('art'), Enter: () => go('art') };
  return head('できた！', 'art') + `<div class="wrap wide hung">${framed(arg)}<div class="mside"><p class="bub">すごい！<br>げいじゅつか だね！</p><div class="guide">${meSvg('clap')}</div><div class="acts"><button class="big sun" data-a="go" data-v="art">もう 1まい</button><button class="big" data-a="go" data-v="museum">びじゅつかん</button></div></div></div>`;
};
screens.museum = () => {
  const l = artAll(), big = arg.id && l.find(x => x.id === arg.id);
  if (big) { keys = { Escape: () => act.artback() }; return head(big.t, 'museum') + `<div class="wrap wide hung">${framed(big)}<div class="mside"><button class="big sun" data-a="sound" data-v="${big.t}" aria-label="きく">${I('play')}</button><button class="big" data-a="artback">もどる</button><button class="ctl ${arg.sure ? 'rec' : 'alt'}" data-a="artbin">${arg.sure ? 'ほんとうに？' : 'はずす'}</button></div></div>`; }
  return head('びじゅつかん', 'art') + `<div class="wrap wide museum">${arg.full ? `<p class="bub">いっぱい！ 1まい はずしてね。</p>${arg.back?.lines ? '<button class="big sun" data-a="artresume">えに もどる</button>' : ''}` : ''}${l.length ? `<div class="wall">${l.map(x => framed(x, `data-a="artsee" data-v="${x.id}"`)).join('')}</div>` : `<div class="guide">${meSvg('wave')}<p class="bub">えを かこう！</p></div><button class="big sun" data-a="go" data-v="art">おえかき</button>`}</div>`;
};
act.artsee = id => { tap(); arg.id = +id; arg.sure = 0; show(); }; act.artback = () => { arg.id = null; tap(); show(); };
act.artbin = () => { if (!arg.sure) { arg.sure = 1; return show(); } artSave(artAll().filter(x => x.id !== arg.id)); arg.id = null; arg.sure = 0; tap(); show(); };
act.artresume = () => go('art', arg.back);
// The easel in the color land shows his newest picture.
const easel = () => { const x = artAll()[0]; return `<button class="easel" data-a="go" data-v="${x ? 'museum' : 'art'}" aria-label="おえかき">${x ? `<img src="${x.d}" alt="${x.t}">` : '<img class="none" src="img/1f3a8.webp" alt="">'}</button>`; };

/* kana */
// The whole chart lies sideways: one column for each family of sounds, each with its own color. が is the color of か, because they are the same letters with dots.
const FAMILY = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 5, 5];
const famOf = h => FAMILY[ROWS.findIndex(r => r.includes(h))];
const kanaSpell = (w, c) => w.split(' ').map(p => `<span class="spell">${[...p].map(x => `<b class="${x === c ? 'hit' : ''}">${x}</b>`).join('')}</span>`).join('');
const kanaCard = (h, k) => {
  if (!h) return `<p class="hint">${I('play')} もじを おしてね！</p>`;
  const c = k ? toKata(h) : h, [w, p] = KANA_WORDS[c];
  return `<button class="big-k" data-a="sound" data-v="${h}">${c}${k ? `<small>${h}</small>` : ''}</button>` + (w ? `<button class="kword" data-a="sound" data-v="${w}">${pics(p)}<span>${kanaSpell(w, c)}</span></button>` : '<p class="hint">めったに つかわない もじだよ</p>');
};
const chart = k => {
  const all = ROWS.join('').replace(/ /g, ''), step = d => () => act.letter(all[(all.indexOf(arg.c) + d + all.length) % all.length]);
  arg.k = k; keys = { ArrowRight: step(1), ArrowLeft: () => arg.c ? step(-1)() : act.letter(all[0]), ' ': () => act.letter(arg.c || all[0]) };
  return head(k ? 'カタカナ' : 'ひらがな') + `<div class="wrap wide"><div class="kana-top"><div class="kana-card f${arg.c ? famOf(arg.c) : 'x'}" aria-live="polite">${kanaCard(arg.c, k)}</div><button class="big" data-a="kana" data-v="${k}">${I('star')} おとあて クイズ</button></div>
    <div class="scroller"><div class="chart">${ROWS.map((r, i) => `<div class="fam f${FAMILY[i]}${i === 10 ? ' gap' : ''}">${[...r].map(h => h === ' ' ? '<span></span>' : `<button data-a="letter" data-v="${h}" class="${S.kana[k ? toKata(h) : h]?.ok ? 'ok' : ''}${arg.c === h ? ' on' : ''}">${k ? toKata(h) + `<small>${h}</small>` : h}</button>`).join('')}</div>`).join('')}</div></div></div>`;
};
act.letter = async h => {
  const a = arg, turn = a.turn = (a.turn || 0) + 1, card = $('.kana-card'); a.c = h; if (!card) return;
  card.className = 'kana-card f' + famOf(h); card.innerHTML = kanaCard(h, a.k);
  document.querySelectorAll('.chart button').forEach(b => { b.classList.toggle('on', b.dataset.v === h); if (b.dataset.v === h) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
  await speak(h); await wait(250); const w = KANA_WORDS[a.k ? toKata(h) : h][0];
  if (w && arg === a && a.turn === turn) await speak(w);
};
screens.hira = () => chart(0); screens.kata = () => chart(1);
act.sound = v => speak(v);
const ASKABLE = ROWS.join('').replace(/[ をぢづ]/g, '');
act.kana = k => { tap(); k = +k; const f = c => k ? toKata(c) : c; go('kanaquiz', { k, n: 0, list: weigh([...ASKABLE], c => S.kana[f(c)]).slice(0, 5) }); setTimeout(act.askkana, 250); };
screens.kanaquiz = () => {
  if (!arg.list) { view = 'hira'; return screens.hira(); }
  const f = c => arg.k ? toKata(c) : c, a = f(arg.list[arg.n]);
  if (!arg.o) { const near = ALIKE[arg.k ? 'k' : 'h'].filter(g => g.includes(a)).join('').replaceAll(a, ''); arg.o = shuffle([a, ...[...new Set([...shuffle([...near]), ...shuffle([...ASKABLE]).map(f).filter(c => c !== a)])].slice(0, 2)]); }
  keys = { ' ': act.askkana };
  return head('どの もじ？', arg.k ? 'kata' : 'hira') + `<div class="wrap game"><span class="dots">${arg.list.map((_, i) => `<i class="${i < arg.n ? 'star' : i === arg.n ? 'on' : ''}"></i>`).join('')}</span>
    <button class="speaker" data-a="askkana" aria-label="きく">${I('play')}</button>${arg.k ? `<h2 style="font-size:44px">${arg.list[arg.n]}</h2>` : ''}<div class="opts">${arg.o.map(c => `<button class="opt k" data-a="kanapick" data-v="${c}">${c}</button>`).join('')}</div></div>`;
};
act.askkana = () => arg.list && speak(arg.list[arg.n]);
act.kanapick = async (v, el) => {
  if (arg.busy) return; const c = arg.k ? toKata(arg.list[arg.n]) : arg.list[arg.n], a = arg;
  if (v !== c) { oops(); el.classList.add('bad'); if (!arg.miss) { arg.miss = 1; mark('kana', c, false); } return; }
  a.busy = 1; el.classList.add('good'); yay(); mark('kana', c, true); await wait(900); if (arg !== a) return;
  a.busy = a.miss = 0; a.o = null; if (++a.n < a.list.length) { show(); act.askkana(); } else finish('よく できました！', a.k ? 'kata' : 'hira');
};

/* kanji */
const inStory = k => STORIES.some(s => s.kanji === k && S.read[s.id]);
screens.kanji = () => head('かんじ') + `<div class="wrap"><div class="row"><button class="big" data-a="kjstart">${I('star')} かんじ クイズ</button></div><div class="levels" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr))">${KANJI.map(([k, y, c]) => `<button class="card" data-a="sound" data-v="${y}"><ruby class="kj">${k}<rt style="font-size:.3em">${y}</rt></ruby>${pics(c)}<span class="dots"><i class="${inStory(k) ? 'star' : ''}"></i><i class="${S.kanji[k]?.ok ? 'star' : ''}"></i></span></button>`).join('')}</div></div>`;
act.kjstart = () => { tap(); go('kjquiz', { n: 0, list: weigh(KANJI, k => S.kanji[k[0]]).slice(0, 5) }); };
screens.kjquiz = () => {
  if (!arg.list) { view = 'kanji'; return screens.kanji(); }
  const q = arg.list[arg.n]; arg.o ||= shuffle([q, ...shuffle(KANJI.filter(k => k !== q && k[1] !== q[1])).slice(0, 2)]);
  return head('どの かんじ？', 'kanji') + `<div class="wrap game"><span class="dots">${arg.list.map((_, i) => `<i class="${i < arg.n ? 'star' : i === arg.n ? 'on' : ''}"></i>`).join('')}</span><button class="card" data-a="sound" data-v="${q[1]}">${pics(q[2])}<span style="font-size:36px">${q[1]}</span></button><div class="opts">${arg.o.map(k => `<button class="opt k" data-a="kjpick" data-v="${k[0]}">${k[0]}</button>`).join('')}</div></div>`;
};
act.kjpick = async (v, el) => {
  if (arg.busy) return; const [k, y] = arg.list[arg.n], a = arg;
  if (v !== k) { oops(); el.classList.add('bad'); if (!arg.miss) { arg.miss = 1; mark('kanji', k, false); } return; }
  a.busy = 1; el.classList.add('good'); yay(); mark('kanji', k, true); await wait(350); if (arg !== a) return; await speak(y); await wait(300); if (arg !== a) return;
  a.busy = a.miss = 0; a.o = null; if (++a.n < a.list.length) show(); else finish('かんじが よめたね！', 'kanji');
};

/* numbers and shapes with One: the sums are easy on purpose, the reading is the practice */
const DIG = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
const num = n => (n >= 20 ? DIG[Math.floor(n / 10)] + 'じゅう' : n >= 10 ? 'じゅう' : '') + DIG[n % 10];
const COLORS = [['あかい', '#e2432c'], ['あおい', '#2f8fd8'], ['きいろい', '#ffcb1f']];
const GAMES = { count: ['かぞえよう', 'shikaku'], add: ['たしざん', 'one'], times: ['かけざん', 'cube'], shape: ['かたち', 'sankaku'], where: ['いちごさん^は どこ？', 'ichigo'], koe: ['だれの こえ？', '1f438'], clock: ['とけい', 'tokei'], tenki: ['てんき', '1f324'] };
const HOURS = ['', 'いち', 'に', 'さん', 'よ', 'ご', 'ろく', 'しち', 'はち', 'く', 'じゅう', 'じゅういち', 'じゅうに'], clockPic = (h, m, w) => `<svg class="clk" viewBox="0 0 220 226" style="width:${w}px" aria-hidden="true">${clockArt(110, 110, 104, h, m)}</svg>`;
const inWords = m => m === 'where' || m === 'koe' || m === 'tenki'; // these games live with the words, not the numbers
const SPOTS = { 'はこ': ['うえ', 'なか', 'まえ', 'うしろ', 'となり'], 'つくえ': ['うえ', 'した', 'となり'] };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const drawCubes = (c, r) => `<svg class="cubes" viewBox="-2 0 ${c * 74 + 30} ${r * 74 + 28}" style="width:${c * 50 + 20}px" aria-hidden="true">${cubes(0, (r - 1) * 74 + 2, c, r)}</svg>`;
// Numbers grow as he gets more right: sums to 5, then 10, then 20; times tables to 3, then 5.
function question(m) {
  const ok = S.math[m]?.ok || 0; let t, a, art, top;
  if (m === 'shape') {
    const names = Object.keys(SHAPE).slice(0, ok < 8 ? 3 : 6), n = pick(names), c = pick(COLORS), all = names.flatMap(x => COLORS.map(y => [x, y]));
    const same = shuffle(all.filter(([x, y]) => (x === n) !== (y === c))).slice(0, 3); // near misses: right shape or right color, never both
    return { t: `${c[0]} ${n}^は どれ？`, a: c[0] + n, o: shuffle([[n, c], ...same]).map(([x, y]) => [y[0] + x, shape(x, y[1])]), art: '' };
  }
  if (m === 'where') {
    let w, r0; do { w = pick(Object.keys(SPOTS)); r0 = pick(SPOTS[w]); } while (arg.last === w + r0); // never the same picture twice running
    const say = x => `${w}の ${x}`; arg.last = w + r0;
    return { t: 'いちごさん^は どこ？', a: say(r0), words: 1, art: `<svg class="spot" viewBox="0 0 360 264" aria-hidden="true">${place(w, r0)}</svg>`, o: shuffle([r0, ...shuffle(SPOTS[w].filter(x => x !== r0)).slice(0, 2)]).map(x => [say(x), say(x)]) };
  }
  if (m === 'clock') { // full hours first, then half past. It switches between reading a clock and finding one.
    let h; do h = rnd(1, 12); while (h === arg.last); arg.last = h;
    const half = ok >= 8 && Math.random() < .45 ? 30 : 0, name = (h, m) => HOURS[h] + 'じ' + (m ? 'はん' : ''), far = shuffle([...Array(12)].map((_, i) => i + 1).filter(x => x !== h)).slice(0, 2);
    const set = shuffle([[h, half], [far[0], half], half ? [h, 0] : [far[1], 0]]);
    return arg.n % 2 ? { t: name(h, half) + '^は どれ？', a: name(h, half), o: set.map(([x, y]) => [name(x, y), clockPic(x, y, 170)]) } : { t: 'いま なんじ？', art: clockPic(h, half, 250), a: name(h, half), words: 1, o: set.map(([x, y]) => [name(x, y), `<span class="hr${name(x, y).length > 5 ? ' long' : ''}">${name(x, y)}</span>`]) };
  }
  if (m === 'tenki') { // see the weather and read its word, read the word and find the picture, then choose what to take along
    const img = c => `<img src="${src(c)}" alt="">`, W = [['はれ', '2600'], ['くもり', '2601'], ['あめ', '1f327'], ['ゆき', '1f328'], ['かぜ', '1f32c'], ['かみなり', '1f329'], ['にじ', '1f308']], G = [['あめ', 'かさ', '2602'], ['ゆき', 'てぶくろ', '1f9e4'], ['はれ', 'ぼうし', '1f452']];
    if (arg.n === 4) { const g = pick(G); return { t: `${g[0]}です。 なにが いる？`, a: g[1], o: shuffle(G).map(x => [x[1], img(x[2])]) }; }
    let w; do w = pick(W); while (w[0] === arg.last); arg.last = w[0]; const o = shuffle([w, ...shuffle(W.filter(x => x !== w)).slice(0, 2)]);
    return arg.n % 2 ? { t: `${w[0]}^は どれ？`, a: w[0], o: o.map(x => [x[0], img(x[1])]) } : { t: 'きょうの てんき^は？', art: `<img src="${src(w[1])}" alt="" style="width:190px">`, a: w[0], words: 1, o: o.map(x => [x[0], x[0]]) };
  }
  if (m === 'koe') {
    let v; do v = pick(VOICES); while (arg.last === v[1]); arg.last = v[1];
    return { t: `「${v[0]}！」 だれかな？`, a: v[1], art: '', o: shuffle([v, ...shuffle(VOICES.filter(x => x !== v)).slice(0, 2)]).map(x => [x[1], `<img src="${src(x[2])}" alt="">`]) };
  }
  if (m === 'count') { a = rnd(ok < 5 ? 2 : 4, ok < 5 ? 5 : 10); top = 10; t = 'いくつ あるかな？'; art = drawCubes(Math.min(5, a), 1) + (a > 5 ? drawCubes(a - 5, 1) : ''); }
  if (m === 'add') { top = ok < 8 ? 5 : ok < 20 ? 10 : 20; const x = rnd(1, Math.min(9, top - 1)), y = rnd(1, Math.min(9, top - x)); a = x + y; t = `${num(x)} たす ${num(y)}^は？`; art = drawCubes(x, 1) + '<b>+</b>' + drawCubes(y, 1); }
  if (m === 'times') { const k = ok < 10 ? 3 : 5, x = rnd(1, k), y = rnd(2, k); a = x * y; top = 25; t = `${num(x)} かける ${num(y)}^は？`; art = drawCubes(x, y); }
  const near = shuffle([a - 2, a - 1, a + 1, a + 2].filter(n => n > 0 && n <= Math.max(top, a + 1))).slice(0, 2);
  return { t, a: num(a), n: a, art, o: shuffle([a, ...near]).map(n => [num(n), num(n)]) };
}
screens.math = () => head('ワンと かず') + `<div class="wrap levels">${Object.entries(GAMES).filter(([m]) => !inWords(m)).map(([m, [t, c]]) => `<button class="card" data-a="mathgo" data-v="${m}"><img src="${src(c)}" alt="">${t}<span class="track"><i style="width:${Math.min(100, (S.math[m]?.ok || 0) * 5)}%"></i></span></button>`).join('')}</div>`;
const startMath = (m, node) => { tap(); go('mathquiz', { m, node, n: 0 }); act.mathsay(); };
act.mathgo = m => startMath(m);
screens.mathquiz = () => {
  if (!arg.m) { view = 'math'; return screens.math(); }
  const q = arg.q ||= question(arg.m); keys = { ' ': act.mathsay };
  return head(GAMES[arg.m][0], inWords(arg.m) ? 'words' : 'math') + `<div class="wrap game"><span class="dots">${[0, 1, 2, 3, 4].map(i => `<i class="${i < arg.n ? 'star' : i === arg.n ? 'on' : ''}"></i>`).join('')}</span>
    <div class="duo">${inWords(arg.m) ? '' : '<img src="img/one.svg" alt="ワン">'}<p class="bub">${wordsHtml(q.t)}</p><button class="big sun" data-a="mathsay" aria-label="きく">${I('play')}</button></div>
    ${q.art ? `<div class="sum">${q.art}${arg.busy && q.n ? `<b>= ${q.n}</b>` : ''}</div>` : ''}<div class="opts">${q.o.map(([v, h]) => `<button class="opt ${q.n || q.words ? 'kn' : ''} ${arg.busy && v === q.a ? 'good' : ''}" data-a="mathpick" data-v="${v}" ${q.n || q.words ? '' : `aria-label="${v}"`}>${h}</button>`).join('')}</div></div>`;
};
act.mathsay = () => arg.q && speak(plain2(arg.q.t).replace(/たす|かける/g, '、$&、'));
act.mathpick = async (v, el) => {
  if (arg.busy) return; const a = arg, q = a.q;
  if (v !== q.a) { oops(); el.classList.add('bad'); if (!a.miss) { a.miss = 1; mark('math', a.m, false); } return; }
  a.busy = 1; yay(); mark('math', a.m, true); show(); await wait(350); if (arg !== a) return; await speak(v); await wait(700); if (arg !== a) return;
  a.busy = a.miss = 0; a.q = null; if (++a.n < 5) { show(); act.mathsay(); } else finish(a.m === 'where' ? 'みーつけた！' : a.m === 'koe' ? 'どうぶつ はかせ！' : a.m === 'clock' ? 'じかんが よめたね！' : a.m === 'tenki' ? 'てんき はかせ！' : 'かず はかせ！', inWords(a.m) ? 'words' : 'math');
};

/* sing-along: the tune plays and each sound lights up on its own note */
const PITCH = { C: 261.6, D: 293.7, E: 329.6, F: 349.2, G: 392, A: 440, B: 493.9 };
const sounds = w => w.match(/\^?[ぁ-んァ-ヶー][ゃゅょャュョ]?/g) || [];
const songSay = t => t.replace(/\^は/g, 'は').replace(/ /g, '、');
let song = null, slow = false;
function stopSong() { if (!song) return; clearInterval(song.t); song.nodes.forEach(o => { try { o.stop(); } catch {} }); song = null; document.querySelectorAll('.m.on,.lyr.on').forEach(e => e.classList.remove('on')); $('.sing')?.classList.remove('live'); const b = $('[data-a=sing] span'); if (b) b.textContent = 'うたおう'; }
screens.songs = () => head('うた') + `<div class="wrap levels">${SONGS.map(s => `<button class="card" data-a="song" data-v="${s.id}"><img src="${src(s.pic)}" alt=""><span>${s.title}</span><span class="dots"><i class="${S.sung[s.id] ? 'star' : ''}"></i></span></button>`).join('')}</div>`;
act.song = id => { tap(); go('sing', { s: SONGS.find(s => s.id === id) }); };
screens.sing = () => {
  if (!arg.s) { view = 'songs'; return screens.songs(); } const { s } = arg;
  keys = { ' ': act.sing };
  return `<section class="story sing${s.lines.length > 6 ? ' long' : ''}"><div class="stage"><button class="out" data-a="go" data-v="${arg.node ? 'home' : 'songs'}" aria-label="もどる">${I(arg.node ? 'home' : 'back')}</button>${scene({ ...s, who: ['cheer', 330] }, s.bg)}</div>
    <div class="text"><div class="lyrics">${s.lines.map(([t], i) => `<button class="lyr" data-a="lyric" data-v="${i}">${t.split(' ').map(w => `<span class="mw">${w.split(/(\^?[ぁ-んァ-ヶー][ゃゅょャュョ]?)/).filter(Boolean).map(m => sounds(m).length ? `<span class="m">${markup(m)}</span>` : m).join('')}</span>`).join(' ')}</button>`).join('')}</div>
    <div class="bar"><button class="big" data-a="sing">${I('play')} <span>うたおう</span></button><button class="big sun" data-a="tempo">${slow ? 'ふつう' : 'ゆっくり'}</button><button class="big sun" data-a="sung">${I('ok')} うたえた！</button></div></div></section>`;
};
act.lyric = i => { stopSong(); const [t] = arg.s.lines[+i]; document.querySelectorAll('.lyr').forEach((e, j) => e.classList.toggle('on', j === +i)); speak(songSay(t), `song-${arg.s.id}-${i}`); };
act.tempo = () => { slow = !slow; stopSong(); show(); };
act.sung = () => { S.sung[arg.s.id] = 1; save(); stopSong(); hush(); finish('じょうずに うたえたね！', 'songs'); };
act.sing = () => {
  if (song) return stopSong(); hush();
  try { ac ||= new AudioContext(); ac.resume(); } catch {}
  const beat = 60 / arg.s.bpm * (slow ? 1.6 : 1), ev = [], nodes = []; let at = .35;
  arg.s.lines.forEach(([, n], li) => n.split(' ').forEach(x => {
    const [, p, o, d] = x.match(/^([A-G])([',]?)([\d.]+)$/), len = +d * beat;
    ev.push({ at, end: at + len, li, f: PITCH[p] * (o === "'" ? 2 : o === ',' ? .5 : 1) }); at += len;
  }));
  const t0 = performance.now(), base = ac?.currentTime || 0;
  if (ac) ev.forEach((e, i) => {
    [[e.f, .17, 'triangle'], [e.f * 2, .04, 'sine'], ...(i === 0 || ev[i - 1].li !== e.li ? [[e.f / 2, .09, 'sine']] : [])].forEach(([f, v, type]) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = base + e.at, stop = t + (e.end - e.at) * .95;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.001, stop);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(stop); nodes.push(o);
    });
  });
  $('.sing').classList.add('live'); $('[data-a=sing] span').textContent = 'とめる';
  const ms = [...document.querySelectorAll('.m')], ls = [...document.querySelectorAll('.lyr')]; let cur = -1;
  ls.forEach(l => l.classList.remove('on'));
  song = { nodes, t: setInterval(() => {
    const now = (performance.now() - t0) / 1000, i = ev.findLastIndex(e => e.at <= now);
    if (now > at) return stopSong(); if (i === cur) return; cur = i;
    ms.forEach((m, j) => m.classList.toggle('on', j === i)); ls.forEach((l, j) => l.classList.toggle('on', j === ev[i]?.li));
    ls[ev[i]?.li]?.scrollIntoView({ block: 'nearest' });
  }, 25) };
};

/* conversation */
screens.talk = () => head('おしゃべり') + `<div class="wrap levels">${SCENES.map(s => `<button class="card" data-a="scene" data-v="${s.id}"><img src="${src(s.pic)}" alt="">${s.title}<span class="dots"><i class="${S.talk[s.id] ? 'star' : ''}"></i></span></button>`).join('')}</div>`;
act.scene = id => { tap(); go('scene', { s: SCENES.find(s => s.id === id), n: 0 }); act.them(); };
screens.scene = () => {
  if (!arg.s) { view = 'talk'; return screens.talk(); }
  const [them, good, silly] = arg.s.turns[arg.n]; arg.o ||= shuffle([good, silly]);
  return head(arg.s.title, 'talk') + `<div class="wrap game"><div class="duo"><img src="${src(arg.s.who)}" alt=""><p class="bub">${markup(them)}</p><button class="big sun" data-a="them" aria-label="きく">${I('play')}</button></div>
    ${arg.said ? `<div class="duo">${meSvg('wave', 'talk')}<p class="bub">${good}</p></div><h2>いっしょに いってみよう！</h2><div class="row"><button class="big sun" data-a="mine">${I('play')} きく</button><button class="big" data-a="said">${I('ok')} いえた！</button></div>`
      : `<h2>なんて いう？</h2><div class="opts">${arg.o.map(t => `<button class="opt say" data-a="reply" data-v="${t}">${t}</button>`).join('')}</div>`}</div>`;
};
act.them = () => speak(plain2(arg.s.turns[arg.n][0]));
const plain2 = t => t.replace(/\^は/g, 'は').replace(/ /g, '');
act.mine = () => speak(plain2(arg.s.turns[arg.n][1]));
act.reply = (v, el) => { if (v !== arg.s.turns[arg.n][1]) { oops(); el.classList.add('bad'); return; } yay(); arg.said = 1; show(); act.mine(); };
act.said = () => { tap(); arg.said = 0; arg.o = null; if (++arg.n < arg.s.turns.length) { show(); act.them(); } else { S.talk[arg.s.id] = (S.talk[arg.s.id] || 0) + 1; save(); hush(); go('script', { s: arg.s, node: arg.node }); } };
// Acting it out with a grown-up: the whole talk on one page, with the parts swapped by a button.
screens.script = () => {
  if (!arg.s) { view = 'talk'; return screens.talk(); }
  const s = arg.s, mine = i => (i % 2 === 1) !== !!arg.swap; keys = { Enter: act.acted };
  return head('おうちの ひとと やってみよう', 'talk') + `<div class="wrap script"><div class="play">${s.turns.flatMap(t => [t[0], t[1]]).map((t, i) => `<button class="line ${i % 2 ? 'r' : ''} ${mine(i) ? 'mine' : ''}" data-a="sound" data-v="${plain2(t)}">${i % 2 ? '' : `<img src="${src(s.who)}" alt="">`}<span class="bub">${markup(t)}</span><em>${mine(i) ? 'きみ' : 'おうちの ひと'}</em></button>`).join('')}</div>
    <div class="row"><button class="big" data-a="swap">${I('again')} やくを こうたい</button><button class="big sun" data-a="acted">${I('ok')} できた！</button></div></div>`;
};
act.swap = () => { arg.swap = !arg.swap; tap(); show(); };
act.acted = () => { hush(); finish('おしゃべり じょうず！', 'talk'); };

/* find it in town */
screens.find = () => head('まちで さがそう') + `<div class="wrap levels">${MISSIONS.map(([id, k, y, t]) => `<div class="card"><ruby class="kj" style="color:var(--red)">${k}<rt style="font-size:.28em">${y}</rt></ruby>${t}${S.found[id] ? `<button class="big sun" disabled style="opacity:1">${I('star')} みつけた</button>` : `<button class="big" data-a="found" data-v="${id}">みつけた！</button>`}</div>`).join('')}</div>`;
act.found = id => { S.found[id] = 1; save(); cheer('みつけたね！', () => go('find')); };
screens.badges = () => head('バッジ') + `<div class="wrap levels">${BADGES.map(([id, t, c]) => `<div class="card ${S.badges[id] ? '' : 'off'}"><div class="medal"><img src="${src(c)}" alt=""></div>${t}</div>`).join('')}</div>`;

/* ---------- grown-ups ---------- */
let rec = null, note = '', confirmReset = false, open = {};
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// The last seven days, in a few lines a parent can act on at dinner.
function weekNote() {
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; });
  const add = k => { const o = {}; days.forEach(d => Object.entries(S.log[d]?.[k] || {}).forEach(([i, n]) => o[i] = (o[i] || 0) + n)); return o; };
  const r = add('r'), ok = add('ok'), miss = add('miss'), name = k => k.split(':')[1], played = days.filter(d => S.days.includes(d)).length;
  const good = Object.keys(ok).filter(k => { const v = S[k.split(':')[0]]?.[name(k)]; return v && v.ok >= 2 && v.ok >= v.miss * 2 && ok[k] > (miss[k] || 0); }).sort((a, b) => name(b).length - name(a).length);
  const hard = Object.keys(miss).filter(k => miss[k] >= (ok[k] || 0) && !good.includes(k)).sort((a, b) => miss[b] - miss[a]);
  const ja = a => `<b class="ja">${a.map(k => esc(name(k))).join('、 ')}</b>`, h = hard[0], w = h && name(h), latest = STORIES.filter(s => S.last[s.id]).sort((a, b) => S.last[a.id] < S.last[b.id] ? 1 : -1)[0];
  const tip = h?.startsWith('kana:') ? `Take turns naming things that have <b class="ja">${esc(w)}</b> in them.` : h?.startsWith('kanji:') ? `Write <b class="ja">${esc(w)}</b> on paper, hide it somewhere at home, and ask T-chan to find it and read it.` : h ? `Say <b class="ja">${esc(w)}</b> together three times: slowly with a clap for each sound, then faster, then as one word.` : latest ? `Ask <b class="ja">${markup(latest.talk.ask)}</b> (${latest.talk.en})` : 'Ask T-chan to show you a favorite story.';
  return `<section class="week"><h2>This week</h2>${!played || !(Object.keys(r).length + Object.keys(ok).length) ? '<p>Play for a day or two and a short note will appear here: words read well, words to practice, and one idea for dinner.</p>' : `<ul><li>Played on <b>${played} of the last 7 days</b>${Object.keys(r).length ? ' and read ' + Object.entries(r).map(([id, n]) => { const s = STORIES.find(s => s.id === id); return s ? `“${s.en}”${n > 1 ? ` ${n} times` : ''}` : ''; }).filter(Boolean).join(', ') : ''}.</li>
    <li>${good.length ? `Reads well now: ${ja(good.slice(0, 10))}` : 'New words are still settling in. A word counts here once it has been read correctly at least twice.'}</li><li>${hard.length ? `Still hard: ${ja(hard.slice(0, 6))}` : 'Nothing was hard this week.'}</li></ul>`}<p class="note"><b>At dinner:</b> ${tip}</p></section>`;
}
/* setting his place by hand, and a backup file */
let placeTo = '', placeNote = '';
const placeBox = () => {
  const at = NODES[nodeAt()], all = !NODES.some(n => !did(n) && !S.later[n.l.story]), pick = LANDS.find(l => l.story === placeTo);
  return `<h2 id="place">His place on the path</h2><p>${all ? 'T-chan has finished every land on the path.' : `T-chan is at land ${at.li + 1} of ${LANDS.length}: <b>${at.l.s.en}</b>.`} Updates to the game do not erase progress, and new lands added behind him wait there with a label (あたらしい！) and do not send him back.</p>
    <p style="margin-top:8px">If his place is ever lost, or he moves to another computer, choose the land he should be at. Every land before it is marked as finished, and he gets its presents. Nothing is erased.</p>
    <div class="acts" style="justify-content:flex-start;margin-top:12px;flex-wrap:wrap"><select class="ctl alt" id="placeSel" aria-label="Land">${`<option value="">Choose a land…</option>`}${LANDS.map((l, i) => i > at.li && !all ? `<option value="${l.story}" ${l.story === placeTo ? 'selected' : ''}>${i + 1}. ${l.s.en}</option>` : '').join('')}${all ? '' : `<option value="END" ${placeTo === 'END' ? 'selected' : ''}>Finished every land</option>`}</select>
    <button class="ctl ${placeTo ? 'rec' : 'alt'}" data-a="place">${placeTo ? `Press again to move him to “${pick ? pick.s.en : 'the end'}”` : 'Move him here'}</button></div>
    ${window.claude ? '' : `<p style="margin-top:16px">A backup file keeps everything: steps, words, badges and clothes. Drawings and voice recordings are not in it.</p><div class="acts" style="justify-content:flex-start;margin-top:10px"><button class="ctl" data-a="backup">Save a backup file</button><label class="ctl alt" tabindex="0">Load a backup file<input type="file" id="restore" accept=".json,application/json" hidden></label></div>`}${placeNote ? `<p class="note" role="status">${placeNote}</p>` : ''}`;
};
act.place = () => {
  const v = $('#placeSel').value; placeNote = '';
  if (!v) { placeTo = ''; placeNote = 'Choose a land first.'; return redraw(); }
  if (v !== placeTo) { placeTo = v; return redraw(); }
  const li = v === 'END' ? LANDS.length : LANDS.findIndex(l => l.story === v);
  NODES.forEach(n => { if (n.li < li) S.path[n.id] = 1; }); LANDS.slice(0, li).forEach(l => { S.read[l.story] ||= 1; delete S.later[l.story]; });
  S.bonus = Math.max(S.bonus || 0, rank(Math.min(li, LANDS.length - 1)) + 1 - Math.max(1, S.days.length));
  BADGES.forEach(b => { if (!S.badges[b[0]] && b[3](S)) S.badges[b[0]] = today(); }); // earned quietly
  placeTo = ''; placeNote = 'Done. He will start there next time he opens the path.'; save(); redraw();
};
act.backup = () => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ yomu: 1, progress: S })], { type: 'application/json' })); a.download = `yomu-progress-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  placeNote = 'Backup saved to this computer’s downloads.'; redraw();
};
app.addEventListener('change', async e => {
  if (e.target.id === 'placeSel') { placeTo = ''; placeNote = ''; const b = $('[data-a=place]'); b.textContent = 'Move him here'; b.classList.replace('rec', 'alt'); }
  if (e.target.id !== 'restore' || !e.target.files[0]) return;
  try {
    const d = JSON.parse(await e.target.files[0].text()); if (!d.yomu || typeof d.progress?.path !== 'object' || !Array.isArray(d.progress.days)) throw 0;
    S = merge(S, { ...fresh(), ...d.progress, epoch: S.epoch || 0 }); settle(); save(); placeNote = 'Backup loaded. It was added to what was already here.';
  } catch { placeNote = 'That file is not a backup from this game.'; }
  redraw();
});
/* recording a whole story, one line after another */
const studioLines = s => [...s.pages.map((p, i) => ({ key: lineKey(s, i), t: p.t, en: p.en, p })), { key: s.id + '-ask', t: s.talk.ask, en: s.talk.en, p: s.pages.at(-1) }];
const studioList = () => {
  if (!voiceCol) return '<p class="note">Recording is not available in this browser.</p>';
  const has = s => studioLines(s).filter(l => recs[l.key]).length, best = [...STORIES].sort((a, b) => (S.read[b.id] || 0) - (S.read[a.id] || 0)).slice(0, 3);
  return `<p style="margin-top:8px"><b>The easy way:</b> pick a story and read it page by page. Three favorites are a good start, and one takes about two minutes.</p><div class="acts pickrec">${best.map(s => `<button class="ctl" data-a="studio" data-v="${s.id}">● ${s.en} (${has(s)} of ${s.pages.length + 1})</button>`).join('')}</div>`;
};
act.studio = id => { const s = STORIES.find(s => s.id === id), i = studioLines(s).findIndex(l => !recs[l.key]); note = ''; go('studio', { s, i: Math.max(0, i) }); };
screens.studio = () => {
  if (!arg.s) { view = 'parent'; return screens.parent(); }
  const all = studioLines(arg.s), l = all[arg.i], on = rec?.key === l.key, has = recs[l.key];
  keys = { ' ': () => act.rec(l.key), ArrowRight: () => act.snext(1), ArrowLeft: () => act.snext(-1) };
  return head('Record: ' + arg.s.en, 'parent') + `<section class="story studio" lang="en"><div class="stage">${scene(l.p, arg.s.bg)}</div><div class="text"><p class="line" lang="ja">${markup(l.t)}</p><p>${l.en}</p>
    <div class="bar"><button class="big sun" data-a="snext" data-v="-1" ${arg.i && !on ? '' : 'disabled'}>${I('back')}</button><button class="big ${on ? 'recon' : ''}" data-a="rec" data-v="${l.key}">${on ? '■ Stop' : has ? '● Record again' : '● Record'}</button>${has && !on ? `<button class="big sun" data-a="demo" data-v="${l.key}" data-s="">${I('play')} Listen</button>` : ''}
    <button class="big sun" data-a="snext" data-v="1" ${on ? 'disabled' : ''}>${arg.i === all.length - 1 ? 'Done' : 'Next'} ${I('next')}</button></div>
    <span class="dots">${all.map((x, i) => `<i class="${i === arg.i ? 'on' : recs[x.key] ? 'star' : ''}"></i>`).join('')}</span><p class="how" role="status">${on ? 'Recording. Press Stop when you finish the line.' : note && note !== 'Recording saved.' ? note : has ? 'Saved. Go to the next line, or record this one again.' : 'Press Record, wait a moment, then read the line. The space bar works too.'}</p></div></section>`;
};
act.snext = n => { if (rec) return; hush(); note = ''; arg.i += +n; if (arg.i < 0) arg.i = 0; if (arg.i >= studioLines(arg.s).length) return go('parent'); show(); };
screens.parent = () => {
  const tricky = Object.entries({ ...S.kana, ...S.words, ...S.kanji }).filter(([, v]) => v.miss > 0 && v.miss * 2 > v.ok).sort((a, b) => b[1].miss - a[1].miss).slice(0, 12).map(e => e[0]);
  const line = (key, t, en, say) => `<div class="ln"><div><b>${markup(t)}</b>${en}</div><div class="acts">${voiceCol ? `<button class="ctl ${rec?.key === key ? 'rec' : 'alt'}" data-a="rec" data-v="${key}">${rec?.key === key ? 'Stop' : recs[key] ? 'Record again' : 'Record'}</button>` : ''}<button class="ctl" data-a="demo" data-v="${key}" data-s="${say}">Play</button>${recs[key] ? `<button class="ctl alt" data-a="unrec" data-v="${key}">Delete</button>` : ''}</div></div>`;
  return head('Grown-ups') + `<div class="wrap adult" lang="en">${weekNote()}<h2>How it's going</h2>
    <div class="stats"><div><b>${Object.keys(S.path).length} of ${NODES.length}</b>steps on the path</div><div><b>${sum(S.read)}</b>stories read</div><div><b>${got(S.words)} of ${LEVELS.reduce((n, l) => n + l.words.length, 0)}</b>words read</div><div><b>${Object.values(S.math).reduce((n, v) => n + v.ok, 0)}</b>number, shape and place answers</div><div><b>${got(S.kana)}</b>kana matched to their sound</div><div><b>${got(S.kanji)} of ${KANJI.length}</b>kanji recognized</div></div>
    <p class="note">${tricky.length ? `Worth practicing together: <b style="font-family:var(--kana);font-size:22px">${tricky.map(esc).join('、 ')}</b>. The games bring these back sooner.` : 'Characters and words T-chan finds tricky will be listed here.'}</p>
    <p style="margin-top:12px">${{ ok: 'Progress is saved to your Claude account.', wait: 'Connecting to saved progress…', none: 'Progress is saved in this browser only, because account saving is not available here.', fail: 'Progress is saved in this browser. Saving to your account did not work this time.' }[cloud]}</p>
    <h2>Reading together</h2><p>Press “きく” to hear a page, then let T-chan read it. The space bar moves the yellow highlight one whole word at a time, so the eyes take in the word rather than single characters. Clicking any word says it. A small red わ marks each は that is read “wa”.</p>
    <p style="margin-top:8px">The path has ${LANDS.length} lands. Each step opens the next, and one new land and story opens on each day T-chan plays, or sooner if he presses もっと あそぶ. Missed days cost nothing. The buttons along the top are free practice and never lock. Tap anything in a story picture to hear its name.</p>
    <p style="margin-top:8px">On some days Ichigo-san offers an old story to read again (また よもう！). Rereading a story he knows is the quickest way to build speed.</p>
    <h2>Voice</h2><p>${S.speaker === 'device' ? (voices.length ? 'Using this computer’s own Japanese voice.' : 'This browser has no Japanese voice' + (tts ? ', so Claude’s voice reads instead.' : ', so nothing will be read aloud.')) : 'Using the recorded voice, the same one as the planet website. It sounds the same on every computer and phone.'} A family recording always plays first.</p>
    <div class="acts" style="justify-content:flex-start;margin-top:12px"><button class="ctl" data-a="speaker">${S.speaker === 'device' ? 'Use the recorded voice' : 'Use the computer’s voice instead'}</button>${S.speaker === 'device' && voices.length && tts ? `<button class="ctl" data-a="voice">Using ${S.voice === 'claude' ? 'Claude’s' : 'the computer’s'} voice. Switch</button>` : ''}<button class="ctl alt" data-a="sound" data-v="こんにちは、ティーちゃん！">Test voice</button></div>
    <h2>Review and record the stories</h2><p>Every line with its English meaning. You can record a family voice whenever you like: a recorded line replaces the computer voice, and the rest keep working. ${ready ? 'Recordings are saved privately to your account.' : 'Recordings are saved in this browser, so record on the computer T-chan plays on.'}</p>${studioList()}${note ? `<p class="note" role="status">${note}</p>` : ''}
    ${STORIES.map(s => `<details data-id="${s.id}" ${open[s.id] ? 'open' : ''}><summary>${markup(s.title)} (${s.en})</summary>${s.pages.map((p, i) => line(lineKey(s, i), p.t, p.en, p.say)).join('')}${line(s.id + '-ask', s.talk.ask, s.talk.en + ' (conversation question)', s.talk.say)}</details>`).join('')}
    <h2>Songs</h2><p>The tune plays and each sound lights up on its own note, so singing slows long words down and joins them up. The page plays the melody only; there is no singing voice. Tap a line to hear it spoken, or record it sung by family.</p>
    ${SONGS.map(s => `<details data-id="song-${s.id}" ${open['song-' + s.id] ? 'open' : ''}><summary>${s.title}</summary><p>${s.en}</p>${s.lines.map(([t], i) => line(`song-${s.id}-${i}`, t, '', songSay(t))).join('')}</details>`).join('')}
    <h2>What the badges and signs mean</h2><details data-id="b" ${open.b ? 'open' : ''}><summary>Badges</summary>${BADGES.map(b => `<div class="ln"><div><b>${b[1]}</b>${b[4]}</div><div>${S.badges[b[0]] ? 'Earned ' + S.badges[b[0]] : ''}</div></div>`).join('')}</details>
    <details data-id="m" ${open.m ? 'open' : ''}><summary>Signs to find around town</summary>${MISSIONS.map(m => `<div class="ln"><div><b>${m[1]}</b>${m[4]}</div></div>`).join('')}</details>
    <details data-id="jp" ${open.jp ? 'open' : ''}><summary>The 47 prefectures</summary>${PREF.map(p => `<div class="ln"><div><b>${p[2]} ${p[1]}</b>${p[5]}<br>${p[6]}</div></div>`).join('')}</details>
    <h2>Listen and compare (まねっこ)</h2><p>The microphone button is in ことば and on every story page. He hears the line, says it, then hears both voices one after the other. Nothing is marked right or wrong, so you can listen together and try again. His voice is not saved or sent anywhere, and it is gone when he moves on. The browser asks to use the microphone the first time.</p>
    <h2>Drawings</h2><p>Finished drawings hang in the museum (おえかき → びじゅつかん), up to 40 of them. They stay in this browser only and are never sent anywhere. On a trackpad, らくらくペン draws without holding the button: click once to start a line and once to stop.</p>
    ${placeBox()}
    <h2>Settings</h2><p>${S.flow ? 'The path keeps going: each land opens as soon as the one before it is finished.' : 'One new land opens each day he plays. When he reaches the end of today’s, he sees “また あした” (see you tomorrow) and a もっと あそぶ (play more) button that opens the next land right away.'}</p><div class="acts" style="justify-content:flex-start"><button class="ctl alt" data-a="flow">${S.flow ? 'Pause after one new land a day' : 'Let the path keep going without stopping'}</button><button class="ctl alt" data-a="all">${S.all ? 'Go back to opening lands in order' : 'Open every land, story and level now'}</button><button class="ctl ${confirmReset ? 'rec' : 'alt'}" data-a="reset">${confirmReset ? 'Press again to erase progress' : 'Start progress over'}</button></div>
    <p style="margin-top:30px;font-size:14px">Small 3D pictures: Fluent Emoji, © Microsoft Corporation, MIT License. Map of Japan: based on MapSVG and @svg-maps/japan, CC BY 4.0, simplified.</p></div>`;
};
app.addEventListener('toggle', e => { if (e.target.dataset?.id) open[e.target.dataset.id] = e.target.open; }, true);
const redraw = () => { if (view === 'studio') return show(); if (view === 'parent') { const y = scrollY; show(); scrollTo(0, y); } };
act.speaker = () => { S.speaker = S.speaker === 'device' ? '' : 'device'; hush(); save(); redraw(); };
act.voice = () => { S.voice = S.voice === 'claude' ? 'computer' : 'claude'; save(); redraw(); };
act.flow = () => { S.flow = !S.flow; save(); redraw(); };
act.goon = () => { yay(); openLand(NODES[nodeAt()].li); go('home', { from: arg.from }); };
act.all = () => { S.all = !S.all; save(); redraw(); };
act.reset = () => { if (!confirmReset) { confirmReset = true; redraw(); return; } confirmReset = false; S = { ...fresh(), epoch: Date.now(), voice: S.voice, speaker: S.speaker, flow: S.flow }; markDay(); save(); redraw(); };
act.demo = (v, el) => speak(el.dataset.s, v);
act.unrec = async v => { try { await voiceCol.doc(v).delete(); delete recs[v]; note = ''; } catch { note = 'That recording could not be deleted. Please try again.'; } redraw(); };
function stopRec(drop) { if (!rec) return; rec.drop = drop; clearTimeout(rec.t); if (rec.mr.state !== 'inactive') rec.mr.stop(); }
let asking = false;
act.rec = async key => {
  if (rec) { const same = rec.key === key; stopRec(!same); if (same) return; rec = null; }
  if (asking) return; asking = true; hush(); note = '';
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mr = new MediaRecorder(st, { audioBitsPerSecond: 32000 }), bits = [], me = rec = { key, mr };
    mr.ondataavailable = e => bits.push(e.data);
    mr.onstop = async () => {
      st.getTracks().forEach(t => t.stop()); if (rec === me) rec = null; if (me.drop) return redraw();
      const url = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(new Blob(bits, { type: mr.mimeType })); });
      try { await voiceCol.doc(key).set({ audio: url }); recs[key] = url; note = 'Recording saved.'; if (view === 'studio') setTimeout(() => !rec && view === 'studio' && speak('', key), 150); } catch { note = 'The recording could not be saved. Please try again.'; }
      redraw();
    };
    mr.start(); me.t = setTimeout(() => stopRec(), 15000); // a line never needs more than 15 seconds
  } catch { note = 'The microphone is not available. Allow it for this page and in the browser, then try again.'; }
  asking = false; redraw();
};

/* ---------- start ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act[b.dataset.a]?.(b.dataset.v, b); });
document.addEventListener('keydown', e => {
  const typing = document.activeElement?.closest?.('button,summary') && (e.key === ' ' || e.key === 'Enter') && !$('.line');
  if (!typing && keys?.[e.key]) { e.preventDefault(); if (!e.repeat) keys[e.key](); }
});
// The drum answers the moment it is pressed. A click with no pointer (from the keyboard) counts too.
document.addEventListener('pointerdown', e => { if (e.target.closest('[data-beat]')) beat(); });
document.addEventListener('mousedown', e => { if (e.target.closest('[data-beat]')) e.preventDefault(); }); // keeps the space bar free for drumming
document.addEventListener('click', e => { if (e.detail === 0 && e.target.closest('[data-beat]')) beat(); });
addEventListener('hashchange', () => { const h = location.hash.slice(1) || 'home'; if (h !== view) go(h); });
const start = d => {
  markDay(); const v = d?.view || location.hash.slice(1) || 'start';
  go(v, d?.sid ? { s: STORIES.find(s => s.id === d.sid), p: d.p || 0, w: -1, node: d.node } : {}); connect();
};
window.claude?.hot?.snapshot?.(() => ({ view, p: arg.p, node: arg.node, sid: ['story', 'ask', 'chat'].includes(view) ? arg.s?.id : undefined }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
