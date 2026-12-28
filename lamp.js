'use strict';
/* Games of the Lantern quest: looking, listening and remembering. Loaded after reader.js. */
Object.assign(LV, { gone: [0, 1, 2], jars: [0, 1, 2], password: [0, 1, 2], pegs: [0, 1, 2] });
const LAMP_THINGS = ['starlamp', 'carpet', 'lamp', 'bottle', 'chest', 'rocegg', 'gem', 'silver', 'honeycake', 'scroll', 'key', 'hat', 'shoe', 'fish', 'bell', 'feather'];
const lampRoom = t => scenery(t, () => { tuneFor('nights'); far('rooftop'); });

/** What Is Gone? Look at the things, a cloth falls, one thing is missing. */
const Gone = n => s => {
  homeButton(s); const lv = level('gone'), N = [3, 4, 6][lv], TOTAL = 4; let q = 0, all = [], shown = [], opts = [], miss = '', mode = 'look', k = 0, cloth = 0, joy = 0;
  const X = (i, n0) => W / 2 + (i - (n0 - 1) / 2) * Math.min(210, (W - 160) / n0);
  function ask() { const z = shuffle(LAMP_THINGS); all = z.slice(0, N); shown = all; miss = pickOf(all); opts = shuffle([miss].concat(z.slice(N, N + 2))).map(v => ({ v, wob: 0 })); mode = 'look'; k = 0; joy = 0; say(q ? 'gonelook' : 'gonego', () => { mode = 'wait'; k = 0; }); }
  return { start: ask, hint: () => mode === 'ask' ? { x: X(opts.findIndex(o => o.v === miss), 3), y: 630 } : null,
    down(x, y) { if (mode !== 'ask') return; const i = opts.findIndex((o, j) => !o.gone && Math.abs(X(j, 3) - x) < 100 && Math.abs(y - 630) < 100); if (i < 0) return; const o = opts[i]; if (o.v !== miss) { o.gone = 1; o.wob = 1; sfx.bad(); say('no2'); return; } mode = 'joy'; joy = .01; sfx.good(); burst(o.v === miss ? X(i, 3) : 0, 630, 28); shown = all; say(praise(), () => after(.6, () => { if (++q < TOTAL) ask(); else win([], Gone(n)); })); },
    tick(dt) { k += dt; if (joy) joy += dt; opts.forEach(o => { o.wob = Math.max(0, o.wob - dt * 2); }); if (mode === 'wait' && k > 2 + N * .4) { mode = 'fall'; k = 0; sfx.zoom(); } if (mode === 'fall' && k > 1) { shown = all.map(v => v === miss ? '' : v); if (lv > 1) shown = shuffle(shown); mode = 'rise'; k = 0; } if (mode === 'rise' && k > .7) { mode = 'ask'; say('goneq'); } cloth = near(cloth, mode === 'fall' ? 1 : 0, dt, 9); },
    draw(t) {
      lampRoom(t); rr(60, 424, W - 120, 40, 20, 'rgba(30,20,50,.35)'); sign('ui-wood', W / 2, 432, W - 110, 60);
      shown.forEach((v, i) => { const x = X(i, N); if (v) item(v, x, 320 + (v === miss && joy ? -Math.abs(sin(t * 7)) * 30 : float(t + i, 2, 4)), Math.min(170, W / N * .72)); else text('?', x, 330, 130, '#fff'); });
      if (cloth > .01) { const h = 330 * cloth, y = 130; for (let i = 0; i < 12; i++) { const w = (W - 100) / 12; rr(50 + i * w, y, w + 2, Math.max(30, h + sin(i * 1.7 + t * 5) * 8), 14, i % 2 ? '#a33b6e' : '#c04a82'); } rr(40, y - 16, W - 80, 30, 15, '#ffc42e'); }
      if (mode === 'ask' || mode === 'joy') opts.forEach((o, i) => { const x = X(i, 3) + sin(o.wob * 40) * 12 * o.wob; c.globalAlpha = o.gone ? .35 : 1; rr(x - 95, 545, 190, 190, 46, 'rgba(30,25,80,.3)'); rr(x - 95, 536, 190, 190, 46, joy && o.v === miss ? '#d9fbe9' : '#fffaf0'); item(o.v, x, 631, 130); c.globalAlpha = 1; }); else if (mode === 'wait' || mode === 'look') plate('Look and remember!', W / 2, 640, 54, 'ui-ribbon');
      rounds(s, q, TOTAL);
    } };
};

/** The Giggling Jar: keep your eyes on one jar while they all change places. n 0: a star hides, 1: the captain. */
const Jars = n => s => {
  homeButton(s); const lv = level('jars'), TOTAL = 4, N = [3, 3, 4][lv], X = i => W / 2 + (i - (N - 1) / 2) * Math.min(280, (W - 160) / N), G = 640; let q = 0, jars = [], left = 0, move1 = null, mode = 'show', k = 0;
  function ask() { const home = Math.floor(rnd(0, N)); jars = Array.from({ length: N }, (_, i) => ({ at: i, x: X(i), y: 0, has: i === home, up: 0, wob: 0 })); left = [2, 4, 5][lv] + q; mode = 'show'; k = 0; say(q ? 'jarsmore' : 'jarsgo', () => { mode = 'close'; k = 0; }); }
  return { start: ask, hint: () => { const z = mode === 'ask' && jars.find(j => j.has); return z ? { x: z.x, y: G - 110 } : null; },
    down(x, y) { if (mode !== 'ask') return; const z = jars.find(j => Math.abs(j.x - x) < 105 && y > G - 280 && y < G + 40); if (!z || z.up > .5) return; z.open = 1; if (!z.has) { z.wob = 1; sfx.bad(); say('no2'); return; } mode = 'joy'; sfx.good(); burst(z.x, G - 230, 30); say(praise(), () => after(.5, () => { if (++q < TOTAL) ask(); else win([], Jars(n)); })); },
    tick(dt) {
      k += dt; jars.forEach(j => { j.up = near(j.up, mode === 'show' ? (j.has ? 1 : 0) : j.open ? 1 : 0, dt, 9); j.wob = Math.max(0, j.wob - dt * 2); });
      if (mode === 'close' && k > .7) { mode = 'mix'; k = 0; }
      if (mode === 'mix') { if (!move1) { if (!left) { mode = 'ask'; say('jarsq'); return; } left--; const a = pickOf(jars), b = pickOf(jars.filter(j => j !== a && (lv || Math.abs(j.at - a.at) === 1))); move1 = { a, b, t: 0 }; sfx.pop(); } const m = move1, sec = [1, .8, .62][lv]; m.t += dt / sec; const e = ease(clamp(m.t, 0, 1)); [[m.a, m.b, 1], [m.b, m.a, -1]].forEach(([p, r, d]) => { p.x = lerp(X(p.at), X(r.at), e); p.y = sin(e * Math.PI) * 60 * d; }); if (m.t >= 1) { const z = m.a.at; m.a.at = m.b.at; m.b.at = z; m.a.y = m.b.y = 0; move1 = null; } }
    },
    draw(t) {
      lampRoom(t); jars.slice().sort((a, b) => a.y - b.y).forEach(j => { const x = j.x + sin(j.wob * 40) * 12 * j.wob, y = G + j.y; shade(x, y, 90); if (j.has && j.up > .02) { if (n) friend('thief', x, y - 40 - j.up * 120, .62, { joy: 1 }); else { glow(x, y - 90 - j.up * 170, 130, '255,230,120', .9); starShape(x, y - 90 - j.up * 170, 52, '#ffc42e'); } } at(x, y, 1, () => put('jar', 235 / POSES.jar[1]), mode === 'ask' ? sin(t * 2 + j.at) * .02 : 0); });
      plate(mode === 'ask' ? 'Which jar?' : 'Watch closely!', W / 2, 84, 60, 'ui-ribbon'); rounds(s, q, TOTAL);
    } };
};

/** Open, Sesame! Tap the magic words in order. Easy shows them, later you have to remember. */
const WORDS_MAGIC = ['Open, Sesame!', 'Open the door, Sesame!', 'Please open the big door, Sesame!'];
/** The round door painted in far-caverock, rolled aside by o (0 shut, 1 open), with the treasure behind it. */
function doorway(o) {
  if (!o) return; const k = Math.max(W / 1536, H / 1024), px = x => W / 2 + (x - 768) * k, py = y => H - (1024 - y) * k, x = px(765), y = py(512), r = 233 * k, floor = py(673), door = farLoad('caverock'), gold = farLoad('treasury'); if (!door.naturalWidth) return;
  c.save(); c.beginPath(); c.rect(0, 0, W, floor); c.clip(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.fillStyle = '#3b2030'; c.fillRect(x - r, y - r, 2 * r, 2 * r); if (gold.naturalWidth) c.drawImage(gold, 250, 0, 1036, 1036 * .8, x - r, y - r, 2 * r, 2 * r * .8); glow(x, y, r * 1.1, '255,225,120', .35);
  at(x + o * r * 1.9, y, 1, () => { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip(); c.drawImage(door, 765 - 233, 512 - 233, 466, 466, -r, -r, 2 * r, 2 * r); }); c.restore();
}
const Password = n => s => {
  homeButton(s); const lv = level('password'), TOTAL = 3, FALSE = ['barley', 'bean', 'cucumber', 'cake']; let q = 0, ws = [], tiles = [], got = 0, joy = 0, lock = 1; const z0 = 56;
  const magic = then => say('pw' + q, then);
  function ask() { ws = WORDS_MAGIC[q].split(' ').map(bare); got = 0; joy = 0; lock = 1; const all = shuffle(ws.concat(shuffle(FALSE).slice(0, lv + 1))); let tot = all.reduce((a, w) => a + wide(w, z0) + 74, -24), k = Math.min(1, (W - 60) / tot), x = W / 2 - tot * k / 2; tiles = all.map(w => { const w1 = (wide(w, z0) + 50) * k, o = { w, x: x + w1 / 2, y: 664, z: w1, k, wob: 0 }; x += w1 + 24 * k; return o; }); say(q ? [] : 'passgo', () => magic(() => { lock = 0; })); }
  button(s, { x: W - 70, y: 150, r: 42, fn: () => { if (!joy) magic(); }, draw: roundIcon('#2f9bff', icons.ear) }); const need = () => tiles.find(z => !z.used && z.w === ws[got]);
  return { start: ask, hint: () => lock || joy ? null : need(),
    down(x, y) { if (lock || joy) return; const z = tiles.find(p => !p.used && Math.abs(p.x - x) < p.z / 2 + 8 && Math.abs(p.y - y) < 56); if (!z) return; if (z.w !== ws[got]) { z.wob = 1; sfx.bad(); magic(); return; } z.used = 1; got++; sfx.pop(); burst(z.x, z.y, 8); if (got < ws.length) return; joy = .01; sfx.good(); sfx.land(); burst(W / 2, 420, 34); say(['pw' + q, praise()], () => after(.6, () => { if (++q < TOTAL) ask(); else win([], Password(n)); })); },
    tick(dt) { if (joy) joy += dt; tiles.forEach(z => { z.wob = Math.max(0, z.wob - dt * 2); }); },
    draw(t) {
      tuneFor('nights'); far(n ? 'treasury' : 'caverock'); const o = joy ? ease(clamp(joy / 1.4, 0, 1)) : 0, cx = W / 2, R = 170, cy = 385; if (!n) doorway(o); else { glow(cx, cy, 330 * o + 1, '255,225,120', .9); at(cx + o * 330, cy, 1, () => put('p-boulder', R * 2.1 / POSES['p-boulder'][1], .5, .5), o * 3); } if (joy) FX.sparkle(t);
      const size = 58, gap = 26, w = ws.map(z => wide(z, size) + 34), tot = w.reduce((a, b) => a + b + gap, -gap); let x = W / 2 - tot / 2; rr(x - 40, 92, tot + 80, 124, 54, 'rgba(255,250,240,.95)'); ws.forEach((z, i) => { const done = i < got; rr(x, 114, w[i], 80, 28, done ? '#19b5a5' : i === got ? '#ffe9a8' : '#eceaf3'); if (done || lv < 1) text(z, x + w[i] / 2, 154, size, done ? '#fff' : 'rgba(43,45,91,.45)'); x += w[i] + gap; });
      tiles.forEach((z, i) => { if (z.used) return; at(z.x + sin(z.wob * 40) * 10 * z.wob, z.y + float(t + i, 2, 4), 1, () => { clay(d => rr(-z.z / 2, -48 + d * .6, z.z, 96, 34), PAL[(i * 2 + 4) % 10], 48); text(z.w, 0, -3, z0 * z.k, '#fff'); }); }); rounds(s, q, TOTAL);
    } };
};

/** The Two Pegs: listen to the whole order first, then fly it. */
const PEGS = ['up', 'down', 'turn'];
const Pegs = s => {
  homeButton(s); const LEN = [[1, 2, 2, 3], [2, 2, 3, 3], [2, 3, 4, 4]][level('pegs')], TOTAL = LEN.length; let q = 0, seq = [], got = 0, lock = 1, y = 400, gy = 430, spin = 0, face1 = 1, joy = 0; const BX = i => W / 2 + (i - 1) * 230;
  const tell = first => { lock = 1; got = 0; gy = 430; say((first ? ['pegsgo'] : []).concat(seq.map(p => 'pg_' + p)), () => { lock = 0; }); };
  function ask() { seq = []; while (seq.length < LEN[q]) { const p = pickOf(PEGS); if (p !== seq[seq.length - 1]) seq.push(p); } joy = 0; tell(!q); }
  function press(p, b) { if (lock) return; if (p !== seq[got]) { sfx.bad(); lock = 1; say('pegsno', () => tell()); return; } burst(b.x, b.y, 10); sfx.pop(); if (p === 'up') gy = 345; else if (p === 'down') gy = 515; else { spin = .01; face1 = -face1; } if (++got < seq.length) return; lock = 1; joy = 1; after(.7, () => { sfx.good(); burst(W / 2, y - 90, 30); say(praise(), () => after(.4, () => { if (++q < TOTAL) ask(); else win([], Pegs); })); }); }
  PEGS.forEach((p, i) => button(s, { peg: p, x: BX(i), y: 690, r: 78, fn: b => press(p, b), draw: b => { c.globalAlpha = lock && !joy ? .55 : 1; clay(d => circle(0, d, b.r), ['#19b5a5', '#ff7a59', '#8b6cf6'][i], b.r); if (i < 2) { c.save(); c.fillStyle = '#fff'; c.beginPath(); const d = i ? -1 : 1; c.moveTo(0, -40 * d); c.lineTo(40, 4 * d); c.lineTo(15, 4 * d); c.lineTo(15, 38 * d); c.lineTo(-15, 38 * d); c.lineTo(-15, 4 * d); c.lineTo(-40, 4 * d); c.fill(); c.restore(); } else icons.again(b.r); c.globalAlpha = 1; } }));
  button(s, { x: W - 70, y: 150, r: 42, fn: () => { if (!lock) tell(); }, draw: roundIcon('#2f9bff', icons.ear) });
  return { start: ask, hint: () => lock ? null : s.buttons.find(b => b.peg === seq[got]), tick(dt) { y = near(y, gy, dt, 4); if (spin) { spin += dt * 1.6; if (spin > 1) spin = 0; } },
    draw(t) { tuneFor('nights'); far('nightsky'); const x = W / 2; at(x, y + 60 + sin(t * 2) * 8, 1, () => { c.scale(face1 * (spin ? Math.cos(spin * TAU) : 1) || .01, 1); friend('pony', 0, 0, 1.05, { joy: gy < 430 ? 1 : 0 }); rafi(-14, -118, .7, { arms: joy ? 1 : .3 }); }); friend('princess', 120, 640, .9, { open: talking ? .6 : 0 }); const w = seq.length * 60; rr(W / 2 - w / 2 - 20, 22, w + 40, 60, 30, 'rgba(255,250,240,.93)'); seq.forEach((_, i) => circle(W / 2 + (i - (seq.length - 1) / 2) * 60, 52, 16, i < got ? '#19b5a5' : '#d5d8e8')); rounds(s, q, TOTAL); } };
};

/** What Happened First? The pictures of the story, to be put in order. */
const Steps = n => s => {
  homeButton(s); const SETS = STEPS_OF[n], TOTAL = SETS.length, w = 300; let q = 0, cards = [], got = 0, lock = 1, told = -1; const X = i => W / 2 + (i - (cards.length - 1) / 2) * (w + 40);
  function ask() { const S = SETS[q]; cards = S.map((z, k) => ({ p: z[0], label: z[1], id: lineId('N: ' + z[1]), k, wob: 0 })); do cards = shuffle(cards); while (cards.every((z, i) => z.k === i)); got = 0; lock = 1; say(['stepsgo'].concat(cards.map(z => z.id), 'stepsq'), () => { told = -1; lock = 0; }, id => { told = cards.findIndex(z => z.id === id); }); }
  return { start: ask, hint: () => { const i = lock ? -1 : cards.findIndex(z => z.k === got); return i < 0 ? null : { x: X(i), y: 380 }; },
    down(x, y) { if (lock) return; const i = cards.findIndex((_, j) => Math.abs(X(j) - x) < w / 2 && Math.abs(y - 380) < 190), z = cards[i]; if (!z || z.k < got) return; if (z.k !== got) { z.wob = 1; sfx.bad(); say([z.id, 'no2']); return; } got++; sfx.pop(); burst(X(i), 380, 14); if (got < cards.length) { say(z.id); return; } lock = 1; sfx.good(); burst(W / 2, 300, 30); say([z.id, praise()], () => after(.5, () => { if (++q < TOTAL) ask(); else win([], Steps(n)); })); },
    tick(dt) { cards.forEach(z => { z.wob = Math.max(0, z.wob - dt * 2); }); },
    draw(t) { lampRoom(t); plate('What happened first?', W / 2, 90, 58, 'ui-ribbon'); cards.forEach((z, i) => { const done = z.k < got; at(X(i) + sin(z.wob * 40) * 12 * z.wob, 380 + float(t + i, 2, 5), told === i ? 1.07 : 1, () => { if (told === i) glow(0, 0, 240, '255,230,110', .8); rr(-w / 2, -171, w, 360, 50, 'rgba(30,25,80,.28)'); rr(-w / 2, -180, w, 360, 50, done ? '#d9fbe9' : '#fffaf0'); item(z.p, 0, -30, 200); text(z.label, 0, 128, Math.min(36, 36 * (w - 24) / wide(z.label, 36)), INK); if (done) { circle(w / 2 - 30, -150, 34, '#19b5a5'); text(z.k + 1, w / 2 - 30, -150, 44, '#fff'); } }); }); rounds(s, q, TOTAL); } };
};
