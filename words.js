'use strict';
/* Word games: Spell It and Feed the Mumbles. Word levels: three letters, four, then five. */
const WORDS = [['cat', 'dog', 'pig', 'cow', 'hen', 'fox', 'bee', 'bat', 'bus', 'cup', 'hat', 'sun', 'box', 'bed', 'key', 'egg', 'pie', 'nut', 'bug'],
  ['bell', 'fish', 'frog', 'duck', 'bear', 'lion', 'star', 'moon', 'ball', 'cake', 'milk', 'tree', 'boat', 'book', 'drum', 'corn', 'sock', 'shoe', 'kite', 'crab', 'deer', 'leaf', 'rock', 'coin'],
  ['apple', 'train', 'robot', 'zebra', 'tiger', 'pizza', 'cloud', 'lemon', 'mouse', 'horse', 'house', 'snail', 'shark', 'shell', 'whale', 'honey', 'squid', 'monkey', 'turtle', 'parrot', 'hammer']];
const fresh = {}; // words not seen lately, so rounds do not repeat
function nextWord(game) { const l = clamp(Math.floor(level(game) / 2), 0, 2), key = game + l; if (!fresh[key] || !fresh[key].length) fresh[key] = shuffle(l && level(game) % 2 === 0 ? WORDS[l].concat(shuffle(WORDS[l - 1]).slice(0, 4)) : WORDS[l]); return fresh[key].pop(); }
const letters = w => w.split('').map(q => 'l_' + q);
const tile = (ch, x, y, size, col, rot) => at(x, y, 1, () => { clay(d => rr(-size / 2, -size / 2 + d, size, size, size * .28), col, size / 2); text(ch, 0, -size * .03, size * .72, '#fff'); }, rot);

const Spell = s => {
  homeButton(s); const TOTAL = 5; let q = 0, word = '', got = 0, tiles = [], cheer = 0, slips = 0;
  button(s, { x: W / 2 + 200, y: 130, r: 40, fn: () => { if (!cheer) say('w_' + word); }, draw: roundIcon('#2f9bff', icons.ear) });
  const size = () => Math.min(120, (W - 60) / 8 - 24), slot = i => ({ x: W / 2 + (i - (word.length - 1) / 2) * (size() + 16), y: 500 });
  function ask() {
    graded('spell', !q); word = nextWord('spell'); got = 0; cheer = 0; const extra = shuffle('abcdefghijklmnoprstuw'.split('').filter(z => !word.includes(z))).slice(0, level('spell') < 1 ? 0 : level('spell') < 3 ? 1 : 2), all = shuffle(word.split('').concat(extra));
    tiles = all.map((ch, i) => { const x = W / 2 + (i - (all.length - 1) / 2) * (size() + 24); return { ch, x, y: 690, hx: x, hy: 690, col: PAL[(i * 3 + q) % 10], wob: 0 }; }); say(['spellgo', 'w_' + word]);
  }
  return {
    start: ask, hint: () => { const g = !cheer && tiles.find(z => !z.used && z.ch === word[got]); return g && { x: g.hx, y: g.hy }; },
    down(x, y) {
      if (cheer) return; const g = tiles.find(z => !z.used && Math.abs(z.x - x) < size() / 2 + 10 && Math.abs(z.y - y) < size() / 2 + 14);
      if (!g) { if (Math.hypot(x - W / 2, y - 250) < 160) say('w_' + word); return; }
      if (g.ch !== word[got]) { slips++; g.wob = 1; sfx.bad(); say('l_' + g.ch); return; }
      const p = slot(got++); g.used = 1; g.hx = p.x; g.hy = p.y; sfx.pop(); burst(g.x, g.y, 8);
      if (got < word.length) { say('l_' + g.ch); return; }
      cheer = .01; say([...letters(word), 'w_' + word, praise()], () => after(.4, () => { if (++q < TOTAL) ask(); else { win([], Spell); } })); after(.5, () => { sfx.good(); burst(W / 2, 250, 30); });
    },
    tick(dt) { if (cheer) cheer += dt; for (const g of tiles) { g.x = near(g.x, g.hx, dt, 12); g.y = near(g.y, g.hy, dt, 12); g.wob = Math.max(0, g.wob - dt * 2); } },
    draw(t) {
      hills(0, 'day'); circle(W / 2, 262, 172, 'rgba(255,255,255,.92)'); pic(word, W / 2, 262 - (cheer ? Math.abs(sin(t * 6)) * 34 : 0), 240, cheer ? sin(t * 9) * .2 : sin(t * 2) * .04);
      for (let i = 0; i < word.length; i++) { const p = slot(i), z = size(); rr(p.x - z / 2, p.y - z / 2, z, z, z * .26, 'rgba(255,255,255,.85)'); if (i === got) { c.strokeStyle = '#ffb02e'; c.lineWidth = 6 + 2 * sin(t * 5); c.stroke(); } }
      tiles.forEach((g, i) => { const k = g.used ? tiles.indexOf(g) : 0; tile(g.ch, g.x + sin(g.wob * 40) * 12 * g.wob, g.y - (cheer && g.used ? Math.abs(sin(t * 6 + k)) * 20 : 0) + (g.used ? 0 : sin(t * 2.4 + i) * 5), size(), g.used ? '#19b5a5' : g.col); });
      boing(W / 2 - 360, 420, 1, { look: 1, arms: cheer ? 1 : .1, open: cheer ? 1 : 0, sq: cheer ? Math.abs(sin(t * 6)) * .15 : 0 }); mumble(W / 2 + 350, 420, 1.15, q, { look: -1, open: cheer ? .8 : 0 }); rounds(s, q, TOTAL);
    }
  };
};

const Read = s => {
  homeButton(s); const TOTAL = 6; let q = 0, word = '', opts = [], fed = 0, meal = null, slips = 0, no = 0, chew = 0;
  button(s, { x: W / 2 + 250, y: 150, r: 40, fn: () => { if (!meal) say([...letters(word), 'w_' + word]); }, draw: roundIcon('#2f9bff', icons.ear) });
  function ask() {
    graded('read', !q); word = nextWord('read'); meal = null; fed = 0; const same = WORDS.find(l => l.includes(word)).filter(z => z !== word), near1 = same.filter(z => z[0] === word[0]), more = shuffle(same);
    const pickW = level('read') > 0 && near1.length ? [pickOf(near1)] : []; for (const z of more) if (pickW.length < 2 && !pickW.includes(z)) pickW.push(z); opts = shuffle([word, ...pickW]).map(w => ({ w, wob: 0 })); say(q ? 'readnext' : 'readgo');
  }
  const px = i => W / 2 + (i - 1) * 270;
  return {
    start: ask, hint: () => meal ? null : { x: px(opts.findIndex(o => o.w === word)), y: 655 },
    down(x, y) {
      if (meal) return; const i = [0, 1, 2].find(k => Math.abs(px(k) - x) < 125 && Math.abs(y - 655) < 130); if (i === undefined) return; const o = opts[i]; if (o.gone) return;
      if (o.w !== word) { slips++; o.wob = 1; o.gone = 1; no = 1; sfx.bad(); mumbleTalk('m5'); say(['w_' + o.w, 'no2']); return; }
      meal = { x: px(i), y: 640, t: 0 }; sfx.pop(); say([...letters(word), 'w_' + word, praise()], () => after(.3, () => { if (++q < TOTAL) ask(); else { win([], Read); } }));
    },
    tick(dt) { no = Math.max(0, no - dt); chew = Math.max(0, chew - dt); for (const o of opts) o.wob = Math.max(0, o.wob - dt * 2); if (meal) { const was = meal.t; meal.t += dt * 1.1; if (was < 1 && meal.t >= 1) { chew = 1.4; sfx.chomp(); mumbleTalk('m6'); burst(W / 2, 420, 18, ['#ffd84d', '#ff5d6e', '#fff'], 260); } } },
    draw(t) {
      hills(0, 'pink'); [-1, 1].forEach((d, i) => mumble(W / 2 + d * 390, 520, 1, i + 1, { look: -d, open: meal ? .6 : 0 })); shade(W / 2, 522, 120);
      mumble(W / 2, 520, 1.9, 0, { open: chew ? Math.abs(sin(t * 14)) : meal && meal.t < 1 ? 1 : .15 + .1 * sin(t * 3), rot: sin(no * 30) * .08 * no });
      const w = wide(word, 104) + 90; rr(W / 2 - w / 2, 92, w, 128, 36, '#fff'); text(word, W / 2, 154, 104, INK);
      opts.forEach((o, i) => { const x = px(i) + sin(o.wob * 40) * 12 * o.wob; c.globalAlpha = o.gone ? .35 : 1; rr(x - 112, 550, 224, 218, 44, 'rgba(255,255,255,.94)'); if (!(meal && o.w === word)) pic(o.w, x, 656 + (o.gone ? 0 : sin(t * 2.4 + i) * 5), 160); c.globalAlpha = 1; });
      if (meal && meal.t < 1) { const k = ease(meal.t); pic(word, lerp(meal.x, W / 2, k), lerp(meal.y, 420, k) - sin(k * Math.PI) * 120, 160 * (1 - k * .65), k * 5); } rounds(s, q, TOTAL);
    }
  };
};
