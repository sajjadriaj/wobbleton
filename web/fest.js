'use strict';
/* Games of the festival quest: Masks (mirror painting), Glyphs (picture writing), Beats (drum patterns), Weave (cloth patterns), Friends (who comes from where). Loaded after machine.js. */
const roomF = n => { tuneFor('fest'); far(saga ? saga.bg : n); };

/** Masks: the left half is painted; tap the squares that mirror it. One colour after the other. */
const Masks = s => {
  homeButton(s); const lv = tier('masks'), TOTAL = 3, NX = [2, 3, 3][lv], NY = [3, 4, 5][lv], G = Math.min(118, 460 / NY), CX = W / 2, TOP = 420 - NY * G / 2, COL = [1, 2, 3][lv]; let q = 0, left = [], done = [], cols = [], now = 0, joy = 0, wob = -1, wobT = 0, lock = 1;
  const RX = i => CX + (i % NX + .5) * G, LX = i => CX - (i % NX + .5) * G, Y = i => TOP + (Math.floor(i / NX) + .5) * G, rest = () => left.map((k, i) => k === now && !done[i] ? i : -1).filter(i => i >= 0);
  function ask() { cols = shuffle(PCOL).slice(0, COL); left = Array(NX * NY).fill(-1); const spots = shuffle(left.map((_, i) => i)); let k = 0; cols.forEach((_, j) => { for (let n = 0; n < (lv ? 2 : 3); n++) left[spots[k++]] = j; }); done = left.map(() => 0); now = 0; joy = 0; lock = 0; say(q ? 'ms_again' : 'ms_go'); }
  return { start: ask, hint: () => { const r = lock ? [] : rest(); return r.length ? { x: RX(r[0]), y: Y(r[0]) } : null; },
    down(x, y) { if (lock) return; const i = left.findIndex((_, k) => Math.abs(RX(k) - x) < G / 2 && Math.abs(Y(k) - y) < G / 2); if (i < 0 || done[i]) return; if (left[i] !== now) { wob = i; wobT = 1; sfx.boing(); say('ms_look'); return; } done[i] = 1; sfx.pop(); burst(RX(i), Y(i), 10, [cols[now]]); if (rest().length) return; if (++now < cols.length) { say('ms_next'); return; } lock = 1; joy = .01; sfx.good(); burst(CX, 380, 34); say(['ms_yes', praise()], () => after(.4, () => { if (++q < TOTAL) ask(); else win([], Masks); })); },
    tick(dt) { if (joy) joy += dt; wobT = Math.max(0, wobT - dt * 1.6); },
    draw(t) {
      roomF('dhaka'); const w = NX * G, h = NY * G; at(CX, 420, 1, () => { rr(-w - 26, -h / 2 - 20, w * 2 + 52, h + 52, 60, 'rgba(43,45,91,.25)'); rr(-w - 26, -h / 2 - 26, w * 2 + 52, h + 52, 60, '#fff6e2'); }, joy ? sin(joy * 9) * .04 : 0);
      left.forEach((k, i) => { [[LX(i), k >= 0], [RX(i) + (wob === i ? sin(wobT * 30) * 8 * wobT : 0), done[i]]].forEach(([x, on]) => { rr(x - G / 2 + 5, Y(i) - G / 2 + 5, G - 10, G - 10, 20, '#f1e2c4'); if (on) { circle(x, Y(i) + 4, G * .36, 'rgba(43,45,91,.2)'); circle(x, Y(i), G * .36, cols[k]); circle(x - G * .1, Y(i) - G * .12, G * .09, 'rgba(255,255,255,.6)'); } }); });
      if (wobT > 0 && wob >= 0) { c.strokeStyle = '#ffb02e'; c.lineWidth = 8; rr(LX(wob) - G / 2 + 2, Y(wob) - G / 2 + 2, G - 4, G - 4, 22, 'rgba(0,0,0,0)'); c.stroke(); }
      line([[CX, TOP - 14], [CX, TOP + h + 14]], '#ffb02e', 7); if (!joy) { glow(130, 330, 120, '255,235,150', .8); circle(130, 330, 56, cols[now]); } else [-1, 1].forEach(d => item('tigermask', CX + d * (w + 150), 400, 190)); friend('arif', W - 110, 760, .95, { look: -1, joy: joy ? 1 : 0 }); rounds(s, q, TOTAL);
    } };
};

/** Glyphs: old Egyptian pictures that stand for sounds. The key hangs on the wall; on Hard it is covered after a look. */
const GLYPH = { m: 'owl', n: 'water', r: 'lips', b: 'foot', t: 'loaf' };
const glyph = (k, x, y, h) => { if (k !== 'n') return item(GLYPH[k], x, y, h); const p = []; for (let i = 0; i < 9; i++) p.push([x - h * .48 + i * h * .12, y + (i % 2 ? -1 : 1) * h * .13]); line(p, '#1f6fc4', h * .12); line(p, '#4aa8ff', h * .07); };
const Glyphs = s => {
  homeButton(s); const lv = tier('glyphs'), TOTAL = 4, ALLK = ['m', 'n', 'r', 'b', 't'].slice(0, 3 + lv), LEN = 2 + (lv > 0), CWI = 150, X = i => W / 2 + (i - (LEN - 1) / 2) * 190, OX = i => W / 2 + (i - (ALLK.length - 1) / 2) * 164, KX = i => W / 2 + (i - (ALLK.length - 1) / 2) * CWI; let q = 0, msg = [], got = 0, joy = 0, lock = 1, look = 0, bad = '', badT = 0;
  function ask() { msg = []; while (msg.length < LEN) { const z = pickOf(ALLK); if (msg[msg.length - 1] !== z) msg.push(z); } got = 0; joy = 0; lock = 0; look = lv > 1 && q ? 0 : 6; say(q ? 'gl_again' : 'gl_go'); }
  return { start: ask, hint: () => lock ? null : { x: OX(ALLK.indexOf(msg[got])), y: 690 },
    down(x, y) { if (lock) return; if (lv > 1 && y < 220 && x > 140) { look = 4; sfx.tap(); return; } const i = ALLK.findIndex((_, k) => Math.hypot(OX(k) - x, 690 - y) < 76); if (i < 0) return; const k = ALLK[i]; if (k !== msg[got]) { bad = k; badT = 1; look = 5; sfx.boing(); say('gl_' + msg[got]); return; } got++; sfx.pop(); burst(X(got - 1), 420, 14); say('l_' + k); if (got < LEN) return; lock = 1; joy = .01; after(.8, () => { sfx.good(); burst(W / 2, 400, 34); say(['gl_yes', praise()], () => after(.3, () => { if (++q < TOTAL) ask(); else win([], Glyphs); })); }); },
    tick(dt) { if (joy) joy += dt; badT = Math.max(0, badT - dt * 1.6); if (lv > 1) look = Math.max(0, look - dt); },
    draw(t) {
      roomF('nile'); const wide1 = ALLK.length * CWI + 40; rr(W / 2 - wide1 / 2, 66, wide1, 156, 30, '#e8c78a'); rr(W / 2 - wide1 / 2 + 8, 74, wide1 - 16, 140, 24, '#fbe9c3');
      if (lv < 2 || look > 0) ALLK.forEach((k, i) => { glyph(k, KX(i), 122, 84); text(k.toUpperCase(), KX(i), 188, 44, '#c0622b'); }); else { pic('key', W / 2 - 60, 144, 70); text('?', W / 2 + 40, 144, 90, '#c0622b'); }
      msg.forEach((k, i) => { const on = i < got; rr(X(i) - 84, 290, 168, 268, 28, 'rgba(90,60,20,.3)'); rr(X(i) - 84, 282, 168, 268, 28, i === got && !joy ? '#fff3c9' : '#f3d9a4'); glyph(k, X(i), 372 - (joy ? Math.abs(sin(t * 5 + i)) * 12 : 0), 124); text(on ? k.toUpperCase() : '?', X(i), 500, 78, on ? '#19b5a5' : 'rgba(192,98,43,.4)'); });
      ALLK.forEach((k, i) => { const x = OX(i) + (bad === k ? sin(badT * 30) * 9 * badT : 0); circle(x, 698, 70, 'rgba(43,45,91,.25)'); circle(x, 690, 70, '#fff'); text(k.toUpperCase(), x, 690, 80, PCOL[i]); }); friend('omar', 96, 770, .9, { joy: joy ? 1 : 0 }); rounds(s, q, TOTAL);
    } };
};

/** Beats: a big drum (boom) and a small one (tap). Listen, then play it back. */
const Beats = s => {
  homeButton(s); const LEN = [[2, 3, 3, 4], [3, 4, 4, 5], [4, 5, 5, 6]][tier('beats')], TOTAL = LEN.length, X = [W * .34, W * .66], who = saga && saga.bg === 'rio' ? 'davi' : 'amani', hit = [0, 0]; let q = 0, seq = [], k = 0, mode = 'wait', clock1 = 0, joy = 0;
  const strike = i => { hit[i] = 1; i ? (sfx.tap(), ring(523)) : (sfx.land(), ring(131)); }, show = () => { mode = 'show'; k = 0; clock1 = .4; };
  function ask() { seq = []; while (seq.length < LEN[q]) seq.push(Math.random() < .5 ? 0 : 1); if (seq.every(z => z === seq[0])) seq[seq.length - 1] = 1 - seq[0]; mode = 'wait'; k = 0; joy = 0; say(q ? 'bt_again' : 'bt_go', show); }
  return { start: ask, hint: () => mode === 'play' ? { x: X[seq[k]], y: 500 } : null,
    down(x, y) { if (mode !== 'play' || y < 260 || y > 720) return; const i = Math.abs(x - X[0]) < 180 ? 0 : Math.abs(x - X[1]) < 180 ? 1 : -1; if (i < 0) return; strike(i); if (i !== seq[k]) { mode = 'wait'; say('bt_listen', show); return; } burst(X[i], 380, 8); if (++k < seq.length) return; mode = 'wait'; joy = .01; after(.5, () => { sfx.good(); burst(W / 2, 320, 34); say(praise(), () => after(.3, () => { if (++q < TOTAL) ask(); else win([], Beats); })); }); },
    tick(dt) { if (joy) joy += dt; hit[0] = Math.max(0, hit[0] - dt * 3); hit[1] = Math.max(0, hit[1] - dt * 3); if (mode !== 'show') return; clock1 -= dt; if (clock1 > 0) return; if (k < seq.length) { const i = seq[k++]; strike(i); clock1 = i ? .5 : .8; } else { mode = 'wait'; k = 0; say('echoyou', () => { mode = 'play'; }); } },
    draw(t) {
      roomF('lamu'); [0, 1].forEach(i => { const h = i ? 210 : 340, y = 690 - h / 2; shade(X[i], 690, i ? 80 : 120); if (hit[i]) glow(X[i], y, h * .8, '255,235,130', hit[i]); at(X[i], 690, 1, () => { c.scale(1 + hit[i] * .07, 1 - hit[i] * .08); put('ngoma', h / POSES.ngoma[1], .5, 1); }); });
      const n = seq.length, gap = 104; rr(W / 2 - n * gap / 2 - 24, 150, n * gap + 48, 124, 62, 'rgba(255,250,235,.92)'); seq.forEach((z, i) => { const x = W / 2 + (i - (n - 1) / 2) * gap, on = i < k || joy; circle(x, 212, z ? 24 : 44, on ? (z ? '#2f9bff' : '#ff7a59') : 'rgba(43,45,91,.16)'); }); friend(who, 100, 770, .95, { joy: joy ? 1 : 0 }); friend('flick', W - 100, 770, .9, { look: -1, joy: joy || hit[1] > .5 ? 1 : 0 }); rounds(s, q, TOTAL);
    } };
};

/** Weave: every row repeats a colour pattern. Choose the thread that comes next. */
const Weave = s => {
  homeButton(s); const lv = tier('weave'), TOTAL = 3, NX = 8, NY = 4, COL = [2, 3, 3][lv], G = Math.min(98, (W - 330) / NX), X = i => W / 2 + (i - (NX - 1) / 2) * G, Y = j => 210 + j * 88, OX = i => W / 2 + (i - (COL - 1) / 2) * 200; let q = 0, cols = [], cells = [], gaps = [], joy = 0, lock = 1, bad = -1, badT = 0;
  function ask() { cols = shuffle(PCOL).slice(0, COL); const f = [['ab', 'aabb'], ['abc', 'aabc'], ['abcb', 'aabbc', 'abc']][lv], pat = pickOf(f), step = lv > 0 ? 1 : 0; cells = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) cells.push('abc'.indexOf(pat[(i + j * step) % pat.length])); const from = NX * (NY - 1) + 4; gaps = lv > 1 ? [NX * 2 + 6, NX * 2 + 7, from, from + 1, from + 2, from + 3] : [from, from + 1, from + 2, from + 3]; joy = 0; lock = 0; say(q ? 'wv_again' : 'wv_go'); }
  return { start: ask, hint: () => lock ? null : { x: OX(cells[gaps[0]]), y: 675 },
    down(x, y) { if (lock) return; const i = cols.findIndex((_, k) => Math.hypot(OX(k) - x, 675 - y) < 86); if (i < 0) return; if (i !== cells[gaps[0]]) { bad = i; badT = 1; sfx.boing(); say('wv_look'); return; } const g = gaps.shift(); sfx.pop(); burst(X(g % NX), Y(Math.floor(g / NX)), 10, [cols[i]]); if (gaps.length) return; lock = 1; joy = .01; after(.4, () => { sfx.good(); burst(W / 2, 330, 34); say(['wv_yes', praise()], () => after(.3, () => { if (++q < TOTAL) ask(); else win([], Weave); })); }); },
    tick(dt) { if (joy) joy += dt; badT = Math.max(0, badT - dt * 1.6); },
    draw(t) {
      roomF('andes'); const w = NX * G; rr(W / 2 - w / 2 - 34, 128, w + 68, 28, 14, '#a5673f'); rr(W / 2 - w / 2 - 34, 534, w + 68, 28, 14, '#a5673f'); rr(W / 2 - w / 2 - 6, 150, w + 12, 392, 10, '#fff3dc'); for (let i = 0; i <= NX * 2; i++) line([[W / 2 - w / 2 + i * G / 2, 150], [W / 2 - w / 2 + i * G / 2, 540]], 'rgba(165,103,63,.35)', 3);
      cells.forEach((k, n) => { const x = X(n % NX), j = Math.floor(n / NX), y = Y(j) + (joy ? sin(t * 5 + n % NX * .7) * 7 : 0); if (gaps.includes(n)) { if (n === gaps[0]) { rr(x - G / 2 + 6, y - 36, G - 12, 72, 16, 'rgba(255,196,46,.45)'); text('?', x, y, 52, '#c0622b'); } return; } rr(x - G / 2 + 1, y - 40, G - 2, 80, 14, cols[k]); for (let z = -1; z < 2; z++) line([[x - G * .36, y + z * 22 + 6], [x, y + z * 22 - 6], [x + G * .36, y + z * 22 + 6]], 'rgba(255,255,255,.35)', 5); });
      cols.forEach((col, i) => { const x = OX(i) + (bad === i ? sin(badT * 30) * 9 * badT : 0); circle(x, 684, 76, 'rgba(43,45,91,.25)'); circle(x, 675, 76, col); for (let z = -2; z < 3; z++) { c.beginPath(); c.ellipse(x, 675, 68, Math.abs(z) * 24 + 6, .6, 0, Math.PI); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 5; c.stroke(); } }); friend('killa', 100, 770, .95, { joy: joy ? 1 : 0 }); item('fluff', W - 110, 690, 170); rounds(s, q, TOTAL);
    } };
};

/** Friends: a guest says hello; which flag belongs to them? */
const HOMEOF = { arif: 'bangladesh', omar: 'egypt', hana: 'japan', killa: 'peru', amani: 'kenya', davi: 'brazil' };
const Friends = s => {
  homeButton(s); const lv = tier('friends'), order = shuffle(Object.keys(HOMEOF)), TOTAL = 6, N = 3 + (lv > 0), X = i => W / 2 + (i - (N - 1) / 2) * Math.min(270, (W - 60) / N), other = lv > 1 ? ['india', 'italy', 'mexico', 'turkey', 'canada', 'france'] : []; let q = 0, who = '', opts = [], gone = [], joy = 0, lock = 1, age = 0;
  function ask() { who = order[q]; const right = HOMEOF[who]; opts = shuffle([right].concat(shuffle(Object.values(HOMEOF).concat(other).filter(z => z !== right)).slice(0, N - 1))); gone = []; joy = 0; age = 0; lock = 0; say(['fr_' + who].concat(q ? [] : 'fr_go')); }
  return { start: ask, hint: () => lock ? null : { x: X(opts.indexOf(HOMEOF[who])), y: 640 },
    down(x, y) { if (lock) return; const i = opts.findIndex((o, k) => !gone.includes(o) && Math.abs(X(k) - x) < 120 && Math.abs(640 - y) < 100); if (i < 0) return; if (opts[i] !== HOMEOF[who]) { gone.push(opts[i]); sfx.boing(); say(['cn_' + opts[i], 'fr_' + who]); return; } lock = 1; joy = .01; sfx.good(); burst(W / 2, 330, 34); say(['cn_' + opts[i], praise()], () => after(.3, () => { if (++q < TOTAL) ask(); else win([], Friends); })); },
    tick(dt) { age += dt; if (joy) joy += dt; },
    draw(t) { roomF('bigparade'); const a = ease(clamp(age * 1.6, 0, 1)); friend(who || 'arif', lerp(-160, W / 2, a), 520, 1.45, { joy: joy ? 1 : 0, open: talking ? 1 : 0 }); friend('pom', 130, 560, .95, {}); opts.forEach((o, i) => { c.globalAlpha = gone.includes(o) ? .25 : 1; flag(o, X(i), 640 - (joy && o === HOMEOF[who] ? Math.abs(sin(t * 5)) * 16 : 0), 210, joy && o === HOMEOF[who]); c.globalAlpha = 1; }); rounds(s, q, TOTAL); } };
};
