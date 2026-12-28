'use strict';
/* Maths games: Cloud Hop, Skate Dash, Rocket Count, Egg Nest, Snack Party. */
const nums = n => 'n' + n;
/** Two wrong numbers that are easy to mix up with v. */
const wrongs = (v, n, max) => shuffle([...new Set([v + 1, v - 1, v + n, v + 2, v - 2, n > 1 ? v + n - 1 : v + 3, v + 4])].filter(q => q > 0 && q !== v && q <= (max || 109))).slice(0, 2);

/** "Pick a number to count by": ten big buttons. */
const PickNumber = (title, next) => s => {
  homeButton(s); const lv = playing ? tier(playing.id) : 1, list = lv < 1 ? [1, 2, 5, 10] : lv > 1 ? [2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], per = list.length > 4 ? 5 : 4, gap = Math.min(lv < 1 ? 250 : 205, (W - 120) / per);
  list.forEach((n, i) => { const r = Math.floor(i / per), inRow = Math.min(per, list.length - r * per); button(s, { x: W / 2 + (i % per - (inRow - 1) / 2) * gap, y: list.length < 5 ? 490 : r ? 590 : 380, r: lv < 1 ? 100 : 80, n, fn: () => { say(nums(n)); after(.45, () => go(next(n))); }, draw: b => { clay(d => circle(0, d, b.r), PAL[n - 1], b.r); text(n, 0, 0, b.r * 1.1, '#fff'); } }); });
  return { start() { say([title, 'pick']); }, hint: () => s.buttons[2], draw(t) { hills(0); boing(W / 2, 236, .92, { arms: .4 + .4 * sin(t * 3), look: sin(t) }); } };
};
/** 5, 10, 15, ? along the top of the screen. */
function trail(n, k, total, val) {
  val = val || (i => n * i);
  const show = Math.min(total, 10), w = Math.min(92, (W - 260) / show), x0 = W / 2 - w * (show - 1) / 2; rr(x0 - w / 2 - 12, 22, w * show + 24, 78, 39, 'rgba(255,255,255,.88)');
  for (let i = 1; i <= show; i++) { const x = x0 + (i - 1) * w; if (i <= k) text(val(i), x, 61, 40, PAL[n - 1]); else if (i === k + 1) { circle(x, 61, 28 + 2 * sin(time * 5), '#ffc42e'); text('?', x, 61, 40, '#fff'); } else circle(x, 61, 8, 'rgba(43,45,91,.2)'); }
}

/** Cloud Hop: tap the cloud with the next number, all the way up to the moon. */
const Hop = n => s => {
  homeButton(s); const rows = [], lane = i => W * [.22, .5, .78][i], rowY = k => 670 - k * 300, TOP = 10;
  let k = 0, cam = 0, jump = null, x = W / 2, y = rowY(0), shake = 0, sq = 0; const down = level('hop') > 1, val = q => down ? n * (TOP - q) : n * q, step = down ? 'minus' : 'plus';
  const row = q => { const v = val(q), vals = shuffle([v, ...wrongs(v, n)]); rows[q] = vals.map((val, i) => ({ val, x: lane(i), ok: val === v, bad: 0 })); };
  row(1);
  const ask = () => say(k ? [nums(val(k)), step, nums(n)] : [down ? 'byback' : 'by', nums(n), 'hopgo'].concat(down ? nums(val(0)) : []));
  return {
    start: ask, hint: () => { const g = !jump && rows[k + 1] && rows[k + 1].find(q => q.ok); return g && { x: g.x, y: rowY(k + 1) + cam }; },
    down(px, py) {
      if (jump || k >= TOP) return;
      for (const g of rows[k + 1]) if (!g.bad && Math.hypot((px - g.x) * .75, py - (rowY(k + 1) + cam)) < 105) {
        if (g.ok) { jump = { t: 0, x0: x, y0: y, x1: g.x, y1: rowY(k + 1) }; sfx.boing(); say(nums(g.val)); s.missed = 0; }
        else { g.bad = .01; shake = 1; sfx.bad(); say(k || down ? ['no1', nums(val(k)), step, nums(n)] : ['no1', nums(n)]); }
      }
    },
    tick(dt) {
      shake = Math.max(0, shake - dt * 2); sq = near(sq, 0, dt, 7); for (const r of rows) if (r) for (const g of r) if (g.bad) g.bad = Math.min(1, g.bad + dt * 1.6);
      if (jump) { jump.t += dt * 1.5; const q = Math.min(1, jump.t); x = lerp(jump.x0, jump.x1, q); y = lerp(jump.y0, jump.y1, q) - sin(q * Math.PI) * 130;
        if (q >= 1) { jump = null; k++; sq = .3; sfx.land(); burst(x, y + cam, 16, ['#fff', '#ffe27a']); if (k < TOP) row(k + 1); else { after(1, () => win('moon', PickNumber('g_hop', Hop))); } } }
      cam = near(cam, 670 - rowY(k), dt, 3.2);
    },
    draw(t) {
      const f = clamp(cam / (300 * TOP), 0, 1), mix = (a, b) => 'rgb(' + a.map((v, i) => Math.round(lerp(v, b[i], f))) + ')';
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mix([120, 205, 255], [30, 32, 84])); g.addColorStop(1, mix([214, 243, 255], [96, 84, 178])); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 40; i++) starDot(i * 331 % W, ((i * 197 + cam * .15) % H), f * (.4 + .6 * Math.abs(sin(t * 2 + i))));
      if (cam < 700) { c.save(); c.translate(0, cam * .9); c.beginPath(); c.moveTo(0, H); for (let q = 0; q <= W + 20; q += 20) c.lineTo(q, 700 + sin(q / 190) * 30); c.lineTo(W + 20, H + 300); c.lineTo(0, H + 300); c.fillStyle = '#7fd68f'; c.fill(); c.restore(); }
      const my = rowY(TOP) + cam - 390; if (my > -260) { circle(W / 2, my, 190, '#fff1b8'); circle(W / 2 - 60, my - 40, 30, '#f5dc8a'); circle(W / 2 + 70, my + 30, 42, '#f5dc8a'); circle(W / 2 + 40, my - 90, 18, '#f5dc8a'); eye(W / 2 - 30, my + 40, 22, 0, blink(5)); eye(W / 2 + 36, my + 40, 22, 0, blink(5)); mouth(W / 2 + 3, my + 80, 20, k === TOP ? .8 : 0); }
      puff(k ? rows[k].find(q => q.ok).x : W / 2, rowY(k) + cam + 26, 1.35, '#fff');
      if (k < TOP) rows[k + 1].forEach((g, i) => { if (g.bad >= 1) return; const yy = rowY(k + 1) + cam + sin(t * 2 + i * 2) * 8 + g.bad * 90; c.globalAlpha = 1 - g.bad; puff(g.x, yy, 1.35, g.bad ? '#aab4cf' : '#fff'); text(g.val, g.x + 8, yy + 2, 84, g.bad ? '#fff' : PAL[(i + n) % 10]); c.globalAlpha = 1; });
      boing(x + sin(t * 50) * 8 * shake, y + cam + 14, .95, { sq: jump ? -.18 : sq, arms: jump ? 1 : .15, open: jump ? 1 : shake ? .5 : 0, look: sin(t * .8) }); trail(n, k, TOP, val); if (down && !k) text(val(0), x, y + cam + 64, 60, INK);
    }
  };
};
function starDot(x, y, a) { c.globalAlpha = a; circle(x, y, 3, '#fff'); c.globalAlpha = 1; }

/** Skate Dash: three lanes, balloons with numbers, steer into the next one. */
const Dash = n => s => {
  homeButton(s); const lanes = [320, 480, 640], X = 330; const lv = level('dash'), down = lv > 1, val = q => down ? n * (10 - q) : n * q; let k = 0, lane = 1, y = 480, far = 0, boost = 0, spin = 0, gate = null, berries = [], told = false, done = false;
  const newGate = () => { const v = val(k + 1); gate = { x: W + 260, vals: shuffle([v, ...wrongs(v, n)]), v, hit: 0 }; const l = Math.floor(rnd(0, 3)); berries = [0, 1, 2].map(i => ({ x: W + 620 + i * 90, l })); };
  return {
    start() { say([down ? 'byback' : 'by', nums(n), 'dashgo'].concat(down ? nums(val(0)) : [])); after(1.5, newGate); },
    hint: () => gate && !gate.hit && gate.x < W - 100 && lane !== gate.vals.indexOf(gate.v) ? { x: X + 260, y: lanes[gate.vals.indexOf(gate.v)] } : null,
    down(px, py) { lane = py < 400 ? 0 : py < 560 ? 1 : 2; sfx.pop(); }, move(px, py) { lane = py < 400 ? 0 : py < 560 ? 1 : 2; },
    tick(dt) {
      boost = Math.max(0, boost - dt * .8); spin = Math.max(0, spin - dt); const v = (done ? 700 : spin ? 110 : [205, 250, 290][lv] + k * 14 + boost * 620); far += v * dt; y = near(y, lanes[lane], dt, 9);
      for (const b of berries) { b.x -= v * dt; if (!b.eaten && Math.abs(b.x - X - 60) < 50 && b.l === lane) { b.eaten = 1; sfx.pop(); burst(b.x, lanes[b.l] - 40, 5, ['#ff5d6e'], 220); } }
      if (!gate) return; gate.x -= v * dt;
      if (!gate.hit && gate.x < X + 130) {
        gate.hit = 1; gate.got = lane;
        if (gate.vals[lane] === gate.v) { k++; boost = 1; sfx.zoom(); sfx.good(); burst(gate.x, lanes[lane] - 60, 26); say(nums(gate.v)); if (k === 10) { done = true; gate = null; after(1.6, () => win('finish', PickNumber('g_dash', Dash))); return; } }
        else { spin = 1.1; sfx.bad(); say(k || down ? ['no2', nums(val(k)), down ? 'minus' : 'plus', nums(n)] : ['no2', nums(n)]); }
      }
      if (gate.x < -160) newGate();
    },
    draw(t) {
      hills(far, 'warm'); c.fillStyle = '#e9d3a4'; c.fillRect(0, 254, W, 466); c.fillStyle = grad(0, 268, 0, 708, ['#9a8fc9', '#8177b8', '#6f66a8']); c.fillRect(0, 268, W, 438); c.fillStyle = 'rgba(40,20,80,.16)'; c.fillRect(0, 268, W, 12);
      c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < W / 150 + 2; i++) for (const ly of [410, 562]) rr(i * 150 - far % 150, ly, 74, 9, 4, 'rgba(255,255,255,.55)');
      rr(X + 90, lanes[lane] - 62, W, 124, 0, 'rgba(255,255,255,.12)');
      for (const b of berries) if (!b.eaten) { circle(b.x, lanes[b.l] - 30, 19, '#ff5d6e'); oval(b.x + 5, lanes[b.l] - 52, 10, 5, '#3fae49', -.4); }
      const front = [];
      if (gate) gate.vals.forEach((v, i) => front.push([lanes[i], () => { if (gate.hit && gate.got === i) return; const by = lanes[i] - 34 + sin(t * 3 + i) * 5; line([[gate.x, by + 60], [gate.x, lanes[i] + 44]], '#fff', 4); at(gate.x, by, 1, () => clay(d => circle(0, d, 63), PAL[(i * 3 + k) % 10], 63)); text(v, gate.x, by, v > 99 ? 54 : 66, '#fff'); }]));
      front.push([y + 1, () => { shade(X, y + 44, 120); zip(X, y + 44, .92, { fire: spin ? 0 : .25 + boost * .75, rot: spin ? sin(spin * 12) * .25 : boost * -.06, open: boost ? 1 : spin ? .5 : 0 }); }]); front.sort((a, b) => a[0] - b[0]).forEach(f => f[1]());
      trail(n, k, 10, val);
    }
  };
};

/** Shared by the quiz games: three or four number buttons, one right. */
function answers(s, vals, right, y, onRight, onWrong) {
  s.quiz = s.quiz || []; s.buttons = s.buttons.filter(b => !b.answer); const gap = 170;
  vals.forEach((v, i) => button(s, { answer: 1, right: v === right, quiet: 1, x: W / 2 + (i - (vals.length - 1) / 2) * gap, y, r: 68, fn: b => { if (s.lock || b.gone) return; if (v === right) { s.lock = 1; sfx.good(); burst(b.x, b.y, 22); onRight(); } else { b.gone = 1; sfx.bad(); onWrong(); } },
    draw: b => { c.globalAlpha = b.gone ? .25 : 1; clay(d => circle(0, d, b.r), PAL[(i * 2 + 4) % 10], b.r); text(v, 0, 0, 76, '#fff'); c.globalAlpha = 1; } }));
}
const rightAnswer = s => () => !s.lock && s.buttons.find(b => b.right);
const equation = (parts, y) => { const size = 96, ws = parts.map(p => wide(p[0], size) + 34); let x = W / 2 - ws.reduce((a, b) => a + b, 0) / 2; rr(x - 26, y - 62, W - 2 * x + 52, 124, 40, 'rgba(255,255,255,.92)'); parts.forEach((p, i) => { text(p[0], x + ws[i] / 2, y, size, p[1]); x += ws[i]; }); };
const choices3 = (v, max) => shuffle([v, ...wrongs(v, 3, Math.max(5, max))]);
const praise = () => 'yes' + Math.ceil(Math.random() * 5), rounds = (s, i, total) => { for (let k = 0; k < total; k++) starShape(W - 70 - (total - 1 - k) * 44, 60, 14, k < i ? '#ffc42e' : 'rgba(43,45,91,.15)'); };
/** Counts items aloud, one by one; show(i) is told which. */
function countAloud(s, n, show, done, start) { let i = start || 0; (function one() { if (i >= n) { show(-1); if (done) done(); return; } show(i++); say(nums(i), () => scene === s && one()); })(); }

/** Rocket Count: add Mumbles to the crew, or wave some goodbye. */
const Rocket = s => {
  homeButton(s); const TOTAL = 5, most = [5, 8, 10, 10, 15, 20][clamp(level('rocket'), 0, 5)]; let q = 0, a, b, sum, take, crew, hot = -1, fly = 0, slips = 0, know = false;
  const spot = (i, all) => all <= 5 ? { x: W * .36 + (i - (all - 1) / 2) * 138, y: 500 } : { x: (all > 10 ? W * .08 : W * .36 - 230) + (i % 5) * (all > 10 ? 86 : 115) + (all > 10 && i >= 10 ? 440 : 0), y: 420 + (Math.floor(i / 5) % 2) * 150 }, big = () => crew.length <= 5 ? 1.15 : crew.length <= 10 ? .95 : .74;
  function ask() {
    graded('rocket', !q); take = q % 2 === 1; hot = -1; fly = 0; know = false; s.lock = 1; s.buttons = s.buttons.filter(z => !z.answer);
    if (take) { a = Math.floor(rnd(3, most + 1)); b = Math.floor(rnd(1, a)); sum = a - b; } else { sum = Math.floor(rnd(Math.max(2, most / 3), most + 1)); a = Math.max(1, Math.min(10, Math.floor(rnd(Math.max(1, sum - 10), sum)))); b = sum - a; }
    crew = Array.from({ length: take ? a : sum }, (_, i) => { const p = spot(i, take ? a : sum); return { i, x: p.x - 700, y: p.y, tx: p.x, ty: p.y, late: !take && i >= a, off: take && i >= a - b, col: !take && i >= a ? 2 : 0 }; });
    say(q ? [nums(a)] : ['g_rocket', nums(a)], () => { crew.forEach(m => { if (m.late) m.come = 1; if (m.off) m.away = .01; }); mumbleTalk(); say([take ? 'minus' : 'plus', nums(b), take ? 'left' : 'rocketgo'], () => { s.lock = 0; }); answers(s, choices3(sum, most), sum, 700, right, wrong); });
  }
  const line1 = () => crew.filter(m => !m.off);
  function wrong() { slips++; s.lock = 1; say('countall', () => countAloud(s, sum, i => { hot = i; if (i >= 0) sfx.pop(); }, () => { s.lock = 0; })); }
  function right() {
    know = true; say([praise(), nums(a), take ? 'minus' : 'plus', nums(b), 'equals', nums(sum)], () => { line1().forEach((m, i) => { m.go = -i * .12; }); after(line1().length * .12 + .8, () => { say('liftoff'); after(2, () => { fly = .01; sfx.rocket(); }); after(3.4, () => { if (++q < TOTAL) ask(); else { win([], Rocket); } }); }); });
  }
  const RX = W * .85;
  return {
    start: ask, hint: rightAnswer(s),
    tick(dt) { if (!crew) return; for (const m of crew) { if (!m.late || m.come) m.x = near(m.x, m.tx, dt, 3.5); if (m.away) m.away += dt; if (m.go !== undefined) m.go += dt * 1.8; } if (fly) fly += dt; },
    draw(t) {
      hills(0, 'pink'); const up = fly ? fly * fly * 620 : 0, sh = fly ? rnd(-3, 3) : 0; oval(RX, 604, 130, 26, '#8b93c9'); rocket(RX + sh, 600 - up, 1, know ? line1().filter(m => m.go > 1).length : 0, fly);
      if (!crew) return;
      crew.forEach((m, i) => {
        if (m.go > 1) return; let x = m.x, y = m.y, sc = big(), o = {};
        if (m.go > 0) { const k = m.go; x = lerp(m.tx, RX, k); y = lerp(m.ty, 380, k) - sin(k * Math.PI) * 150; sc *= 1 - k * .5; o.open = 1; }
        if (m.away) { y -= Math.pow(m.away, 1.6) * 170; x += sin(m.away * 3) * 20; if (y < -160) return; const by = y - 250 * sc; line([[x, y - 140 * sc], [x, by + 40]], '#fff', 4); oval(x, by, 32, 40, PAL[i % 10]); }
        if (!m.go && !m.away && Math.abs(m.tx - m.x) > 14) o.walk = 1; if (hot === i) { y -= 26; sc *= 1.15; o.open = 1; text(i + 1, x, y - 190 * sc, 60, INK); }
        else if (know && !m.go) y -= Math.abs(sin(t * 7 + i)) * 24;
        if (!m.go && !m.away) shade(x, m.y, 42 * sc); mumble(x, y, sc, m.col, o);
      });
      equation([[a, '#ff5d8f'], [take ? '−' : '+', INK], [b, '#2f9bff'], ['=', INK], [know ? sum : '?', know ? '#19b5a5' : '#ffb02e']], 170); rounds(s, q, TOTAL);
    }
  };
};
function rocket(x, y, k, crew, fire) {
  at(x, y, k, () => { if (fire) for (const [q, col] of [[1, '#ff7a2e'], [.55, '#ffd84d']]) { c.beginPath(); c.moveTo(-46 * q, -20); c.quadraticCurveTo(0, 190 * q + rnd(0, 40), 46 * q, -20); c.fillStyle = col; c.fill(); }
    for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 70, -130); c.quadraticCurveTo(d * 140, -80, d * 122, 4); c.lineTo(d * 60, -30); c.fillStyle = '#ff5d8f'; c.fill(); }
    c.beginPath(); c.moveTo(-72, -20); c.bezierCurveTo(-112, -190, -60, -330, 0, -384); c.bezierCurveTo(60, -330, 112, -190, 72, -20); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.moveTo(-59, -300); c.quadraticCurveTo(-34, -352, 0, -384); c.quadraticCurveTo(34, -352, 59, -300); c.closePath(); c.fillStyle = '#2f9bff'; c.fill(); rr(-72, -44, 144, 26, 10, '#5b5f97');
    circle(0, -200, 56, '#5b5f97'); circle(0, -200, 45, '#bfe8ff'); if (crew) text(crew, 0, -200, 56, INK); else { c.save(); circle(0, -200, 45); c.clip(); mumble(0, -138, .62, 3, {}); c.restore(); } });
}

/** Egg Nest: how many more to make five, then ten. Full nest: they all hatch. */
const Nest = s => {
  homeButton(s); const TOTAL = 5; let lv = level('nest'), q = 0, whole, have, fill = 0, hatch = 0, hot = -1, slips = 0, know = false, seen = -1;
  const cell = i => ({ x: W / 2 + (whole === 20 ? (i % 10 - 4.5) * 92 : (i % 5 - 2) * 128), y: whole === 5 ? 440 : i < whole / 2 ? 370 : 510 });
  function ask() { graded('nest', !q); lv = level('nest'); whole = lv === 0 ? 5 : lv > 2 ? 20 : 10; let h; do h = Math.floor(rnd(whole === 5 ? 1 : whole === 20 ? 10 : 2, whole)); while (h === seen); seen = have = h; fill = hatch = 0; know = false; hot = -1; s.lock = 1; s.buttons = s.buttons.filter(z => !z.answer);
    say([nums(have), whole === 5 ? 'five_go' : whole === 20 ? 'twenty_go' : 'ten_go'], () => { s.lock = 0; }); answers(s, choices3(whole - have, whole), whole - have, 700, right, wrong); }
  function wrong() { slips++; s.lock = 1; say('countall', () => countAloud(s, whole - have, i => { hot = i < 0 ? -1 : have + i; if (i >= 0) sfx.pop(); }, () => { s.lock = 0; })); }
  function right() { know = true; fill = .01; say([praise(), nums(have), 'plus', nums(whole - have), 'equals', nums(whole), 'hatch'], () => { hatch = .01; mumbleTalk('m7'); burst(W / 2, 430, 40, ['#fff', '#ffe9c7']); after(2.2, () => { if (++q < TOTAL) ask(); else { win([], Nest); } }); }); }
  return {
    start: ask, hint: rightAnswer(s), tick(dt) { if (fill) fill += dt; if (hatch) hatch += dt; },
    draw(t) {
      hills(0, 'day'); if (!whole) return; const hh = whole === 5 ? 170 : 310, ww = whole === 20 ? 950 : 680; at(W / 2, 440, 1, () => { clay(d => rr(-ww / 2 - 22, -hh / 2 - 14 + d * .12, ww + 44, hh + 32, 62), '#c98d55', hh / 2 + 16); rr(-ww / 2 + 2, -hh / 2, ww - 4, hh, 50, grad(0, -hh / 2, 0, hh / 2, ['#a86f3e', '#dba86c', '#efc690'])); });
      for (let i = 0; i < whole; i++) {
        const p = cell(i), here = i < have || fill > (i - have) * .16; oval(p.x, p.y + 6, 48, 56, 'rgba(120,78,40,.22)');
        if (hot === i) { oval(p.x, p.y, 44, 54, '#ffc42e'); text(i - have + 1, p.x, p.y, 56, '#fff'); continue; }
        if (!here) { if (!fill) text('?', p.x, p.y + 6, 50, 'rgba(120,78,40,.35)'); continue; }
        if (hatch) { const j = Math.abs(sin(t * 7 + i)) * 26 * Math.min(1, hatch * 2); mumble(p.x, p.y + 54 - j, .72, i, { open: .7 }); c.beginPath(); c.moveTo(p.x - 40, p.y + 24); for (let z = 0; z <= 6; z++) c.lineTo(p.x - 40 + z * 13.3, p.y + (z % 2 ? 12 : 28)); c.quadraticCurveTo(p.x + 34, p.y + 60, p.x, p.y + 62); c.quadraticCurveTo(p.x - 34, p.y + 60, p.x - 40, p.y + 24); c.fillStyle = i < have ? '#fff' : '#cfe9ff'; c.fill(); }
        else { const drop = i < have ? 0 : Math.max(0, 1 - (fill - (i - have) * .16) * 4) * -260; egg(p.x, p.y + drop, i < have ? '#fff' : '#cfe9ff', PAL[i % 10], sin(t * 3 + i) * .06); }
      }
      equation([[have, '#ff7a59'], ['+', INK], [know ? whole - have : '?', know ? '#2f9bff' : '#ffb02e'], ['=', INK], [whole, '#19b5a5']], 170); boing(Math.max(whole === 20 ? 90 : 120, W / 2 - 480 - (whole === 20 ? 80 : 0)), whole === 20 ? 760 : 620, .85, { look: 1, arms: know ? 1 : 0, open: know ? 1 : 0 }); mumble(Math.min(W - 90, W / 2 + 480 + (whole === 20 ? 80 : 0)), whole === 20 ? 760 : 620, 1, 1, { look: -1, open: know ? 1 : 0 }); rounds(s, q, TOTAL);
    }
  };
};
function egg(x, y, col, dot, rot) { at(x, y, 1, () => { c.beginPath(); c.moveTo(0, -56); c.bezierCurveTo(34, -52, 46, 8, 40, 24); c.bezierCurveTo(30, 62, -30, 62, -40, 24); c.bezierCurveTo(-46, 8, -34, -52, 0, -56); c.fillStyle = col; c.fill(); circle(-14, -8, 8, dot); circle(14, 12, 10, dot); circle(-10, 32, 6, dot); }, rot); }

/** Snack Party: equal groups. 3 groups of 2 is 2, 4, 6. */
const SNACKS = ['apple', 'pie', 'egg', 'cake', 'corn', 'lemon', 'pizza', 'nut'];
const Groups = s => {
  homeButton(s); const TOTAL = 5; let lv, each, q = 0, p, n, food, eaten = 0, hot = -1, slips = 0, know = false, was = '';
  function ask() { graded('party', !q); lv = level('party'); each = [[2], [2, 3], [2, 3, 5], [2, 3, 4, 5], [3, 4, 5, 6]][clamp(lv, 0, 4)]; do { p = Math.floor(rnd(2, lv > 1 ? 5.99 : 4.99)); n = pickOf(each); } while (p + 'x' + n === was); was = p + 'x' + n; food = pickOf(SNACKS); eaten = 0; hot = -1; know = false; s.lock = 1; s.buttons = s.buttons.filter(z => !z.answer);
    say([nums(p), 'groups', nums(n), 'altogether'], () => { s.lock = 0; }); answers(s, shuffle([p * n, ...wrongs(p * n, n, 40)]), p * n, 700, right, wrong); }
  const skip = done => { let i = 0; (function one() { if (i >= p) { hot = p; done(); return; } hot = i++; sfx.pop(); say(nums(n * i), () => scene === s && one()); })(); };
  function wrong() { slips++; s.lock = 1; say('countall', () => skip(() => { s.lock = 0; hot = -1; })); }
  function right() { know = true; say(praise(), () => skip(() => { sfx.chomp(); mumbleTalk('m6'); eaten = .01; after(2, () => { if (++q < TOTAL) ask(); else { win([], Groups); } }); })); }
  return {
    start: ask, hint: rightAnswer(s), tick(dt) { if (eaten) eaten += dt; },
    draw(t) {
      hills(0, 'warm'); if (!p) return; const gap = Math.min(250, (W - 100) / p);
      for (let i = 0; i < p; i++) { const x = W / 2 + (i - (p - 1) / 2) * gap, on = hot === i, y = 520 - (on ? 20 : 0); mumble(x, y - 58, 1, i, { open: eaten ? Math.abs(sin(t * 12)) : on ? .8 : 0 }); if (hot >= i && hot >= 0) text(n * (i + 1), x, 262 - (on ? 14 : 0), 60, PAL[i]);
        shade(x, y + 54, 100); at(x, y + 30, 1, () => { c.scale(1, .52); put('plate', 216 / POSES.plate[0], .5, .5); }); if (eaten < .3) for (let k = 0; k < n; k++) { const per = n > 3 ? Math.ceil(n / 2) : n, r = Math.floor(k / per), inRow = r ? n - per : per; pic(food, x + (k % per - (inRow - 1) / 2) * 52, y + 14 + (n > 3 ? r * 32 - 22 : 0), 58); } }
      equation([[p, '#ff5d8f'], ['×', INK], [n, '#2f9bff'], ['=', INK], [know ? p * n : '?', know ? '#19b5a5' : '#ffb02e']], 150); rounds(s, q, TOTAL);
    }
  };
};
