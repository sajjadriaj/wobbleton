# Wobbleton: working notes

An offline learning app for young children, for Amazon Fire and other Android 5.1+ tablets. Original characters: Boing, Zip and the Mumbles; Nila, Moss and Pip (space); Rafi and Tamu (forest); Plink (water).

- `web/`: the app (plain JavaScript on one canvas). Open it through any local web server to try it in a browser.
  `core.js` engine and sound, `cast.js` and `scenery.js` characters and worlds, `maths.js`, `words.js`, `explore.js` space, ocean, forest and science games, `shows.js` and `adventures.js` cartoons, `main.js` home, worlds and free play.
- `tools/voice.py`: records every spoken line and checks it with a speech recogniser. Edit a line, run it, rebuild.
- `tools/play.py`: a robot plays every game to its star. `tools/icon.py` draws the icon.
- `VERSION=10 android/build.sh`: builds and signs `Wobbleton.apk`. Raise VERSION for each update.
- `bash tools/publish.sh`: puts the committed `web/` on https://sajjadriaj.github.io/wobbleton/ (branch `gh-pages`).
- `android/wobbleton.keystore`: keep it safe. Updates must be signed with the same key, or the tablet refuses them.

Pictures: Microsoft Fluent Emoji (MIT). Font: Fredoka (OFL). Voice: Kokoro (Apache-2.0). Licences are in `licenses/`.

## Version 3: painted art, MusicGen sound, ElevenLabs voices
- `art-src/` original paintings (pose sheets on magenta, backgrounds, raw tunes). `python3 tools/cut.py` cuts them into `web/paint` and writes `web/poses.js`.
- `web/painted.js` replaces the simple drawings with the paintings, and plays the tunes and effects.
- `python3 tools/sounds.py` makes every tune loop and sound effect with MusicGen. Its model is, as far as we know, for non-commercial use only: replace the sound before selling the app.
- `OUT=$PWD/voice-new python3 tools/voice_el.py` records changed lines with ElevenLabs. Then copy `voice-new/voice/*.mp3` to `web/voice` and `voice-new/lines.js` to `web`. `tools/voice.py` is the old Kokoro recorder.
- `python3 tools/boot.py` quick start-up check. `python3 tools/play.py` plays everything.
- `backup-v2/` is the code and voices of version 2.

## Version 4: living characters, three levels, eight more games
- `web/school.js`: Easy / Medium / Hard (`LV` says what each means per game) and the quiz games Missing letter, Rhyme, Read & find, Word pop, Clock, Shapes, Share and Next?.
- Animation: `art-src/anim/` holds the same pose sheets with eyes closed (`-blink`), mouths shut (`-shut`) and six moving frames (`-walk`). `tools/cut.py` turns them into small face patches (`_b`, `_m`) and `-walk0..5`. `web/painted.js` blinks, talks, walks and swims with them.
- New sentences or sight words: edit `SENT` or `SIGHT` in `web/school.js`, then run `tools/voice_el.py`.
- Tests: `ONLY=levels0`, `levels1`, `levels2` plays every game on Easy, Medium, Hard. `HALF=0` and `HALF=1` split the full run.

## Version 5: story mode
- `web/tales.js`: the words of both quests (Star Quest, Forest Quest), ten chapters each, in a small script language explained at the top of the file. Change a line there, then record it: `OUT=$PWD/voice-new python3 tools/voice_el.py`, and copy `voice-new/voice` and `voice-new/lines.js` into `web/`.
- `web/quests.js`: painted signs and icons, story backdrops (`far-*`, loaded only while needed), the cast, the story player `Saga`, prizes, maps, and six games: Torch hunt, Star flight, Word run, Copy me, Bridge, Pairs.
- Progress is `save.quest.star` and `save.quest.wood`: `open` = chapters finished, `at` = [chapter, step]. "For grown-ups" (hold the cog) can open all chapters.
- Test: `ONLY=saga0`, `saga1`, `saga2`, `saga3` plays five whole chapters each and prints how many minutes of play they hold.

## Version 6: Puzzle Park
- `web/puzzles.js`: Sequence, Odd one out, Grid, Shadows, Shape builder, Jigsaw, Maze, each with three levels. New sequences: add a rule to `RULES`. New pictures to build: add shapes to `MADE` and the name to `PLANS`. New jigsaws: add a scene to `VIEWS`.
- `tools/note.py` makes the marimba note the Mumbles sing in Band and Copy me. All sounds in the app are MusicGen.
- Tests for some games only: `GAMES=maze,build ONLY=levels2 python3 tools/play.py`.

## Version 7: Dino Land, World, Lab, Reading, Cartoons
- **Second home map** (`SPOTS2`, `homePage` in `main.js`): arrow or swipe. Places with more than 10 cards have pages (`PAGE`).
- **Smart level** (`brain.js`): every game with Easy, Medium and Hard also has Smart. It keeps one number per game in `save.skill` and moves the level after each answer.
- New games: `numbers.js` (subtraction, shop, balance, story sums, Number Mountain), `reader.js` (sentences, listening, four books), `dinos.js`, `world.js`, `cosmos.js`, `chem.js`, `nature.js`. New cartoons t7 to t13: `films.js`.
- `geo.js` and `flags/` come from `tools/geo.py` (Natural Earth shapes, flag-icons). Russia is cut at 60 degrees east. Islands across the date line are dropped, because they would draw a line over the map.
- Big backdrops are `far-*` (loaded when needed); cards use the small `th-*` copies.
- New spoken lines live in `tools/lines7.json`. Record: `OUT=<folder> ONLY=7 CAP=<credits> python3 tools/voice_el.py`, then copy `voice/*.mp3` and `lines.js` into `web/`.
- Tests: `ONLY=` `rooms`, `new0`, `new1`, `smart`, `films`, `levels0..2` (with `GAMES=`), `saga0..3`, `speed`. `tools/sheet.py` puts screenshots on one page.

## Version 8: Lantern Quest
- `web/tales2.js`: six tales from the Arabian Nights in 12 chapters. The rows are those of `tales.js` plus memory questions (`?`), choices (`=`) and lines that belong to one choice (`1 X:` or `2 X:`). The choice is kept in `save.quest.lamp.pick`.
- `web/lamp.js`: five games for looking, listening and remembering: What is gone?, Jars, Magic words, Pegs, What happened first?
- `web/quests.js`: `question()` shows the cards; `item()` draws any picture by name; `TALL2`, `THING`, `PRIZE` and `STOPS` list the new cast, things, prizes and map places.
- A new quest needs: an entry in `QUEST`, `STOPS`, the list in `Quests`, a card and a realm entry in `main.js`, a map picture and a tune.
- Pictures: `tools/paint8.py`. Tune: `tools/tune8.py` (MusicGen). Voices: in `tools/voice_el.py` characters use the expressive model (0.4 credits a letter), the narrator the plain one (0.2).
- Record only new lines: `ONLY=<ids, comma between> CAP=<credits> OUT=<folder> python3 tools/voice_el.py`.
- Tests: `ONLY=lamp0..lamp3` (three chapters each), `lamp4..lamp7` (the same with the other choice), `lampgames`. `python3 tools/scenes.py lamp <folder>` photographs every scene. `ONLY=levels0 PART=0` and `PART=1` split a level run.

## Version 9: Machine Quest
- `web/tales3.js`: "The Day the Machine Stopped", 12 science chapters with new characters. `web/machine.js`: Mirrors (Beam), Lever, Circuit, Fair test (Grow), Organ pipes. A wrong guess shows what happens.
- **Voices are made on this computer**: `tools/voice_local.py` (steps at its top). Qwen3-TTS designs a character once, Chatterbox speaks the lines, Whisper checks the words. Clips of version 8 and before are never recorded again. The tools live in `~/.cache/wobbleton-tts`.
- Pictures: `tools/paint9.py`. In borrowed games `quests.js` swaps Nila, Rafi, Moss, Tamu, Bolt and Olo for the machine's friends.
- Tests: `ONLY=machine0..machine7`, `machinegames`. `python3 tools/scenes.py machine <folder>`.

## Version 10: Festival Quest
- `web/tales4.js`: "The Great Festival Parade", 12 chapters through one real year: Bangladesh, Egypt, Japan, Peru, Kenya, Brazil. The checked customs are listed at the top of the file. `web/fest.js`: Masks, Glyphs, Beats, Weave, Friends.
- Speaker letters are shared by all quests: look at every `Object.assign(WHO, ...)` before choosing one. Picture names too: `nest` was already taken.
- `tools/voice_local.py` has a `SAY` table: how the English voice should say foreign words. `REDO="id id" SEED=n` records lines again.
- Pictures: `tools/paint10.py`. Music: `tools/tune10.py`. Tests: `ONLY=fest0..fest7`, `festgames`.
