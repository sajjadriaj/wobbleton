'use strict';
/* Games of the machine quest: guess, test, look, try again. A wrong guess shows what happens, it never says no. Loaded after lamp.js. */
const room9 = (t, n) => { tuneFor('science'); far(saga ? saga.bg : n); };

/** Beam: tap the mirrors to turn them, until the light reaches the lamp. '/' and '\\' as in real mirrors. */
const Beam = s => {
  homeButton(s); const lv = tier('beam'), TOTAL = 4, NX = 6, NY = 3, G = Math.min(150, (W - 330) / NX), X = i => W / 2 + (i - (NX - 1) / 2) * G, Y = j => 285 + j * 140; let q = 0, grid = [], goal = null, start0 = 0, ray = [], joy = 0;
  /** Follows the light: right first, then turned by every mirror. */
  function trace() { let x = -1, y = start0, dx = 1, dy = 0; const pts = [[x, y]]; for (let n = 0; n < 40; n++) { x += dx; y += dy; if (goal && x === goal[0] && y === goal[1]) { pts.push([x, y]); return { pts, hit: 1 }; } if (x < 0 || y < 0 || x >= NX || y >= NY) { pts.push([x, y]); return { pts, hit: 0 }; } const m = grid.find(z => z.x === x && z.y === y); if (m) { pts.push([x, y]); const k = m.up ? -1 : 1, a = dy * k; dy = dx * k; dx = a; } } return { pts, hit: 0 }; }
  function ask() {
    joy = 0; const M = 2 + (lv > 0 ? 1 : 0) + (lv > 1 ? 1 : 0); let ok = 0;
    while (!ok) { start0 = int9(0, NY - 1); goal = null; grid = []; let x = -1, y = start0, dx = 1, dy = 0, bad = 0; for (let k = 0; k < M && !bad; k++) { const room = dx ? (dx > 0 ? NX - 2 - x : x - 1) : dy > 0 ? NY - 1 - y : y, d = room < 1 ? 0 : int9(1, room); if (!d) { bad = 1; break; } for (let n = 0; n < d; n++) { x += dx; y += dy; if (grid.some(z => z.x === x && z.y === y)) bad = 1; } const up = Math.random() < .5 ? 1 : 0, kk = up ? -1 : 1; grid.push({ x, y, want: up, up, turn: 0 }); const a = dy * kk; dy = dx * kk; dx = a; } if (bad) continue; const room = dx ? (dx > 0 ? NX - 1 - x : x) : dy > 0 ? NY - 1 - y : y; if (room < 1) continue; goal = [x + dx * room, y + dy * room]; ok = trace().hit && !grid.some(z => z.x === goal[0] && z.y === goal[1]); if (ok) { shuffle(grid.slice()).slice(0, Math.min(M, 1 + q)).forEach(z => { z.up = 1 - z.up; }); if (trace().hit) ok = 0; } }
    ray = trace(); say(q ? [] : 'bm_go');
  }
  return { start: ask, hint: () => { const z = !joy && grid.find(m => m.up !== m.want); return z ? { x: X(z.x), y: Y(z.y) } : null; },
    down(x, y) { if (joy) return; const m = grid.find(z => Math.hypot(X(z.x) - x, Y(z.y) - y) < 66); if (!m) return; m.up = 1 - m.up; m.turn = 1; sfx.pop(); ray = trace(); if (!ray.hit) return; joy = .01; sfx.good(); burst(X(goal[0]), Y(goal[1]), 34); say(['bm_yes', praise()], () => after(.4, () => { if (++q < TOTAL) ask(); else win([], Beam); })); },
    tick(dt) { if (joy) joy += dt; grid.forEach(m => { m.turn = Math.max(0, m.turn - dt * 5); }); },
    draw(t) {
      room9(t, 'mirrors'); rr(X(0) - G * .95, 196, G * (NX + .9), 460, 60, 'rgba(24,20,70,.72)'); const pts = ray.pts.map(p => [X(p[0]), Y(p[1])]);
      [[26, 'rgba(255,235,120,.28)'], [12, 'rgba(255,240,150,.8)'], [5, '#fff']].forEach(([w, col]) => line(pts, col, w)); const e = pts[pts.length - 1]; if (!ray.hit) FXstar(e[0], e[1], t);
      put2x('torch', X(-1) + 6, Y(start0), 120, 0); grid.forEach(m => { const a = m.up ? -Math.PI / 4 : Math.PI / 4; at(X(m.x), Y(m.y), 1, () => { circle(0, 5, 56, 'rgba(10,8,40,.5)'); circle(0, 0, 56, '#8b6cf6'); }); at(X(m.x), Y(m.y), 1, () => { rr(-54, -11, 108, 22, 11, '#d9a13a'); rr(-48, -7, 96, 14, 7, '#e6f7ff'); }, a + m.turn * 1.2); });
      if (ray.hit) glow(X(goal[0]), Y(goal[1]), 150, '255,235,120', .95); friend('sunspark', X(goal[0]), Y(goal[1]) + 76, ray.hit ? .9 : .72, { open: ray.hit ? 1 : 0 }); rounds(s, q, TOTAL);
    } };
};
const poly = (p, col) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fillStyle = col; c.fill(); };
const int9 = (a, b) => Math.floor(rnd(a, b + 1)), FXstar = (x, y, t) => { for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + t * 3; line([[x, y], [x + Math.cos(a) * 24, y + sin(a) * 24]], 'rgba(255,240,160,.8)', 4); } };

/** Lever: hop on the plank. The same friend lifts more, the farther out. Weight times distance decides, as in real life. */
const Lever = s => {
  homeButton(s); const lv = tier('lever'), TOTAL = 4, SIDE = 4, U = Math.min(112, W * .085), CX = W / 2, CY = 540; let q = 0, load = 4, arm = 1, me = 1, spot9 = 0, tilt = -.22, want = -.22, lock = 1, joy = 0; const X = i => CX + i * U;
  const need = () => { for (let i = 1; i <= SIDE; i++) if (me * i > load * arm) return i; return SIDE; };
  function ask() { const P = [[[2, 1], [3, 1], [1, 2], [3, 1]], [[3, 1], [2, 1], [1, 3], [3, 1]], [[1, 3], [3, 1], [1, 2], [3, 1]]][lv]; [load, arm] = P[q]; spot9 = 0; want = -.22; lock = 0; joy = 0; say(q ? 'lv_again' : 'lv_go'); }
  return { start: ask, hint: () => lock ? null : { x: X(need()), y: CY - 40 },
    down(x, y) { if (lock || y < 330 || y > 700) return; const i = [1, 2, 3, 4].find(k => Math.abs(X(k) - x) < U / 2); if (!i) return; spot9 = i; lock = 1; sfx.boing(); const d = me * i - load * arm; want = d > 0 ? .22 : d < 0 ? -.22 : 0; after(.9, () => { if (d > 0) { joy = .01; sfx.good(); burst(X(-arm), 330, 30); say(['lv_yes', praise()], () => after(.3, () => { if (++q < TOTAL) ask(); else win([], Lever); })); } else say(d ? 'lv_more' : 'lv_even', () => { lock = 0; }); }); },
    tick(dt) { tilt = near(tilt, want, dt, 5); if (joy) joy += dt; },
    draw(t) {
      room9(t, 'ramps'); poly([[CX - 60, 660], [CX + 60, 660], [CX, CY + 6]], '#c0622b'); circle(CX, CY + 8, 20, '#ffc42e');
      at(CX, CY, 1, () => { sign('ui-wood', 0, 0, U * 9.2, 46); for (let i = 1; i <= SIDE; i++) { circle(i * U, -30, 30, 'rgba(255,255,255,.9)'); text(i, i * U, -30, 38, '#c0622b'); } if (spot9) friend('juno', spot9 * U, -20, .85, { look: -1, joy: joy ? 1 : 0 }); at(-arm * U, -24, 1, () => { for (let k = 0; k < load; k++) put('gearwheel', 92 / POSES.gearwheel[1], .5, 1 + k * .82); }); }, tilt);
      if (!spot9) friend('juno', W - 130, 720, .95, { look: -1 }); friend('tik', 120, 730, .9, { joy: joy ? 1 : 0 }); plate(joy ? 'Up it goes!' : 'Where should Juno stand?', W / 2, 92, 52, 'ui-ribbon'); rounds(s, q, TOTAL);
    } };
};

/** Circuit: put something into the gap. Metal lets the electricity through; other things do something silly. */
const CARRY = { spoon: 1, clip: 1, nail: 1, key: 1, coin: 1, sock: 0, leaf: 0, rubberduck: 0, cake: 0, feather: 0 };
const Circuit = s => {
  homeButton(s); const lv = tier('circuit'), TOTAL = 4, N = [3, 4, 5][lv], yes = deck(Object.keys(CARRY).filter(k => CARRY[k])), no = deck(Object.keys(CARRY).filter(k => !CARRY[k])), X = i => W / 2 + (i - (N - 1) / 2) * 176; let q = 0, opts = [], inn = null, age = 0, lock = 1, tried = {};
  const L = W * .25, R = W * .75, T = 210, B = 500;
  function ask() { const a = [yes()]; while (a.length < N) { const z = no(); if (!a.includes(z)) a.push(z); } opts = shuffle(a); inn = null; tried = {}; lock = 0; say(q ? 'cc_again' : 'cc_go'); }
  return { start: ask, hint: () => lock ? null : { x: X(opts.findIndex(o => CARRY[o])), y: 680 },
    down(x, y) { if (lock) return; const i = opts.findIndex((o, k) => o !== inn && Math.hypot(X(k) - x, 680 - y) < 84); if (i < 0) return; inn = opts[i]; age = .001; lock = 1; sfx.land(); after(.7, () => { if (CARRY[inn]) { sfx.good(); burst(W / 2, T, 34); say(['cc_yes', praise()], () => after(.4, () => { if (++q < TOTAL) ask(); else win([], Circuit); })); } else { tried[inn] = 1; sfx.boing(); say('cc_no', () => { inn = null; lock = 0; }); } }); },
    tick(dt) { if (age) age += dt; },
    draw(t) {
      room9(t, 'wires'); const on = inn && CARRY[inn] && age > .7, P = [[W / 2 - 95, B], [L, B], [L, T], [R, T], [R, B], [W / 2 + 95, B]]; line(P, '#3a2320', 22); line(P, '#e08a4a', 14); circle(W / 2 - 95, B, 17, '#ffc42e'); circle(W / 2 + 95, B, 17, '#ffc42e');
      if (on) { const per = 2 * (R - L) + 2 * (B - T); for (let i = 0; i < 14; i++) { let d = (t * 420 + i * per / 14) % per; const w = R - L, h = B - T, p = d < w ? [L + d, T] : d < w + h ? [R, T + d - w] : d < 2 * w + h ? [R - (d - w - h), B] : [L, B - (d - 2 * w - h)]; glow(p[0], p[1], 34, '255,240,120', 1); circle(p[0], p[1], 7, '#fff'); } glow(W / 2, T - 40, 250, '255,235,120', .95); }
      item('battery', L, (T + B) / 2, 150); at(W / 2, T - 30, 1, () => put('bulb', 190 / POSES.bulb[1], .5, .5)); friend('rumbo', R + 40, 640, .8, { look: -1, joy: on ? 1 : 0 });
      if (inn) at(W / 2, B + (CARRY[inn] ? 0 : Math.abs(sin(age * 9)) * -26), 1, () => item(inn, 0, 0, 130), CARRY[inn] ? 0 : sin(age * 14) * .5); else text('?', W / 2, B, 90, '#fff');
      opts.forEach((o, i) => { c.globalAlpha = o === inn ? .25 : tried[o] ? .5 : 1; circle(X(i), 688, 74, 'rgba(20,10,50,.35)'); circle(X(i), 680, 74, '#fffaf0'); item(o, X(i), 680, 104); c.globalAlpha = 1; }); rounds(s, q, TOTAL);
    } };
};

/** Fair test: three pots, only one thing is different. Guess which one grows best, then days go by. */
const Grow = s => {
  homeButton(s); const TOTAL = 3, X = i => W / 2 + (i - 1) * 300; let q = 0, pots = [], pick = -1, day = 0, lock = 1;
  function ask() { pots = shuffle(q === 0 ? [{ sun: 1, wet: 1 }, { sun: 1, wet: 0 }, { sun: 1, wet: 0, cake: 1 }] : q === 1 ? [{ sun: 1, wet: 1 }, { sun: 0, wet: 1 }, { sun: 0, wet: 1, sock: 1 }] : [{ sun: 1, wet: 1 }, { sun: 0, wet: 1 }, { sun: 1, wet: 0 }]); pick = -1; day = 0; lock = 1; say(['gw_go', ['gw_water', 'gw_light', 'gw_both'][q]], () => { lock = 0; }); }
  const good = p => p.sun && p.wet;
  return { start: ask, hint: () => lock ? null : { x: X(pots.findIndex(good)), y: 480 }, down(x, y) { if (lock) return; const i = [0, 1, 2].find(k => Math.abs(X(k) - x) < 130 && y > 200 && y < 700); if (i === undefined) return; pick = i; lock = 1; day = .001; sfx.pop(); say('gw_wait', () => after(1.4, () => { const right = good(pots[pick]); sfx.good(); burst(X(pots.findIndex(good)), 330, 34); say(right ? ['gw_yes', praise()] : 'gw_look', () => after(.5, () => { if (++q < TOTAL) ask(); else win([], Grow); })); })); },
    tick(dt) { if (day) day = Math.min(6, day + dt * 1.7); },
    draw(t) {
      room9(t, 'greenhouse'); const g = ease(clamp(day / 5, 0, 1));
      pots.forEach((p, i) => { const x = X(i), y = 610, ok = good(p); rr(x - 130, 200, 260, 450, 44, p.sun ? 'rgba(255,244,190,.72)' : 'rgba(30,30,80,.72)'); if (p.sun) pic('sun', x - 72, 262, 84, t * .3); else item('moon', x - 72, 262, 70); if (p.wet) put2x('can', x + 66, 262, 92); if (p.cake) item('cake', x + 66, 262, 76); if (p.sock) item('sock', x + 66, 262, 76); if (i === pick) { glow(x, 420, 190, '255,235,120', .6); badge('ui-tick', x + 104, 214, 54); }
        const h = 40 + g * (ok ? 190 : p.wet ? 90 : 14), droop = ok ? sin(t * 2 + i) * .04 : g * (p.wet ? .35 : 1.25), col = ok ? '#4fb84a' : p.wet ? '#d6dc8a' : lerp9(g); at(x, y - 78, 1, () => { rr(-7, -h, 14, h + 6, 7, col); [[-1, .5], [1, .75]].forEach(([d, k]) => at(d * 6, -h * k, 1, () => { c.beginPath(); c.ellipse(d * 26, 0, 28, 14, d * -.4, 0, TAU); c.fillStyle = col; c.fill(); })); if (ok && g > .75) put2x('sunflower', 0, -h - 20, 130 * (g - .75) * 4 + 1); else circle(0, -h, 15, col); }, droop); item('claypot', x, y - 26, 118); });
      if (day) plate('Day ' + Math.ceil(day), W / 2, 96, 62, 'ui-ribbon'); else plate('Which one will grow best?', W / 2, 96, 50, 'ui-ribbon'); friend('sprig', 80, 770, .8, { joy: day > 4 ? 1 : 0 }); rounds(s, q, TOTAL);
    } };
};
const lerp9 = g => g > .5 ? '#b08a4a' : '#8fb35a';

/** Pipes: long ones sing low, short ones sing high. Listen, and put them in order. */
const Pipes = s => {
  homeButton(s); const lv = tier('pipes'), TOTAL = 4, N = 3 + lv, X = i => W / 2 + (i - (N - 1) / 2) * 170, F = [196, 247, 311, 392, 494]; let q = 0, list = [], got = 0, low = 1, lock = 1; const len = k => 400 - k * 62;
  const tune9 = then => { list.slice().sort((a, b) => low ? a.k - b.k : b.k - a.k).forEach((p, i) => after(i * .4, () => { p.lit = 1; ring(F[p.k]); })); after(N * .4 + .3, then); };
  function ask() { list = shuffle([0, 1, 2, 3, 4].slice(0, N)).map(k => ({ k, lit: 0, on: 0, wob: 0 })); got = 0; low = q % 2 ? 0 : 1; lock = 0; say(low ? 'pp_low' : 'pp_high'); }
  return { start: ask, hint: () => { const w = low ? got : N - 1 - got, i = lock ? -1 : list.findIndex(p => p.k === w); return i < 0 ? null : { x: X(i), y: 560 }; },
    down(x, y) { if (lock) return; const i = list.findIndex((p, k) => Math.abs(X(k) - x) < 76); if (i < 0 || y < 180) return; const p = list[i]; p.lit = 1; ring(F[p.k]); if (p.on) return; if (p.k !== (low ? got : N - 1 - got)) { p.wob = 1; say(low ? 'pp_longer' : 'pp_shorter'); return; } p.on = 1; got++; burst(X(i), 640 - len(p.k), 12); if (got < N) return; lock = 1; tune9(() => { sfx.good(); say(praise(), () => after(.3, () => { if (++q < TOTAL) ask(); else win([], Pipes); })); }); },
    tick(dt) { list.forEach(p => { p.lit = Math.max(0, p.lit - dt * 1.7); p.wob = Math.max(0, p.wob - dt * 2); }); },
    draw(t) { room9(t, 'organ'); list.forEach((p, i) => { const x = X(i) + (p.lit ? sin(t * (22 + p.k * 14)) * 5 * p.lit : 0) + sin(p.wob * 40) * 9 * p.wob, h = len(p.k); shade(x, 660, 60); if (p.lit) glow(x, 660 - h / 2, h * .7, '255,235,120', p.lit * .8); at(x, 660, 1, () => { c.scale(1, 1); put('organpipe', h / POSES.organpipe[1]); }); if (p.on) badge('ui-tick', x + 44, 640, 44); }); friend('songspark', 96, 720, .95, { open: talking ? 1 : 0 }); friend('tik', W - 96, 740, .9, { look: -1 }); plate(low ? 'Low to high' : 'High to low', W / 2, 92, 58, 'ui-ribbon'); rounds(s, q, TOTAL); } };
};
