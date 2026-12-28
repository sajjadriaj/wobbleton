'use strict';
/* Cartoons, drawn live so they stay sharp and answer to a tap. Two read-along stories and a counting train for every number. */
const tap = (x, y) => { sfx.pop(); burst(x, y, 12, undefined, 300); mumbleTalk(); };
const ground = 560, clock01 = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const flower = (x, y, k) => { line([[x, y], [x, y - 90 * k]], '#3fae49', 10); for (let i = 0; i < 6; i++) oval(x + Math.cos(i * TAU / 6) * 28 * k, y - 100 * k + sin(i * TAU / 6) * 28 * k, 20 * k, 20 * k, '#ff8fc0'); circle(x, y - 100 * k, 18 * k, '#ffd84d'); };
/** Each picture gets (t: seconds in this line, T: seconds in the story). */
const TALES = {
  t1: { lines: ['z1', 'z2', 'z3', 'z4', 'z5', 'z6', 'z7', 'z8', 'z9'], draw: [
    (t, T) => { hills(T * 700, 'day'); zip(W / 2, ground, 1.3, { fire: 1, open: .8 }); },
    (t, T) => { hills(T * 500, 'day'); c.fillStyle = '#5cc173'; c.beginPath(); c.moveTo(0, 720); c.lineTo(W, 330); c.lineTo(W, H); c.lineTo(0, H); c.fill(); const k = ease(clock01(t, 0, 2.6)); zip(lerp(150, W - 200, k), lerp(690, 420, k), 1.05, { fire: 1, rot: -Math.atan2(390, W), open: .6 }); },
    (t, T) => { const k = clock01(t, 0, 2.8); hills(T * 500, 'day'); pic('frog', W / 2, 470 - Math.abs(sin(t * 5)) * 60, 230); zip(lerp(-250, W + 380, k), ground + 60, 1.05, { fire: 1, open: 1 }); },
    (t, T) => { hills(0, 'warm'); const p = t > .9; for (let i = 0; i < 5; i++) if (p) { const k = (t * .6 + i * .2) % 1; circle(W / 2 - 200 - i * 14, 420 - k * 200, 24 + k * 46, 'rgba(91,95,151,' + (1 - k) * .45 + ')'); } zip(W / 2, ground, 1.3, { broken: p, open: p ? 1 : .2, look: -1, rot: p ? sin(t * 30) * .05 * Math.max(0, 2 - t) : 0 }); },
    (t, T) => { hills(t * 26, 'warm'); zip(lerp(W * .36, W * .5, clock01(t, 0, 4)), ground, 1.25, { broken: 1, look: 0, rot: sin(t * 2) * .02 }); },
    (t, T) => { hills(100 + t * 18, 'warm'); pic('hen', W * .73, 470 - Math.abs(sin(t * 4)) * 16, 240); zip(W * .36, ground, 1.15, { broken: 1, open: .5 }); },
    (t, T) => { hills(150 + t * 18, 'warm'); flower(W * .66, ground, 1.7); flower(W * .8, ground + 40, 1.1); zip(W * .38, ground, 1.15, { broken: 1, look: 1 }); },
    (t, T) => { hills(180, 'pink'); [.12, .24, .78, .9].forEach((k, i) => flower(W * k, ground + (i % 2) * 60, 1 + i * .1)); zip(W / 2, ground - Math.abs(sin(t * 5)) * 18, 1.3, { broken: 1, open: .9 }); },
    (t, T) => { const f = clock01(t, 1.6, 3.4); hills(180 + f * 900, 'day'); [0, 1, 2, 3].forEach(i => mumble(W * [.14, .28, .72, .88][i], ground + 40 - Math.abs(sin(t * 7 + i)) * 40, 1, i, { open: .8 })); zip(W / 2 + f * f * W, ground, 1.2, { fire: t > 1 ? 1 : 0, open: 1 }); }] },
  t2: { lines: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8'], draw: [
    t => { hills(0, 'pink'); mim(W / 2, ground + 60, 2.2, 1, { open: .4 }); },
    t => { hills(0, 'pink'); mim(W / 2, ground + 60, 2, 1, { look: sin(t * 3), rot: sin(t * 3) * .08 }); text('?', W / 2 + 210, 240 + sin(t * 4) * 14, 160, '#8b6cf6'); },
    t => peek(t, 'box', 'cat', 0), t => peek(t, 'bed', 'duck', 40), t => peek(t, 'tree', 'bee', 0),
    t => { hills(200, 'day'); mim(W * .3, ground + 40, 1.4, 1, { look: 1, open: .4 }); boing(W * .66, ground + 40, 1.5, { hat: -1, look: -1 }); redSock(W * .665, ground - 312, 1.4, Math.PI + .15); },
    t => { const k = ease(clock01(t, 1.4, 2.4)); hills(200, 'day'); mim(W * .3, ground + 40, 1.4, 1, { look: 1, open: 1 }); boing(W * .66, ground + 40, 1.5, { hat: -1, open: .8, arms: 1 }); redSock(lerp(W * .665, W * .42, k), ground - 312 - sin(k * Math.PI) * 60, 1.5, Math.PI + .15 + k * 3); },
    t => { hills(260, 'day'); if (t > .8 && Math.random() < .12) burst(rnd(0, W), rnd(40, 240), 4); const j = Math.abs(sin(t * 6)); mim(W / 2, ground + 60 - j * 50, 2, 2, { open: 1 }); boing(W * .18, ground + 60 - j * 60, 1.2, { arms: 1, open: 1 }); zip(W * .83, ground + 70, .9, { look: -1, open: 1 }); }] }
};
function mim(x, y, s, socks, o) { shade(x, y, 60 * s); mumble(x, y, s, 0, Object.assign({}, o)); at(x, y, s, () => { [-20, 20].forEach((q, i) => { rr(q - 11, -36, 22, 38, 8, i < socks ? '#ff3b4e' : '#ffd9c2'); rr(q - 13, -12, 32, 16, 8, i < socks ? '#ff3b4e' : '#ffd9c2'); if (i < socks) rr(q - 12, -38, 24, 9, 4, '#fff'); }); }, o && o.rot); }
function redSock(x, y, s, rot) { at(x, y, s, () => { rr(-20, -46, 40, 66, 12, '#ff3b4e'); rr(-20, -4, 66, 34, 17, '#ff3b4e'); rr(-24, -54, 48, 17, 7, '#fff'); }, rot); }
function peek(t, place, who, dy) { hills(place === 'tree' ? 120 : 60, 'pink'); mim(W * .22, ground + 50, 1.3, 1, { look: 1, open: t > 2 ? 1 : .2 }); const up = ease(clock01(t, 1.9, 2.4)), bob = up * Math.abs(sin(t * 5)) * 14; if (place === 'box') { pic(who, W * .62, 470 - up * 170 - bob, 230); pic(place, W * .62, 500, 330); } else { pic(place, W * .62, 440, place === 'tree' ? 470 : 390); if (up) pic(who, W * .62, 440 - (place === 'tree' ? 90 : 60) - bob + dy, 200 * up); } }

function controls(s, st, total, restart) {
  homeButton(s); button(s, { x: W - 62, y: 62, r: 40, fn: () => { st.stop = !st.stop; if (st.stop) { talk++; hush(); talking = false; } else restart(); }, draw: b => roundIcon('#2f9bff', st.stop ? icons.play : icons.pause)(b) });
  return k => { rr(130, 54, W - 260, 16, 8, 'rgba(255,255,255,.75)'); rr(130, 54, Math.max(16, (W - 260) * clamp(k / total, 0, 1)), 16, 8, '#ff5d8f'); };
}
const Story = id => s => {
  const S = TALES[id], st = { stop: false }; let i = -1, t0 = 0, T = 0, tt = 0, ended = false;
  const tell = () => { t0 = tt = 0; bits = []; say(S.lines[i], () => after(1.1, () => { if (st.stop) return; if (++i < S.lines.length) tell(); else { i = S.lines.length - 1; ended = true; win('theend', Story(id)); } }), () => { t0 = 1; tt = 0; }); };
  const bar = controls(s, st, S.lines.length, () => i < 0 ? s.start() : tell());
  return {
    start() { say(S.title || id, () => { if (!st.stop) { i = 0; tell(); } }); }, down: tap,
    tick(dt) { if (st.stop) return; T += dt; tt += dt; if (id === 't1' && i === 3 && tt >= .9 && tt - dt < .9) { sfx.land(); burst(W / 2 - 190, 430, 24, ['#5b5f97', '#ffd84d']); } },
    draw(t) {
      if (i < 0) { const name = LINES[S.title || id].t.replace('.', ''); if (S.cover) { S.cover(t); const z = Math.min(76, 76 * (W - 260) / wide(name, 76)), w = wide(name, z) + 90; rr(W / 2 - w / 2, 110, w, 116, 58, 'rgba(255,255,255,.95)'); text(name, W / 2, 168, z, INK); return; } hills(t * 20, 'pink'); text(name, W / 2, 210, 84, INK); if (id === 't1') zip(W / 2, 560, 1.4, { fire: .7, open: .6 }); else mim(W / 2, 590, 2, 1, { open: .4 }); return; }
      S.draw[i](tt, T); const L = LINES[S.lines[i]], ws = L.t.split(' '), size = Math.min(58, 58 * (W - 180) / wide(L.t, 58)), gap = size * .3, tot = ws.reduce((a, w) => a + wide(w, size) + gap, -gap); let x = W / 2 - tot / 2;
      rr(x - 44, 672, tot + 88, 98, 40, 'rgba(255,255,255,.95)'); ws.forEach((w, k) => { const from = L.w ? L.w[k] : L.d * k / ws.length, to = k + 1 < ws.length ? (L.w ? L.w[k + 1] : L.d * (k + 1) / ws.length) : L.d, on = t0 && talking && tt >= from && tt < to, ww = wide(w, size); if (on) rr(x - 8, 686, ww + 16, 70, 18, '#ffe27a'); text(w, x + ww / 2, 721, size, INK); x += ww + gap; }); bar(i + (tt / (L.d + 1)));
    }
  };
};

/** Counting Train: every carriage brings n more Mumbles. Once slowly, once faster. */
const Train = n => s => {
  const st = { stop: false }, GAP = 560; let k = 0, lap = 1, cam = -900, hop = 0;
  const bar = controls(s, st, 20, () => ride());
  function ride() { if (st.stop) return; if (k >= 10) { if (lap === 1) { lap = 2; say('again', () => { if (st.stop) return; k = 0; cam = -900; ride(); }); return; } rain(); after(1.2, () => win([], Train(n))); return; } k++; hop = 1; sfx.pop(); say(nums(n * k), () => after(lap === 1 ? .75 : .12, ride)); }
  return {
    start() { say(['allaboard', 'by', nums(n)], ride); }, down: tap,
    tick(dt) { if (st.stop) return; hop = Math.max(0, hop - dt * 1.4); cam = near(cam, k * GAP, dt, lap === 1 ? 3 : 5); },
    draw(t) {
      hills(cam * .6, ['day', 'warm', 'pink'][n % 3]); rr(-20, 640, W + 40, 12, 0, '#8b7355'); for (let x = -(cam % 70 + 70) % 70; x < W; x += 70) rr(x, 652, 34, 14, 4, '#a68a64'); const ox = W / 2 - cam, y = 610;
      engine(ox + 20, y, t);
      for (let i = 1; i <= Math.min(10, k + 2); i++) {
        const x = ox + i * GAP, on = i === k; if (x < -400 || x > W + 400) continue; line([[x - 330, y - 12], [x - 210, y - 12]], INK, 10); const per = n > 5 ? Math.ceil(n / 2) : n;
        for (let r = n > 5 ? 0 : 1; r < 2; r++) { const cnt = r ? per : n - per; for (let m = 0; m < cnt; m++) { const j = on ? Math.abs(sin(hop * 9 + m * .5)) * 46 * hop : 0; if (i <= k) mumble(x + (m - (cnt - 1) / 2) * Math.min(96, 420 / per), y - 74 - (1 - r) * 88 - j, n > 5 ? .62 : .8, m + i, { open: on ? .4 + hop * .6 : 0 }); } }
        rr(x - 225, y - 118, 450, 106, 26, PAL[(i + n) % 10]); [-140, 140].forEach(q => wheel(x + q, y + 6, 32, cam / 32)); if (i <= k) text(n * i, x, y - 64, 84, '#fff');
      }
      if (k) { const z = 1 + hop * .35; at(W / 2, 200, z, () => { circle(0, 0, 92, '#fff'); text(n * k, 0, 0, n * k > 99 ? 84 : 104, PAL[n - 1]); }); } bar((lap - 1) * 10 + k);
    }
  };
};
const wheel = (x, y, r, a) => { circle(x, y, r, INK); circle(x, y, r * .55, '#c9cdf0'); line([[x - Math.cos(a) * r * .5, y - sin(a) * r * .5], [x + Math.cos(a) * r * .5, y + sin(a) * r * .5]], INK, 5); };
function engine(x, y, t) { for (let i = 0; i < 4; i++) { const k = (t * .7 + i * .25) % 1; circle(x - 120 + k * 60, y - 270 - k * 150, 18 + k * 34, 'rgba(255,255,255,' + (1 - k) * .9 + ')'); } rr(x - 200, y - 150, 330, 138, 50, '#19b5a5'); rr(x + 10, y - 262, 170, 250, 30, '#0f8f82'); rr(x + 38, y - 232, 114, 100, 20, '#d8fff8'); c.save(); rr(x + 38, y - 232, 114, 100, 20); c.clip(); boing(x + 92, y - 74, .72, { look: -1, open: .5 }); c.restore(); rr(x - 142, y - 232, 46, 90, 12, INK); rr(x - 152, y - 246, 66, 26, 10, '#ffc42e'); circle(x - 176, y - 90, 24, '#ffe27a'); [-130, -30, 110].forEach(q => wheel(x + q, y + 4, 38, -cam0(t))); }
const cam0 = t => t * 3;
