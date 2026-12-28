'use strict';
/* Engine: a 800-high canvas, one scene at a time, sound, saved progress.
   A scene is an object: draw(t, dt), optional tick(dt), down/move/up(x, y), hint() -> {x, y} of the right thing to tap. */
const H = 800; let W = 1280, K = 1;
const cv = document.getElementById('c'); let c = cv.getContext('2d');
let FAST = +(/fast=(\d+)/.exec(location.search) || [0, 1])[1]; // tests run the clock faster
const TAU = Math.PI * 2, sin = Math.sin, rnd = (a, b) => a + Math.random() * (b - a), pickOf = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
const near = (a, b, dt, speed) => a + (b - a) * (1 - Math.exp(-dt * speed));
const shuffle = a => { a = a.slice(); for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
const PAL = ['#ff7a59', '#19b5a5', '#8b6cf6', '#ff5d8f', '#2f9bff', '#f59e0b', '#3fae49', '#e0559e', '#4f6bed', '#d9622b'], INK = '#2b2d5b';

// ── Saved progress ──
let save = { stars: 0, hat: -1, music: true, level: {} };
try { save = Object.assign(save, JSON.parse(localStorage.getItem('wobbleton') || '{}')); } catch (e) { /* damaged save: start fresh */ }
const keep = () => { try { localStorage.setItem('wobbleton', JSON.stringify(save)); } catch (e) { /* storage off: play on */ } };

// ── Sound ──
const AC = new (window.AudioContext || window.webkitAudioContext)();
const out = AC.createDynamicsCompressor(); out.connect(AC.destination);
const musicBus = AC.createGain(); musicBus.gain.value = 0; musicBus.connect(out);
const clips = {}, heard = []; let talk = 0, talking = false;
function clip(id) {
  return clips[id] = clips[id] || fetch('voice/' + id + '.mp3').then(r => { if (!r.ok) throw new Error('no voice ' + id); return r.arrayBuffer(); })
    .then(b => new Promise((ok, no) => AC.decodeAudioData(b, ok, no))).catch(e => { console.error(String(e)); clips[id] = null; return null; });
}
let speaking = null;
function playClip(id, rate, gain) {
  return clip(id).then(buf => { if (!buf) return null; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf; s.playbackRate.value = rate || 1; g.gain.value = gain || 1; s.connect(g); g.connect(out); return { s, start: () => s.start() }; });
}
/** Speaks lines one after another. A new call replaces the old one. */
function say(ids, done, onLine) {
  ids = [].concat(ids); const mine = ++talk; hush(); talking = true; let i = 0;
  (function next() {
    if (mine !== talk) return;
    if (i >= ids.length) { talking = false; if (done) done(); return; }
    const id = ids[i++]; heard.push(id); if (!LINES[id]) console.error('no line ' + id);
    playClip(id).then(p => {
      if (mine !== talk) return;
      if (p) { speaking = p.s; p.start(); }
      if (onLine) onLine(id);
      setTimeout(next, ((LINES[id] || { d: .5 }).d * 1000 + 60) / FAST);
    });
  })();
}
function hush() { if (speaking) { try { speaking.stop(); } catch (e) { /* already over */ } speaking = null; } }
const mumbleTalk = id => playClip(id || 'm' + Math.ceil(Math.random() * 8), rnd(.98, 1.14), .7).then(p => p && p.start());
function note(f, at, len, type, vol, to, bus) {
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + (at || 0);
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol || .2, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g); g.connect(bus || out); o.start(t); o.stop(t + len + .03);
}
const sfx = {
  tap() { note(520, 0, .09, 'triangle', .2, 700); }, pop() { note(rnd(500, 800), 0, .1, 'sine', .25, 1400); },
  boing() { note(170, 0, .32, 'triangle', .3, 620); note(620, .1, .2, 'sine', .12, 300); }, land() { note(230, 0, .14, 'sine', .3, 110); },
  good() { [523, 659, 784].forEach((f, i) => note(f, i * .07, .22, 'triangle', .2)); }, bad() { note(300, 0, .16, 'triangle', .18, 220); note(220, .14, .25, 'triangle', .18, 160); },
  zoom() { note(140, 0, .6, 'sawtooth', .07, 900); }, win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * .12, .3, 'triangle', .22)); }, chomp() { [0, .12, .24].forEach(a => note(180, a, .08, 'square', .1, 90)); }
};
// The tunes themselves are in painted.js. Here: quieter while someone talks, silent when switched off.
setInterval(() => { if (AC.state === 'running') musicBus.gain.setTargetAtTime(!save.music ? 0 : talking ? .2 : .6, AC.currentTime, .15); }, 100);
const wake = () => { if (AC.state !== 'running' && !document.hidden) AC.resume(); };
document.addEventListener('visibilitychange', () => document.hidden ? AC.suspend() : AC.resume());

// ── Drawing helpers ──
const circle = (x, y, r, col) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); if (col) { c.fillStyle = col; c.fill(); } };
const oval = (x, y, a, b, col, rot) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot || 0, 0, TAU); if (col) { c.fillStyle = col; c.fill(); } };
function rr(x, y, w, h, r, col) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); if (col) { c.fillStyle = col; c.fill(); } }
function line(pts, col, w) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
function text(s, x, y, size, col, align) { c.font = '600 ' + size + 'px Fredoka,sans-serif'; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillStyle = col || INK; c.fillText(s, x, y + size * .04); }
const wide = (s, size) => { c.font = '600 ' + size + 'px Fredoka,sans-serif'; return c.measureText(s).width; };
const at = (x, y, s, fn, rot, sy) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(s, sy === undefined ? s : sy); fn(); c.restore(); };
const pics = {};
const PAINTED = { goldfish: 'orange' }; 'turtle dolphin octopus whale squid jellyfish monkey deer crab bee ball sun moon cloud'.split(' ').forEach(n => { PAINTED[n] = n; });
function pic(name, x, y, size, rot) {
  const own = PAINTED[name]; if (own && POSES[own]) { const p = POSES[own]; at(x, y, 1, () => put(own, size / Math.max(p[0], p[1]), .5, .5), rot); return; }
  let im = pics[name]; if (!im) { im = pics[name] = new Image(); im.onerror = () => console.error('no picture ' + name); im.src = 'art/' + name + '.png'; }
  if (im.complete && im.naturalWidth) at(x, y, 1, () => c.drawImage(im, -size / 2, -size / 2, size, size), rot);
}
/** Draws once into a bitmap, then reuses it. */
const sprites = {};
function sprite(key, w, h, fn) {
  const k = key + '|' + w + '|' + h; if (sprites[k]) return sprites[k];
  const s = document.createElement('canvas'); s.width = Math.ceil(w * K); s.height = Math.ceil(h * K); const old = c; c = s.getContext('2d'); c.scale(K, K); fn(); c = old; return sprites[k] = s;
}
const stamp = (s, x, y, w, h) => c.drawImage(s, x, y, w, h);

// ── Particles ──
let bits = [];
const burst = (x, y, n, cols, power) => { for (let i = 0; i < n && bits.length < 220; i++) { const a = rnd(0, TAU), v = rnd(.3, 1) * (power || 420); bits.push({ x, y, vx: Math.cos(a) * v, vy: sin(a) * v - 160, r: rnd(6, 13), col: pickOf(cols || PAL), life: rnd(.6, 1.2), spin: rnd(0, 6) }); } };
const rain = () => { for (let i = 0; i < 90; i++) bits.push({ x: rnd(0, W), y: rnd(-500, -10), vx: rnd(-40, 40), vy: rnd(100, 300), r: rnd(8, 14), col: pickOf(PAL), life: 4, spin: rnd(0, 6), slow: 1 }); };
function drawBits(dt) {
  bits = bits.filter(b => (b.life -= dt) > 0 && b.y < H + 40);
  for (const b of bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += (b.slow ? 60 : 900) * dt; b.spin += 5 * dt; c.globalAlpha = Math.min(1, b.life * 3); at(b.x, b.y, 1, () => { c.fillStyle = b.col; c.fillRect(-b.r, -b.r * .6 * Math.abs(sin(b.spin)), b.r * 2, b.r * 1.2 * Math.abs(sin(b.spin)) + 2); }, b.spin); }
  c.globalAlpha = 1;
}

// ── Scenes ──
let scene = null, coming = null, wipe = 0, idle = 0, time = 0;
function go(make) { if (coming) return; coming = make; wipe = Math.max(wipe, .001); }
/** Runs fn after some seconds, unless the child has left this scene. */
const after = (sec, fn) => { scene.timers.push({ at: sec, fn }); };
function button(s, b) { b.p = 0; s.buttons.push(b); return b; }
function drawButtons(dt) { for (const b of scene.buttons) { if (b.hide && b.hide()) continue; b.p = near(b.p, 0, dt, 9); at(b.x, b.y, 1 - b.p * .12, () => b.draw(b)); } }
const inside = (b, x, y) => !(b.hide && b.hide()) && (b.w ? Math.abs(x - b.x) < b.w / 2 + 8 && Math.abs(y - b.y) < b.h / 2 + 8 : Math.hypot(x - b.x, y - b.y) < b.r + 16);
/** Soft clay look: light from the upper left, a darker lip below. shape(dy) traces the outline. */
function clay(shape, col, r) { oval(0, r * .98, r * .9, r * .2, 'rgba(30,25,80,.2)'); shape(r * .1); c.fillStyle = col; c.fill(); c.fillStyle = 'rgba(40,10,70,.28)'; c.fill(); shape(0); c.fillStyle = col; c.fill(); const g = c.createRadialGradient(-r * .4, -r * .5, r * .05, 0, 0, r * 1.5); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(.45, 'rgba(255,255,255,.06)'); g.addColorStop(1, 'rgba(60,10,90,.26)'); c.fillStyle = g; c.fill(); }
const roundIcon = (col, fn) => b => { clay(d => circle(0, d, b.r), col, b.r); fn(b.r); };
const icons = {
  home(r) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -r * .52); c.lineTo(r * .55, -.02 * r); c.lineTo(-r * .55, -.02 * r); c.fill(); rr(-r * .36, -r * .06, r * .72, r * .5, 5, '#fff'); },
  again(r) { c.beginPath(); c.arc(0, 0, r * .4, -.6, 4.4); c.strokeStyle = '#fff'; c.lineWidth = r * .16; c.lineCap = 'round'; c.stroke(); at(r * .34, -r * .24, r / 40, () => { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-15, 4); c.lineTo(10, 8); c.lineTo(6, -16); c.fill(); }); },
  ear(r) { rr(-r * .5, -r * .18, r * .3, r * .36, 3, '#fff'); c.beginPath(); c.moveTo(-r * .3, -r * .16); c.lineTo(0, -r * .42); c.lineTo(0, r * .42); c.lineTo(-r * .3, r * .16); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .11; c.lineCap = 'round'; for (const k of [.22, .42]) { c.beginPath(); c.arc(r * .08, 0, r * k, -.8, .8); c.stroke(); } },
  play(r) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-r * .26, -r * .42); c.lineTo(r * .48, 0); c.lineTo(-r * .26, r * .42); c.fill(); }, pause(r) { rr(-r * .36, -r * .38, r * .24, r * .76, 4, '#fff'); rr(r * .12, -r * .38, r * .24, r * .76, 4, '#fff'); },
  next(r) { line([[-r * .16, -r * .34], [r * .2, 0], [-r * .16, r * .34]], '#fff', r * .18); }, back(r) { line([[r * .16, -r * .34], [-r * .2, 0], [r * .16, r * .34]], '#fff', r * .18); }
};
let room = null; // the world the child is in; leaving a game goes back there
const up = () => go(room && !scene.isWorld ? room : Home);
const homeButton = s => button(s, { x: 62, y: 62, r: 40, fn: up, draw: b => roundIcon(INK, scene.isWorld || !room ? icons.home : icons.back)(b) });
function starShape(x, y, r, col) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .52 : r; c.lineTo(x + Math.cos(a) * q, y + sin(a) * q); } c.closePath(); c.fillStyle = c.strokeStyle = col; c.lineJoin = 'round'; c.lineWidth = r * .22; c.fill(); c.stroke(); }

/** End of a game: a star, a dance, then play again or go home. */
function win(line, again) {
  const s = scene, hats = hatsWon(); save.stars++; keep(); const fresh = hatsWon() > hats; if (fresh) { save.hat = hatsWon() - 1; keep(); }
  if (playing) { save.done = save.done || {}; save.done[playing.id + tier(playing.id)] = 1; keep(); } const more = playing && !isSmart(playing.id) && tier(playing.id) < 2 ? playing : null, gap = more ? 190 : 110;
  s.won = .001; s.buttons = []; sfx.win(); rain(); if (!saga) say([].concat(line, 'star', fresh ? 'newhat' : []));
  if (saga) { sagaWin(line, fresh); return; }
  if (more) button(s, { name: 'harder', x: W / 2, y: 686, r: 74, fn: () => play(more.id, tier(more.id) + 1, more.open), draw: b => { glow(0, 0, 150, '255,240,150', .8); roundIcon('#ff7a59', icons.next)(b); } });
  button(s, { x: W / 2 - gap, y: 690, r: 62, fn: () => go(again), draw: roundIcon('#19b5a5', icons.again) }); button(s, { x: W / 2 + gap, y: 690, r: 62, fn: up, draw: roundIcon(INK, icons.home) });
}
function drawWin(t, dt) {
  const s = scene, k = Math.min(1, s.won += dt * 1.6); c.fillStyle = 'rgba(255,255,255,' + .82 * k + ')'; c.fillRect(0, 0, W, H);
  at(W / 2, 185, ease(k), () => { for (let i = 0; i < 12; i++) at(0, 0, 1, () => { c.fillStyle = 'rgba(255,196,46,.25)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-22, -175); c.lineTo(22, -175); c.fill(); }, i * TAU / 12 + t * .3); starShape(0, 0, 100 + 5 * sin(t * 4), '#ffc42e'); text(save.stars, 0, 8, 80, '#fff'); });
  const j = Math.abs(sin(t * 5)); boing(W / 2, 580 - j * 45, .8, { arms: 1, sq: j < .2 ? .12 : 0 });
  for (let i = 0; i < 4; i++) mumble(W / 2 + [-420, -270, 270, 420][i], 580 - 50 * Math.abs(sin(t * 5 + i)), 1, i, { open: .5 + .5 * sin(t * 9 + i) });
}

// ── Main loop ──
function fit() { const d = window.devicePixelRatio || 1, h = Math.min(innerHeight * d, 900); W = Math.round(H * Math.max(1.2, innerWidth / Math.max(1, innerHeight))); K = h / H; cv.width = Math.round(W * K); cv.height = Math.round(h); for (const k in sprites) delete sprites[k]; }
fit(); addEventListener('resize', () => { const w = W; fit(); if (W !== w && scene) { scene = null; coming = null; wipe = 0; enter(Home); } });
function enter(make) { talk++; hush(); talking = false; bits = []; idle = 0; missed = 0; cheerUp = 0; const s = scene = { buttons: [], timers: [], t: 0 }; Object.assign(s, make(s)); if (s.start) s.start(); }
let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - last) / 1000 || 0) * FAST; last = now; if (!scene) return;
  for (let left = dt; left > 0; left -= .05) step(Math.min(.05, left));
  c.setTransform(K, 0, 0, K, 0, 0); const s = scene; c.save(); s.draw(s.t, dt); c.restore(); drawButtons(dt); if (s.won) { drawWin(s.t, dt); drawButtons(dt); } drawBits(dt); drawCheer(dt);
  const h = !s.won && !coming && idle > 7 && s.hint && s.hint(); if (h) { const p = (s.t * 1.2) % 1; c.lineWidth = 9; c.strokeStyle = 'rgba(255,255,255,' + (1 - p) + ')'; circle(h.x, h.y, 40 + 50 * p); c.stroke(); hand(h.x + 12, h.y + 18 + 12 * sin(s.t * 6)); }
  if (wipe) { const r = Math.hypot(W, H) / 2; c.fillStyle = '#ffc42e'; c.beginPath(); c.rect(0, 0, W, H); c.arc(W / 2, H / 2, coming ? r * (1 - wipe) : r * wipe, 0, TAU, true); c.fill(); }
}
function step(dt) {
  const s = scene; s.t += dt; time += dt; if (!talking) idle += dt;
  if (coming) { wipe += dt * 3.4; if (wipe >= 1) { const m = coming; coming = null; enter(m); wipe = .001; } } else if (wipe) { wipe += dt * 3; if (wipe >= 1) wipe = 0; }
  if (s !== scene) return;
  const due = []; s.timers = s.timers.filter(q => (q.at -= dt) > 0 || (due.push(q), false)); due.forEach(q => s === scene && q.fn()); if (s.tick && s === scene) s.tick(dt);
}
function hand(x, y) { at(x, y, 1, () => { c.strokeStyle = INK; c.lineWidth = 5; rr(-11, 0, 22, 62, 11, '#fff'); c.stroke(); rr(-24, 40, 58, 46, 18, '#fff'); c.stroke(); rr(-8, 30, 16, 30, 0, '#fff'); }, -.25); }
const xy = e => [e.clientX / innerWidth * W, e.clientY / innerHeight * H]; let finger = null;
cv.addEventListener('pointerdown', e => {
  wake(); if (coming || finger !== null && !(scene.multi)) return; finger = e.pointerId; idle = 0; const [x, y] = xy(e), s = scene;
  for (let i = s.buttons.length; i--;) { const b = s.buttons[i]; if (inside(b, x, y)) { b.p = 1; if (b.hold) { s.holding = b; b.t0 = s.t; } else { if (!b.quiet) sfx.tap(); b.fn(b, x, y); } return; } }
  if (!s.won && s.down) s.down(x, y);
});
cv.addEventListener('pointermove', e => { if (e.pointerId === finger && scene.move && !scene.won) { const [x, y] = xy(e); scene.move(x, y); } });
const lift = e => { if (e.pointerId === finger) { finger = null; scene.holding = null; if (scene.up) scene.up(); } }; ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, lift));
addEventListener('contextmenu', e => e.preventDefault());
/** Called by the tablet's Back button. True: handled here. False: we are home, the app may close. */
function back() { if (scene && scene.isHome) return false; up(); return true; }
