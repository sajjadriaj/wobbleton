'use strict';
/* Home, and the free-play rooms: band, drawing, hats, grown-ups. */
const mini = (key, fn) => () => { c.save(); rr(-CW / 2, -CH / 2, CW, CH, 44); c.clip(); const was = W; c.translate(-CW / 2, -CH / 2); c.scale(CH / H, CH / H); W = Math.ceil(CW * H / CH); const img = sprite('mini' + key, W, H, fn); stamp(img, 0, 0, W, H); W = was; c.restore(); };
let CW = 232, CH = 286; // card size
const film = (bg, art) => () => { bg(); art(); at(CW / 2 - 40, -CH / 2 + 40, 1, () => { circle(0, 0, 25, 'rgba(255,255,255,.95)'); at(1, 0, .6, () => { c.fillStyle = '#ff5d8f'; c.beginPath(); c.moveTo(-13, -20); c.lineTo(22, 0); c.lineTo(-13, 20); c.fill(); }); }); };
const inSpace = mini('space', () => space(0, 0)), inSea = mini('sea', () => { sea(1, .05, 0); reef(0, 1); }), inDeep = mini('deep', () => sea(1, .7, 0)), inForest = mini('forest', () => forest(1, 300)), inDusk = mini('dusk', () => forest(1, 700, 'dusk')), inMeadow = mini('meadow', () => hills(0, 'day')), inPink = mini('pink', () => hills(0, 'pink')), inWarm = mini('warm', () => hills(0, 'warm'));
/** [name, colour, line to say, what opens, picture] */
const CARD = {
  hop: ['Hop', '#8fd4ff', 'g_hop', () => PickNumber('g_hop', Hop), () => { puff(0, 40, 1, '#fff'); boing(-2, 34, .72, { arms: 1, open: .8 }); }], dash: ['Dash', '#ffc38f', 'g_dash', () => PickNumber('g_dash', Dash), () => zip(22, 46, .68, { fire: .8, open: .7 })],
  rocket: ['Rocket', '#ffb3d1', 'g_rocket', () => Rocket, () => rocket(0, 70, .46, 0, 0)], nest: ['Nest', '#b5e8b0', 'g_ten', () => Nest, () => { egg(-46, 20, '#fff', PAL[0], -.15); egg(48, 20, '#cfe9ff', PAL[3], .15); egg(0, 0, '#fff4cf', PAL[4]); rr(-96, 38, 192, 44, 22, '#b9824f'); }], party: ['Party', '#d2c1ff', 'g_groups', () => Groups, () => { mumble(0, 50, .85, 1, { open: .8 }); [-62, 0, 62].forEach(x => pic('apple', x, 50, 58)); }],
  spell: ['Spell', '#ffd98a', 'g_spell', () => Spell, () => { tile('a', -56, 0, 76, PAL[0], -.12); tile('b', 34, -22, 76, PAL[1], .1); tile('c', 16, 58, 76, PAL[2], -.05); }], read: ['Read', '#ffb1a3', 'g_read', () => Read, () => { mumble(0, 60, 1, 0, { open: 1 }); pic('pizza', 74, 30, 76, .3); }], first: ['First letter', '#a9e4d8', 'fsgo', () => First, () => { pic('fish', 0, -26, 130); tile('f', 0, 62, 70, PAL[3]); }],
  planets: ['Planets', '', 'v_space', () => Planets, () => { inSpace(); planet('saturn', 34, -46, 38, time); planet('earth', -56, 20, 30, time); planet('mars', 44, 46, 20, time); }], jump: ['Jump', '', 'v_space', () => Jump, () => { inSpace(); glow(0, 130, 160, '190,200,255', .5); moss(0, 50 - Math.abs(sin(time * 2)) * 46, .74, { air: 1, open: 1 }); }],
  dive: ['Dive', '', 'v_ocean', () => Dive, () => { inDeep(); submarine(-6, 6, .52, time, { lamp: 1 }); }], shoals: ['More fish', '', 'v_ocean', () => Shoals, () => { inSea(); shoal(-36, -34, 7, time, ['#ff9d3c', '#e8622a', '#ffe6ae']); shoal(54, 46, 3, time, ['#c58bff', '#7d47d8', '#f0dcff'], -1); }],
  tracks: ['Footprints', '', 'v_forest', () => Tracks, () => { inForest(); [[-50, 62], [-14, 26], [22, -8], [58, -44]].forEach((p, i) => { circle(p[0], p[1], 33, 'rgba(255,240,215,.85)'); at(p[0], p[1], .8, () => PRINTS.tiger(0, 0, '#5a3220'), .7); }); }],
  sink: ['Float?', '#a6dcff', 'flgo', () => Sink, () => { pic('duck', -34, -26, 96); rr(-92, 6, 184, 66, 20, 'rgba(47,125,232,.75)'); pic('key', 40, 44, 62, .5); }], ramp: ['Ramp', '#ffd0a0', 'v_science', () => Ramp, () => { c.beginPath(); c.moveTo(-92, -40); c.lineTo(92, 66); c.lineTo(-92, 66); c.fillStyle = '#d9813a'; c.fill(); redBall(-34 + (time * 40) % 90, -36 + ((time * 40) % 90) * .575, 27, time * 3); }], mix: ['Colours', '#ffc4de', 'v_science', () => Mix, () => { c.globalAlpha = .88; circle(-32, -20, 50, '#f0323c'); circle(32, -20, 50, '#ffd21f'); circle(0, 30, 50, '#2f6bff'); c.globalAlpha = 1; }],
  t4: ['Lost comet', '', 'ta', () => Story('t4'), film(inSpace, () => { nila(-42, 62, .62, { open: .5 }); moss(46, 62, .6, { open: .7 }); pip(24, -82, .42, { tail: .5, dir: -.4 }); })], t5: ['Red ball', '', 'tf', () => Story('t5'), film(inDusk, () => { tamu(6, 66, .5, { look: -1 }); rafi(-74, 74, .5, { look: 1 }); redBall(-30, 70, 14, 0); })], t6: ['Water drop', '', 'tp', () => Story('t6'), film(inSea, () => plink(0, 48, 1.1, { open: .7 }))],
  t1: ['Slow day', '', 't1', () => Story('t1'), film(inWarm, () => zip(20, 48, .62, { fire: .6, open: .6 }))], t2: ['Lost sock', '', 't2', () => Story('t2'), film(inPink, () => mim(0, 62, 1, 1, { open: .4 }))], train: ['Train', '', 't3', () => PickNumber('t3', Train), film(inMeadow, () => { [-60, 0, 60].forEach((x, i) => mumble(x, 34, .6, i + 1)); rr(-98, 24, 196, 50, 16, '#ff5d6e'); circle(-56, 78, 17, INK); circle(56, 78, 17, INK); })],
  band: ['Band', '#a6ead9', 'g_band', () => Band, () => { mumble(-52, 56, .72, 2, { open: 1 }); mumble(52, 56, .72, 3, { open: .6 }); pic('drum', 0, 40, 84); }], draw: ['Draw', '#f3c4f5', 'g_draw', () => Draw, () => { c.beginPath(); c.moveTo(-76, 40); c.bezierCurveTo(-40, -90, 0, 90, 66, -40); c.strokeStyle = '#8b6cf6'; c.lineWidth = 18; c.lineCap = 'round'; c.stroke(); at(70, -44, 1, () => { rr(-13, -70, 26, 66, 6, '#ffb02e'); c.beginPath(); c.moveTo(-13, -8); c.lineTo(0, 16); c.lineTo(13, -8); c.fillStyle = INK; c.fill(); }, .6); }], hats: ['Hats', '#ffe39a', 'g_hats', () => Hats, () => boing(0, 74, .8, { arms: .5, open: .6, hat: Math.floor(time / 1.2) % 8 })]
};
/** The eight worlds: [name, line, its cards, its sky, tile picture] */
const REALMS = [
  ['Maths', 'v_maths', ['hop', 'dash', 'rocket', 'nest', 'party', 'shoals'], t => hills(t * 12, 'day'), () => { inMeadow(); [['3', -76, 20, 0], ['+', -2, -18, 3], ['5', 70, 16, 4]].forEach(q => tile(q[0], q[1], q[2] - 24 + float(time + q[1], 2, 4), 70, PAL[q[3]], q[1] / 700)); }],
  ['Words', 'v_words', ['first', 'spell', 'read'], t => hills(t * 12, 'pink'), () => { inPink(); [['a', -72, 0], ['b', 0, 2], ['c', 72, 4]].forEach(q => tile(q[0], q[1], -10 + float(time + q[1], 2, 5), 72, PAL[q[2]], q[1] / 600)); }],
  ['Space', 'v_space', ['t4', 'planets', 'jump'], t => space(t, t * 8), () => { inSpace(); planet('saturn', 74, -46, 30, time); nila(-44, 62, .62, { open: .5 }); moss(36, 62, .56, { open: .6 }); }],
  ['Ocean', 'v_ocean', ['dive', 'shoals', 't6'], t => { sea(t, .04, 0); reef(0, t); }, () => { inSea(); submarine(-4, 4, .56, time, {}); }],
  ['Forest', 'v_forest', ['t5', 'tracks'], t => { forest(t, t * 10); fireflies(t, 8); }, () => { inForest(); tamu(-2, 66, .56, { look: 0, open: .3 }); }],
  ['Science', 'v_science', ['jump', 'sink', 'ramp', 'mix', 'tracks', 't6'], t => hills(t * 12, 'warm'), () => { inWarm(); c.beginPath(); c.moveTo(-116, -34); c.lineTo(66, 62); c.lineTo(-116, 62); c.fillStyle = '#d9813a'; c.fill(); redBall(-60 + (time * 44) % 100, -42 + ((time * 44) % 100) * .53, 25, time * 3); }],
  ['Stories', 'v_stories', ['t4', 't5', 't6', 't1', 't2', 'train'], t => { space(t, t * 6, 'teal'); }, () => { inDusk(); rafi(-54, 72, .58, { look: 1, open: .5 }); pip(40, -44, .56, { tail: .35, dir: -.5 }); moss(58, 66, .5, { helmet: false, open: .6 }); }],
  ['Play', 'v_play', ['band', 'draw', 'hats'], t => hills(t * 12, 'night'), () => { mini('night', () => hills(0, 'night'))(); mumble(-66, 58, .72, 2, { open: Math.abs(sin(time * 4)) }); mumble(66, 58, .72, 3, { open: Math.abs(Math.cos(time * 4)) }); pic('drum', 0, 34, 96); }]
];
function card(s, name, x, y, w, h, col, art, fn) { button(s, { name, x, y, w, h, fn, draw: () => { CW = w; CH = h; rr(-w / 2, -h / 2 + 9, w, h, 44, 'rgba(20,20,70,.25)'); rr(-w / 2, -h / 2, w, h, 44, col || '#fff'); at(0, 0, 1, () => { if (col) at(0, -22, h / 286, art); else art(); }); c.save(); rr(-w / 2, -h / 2, w, h, 44); c.clip(); c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(-w / 2, h / 2 - 68, w, 70); c.restore(); text(name, 0, h / 2 - 34, Math.min(44, 44 * (w - 24) / wide(name, 44)), INK); } }); }
const World = i => { const [name, line, ids, sky] = REALMS[i]; const make = s => {
  room = make; homeButton(s); const n = ids.length, per = n > 3 ? 3 : n, gap = 30, w = Math.min(n > 3 ? 330 : 370, (W - 120 - gap * (per - 1)) / per), h = n > 3 ? 296 : 440;
  ids.forEach((id, k) => { const q = CARD[id], r = Math.floor(k / per), inRow = Math.min(per, n - r * per); card(s, q[0], W / 2 + (k % per - (inRow - 1) / 2) * (w + gap), n > 3 ? 300 + r * 322 : 420, w, h, q[1], q[4], () => { hush(); go(q[3]()); }); });
  return { isWorld: true, start() { say(line); }, draw(t) { sky(t); const z = 64, ww = wide(name, z) + 80; rr(W / 2 - ww / 2, 26, ww, 88, 44, 'rgba(255,255,255,.95)'); text(name, W / 2, 71, z, INK); } }; }; return make; };
let greeted = false;
const Home = s => {
  room = null; const gap = 26, w = Math.min(290, (W - 80 - 3 * gap) / 4), h = 294; let poke = 0;
  REALMS.forEach(([name, , , , art], i) => card(s, name, W / 2 + (i % 4 - 1.5) * (w + gap), i < 4 ? 306 : 628, w, h, '', art, () => go(World(i))));
  button(s, { x: W - 236, y: 78, w: 170, h: 84, fn: () => go(Hats), draw: () => { rr(-85, -42, 170, 84, 42, '#fff'); starShape(-42, 0, 22, '#ffc42e'); text(save.stars, 26, 0, 50, INK); } });
  button(s, { x: W - 76, y: 78, r: 38, hold: 1.6, fn: () => go(Grownups), draw: b => { circle(0, 0, 38, 'rgba(43,45,91,.35)'); [-13, 0, 13].forEach(q => circle(q, 0, 5, '#fff')); if (s.holding === b) { c.beginPath(); c.arc(0, 0, 46, -Math.PI / 2, -Math.PI / 2 + TAU * clamp((s.t - b.t0) / b.hold, 0, 1)); c.strokeStyle = '#ffc42e'; c.lineWidth = 9; c.stroke(); } } });
  return { isHome: true, start() { if (AC.state === 'running' && !greeted) { greeted = true; say('hello'); } }, down(x, y) { if (x < 260 && y < 160) { poke = 1; sfx.boing(); mumbleTalk('m7'); } },
    tick(dt) { poke = Math.max(0, poke - dt * 1.6); const b = s.holding; if (b && s.t - b.t0 > b.hold) { s.holding = null; b.fn(); } },
    draw(t) { hills(t * 14, 'day'); boing(110, 150 - sin(poke * Math.PI) * 14, .5, { arms: poke ? 1 : .2, open: poke ? 1 : 0, sq: poke * .2 * sin(poke * 20), look: sin(t) }); text('Wobbleton', 200, 82, 76, INK, 'left'); } };
};

/** Mumble Band: seven singers, one drum that keeps the beat. */
const Band = s => {
  homeButton(s); s.multi = 1; const T = [262, 294, 330, 392, 440, 523, 587], lit = T.map(() => 0); let drum = 0, going = false, n = 0;
  const px = i => W / 2 + (i - 3) * Math.min(172, (W - 90) / 7), py = i => 440 - (i % 2) * 40, kick = () => { drum = 1; note(110, 0, .22, 'sine', .5, 45); }, sing = i => { lit[i] = 1; note(T[i], 0, .5, 'triangle', .3); note(T[i] * 2, 0, .3, 'sine', .08); burst(px(i), py(i) - 190, 5, [PAL[i]], 260); };
  let on = -1; const who = (x, y) => y > 210 && y < 480 ? [0, 1, 2, 3, 4, 5, 6].find(i => Math.abs(px(i) - x) < 80) : undefined;
  return { start() { say('bandgo'); }, down(x, y) { const i = who(x, y); if (i !== undefined) { on = i; sing(i); } else if (Math.hypot(x - W / 2, y - 630) < 130) { going = !going; kick(); n = 0; } }, move(x, y) { const i = who(x, y); if (i !== undefined && i !== on) { on = i; sing(i); } }, up() { on = -1; },
    tick(dt) { drum = Math.max(0, drum - dt * 4); for (let i = 0; i < 7; i++) lit[i] = Math.max(0, lit[i] - dt * 2); if (going) { n += dt; if (n > .46) { n -= .46; s.b = (s.b || 0) + 1; s.b % 2 ? kick() : note(1800, 0, .06, 'square', .07, 600); drum = 1; } } },
    draw(t) { hills(t * 6, 'night'); for (let i = 0; i < 7; i++) { c.globalAlpha = .12 + lit[i] * .4; c.beginPath(); c.moveTo(px(i) - 14, 0); c.lineTo(px(i) + 14, 0); c.lineTo(px(i) + 95, 500); c.lineTo(px(i) - 95, 500); c.fillStyle = PAL[i]; c.fill(); c.globalAlpha = 1; rr(px(i) - 66, py(i) - 2, 132, 60, 18, PAL[i]); mumble(px(i), py(i) - lit[i] * 34, 1, i, { open: lit[i], rot: going ? sin(t * 6.8 + i) * .07 : 0 }); } circle(W / 2, 640, 128, 'rgba(255,255,255,.14)'); pic('drum', W / 2, 636, 220 + drum * 30, going ? sin(t * 6.8) * .05 : 0); } };
};

/** Draw: trace a big number or letter, or fill a blank page. */
const Draw = s => {
  const GUIDES = [...'0123456789', ...'abcdefghijklmnopqrstuvwxyz', '']; const pad = document.createElement('canvas'); pad.width = Math.round(W * K); pad.height = Math.round(H * K); const p = pad.getContext('2d'); p.scale(K, K); p.lineCap = p.lineJoin = 'round';
  let g = 1, col = 0, from = null, hue = 0; const COL = ['#ff5d6e', '#ffb02e', '#3fae49', '#2f9bff', '#8b6cf6', 'rainbow'], clear = () => p.clearRect(0, 0, W, H), name = () => GUIDES[g] && say(/\d/.test(GUIDES[g]) ? nums(+GUIDES[g]) : 'l_' + GUIDES[g]);
  homeButton(s); const turn = d => () => { g = (g + d + GUIDES.length) % GUIDES.length; clear(); name(); };
  button(s, { x: W - 70, y: 300, r: 46, fn: turn(1), draw: roundIcon('#19b5a5', icons.next) }); button(s, { x: W - 70, y: 420, r: 46, fn: turn(-1), draw: roundIcon('#19b5a5', icons.back) }); button(s, { x: W - 70, y: 700, r: 46, fn: () => { clear(); sfx.pop(); }, draw: roundIcon('#ff5d8f', icons.again) });
  COL.forEach((q, i) => button(s, { x: 66, y: 176 + i * 106, r: 38, fn: () => { col = i; }, draw: b => { if (col === i) circle(0, 0, 48, '#fff'); if (q !== 'rainbow') circle(0, 0, b.r, q); else for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, b.r, k * TAU / 6, (k + 1) * TAU / 6 + .02); c.fillStyle = COL[k % 5]; c.fill(); } } }));
  const go2 = (x, y) => { hue += 4; p.strokeStyle = COL[col] === 'rainbow' ? 'hsl(' + hue + ',90%,62%)' : COL[col]; p.lineWidth = 30; p.beginPath(); p.moveTo(from[0], from[1]); p.lineTo(x + .01, y); p.stroke(); from = [x, y]; };
  return { start() { say('drawgo', name); }, down(x, y) { from = [x, y]; go2(x, y); }, move(x, y) { if (from) go2(x, y); }, up() { from = null; }, draw() { c.fillStyle = '#d9f1ff'; c.fillRect(0, 0, W, H); rr(134, 24, W - 270, H - 48, 48, '#fff'); if (GUIDES[g]) text(GUIDES[g], W / 2, H / 2 - (/[gjpqy]/.test(GUIDES[g]) ? 70 : 0), 700, '#e8ecf8'); c.drawImage(pad, 0, 0, W, H); } };
};

const Hats = s => {
  homeButton(s); let shake = 0; const gap = Math.min(190, (W - 420) / 4);
  HAT_COST.forEach((cost, i) => button(s, { x: 440 + (i % 4) * gap + (W - 440 - gap * 3 - 100) / 2, y: i < 4 ? 330 : 580, r: 82, fn: () => { if (save.stars >= cost) { save.hat = save.hat === i ? -1 : i; keep(); sfx.boing(); mumbleTalk(); shake = 1; } else say('hatlocked'); },
    draw: b => { const ok = save.stars >= cost; circle(0, 6, b.r, 'rgba(43,45,91,.14)'); circle(0, 0, b.r, save.hat === i ? '#ffe27a' : '#fff'); c.globalAlpha = ok ? 1 : .22; at(0, 30, 1, () => hat(i)); c.globalAlpha = 1; if (!ok) { rr(-46, 48, 92, 44, 22, '#fff'); starShape(-20, 70, 11, '#ffc42e'); text(cost, 18, 70, 32, INK); } } }));
  return { start() { say('g_hats'); }, tick(dt) { shake = Math.max(0, shake - dt * 1.5); }, draw(t) { hills(t * 8, 'pink'); boing(230, 650, 2, { sq: shake * .2 * sin(shake * 20), arms: shake, open: shake, look: 1 }); starShape(W / 2 - 40, 110, 34, '#ffc42e'); text(save.stars, W / 2 + 40, 110, 80, INK); } };
};

/** Behind a long press, for parents. */
const Grownups = s => {
  homeButton(s); let sure = false; const row = (y, label, col, fn) => button(s, { x: W / 2, y, w: 640, h: 96, fn, draw: () => { rr(-320, -48, 640, 96, 48, col()); text(label(), 0, 0, 42, '#fff'); } });
  row(300, () => 'Music: ' + (save.music ? 'on' : 'off'), () => '#2f9bff', () => { save.music = !save.music; keep(); }); row(430, () => 'Back to the easiest level', () => '#19b5a5', () => { save.level = {}; keep(); sfx.good(); });
  row(560, () => sure ? 'Tap again to delete all stars' : 'Start over', () => sure ? '#e0364c' : '#8b6cf6', () => { if (!sure) { sure = true; after(4, () => { sure = false; }); return; } save = { stars: 0, hat: -1, music: save.music, level: {} }; keep(); go(Home); });
  return { draw() { c.fillStyle = '#eef4ff'; c.fillRect(0, 0, W, H); text('For grown-ups', W / 2, 120, 72, INK); text('Works offline. No ads, no purchases, nothing is collected.', W / 2, 200, 32, INK); text('Pictures: Microsoft Fluent Emoji (MIT). Font: Fredoka (OFL). Voice: Kokoro (Apache 2.0).', W / 2, 720, 26, '#6b6f9c'); } };
};

Object.keys(LINES).filter(k => /^[ngy]|^no/.test(k)).slice(0, 60).forEach(clip); WORDS[0].concat(SNACKS, Object.keys(FLOATS), 'drum pizza sock tree crab monkey deer leaf bee turtle dolphin octopus whale jellyfish goldfish squid tiger'.split(' ')).forEach(w => pic(w, -999, -999, 1));
document.fonts.load('600 40px Fredoka').catch(() => 0).then(() => { enter(Home); requestAnimationFrame(frame); });
AC.onstatechange = () => { if (AC.state === 'running' && !greeted && scene && scene.isHome) { greeted = true; say('hello'); } };
