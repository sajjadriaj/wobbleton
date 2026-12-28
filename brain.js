'use strict';
/* The brain: watches how a child does and moves the difficulty, a little at a time. Loaded after school.js.
   Every game with Easy, Medium and Hard also has Smart. Smart keeps one number per game, 0 to 3: its whole part is the level. */
const SMART = 3; let missed = 0; // wrong taps since the last question
{ const bad = sfx.bad; sfx.bad = () => { missed++; bad(); }; }
const skill = id => { const all = save.skill || (save.skill = {}); return all[id] || (all[id] = { r: 0, run: 0 }); };
/** Right at the first try moves up, faster after three in a row. Wrong twice or more moves down. One slip changes nothing much. */
const nextSkill = (k, wrong) => wrong === 0 ? { r: Math.min(2.99, k.r + (k.run >= 2 ? .34 : .2)), run: k.run + 1 } : { r: Math.max(0, k.r - (wrong > 1 ? .4 : .1)), run: 0 };
const isSmart = id => !saga && (save.tier || {})[id] === SMART;
let cheerUp = 0; // the "level up" banner, counts down
/** Call before each new question of a game: marks the one before. */
function graded(id, first) {
  const wrong = missed; missed = 0; if (first || !isSmart(id)) return;
  const was = tier(id); save.skill[id] = nextSkill(skill(id), wrong); keep(); if (tier(id) > was) { cheerUp = 2.6; sfx.win(); }
}
function drawCheer(dt) {
  if (cheerUp <= 0) return; cheerUp -= dt; const k = Math.min(1, cheerUp * 2, (2.6 - cheerUp) * 3);
  at(W / 2, 400, Math.max(.01, k), () => { glow(0, 0, 330, '255,240,150', .8); sign('ui-ribbon', 0, 0, 620, 150); text('Level up!', 0, -8, 84, 'rgba(120,20,30,.45)'); text('Level up!', 0, -13, 84, '#fff'); [-1, 1].forEach(d => badge('ui-star', d * 330, -6, 92, sin(time * 4) * .2)); }, sin(time * 5) * .02);
}
/** Small self-check, run by tools/play.py: always right climbs to the top, always wrong falls to the bottom, a mix stays between. */
function brainCheck() { const run = f => { let k = { r: 1, run: 0 }; for (let i = 0; i < 40; i++) k = nextSkill(k, f(i)); return k.r; }; return run(() => 0) > 2.9 && run(() => 2) === 0 && run(i => i % 2 ? 2 : 0) < 1; }
