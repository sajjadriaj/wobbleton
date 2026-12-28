'use strict';
/* The people of Wobbleton, their hats and their hills. Feet are at (x, y). */
function eye(x, y, r, look, shut) { if (shut) { c.beginPath(); c.arc(x, y, r * .6, Math.PI, TAU); c.strokeStyle = INK; c.lineWidth = r * .25; c.lineCap = 'round'; c.stroke(); return; } circle(x, y, r, '#fff'); circle(x + r * .3 * (look || 0), y + r * .08, r * .58, INK); circle(x + r * .3 * (look || 0) - r * .18, y - r * .16, r * .2, '#fff'); }
const blink = k => (time + k * .73) % 3.7 < .13;
const shade = (x, y, w) => oval(x, y, w, w * .2, 'rgba(43,45,91,.14)');
function mouth(x, y, w, open) { c.beginPath(); if (open > .05) { c.moveTo(x - w, y); c.quadraticCurveTo(x, y - w * .15, x + w, y); c.quadraticCurveTo(x + w * .9, y + w * 1.7 * open, x, y + w * 1.8 * open); c.quadraticCurveTo(x - w * .9, y + w * 1.7 * open, x - w, y); c.fillStyle = '#7a1f3d'; c.fill(); if (open > .4) oval(x, y + w * 1.3 * open, w * .5, w * .32 * open, '#ff7f9f'); } else { c.arc(x, y - w * .5, w, .5, Math.PI - .5); c.strokeStyle = INK; c.lineWidth = 5; c.lineCap = 'round'; c.stroke(); } }

/** Boing: a bean on one spring. o: sq squash, look -1..1, open mouth, arms 0..1, hat (index), rot */
function boing(x, y, s, o) {
  o = o || {}; const sq = o.sq || 0, bob = sin(time * 3) * .02, L = 58 * (1 - sq * 1.6);
  at(x, y, s * (1 + sq * .5), () => {
    const z = []; for (let i = 0; i <= 8; i++) z.push([i % 8 === 0 ? 0 : i % 2 ? 20 : -20, -8 - (L - 8) * i / 8]); line(z, '#4f6bed', 9); oval(0, -5, 32, 9, '#3a4fb8');
    at(0, -L, 1 + bob, () => {
      const a = o.arms || 0; line([[-46, -62], [-74, -50 - 60 * a], [-86, -30 - 100 * a]], '#e85f40', 15); line([[46, -62], [74, -50 - 60 * a], [86, -30 - 100 * a]], '#e85f40', 15);
      c.beginPath(); c.moveTo(-50, -20); c.bezierCurveTo(-64, -90, -50, -158, 6, -158); c.bezierCurveTo(62, -158, 58, -90, 52, -24); c.bezierCurveTo(46, 10, -44, 10, -50, -20); c.fillStyle = '#ff7a59'; c.fill();
      oval(4, -30, 32, 24, '#ffb199'); circle(-36, -74, 9, '#ff5d6e'); circle(42, -74, 9, '#ff5d6e');
      eye(-16, -104, 22, o.look, blink(1)); eye(26, -104, 22, o.look, blink(1)); mouth(5, -70, 15, o.open || 0);
      const h = o.hat === undefined ? save.hat : o.hat; if (h >= 0) at(6, -150, 1, () => hat(h)); else { line([[6, -156], [4, -176]], '#3fae49', 7); oval(-8, -182, 14, 8, '#5cc763', .5); oval(18, -184, 14, 8, '#5cc763', -.5); }
    }, 0, 1 - bob - sq * .35);
  }, o.rot);
}
/** Zip: a caterpillar on roller skates with a whoosh fan on his tail. o: fire 0..1 (speed), look, open, rot, broken */
function zip(x, y, s, o) {
  o = o || {}; const f = o.fire || 0, q = time * (3 + 14 * f);
  at(x, y, s, () => {
    for (let i = 0; i < 3 && f > .3; i++) { const k = (time * 2.4 + i * .33) % 1; line([[-170 - k * 150, -40 - i * 34], [-120 - k * 150, -40 - i * 34]], 'rgba(255,255,255,' + (1 - k) * f + ')', 9); }
    line([[-118, -52], [-142, -70]], '#5b5f97', 12);
    if (!o.broken) { for (let i = 0; i < 3; i++) at(-146, -72, 1, () => oval(0, 24, 10, 24, PAL[i]), q * 2 + i * TAU / 3); circle(-146, -72, 9, INK); }
    [-98, -50, -2, 46].forEach((px, i) => { const up = sin(q + i * 1.1) * 5; rr(px - 22, -20, 44, 12, 6, SKATE[i % 2]); circle(px - 12, -6, 8, INK); circle(px + 12, -6, 8, INK); circle(px, -50 + up, 33 + i, i % 2 ? '#c7a6ff' : '#a78bfa'); circle(px, -40 + up, 14, 'rgba(255,255,255,.25)'); });
    const hy = -92 + sin(q + 5) * 4; line([[64, hy - 40], [50, hy - 76]], '#7c5ce0', 7); line([[96, hy - 40], [112, hy - 76]], '#7c5ce0', 7); circle(50, hy - 80, 10, '#ff5d8f'); circle(112, hy - 80, 10, '#19b5a5');
    circle(80, hy, 50, '#a78bfa'); circle(50, hy + 16, 9, '#ff8fc0'); circle(112, hy + 16, 9, '#ff8fc0'); const l = o.look === undefined ? .7 : o.look; eye(62, hy - 10, 19, l, blink(2)); eye(102, hy - 10, 19, l, blink(2)); mouth(82, hy + 22, 13, o.open || 0);
  }, o.rot);
}
const SKATE = ['#19b5a5', '#ff5d8f'];
/** The Mumbles: pom-poms in odd socks. i: which one. o: open, rot, arms */
const FUR = [['#ff8fc0', '#ffb8d8'], ['#6bd3a7', '#a5ecce'], ['#79c0ff', '#b4dcff'], ['#c4a1ff', '#ddc8ff'], ['#ff9d7a', '#ffc6b0']], SOCK = ['#ff5d6e', '#2f9bff', '#3fae49', '#ffb02e', '#8b6cf6'];
const fur = i => sprite('fur' + i, 140, 140, () => { for (let k = 0; k < 16; k++) circle(70 + Math.cos(k * TAU / 16) * 48, 70 + sin(k * TAU / 16) * 48, 14, FUR[i][0]); circle(70, 70, 52, FUR[i][0]); oval(70, 88, 32, 26, FUR[i][1]); });
function mumble(x, y, s, i, o) {
  o = o || {}; i %= 5; const b = o.still ? 0 : sin(time * 4 + i * 1.7) * 3;
  at(x, y, s, () => {
    [-20, 20].forEach((q, k) => { const col = SOCK[(i + k * 2) % 5]; rr(q - 9, -34, 18, 34, 7, '#fff'); c.fillStyle = col; c.fillRect(q - 9, -26, 18, 6); c.fillRect(q - 9, -14, 18, 6); rr(q - 11, -9, 27, 12, 6, col); });
    stamp(fur(i), -70, -148 + b, 140, 140); line([[0, -136 + b], [8, -156 + b]], FUR[i][0], 6); circle(9, -160 + b, 8, SOCK[(i + 1) % 5]);
    const l = o.look || 0; eye(-17, -88 + b, 17, l, blink(i + 3)); eye(17, -88 + b, 17, l, blink(i + 3)); mouth(0, -62 + b, 12, o.open || 0);
  }, o.rot);
}
/** Eight hats, won with stars. Drawn sitting on (0, 0). */
const HAT_COST = [1, 3, 6, 10, 15, 21, 28, 36], hatsWon = () => HAT_COST.filter(n => save.stars >= n).length;
function hat(i) {
  if (i === 0) { c.beginPath(); c.moveTo(-34, 4); c.lineTo(0, -80); c.lineTo(34, 4); c.fillStyle = '#2f9bff'; c.fill(); [[-10, -14], [10, -30], [0, -52]].forEach(p => circle(p[0], p[1], 6, '#ffd84d')); circle(0, -82, 12, '#ff5d8f'); }
  if (i === 1) { c.beginPath(); c.moveTo(-42, 6); [[-46, -48], [-22, -22], [0, -60], [22, -22], [46, -48], [42, 6]].forEach(p => c.lineTo(p[0], p[1])); c.fillStyle = '#ffc42e'; c.fill(); [-24, 0, 24].forEach((x, k) => circle(x, -8, 6, PAL[k + 2])); }
  if (i === 2) { oval(-24, -14, 26, 17, '#ff5d8f', .4); oval(24, -14, 26, 17, '#ff5d8f', -.4); circle(0, -14, 11, '#d63a6e'); }
  if (i === 3) { for (let k = 0; k < 6; k++) oval(Math.cos(k * TAU / 6) * 20, -26 + sin(k * TAU / 6) * 20, 14, 14, '#fff'); circle(0, -26, 13, '#ffc42e'); line([[0, -8], [0, 4]], '#3fae49', 7); }
  if (i === 4) { rr(-30, -74, 60, 74, 8, INK); c.fillStyle = '#ff5d6e'; c.fillRect(-30, -20, 60, 14); rr(-50, -8, 100, 14, 7, INK); }
  if (i === 5) { c.beginPath(); c.arc(0, -2, 40, Math.PI, TAU); c.fillStyle = '#19b5a5'; c.fill(); rr(0, -10, 66, 13, 6, '#0f8f82'); circle(0, -42, 6, '#0f8f82'); }
  if (i === 6) { [[-28, -28], [28, -28], [0, -44]].forEach(p => circle(p[0], p[1], 27, '#fff')); rr(-32, -26, 64, 30, 6, '#eef2ff'); }
  if (i === 7) { c.beginPath(); c.arc(0, 0, 44, Math.PI, TAU); c.fillStyle = '#cfe0ff'; c.fill(); line([[0, -44], [0, -70]], '#8b93c9', 6); at(0, -72, 1, () => { oval(-22, 0, 22, 7, '#ff5d6e'); oval(22, 0, 22, 7, '#2f9bff'); }, 0, 1); }
}
/** Hills and sky. mood: day, warm, night */
function hills(scroll, mood) {
  const M = { day: ['#a8e3ff', '#e2f7ff', '#b9ecc0', '#8edb9b', '#6bcb80'], warm: ['#ffd9b8', '#fff3e0', '#ffc9a3', '#b9e59a', '#8ed17a'], night: ['#2a2f6b', '#6a5fb8', '#50519b', '#3f4a8d', '#35407d'], pink: ['#ffd3e6', '#fff1f7', '#e3d0ff', '#c8b8ff', '#a9d8b0'] }[mood || 'day'];
  // Only the middle is stretched: older browsers fade the outer edge of a stretched picture.
  const sky = sprite('sky' + mood, 16, H, () => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, M[0]); g.addColorStop(.75, M[1]); c.fillStyle = g; c.fillRect(0, 0, 16, H); }); c.fillStyle = M[1]; c.fillRect(0, 0, W, H); c.drawImage(sky, 4, 1, 4, sky.height - 2, 0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,' + (mood === 'night' ? .14 : .85) + ')'; for (let i = 0; i < 4; i++) { const x = ((i * 420 + 100 - scroll * .1 + time * 6) % (W + 400) + W + 400) % (W + 400) - 200; puff(x, 120 + (i * 83) % 150, .6 + i % 3 * .2); }
  [[.25, 520, 70, 520], [.5, 600, 50, 380], [1, 680, 22, 610]].forEach(([k, y, a, w], j) => { c.fillStyle = M[2 + j]; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, y + sin((x + scroll * k) * TAU / w / 1.6) * a); c.lineTo(W + 20, H); c.fill(); });
}
function puff(x, y, s, col) { if (col) c.fillStyle = col; c.beginPath(); [[-62, 8, 38], [-18, -18, 50], [38, -6, 44], [78, 14, 30], [0, 18, 44], [40, 20, 34]].forEach(p => { c.moveTo(x + (p[0] + p[2]) * s, y + p[1] * s); c.arc(x + p[0] * s, y + p[1] * s, p[2] * s, 0, TAU); }); c.fill(); }
