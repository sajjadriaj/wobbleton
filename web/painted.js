'use strict';
/* The painted cast and worlds. Each function here replaces the simple drawing of the same name in cast.js, scenery.js, maths.js or adventures.js, so the games need no changes.
   Pictures: web/paint (cut from art-src by tools/cut.py). POSES holds their sizes. */
/** On the website all paintings come in one file (window.PACK, made by tools/publish.sh). In the app, or if that file fails, each comes by itself. */
const pack = window.PACK ? fetch(PACK.url).then(r => { if (!r.ok) throw new Error('no pack'); return r.blob(); }).catch(e => { console.error(String(e)); return null; }) : null;
const painting = (n, im) => { const one = 'paint/' + n + '.webp', p = pack && PACK.at[n]; if (p) pack.then(b => { im.src = b ? URL.createObjectURL(b.slice(p[0], p[1], 'image/webp')) : one; }); else im.src = one; };
const ART = {}, artReady = Promise.all(Object.keys(POSES).filter(n => n.indexOf('far-')).map(n => new Promise(ok => { const im = ART[n] = new Image(); im.onload = ok; im.onerror = () => { console.error('no painting ' + n); ok(); }; painting(n, im); })));
/** Eyes closed for a blink, each character at its own times. */
const seeds = {}, lids = n => { const q = seeds[n] || (seeds[n] = 2.7 + n.split('').reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7) % 97 / 60), t = time % (q + 2.9); return t < .13 || t > q && t < q + .13; };
let flap = false; // the character being painted has its mouth shut right now
/** While a voice is heard, the mouth of whoever talks opens and shuts. */
const yap = on => { flap = !!on && talking && sin(time * 19) + sin(time * 12.3) > .15; };
/** The closed eyes and the shut mouth, laid over a pose whose picture starts at (x, y). */
function face(n, x, y, k) { const m = n.indexOf('mumbles-mim') ? n : 'mumbles-stand3', b = POSES[m + '_b'], q = flap && POSES[m + '_m']; if (b && lids(m)) c.drawImage(ART[m + '_b'], x + b[2] * k, y + b[3] * k, b[0] * k, b[1] * k); if (q) c.drawImage(ART[m + '_m'], x + q[2] * k, y + q[3] * k, q[0] * k, q[1] * k); }
/** How animals move: tail waves (sideways strips), soft arms wave (rows), others hop, breathe or buzz. */
const SWIM = { orange: .1, purple: .1, teal: .1, yellow: .1, angler: .07, turtle: .05, dolphin: .13, whale: .09, squid: .06 }, SOFT = { octopus: .07, jellyfish: .1 }, ALIVE = { monkey: 3, deer: 2.2, crab: 7, bee: 22 };
/** Paints one picture: k = size of one picture pixel, (ax, ay) = the point of the picture that sits on (0, 0). */
function put(n, k, ax, ay) {
  const p = POSES[n], im = ART[n], w = p[0] * k, h = p[1] * k, x = -w * (ax === undefined ? .5 : ax), y = -h * (ay === undefined ? 1 : ay), a = SWIM[n] || SOFT[n];
  if (a) { // strips, each slanted so that it meets the next one
    const N = 8, soft = SOFT[n], bend = u => soft ? w * a * Math.pow(u, 1.6) * sin(time * 3.4 - u * 5) : h * a * Math.pow(1 - u, 1.4) * sin(time * 6.5 + u * 4 + n.length), L = (soft ? h : w) / N;
    for (let i = 0; i < N; i++) { const d = bend(i / N), g = (bend((i + 1) / N) - d) / L; c.save(); if (soft) { c.transform(1, 0, g, 1, d - g * (y + L * i), 0); c.drawImage(im, 0, p[1] * i / N, p[0], p[1] / N, x, y + L * i, w, L + .7); } else { c.transform(1, g, 0, 1, 0, d - g * (x + L * i)); c.drawImage(im, p[0] * i / N, 0, p[0] / N, p[1], x + L * i, y, L + .7, h); } c.restore(); }
    face(n, x, y, k); return; }
  const v = ALIVE[n]; if (v) { const b = sin(time * v); c.save(); c.translate(0, y + h); c.rotate(b * (n === 'crab' ? .07 : .02)); c.scale(1 - b * .015, 1 + b * .025); c.translate(0, -y - h); }
  c.drawImage(im, x, y, w, h); face(n, x, y, k); if (v) c.restore();
}
/** One of the six moving frames. stands: how tall the character is when it stands, as in size(). */
const stride = (n, i, stands) => { i = Math.floor(i % 6 + 6) % 6; put(n + i, stands / POSES[n + i][3]); };
/** Is this character on its way somewhere? Remembers where it was painted last. */
const tracks = {}, going = (key, x, y) => { if (c !== stage) return false; const m = tracks[key] || (tracks[key] = { x, y, t: time, v: 0 }), d = time - m.t; if (d > 0) { if (d < .3) { const v = (x - m.x) / d, up = Math.abs(y - m.y) / d; m.v += ((up > Math.abs(v) * 1.5 || Math.abs(v) > 1500 ? 0 : v) - m.v) * Math.min(1, d * 12); } else m.v = 0; m.x = x; m.y = y; m.t = time; } return Math.abs(m.v) > 45 ? m.v : 0; };
/** Keeps a pose for a moment, so talking does not flicker between two pictures. */
const lately = {}, held = (key, now, sec) => { if (now) lately[key] = time; const d = time - (lately[key] === undefined ? -99 : lately[key]); return d >= 0 && d < sec; };
/** A character: breathing, a little sway while talking, turned to the way it looks. right: the painting faces right. */
function actor(n, x, y, s, k, o, flip, busy) { const b = sin(time * 2.6 + n.length) * .012 + (busy ? Math.abs(sin(time * 8)) * .025 : 0); at(x, y, s, () => { c.scale((flip ? -1 : 1) * (1 - b * .6), 1 + b); if (busy) c.rotate(sin(time * 5) * .02); yap(busy); put(n, k); flap = false; }, o.rot); }
/** The same character walking: v = speed and side, right: the frames face right. */
function walker(n, x, y, s, stands, o, v, right) { at(x, y, s, () => { if (v > 0 !== right) c.scale(-1, 1); stride(n, time * 10, stands); }, o.rot); }
const stage = c;
const size = (n, units) => units / POSES[n][1];

function boing(x, y, s, o) {
  o = o || {}; const talk = held('boing', o.open > .15, .35), up = (o.arms || 0) > .7, h = o.hat === undefined ? save.hat : o.hat, sq = o.sq || 0, rest = !talk && !up && !sq && !((o.arms || 0) > .25), hop = rest && time % 3.4 < 1.1, n = hop ? 'boing-walk' + Math.floor(time % 3.4 / 1.1 * 12) % 6 : 'boing-' + (sq > .22 ? 'squash' : up ? 'jump' : (o.arms || 0) > .25 ? 'wave' : talk ? 'talk' : 'stand'), p = POSES[n], k = hop ? 236 / p[3] : size('boing-stand', 236), b = hop ? 0 : sin(time * 3) * .02;
  at(x, y, s, () => { c.scale(((o.look || 0) < -.5 ? -1 : 1) * (1 + sq * .4 - b), 1 - sq * .7 + b); yap(talk || up); if (h < 0) { put(n, k); flap = false; return; } const y0 = (hop ? p[2] : 0) + (hop ? p[3] : p[1]) * .19; c.drawImage(ART[n], 0, y0, p[0], p[1] - y0, -p[0] * k / 2, -(p[1] - y0) * k, p[0] * k, (p[1] - y0) * k); face(n, -p[0] * k / 2, -p[1] * k, k); flap = false; at(n === 'boing-jump' ? -4 : 0, -(p[1] - y0) * k + 12, 1.05, () => hat(h), n === 'boing-jump' ? -.06 : 0); }, o.rot);
}
function zip(x, y, s, o) { o = o || {}; const f = o.fire || 0, v = going('zip', x, y), roll = !o.broken && !(o.open > .6 && f < .3 && !v), n = 'zip-' + (o.broken ? 'sad' : 'cheer'), k = 300 / POSES['zip-stand'][0]; at(x, y, s, () => { for (let i = 0; i < 3 && f > .3; i++) { const q = (time * 2.4 + i * .33) % 1; line([[-170 - q * 150, -40 - i * 34], [-120 - q * 150, -40 - i * 34]], 'rgba(255,255,255,' + (1 - q) * f + ')', 9); } c.translate(-20, Math.abs(sin(time * (4 + f * 12))) * -4); if (o.look < -.5) c.scale(-1, 1); if (roll) { if (f > .5) c.rotate(-.05); stride('zip-walk', time * (v || f ? 9 + f * 7 : 5), 277 * k); } else { yap(o.open > .3); put(n, k); flap = false; } }, o.rot); }
const FURS = [3, 1, 0, 4, 2]; // pink, mint, blue, violet, yellow
function mumble(x, y, s, i, o) { o = o || {}; i = FURS[i % 5]; const k = size('mumbles-stand0', 172), joy = held('mumble' + i, o.open >= .8, .3), b = o.still ? 0 : sin(time * 4 + i * 1.7) * .02 + (o.open || 0) * .05; at(x, y, s, () => { c.scale((o.look < -.5 ? -1 : 1) * (1 - b), 1 + b); if (o.walk) { stride('mumbles-walk' + i, time * 11 + x * .01, 172); return; } yap(o.open > .3 && !joy); put('mumbles-' + (joy ? 'jump' : 'stand') + i, k); flap = false; }, o.rot); }

function nila(x, y, s, o) { o = o || {}; const v = going('nila', x, y); if (v && !o.pose && o.rot === undefined) { walker('nila-walk', x, y, s, 266, o, v, true); return; } const talk = held('nila', o.open > .35, .35), a = o.arms || 0; actor('nila-' + (o.pose || (o.rot !== undefined ? 'float' : a > .6 ? 'cheer' : a > .25 ? 'point' : talk ? 'talk' : 'stand')), x, y, s, size('nila-stand', 266), o, o.look < -.5, talk); }
function moss(x, y, s, o) { o = o || {}; const v = going('moss', x, y); if (v && !o.pose && !o.air && o.helmet === false) { walker('moss-walk', x, y, s, 186, o, v, true); return; } const talk = held('moss', o.open > .35, .35), bare = o.helmet === false; actor('moss-' + (o.pose || (o.air ? bare ? 'leap' : 'bubble' : bare ? talk ? 'talk' : 'stand' : 'bubble')), x, y, s, size('moss-stand', 186), o, o.look < -.5, talk && !o.air); }
function rafi(x, y, s, o) { o = o || {}; const v = going('rafi', x, y) || (o.walk ? o.look < -.5 ? -1 : 1 : 0); shade(x, y, 52 * s); if (v && !o.pose) { walker('rafi-walk', x, y, s, 262, o, v, true); return; } const talk = held('rafi', o.open > .3, .35); actor('rafi-' + (o.pose || ((o.arms || 0) > .55 ? 'cheer' : (o.arms || 0) > .25 ? 'wave' : talk ? 'talk' : 'stand')), x, y, s, size('rafi-stand', 262), o, o.look < -.5, talk); }
function tamu(x, y, s, o) { o = o || {}; const v = going('tamu', x, y) || (o.walk ? o.look < 0 ? -1 : 1 : 0); if (o.pose !== 'swim') shade(x, y, 150 * s); if (v && !o.pose) { walker('tamu-walk', x, y, s, 292, o, v, false); return; } const talk = o.open > .28; actor('tamu-' + (o.pose || (talk ? 'talk' : 'stand')), x, y, s, size('tamu-stand', 292), o, !(o.look < 0), talk); }
function pip(x, y, s, o) {
  o = o || {}; const k = o.tail || 0; at(x, y, s, () => { if (k > .02) at(0, 0, 1, () => { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const L = (260 + i * 120) * k, w = 46 - i * 9, g = c.createLinearGradient(0, 0, -L, 0); g.addColorStop(0, ['rgba(120,220,255,.75)', 'rgba(150,150,255,.55)', 'rgba(255,190,240,.5)'][i]); g.addColorStop(1, 'rgba(120,160,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(6, -w); c.quadraticCurveTo(-L * .5, -w * 1.1 + sin(time * 4 + i) * 13, -L, sin(time * 3 + i) * 32); c.quadraticCurveTo(-L * .5, w * 1.1, 6, w); c.fill(); } c.restore(); for (let i = 0; i < 9; i++) { const q = (time * .7 + i / 9) % 1; glow(-q * 400 * k, sin(i * 7) * 34 * q * 2, 15 * (1 - q), '200,240,255', 1 - q); } }, o.dir || 0);
    glow(0, 0, 118, '130,220,255', .5); if (o.look < -.5) c.scale(-1, 1); const n = o.pose || (o.open >= .9 ? 'pipjoy' : 'pip'); yap(o.open > .3); c.rotate(sin(time * 3.2) * .05); put(n, size('pip', 158), .44, .62); flap = false; }, o.rot);
}
function plink(x, y, s, o) { o = o || {}; const joy = held('plink', o.open >= .9, .3), b = sin(time * 3) * .025; at(x, y + 14 * s, s, () => { glow(0, -60, 110, '120,220,255', .3); c.scale(1 - b, 1 + b); c.rotate(sin(time * 2.3) * .035); yap(o.open > .3); put(joy ? 'plinkjoy' : 'plink', size('plink', 152)); flap = false; }, o.rot); }

// ── Things ──
function flame(k, y) { if (!k) return; glow(0, y + 30, 190, '255,150,60', .8 * k); for (const [q, col] of [[1, '#ff7a2e'], [.6, '#ffd84d'], [.3, '#fff']]) { c.beginPath(); c.moveTo(-44 * q, y); c.quadraticCurveTo(0, y + (220 + rnd(0, 50)) * q * k, 44 * q, y); c.fillStyle = col; c.fill(); } }
/** The rocket stands on (0, 0). inside() draws what is behind the round window, whose middle is (0, 0). */
function ship3(fire, inside) { flame(fire, -26); put('rocket', size('rocket', 384)); at(0, -216, 1, () => { c.save(); circle(0, 0, 44, '#27306f'); c.clip(); inside(); c.restore(); c.beginPath(); c.arc(0, 0, 41, 3.6, 4.5); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; c.lineCap = 'round'; c.stroke(); }); }
function rocket(x, y, k, crew, fire) { at(x, y, k, () => ship3(fire ? 1 : 0, () => crew ? (circle(0, 0, 46, '#fff4d6'), text(crew, 0, 2, 58, INK)) : mumble(0, 58, .6, 3, {}))); }
function ship(x, y, s, rot, fire) { at(x, y, s, () => ship3(fire, () => { put2('nila-stand', .27, -15, 88); put2('moss-stand', .24, 21, 52); }), rot); }
const put2 = (n, k, x, y) => at(x, y, 1, () => put(n, k));
function submarine(x, y, s, t, o) { o = o || {}; at(x, y, s, () => { if (o.lamp) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(120, 0, 720, 0); g.addColorStop(0, 'rgba(255,240,180,.55)'); g.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(130, 10); c.lineTo(720, -190); c.lineTo(720, 260); c.lineTo(130, 40); c.fill(); c.restore(); } const k = 330 / POSES.sub[0]; put('sub', k, .52, .69); at(-29, -3, 1, () => { c.save(); circle(0, 0, 40, '#bdeef8'); c.clip(); mumble(0, 58, .62, 1, { open: o.open || .2 }); c.restore(); }); for (let i = 0; i < 5; i++) { const q = (t * .9 + i / 5) % 1; circle(-160 - q * 60, -q * 90 + sin(i * 9) * 14, 5 + i % 3 * 3, 'rgba(230,255,255,' + (1 - q) * .7 + ')'); } }); }
function angler(x, y, s, t) { at(x, y, s, () => { put('angler', 290 / POSES.angler[0], .5, .55); glow(122, -58 + sin(t * 2) * 3, 110, '255,240,150', .8); }, sin(t * 1.5) * .04); }
const FISH = ['orange', 'purple', 'teal', 'yellow'], fishOf = col => { const v = parseInt(col.slice(1), 16), r = v >> 16, g = v >> 8 & 255, b = v & 255; return r > 200 && b < 120 ? g > 185 ? 'yellow' : 'orange' : g > r && g > 150 ? 'teal' : 'purple'; };
function fishy(x, y, s, col, dir, t) { const n = fishOf(col[0]); at(x, y, s, () => { c.scale(dir * (1 + sin(t * 9) * .05), 1); put(n, 140 / POSES[n][0], .5, .5); }, sin(t * 5) * .06); }
function redBall(x, y, r, a) { at(x, y, 1, () => put('ball', r * 2 / POSES.ball[0], .5, .5), a); }
function hut(x, y, s, lit) { at(x, y, s, () => { put('house', 270 / POSES.house[0]); if (lit) glow(0, -80, 170, '255,200,100', .45); }); }
function puff(x, y, s, col) { col = col || '#fff'; const f = /rgba.*,([\d.]+)\)/.exec(col), p = POSES.cloud, tint = f || col === '#fff' ? null : col; c.save(); if (f) c.globalAlpha *= +f[1] * 1.2 > 1 ? 1 : +f[1]; const im = tint ? sprite('cloud' + tint, p[0] / K, p[1] / K, () => { c.scale(1 / K, 1 / K); c.drawImage(ART.cloud, 0, 0); c.globalCompositeOperation = 'multiply'; c.fillStyle = tint; c.fillRect(0, 0, p[0], p[1]); c.globalCompositeOperation = 'destination-in'; c.drawImage(ART.cloud, 0, 0); }) : ART.cloud; const w = 250 * s; c.drawImage(im, x - w * .48, y - w * p[1] / p[0] * .55, w, w * p[1] / p[0]); c.restore(); }

/** Mim: the pink Mumble with one red sock, or two. */
function mim(x, y, s, socks, o) { o = o || {}; shade(x, y, 60 * s); const b = sin(time * 4) * .02 + (o.open || 0) * Math.abs(sin(time * 8)) * .04; at(x, y, s, () => { c.scale((o.look < -.5 ? -1 : 1) * (1 - b), 1 + b); yap(o.open > .3); put('mumbles-mim' + socks, size('mumbles-stand0', 172)); flap = false; }, o.rot); }
function flower(x, y, s) { at(x, y, s, () => put('flower', 150 / POSES.flower[1]), sin(time * 1.6 + x) * .05); }
function egg(x, y, col, dot, rot) { at(x, y, 1, () => { const p = POSES.egg, im = col === '#fff' ? ART.egg : sprite('egg' + col, p[0] / K, p[1] / K, () => { c.scale(1 / K, 1 / K); c.drawImage(ART.egg, 0, 0); c.globalCompositeOperation = 'multiply'; c.fillStyle = col; c.fillRect(0, 0, p[0], p[1]); c.globalCompositeOperation = 'destination-in'; c.drawImage(ART.egg, 0, 0); }), h = 118, w = h * p[0] / p[1]; c.drawImage(im, -w / 2, -h / 2, w, h); }, rot); }
function wagon(x, y, i) { at(x, y, 1, () => put('wagon' + i % 3, 390 / POSES['wagon' + i % 3][0])); }
function engine(x, y, t) { for (let i = 0; i < 4; i++) { const k = (t * .7 + i * .25) % 1; puff(x - 86 + k * 130, y - 350 - k * 120, .3 + k * .5, 'rgba(255,255,255,' + ((1 - k) * .9).toFixed(3) + ')'); } boing(x + 118, y - 170, .85, { look: -1, open: .5 }); at(x, y + 38, 1, () => { c.scale(-1, 1); put('engine', 460 / POSES.engine[0]); }); }

// ── Worlds ──
let mood = 'home';
/** Which tune fits the picture on screen. Small pictures on cards do not count. */
const tuneFor = m => { if (c === stage && !tiny) mood = m; }; let tiny = 0;
/** A painting that scrolls sideways for ever: every second copy is mirrored, so the edges always meet. */
function pano(key, img, sx, sy, sw, sh, off, tone, tall) {
  const k = Math.max((tall || H) / sh, W / sw), w = Math.floor(sw * k), h = sh * k, s = sprite('pano' + key, w, h, () => { c.drawImage(ART[img], sx, sy, sw, sh, -1, -1, w + 2, h + 2); if (tone) { c.globalCompositeOperation = 'multiply'; c.fillStyle = tone; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over'; } }), y = tall ? 0 : H - h;
  let i = Math.floor(off / w); for (let x = i * w - off; x < W; x += w, i++) if (i & 1) at(x + w, y, 1, () => { c.scale(-1, 1); c.drawImage(s, 0, 0, w + 1, h); }); else c.drawImage(s, x, y, w + 1, h);
}
/** scroll: pixels walked, or 0, -1, -2... for a still view of one whole picture. */
function forest(t, scroll, m) { const N = m === 'dusk'; tuneFor('forest'); if (scroll < 0) scroll *= -Math.floor(1536 * Math.max(H / 1024, W / 1536)) / .6; pano(N ? 'evening' : 'forest', N ? 'bg-evening' : 'bg-forest', 0, 0, 1536, 1024, scroll * .6); c.save(); c.globalAlpha = .45; beams(t, N); c.restore(); for (let i = 0; i < 12; i++) glow((i * 211 + t * 14) % (W + 60) - 30, 200 + i * 97 % 400 + sin(t + i) * 26, 8 + i % 3 * 4, '255,250,200', .35 + .3 * sin(t * 1.7 + i)); }
function hills(scroll, m) { tuneFor(m === 'warm' ? 'science' : m === 'pink' ? 'words' : 'play'); pano('hills' + (m || ''), 'bg-hills', 0, 0, 1536, 1024, scroll * .6, { night: '#7480dc', pink: '#ffd9ec', warm: '#ffeedd' }[m]); if (m === 'night') for (let i = 0; i < 40; i++) glow(i * 397 % W, i * 131 % 210, 7 + i % 3 * 3, '255,250,220', .4 + .5 * Math.abs(sin(time + i))); }
function village(t) { tuneFor('home'); pano('village', 'bg-village', 0, 0, 1536, 1024, 0); }
/** A whole painting, still. spot() turns a place in it (0..1) into screen x, y. */
const still = n => { const k = Math.max(W / 1536, H / 1024); if (!ART[n]) { const im = farLoad(n.slice(3)); if (im.complete && im.naturalWidth) c.drawImage(sprite('far' + n.slice(3), W, H, () => c.drawImage(im, (W - 1536 * k) / 2, H - 1024 * k, 1536 * k, 1024 * k)), 0, 0, W, H); else { c.fillStyle = '#bfe3ff'; c.fillRect(0, 0, W, H); } return; } c.drawImage(sprite('still' + n, W, H, () => c.drawImage(ART[n], (W - 1536 * k) / 2, H - 1024 * k, 1536 * k, 1024 * k)), 0, 0, W, H); }, spot = (u, v) => { const k = Math.max(W / 1536, H / 1024); return [(W - 1536 * k) / 2 + u * 1536 * k, H - (1 - v) * 1024 * k]; };
/** A place on a path of points, k from 0 to 1, with round corners. */
const along = (pts, k) => { const q = clamp(k, 0, .9999) * (pts.length - 1), i = Math.floor(q), f = q - i, p = j => pts[clamp(j, 0, pts.length - 1)], m = a => { const [p0, p1, p2, p3] = [p(i - 1)[a], p(i)[a], p(i + 1)[a], p(i + 2)[a]]; return .5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f * f * f); }; return spot(m(0), m(1)); };
function shore(t) { tuneFor('ocean'); still('bg-shore'); for (let i = 0; i < 9; i++) { const q = (t * .25 + i / 9) % 1; oval((i * 263 + t * 12) % (W + 120) - 60, 650 + i * 53 % 130, 46 * sin(q * Math.PI) + 4, 3, 'rgba(255,255,255,' + (.5 * sin(q * Math.PI)).toFixed(3) + ')'); } }
function space(t, drift, tint) { tuneFor('space'); pano('space' + (tint || ''), 'bg-space', 250, 0, 1036, 640, (drift || 0) * .25, { warm: '#ffb59a', teal: '#8fdcf0' }[tint]); for (let i = 0; i < 30; i++) { const z = .3 + (i % 5) * .2, x = ((i * 397 - (drift || 0) * z) % W + W) % W; glow(x, i * 211 % H, 5 + z * 13, '225,235,255', .5 + .5 * sin(t * (1.5 + i % 3) + i)); } }
function surface(name, y) { const p = POSES.ground, tone = { mars: '#f07a4c', earth: '#7fd06a', jupiter: '#f0c090' }[name], w = W * 1.04, h = H - y + 78; c.drawImage(sprite('land' + name + y, w, h, () => { c.drawImage(ART.ground, 0, 0, w, h); if (tone) { c.globalCompositeOperation = 'multiply'; c.fillStyle = tone; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'destination-in'; c.drawImage(ART.ground, 0, 0, w, h); } }), -W * .02, y - 74, w, h); }
function planet(name, x, y, r, t) { const p = POSES[name], k = name === 'sun' ? 2.6 * r / p[0] : name === 'saturn' ? 3.3 * r / p[0] : name === 'uranus' ? 2 * r / p[0] : 2 * r / p[0]; glow(x, y, r * (name === 'sun' ? 2.6 : 1.45), name === 'sun' ? '255,190,70' : '170,190,255', name === 'sun' ? .6 : .3); at(x, y, 1, () => put(name, k, .5, .5), name === 'sun' ? t * .15 : sin(t * .5) * .07); }
function sea(t, depth, scroll) {
  tuneFor('ocean'); pano('sea', 'bg-ocean', 370, 0, 796, 680, 0, null, 1000 > W * .855 ? 1000 : W * .855); if (depth > .02) { c.fillStyle = 'rgba(4,10,48,' + Math.min(.9, depth * .92) + ')'; c.fillRect(0, 0, W, H); }
  for (let i = 0; i < 26; i++) { const z = .4 + (i % 4) * .25, y = ((i * 163 - t * 34 * z - (scroll || 0) * z) % (H + 60) + H + 60) % (H + 60) - 30, x = i * 271 % W + sin(t + i) * 14; if (depth > .55 && i % 2) glow(x, y, 9 + z * 9, i % 4 === 1 ? '90,255,220' : '120,160,255', .5 + .4 * sin(t * 2 + i)); else { circle(x, y, 3 + z * 6, 'rgba(235,255,255,.28)'); circle(x - 2, y - 2, 1 + z * 1.6, 'rgba(255,255,255,.8)'); } }
}
/** The sandy floor and corals, fading into the water above. */
function reef() { const s = sprite('reef3', W, H, () => { const k = Math.max(W / 1536, H / 1024), w = 1536 * k, h = 1024 * k; c.drawImage(ART['bg-ocean'], (W - w) / 2, H - h, w, h); c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.45, '#000'); c.fillStyle = g; c.fillRect(0, 0, W, H); }); c.drawImage(s, 0, 0, W, H); }

// ── Real tunes and sounds (MusicGen) ──
const load = {}, sound = f => load[f] = load[f] || fetch(f + '.ogg').then(r => { if (!r.ok) throw new Error('no sound ' + f); return r.arrayBuffer(); }).then(b => new Promise((ok, no) => AC.decodeAudioData(b, ok, no))).catch(e => { console.error(String(e)); return null; });
Object.assign(sfx, ...'tap pop boing land good bad win zoom rocket chomp splash bubbles purr frog'.split(' ').map(n => ({ [n]() { sound('sfx/' + n).then(b => { if (!b) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; s.playbackRate.value = /tap|pop|boing|land/.test(n) ? rnd(.93, 1.08) : 1; g.gain.value = .75; s.connect(g); g.connect(out); s.start(); }); } })));
/** One played marimba note (MusicGen), at the pitch f. DING is the pitch it was recorded at. */
const DING = 389.4, ring = (f, vol) => sound('sfx/ding').then(b => { if (!b) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; s.playbackRate.value = f / DING; g.gain.value = vol || .9; s.connect(g); g.connect(out); s.start(); });
let tune = null, wanted = 'home', since0 = 0;
setInterval(() => { if (mood !== wanted) { wanted = mood; since0 = 0; } if (AC.state !== 'running') return; if (++since0 < 3 || tune && tune.name === wanted) return; const name = wanted, old = tune, g = AC.createGain(), now = tune = { name, g }; g.gain.value = 0; g.connect(musicBus);
  sound('music/' + name).then(b => { const t = AC.currentTime; if (old) { old.g.gain.setTargetAtTime(0, t, .5); if (old.s) old.s.stop(t + 3); } if (!b) return; now.s = AC.createBufferSource(); now.s.buffer = b; now.s.loop = true; now.s.connect(g); now.s.start(); g.gain.setTargetAtTime(tune === now ? 1 : 0, t, .6); if (tune !== now) now.s.stop(t + 1); }); }, 250);
/** Sounds that belong to a story line. */
const LINE_SOUND = { a2: 'rocket', a5: 'frog', f1: 'boing', f2: 'boing', f5: 'purr', f10: 'splash', p1: 'bubbles', p2: 'zoom', p6: 'splash', z1: 'zoom', z4: 'pop', z9: 'zoom', s8: 'good' };
