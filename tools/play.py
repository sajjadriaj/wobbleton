"""Plays the whole app by itself in Chromium: every game to its star, wrong taps, cartoons, small screen. Run: python3 tools/play.py [shots folder]"""
import asyncio, functools, http.server, os, sys, threading, time
from playwright.async_api import async_playwright
WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/web'; WEB = os.environ.get('WEB', WEB); MUTE = bool(os.environ.get('MUTE')); SHOTS = sys.argv[1] if len(sys.argv) > 1 else None
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer.request_queue_size = 256  # many pages load at once
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=WEB)); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/index.html'; fails = []
async def page(b, w=1280, h=800, fast=4):
    p = await b.new_page(viewport=dict(width=w, height=h)); p.errs = []
    p.on('pageerror', lambda e: p.errs.append(str(e)[:200])); p.on('console', lambda m: p.errs.append(m.text[:200]) if m.type == 'error' and not (MUTE and ('no voice' in m.text or 'Failed to load' in m.text)) else None)
    await p.goto(f"{URL}?fast={fast}"); await p.wait_for_function("scene && scene.isHome"); return p
async def shot(p, n):
    if SHOTS: await p.screenshot(path=f'{SHOTS}/{n}.png')
async def tapv(p, x, y): await p.evaluate("([x,y])=>{const o={pointerId:1,clientX:x/W*innerWidth,clientY:y/H*innerHeight,bubbles:true};cv.dispatchEvent(new PointerEvent('pointerdown',o));cv.dispatchEvent(new PointerEvent('pointerup',o))}", [x, y])
async def game(b, name, open_js, wrong_js=None, w=1280, h=800, limit=50, tier=None):
    p = await page(b, w, h)
    if tier: await p.evaluate('([id,t])=>{save.tier={[id]:t};playing={id,open:()=>Home}}', tier)
    t = time.time(); wrongs = taps = 0
    try:
        await p.evaluate(f'go({open_js})'); await p.wait_for_timeout(1000); got = False
        while time.time() - t < limit:
            if await p.evaluate('!!scene.won'): got = True; break
            if wrong_js and wrongs < 2:
                q = await p.evaluate(wrong_js)
                if q: await tapv(p, q['x'], q['y']); wrongs += 1; await p.wait_for_timeout(300); await shot(p, name + '-wrong'); await p.wait_for_timeout(300); continue
            q = await p.evaluate('(()=>{const h=!coming&&scene.hint&&scene.hint();return h?{x:h.x,y:h.y}:null})()')
            if q:
                taps += 1; await tapv(p, q['x'], q['y'])
                if taps == 3: await p.wait_for_timeout(120); await shot(p, name)
            await p.wait_for_timeout(110)
        await p.wait_for_timeout(500); await shot(p, name + '-win'); stars = await p.evaluate('save.stars')
        ok = got and stars == 1 and not p.errs; print('ok  ' if ok else 'FAIL', name, f'{taps} taps, {wrongs} wrong, {time.time()-t:.0f}s, stars {stars}', p.errs[:3], flush=True)
        if not ok: fails.append(name); await shot(p, name + '-fail')
    except Exception as e: fails.append(name); print('FAIL', name, str(e)[:200], p.errs[:3], flush=True)
    await p.close()
QUIZ = "(()=>{const q=!scene.lock&&scene.buttons.find(z=>z.answer&&!z.right&&!z.gone);return q?{x:q.x,y:q.y}:null})()"
async def rooms(b):
    """Every place and every card, five pages at the same time."""
    r = await asyncio.gather(*[walk(b, k) for k in range(5)]); lev = set().union(*[x[1] for x in r]); n, opened = max(x[2] for x in r), sum(x[0] for x in r); errs = sum((x[3] for x in r), [])
    p = await page(b, fast=1)
    await p.evaluate('save.stars=11;go(Hats)'); await p.wait_for_timeout(900); await tapv(p, *(await p.evaluate('[scene.buttons[4].x,scene.buttons[4].y]'))); await p.wait_for_timeout(300); await shot(p, 'hats'); hat = await p.evaluate('save.hat')
    await p.evaluate('go(Grownups)'); await p.wait_for_timeout(900); await shot(p, 'grownups'); closes = await p.evaluate('(enter(Home),back())'); brain = await p.evaluate('brainCheck()'); errs += p.errs
    cards = await p.evaluate('REALMS.reduce((a,r)=>a+r[2].length,0)'); same = await p.evaluate('Object.keys(LV).filter(k=>CARD[k]).length')
    if len(lev) != same or opened != cards or hat != 3 or closes or errs or not brain: fails.append('rooms')
    print('ok  ' if 'rooms' not in fails else 'FAIL', f'{n} worlds, {opened} of {cards} cards open and come back, {len(lev)} of {same} with levels; hat picked {hat}; brain {brain}', errs[:3], flush=True); await p.close()
async def walk(b, part):
    p = await page(b, fast=1); await p.wait_for_timeout(700); n = await p.evaluate('REALMS.length'); opened = 0; leveled = set()
    async def press(name):
        x, y = await p.evaluate('n=>{const z=scene.buttons.find(z=>z.name===n);return[z.x,z.y]}', name); await tapv(p, x, y)
    for i in range(part, n, 5):
        name, cards = await p.evaluate('i=>[REALMS[i][0],REALMS[i][2].map(k=>CARD[k][0])]', i); await p.evaluate('i=>{homePage=i>8?1:0;enter(Home)}', i); await p.wait_for_timeout(300); await shot(p, 'home' + str(int(i > 8))); await press(name); await p.wait_for_function('!coming&&scene.isWorld', timeout=5000); await p.wait_for_timeout(450); await shot(p, 'world-' + name)
        for card in cards:
            pg = await p.evaluate('([i,n])=>{const per=Math.ceil(REALMS[i][2].length/pagesOf(i));return Math.floor(REALMS[i][2].findIndex(k=>CARD[k][0]===n)/per)}', [i, card])
            if pg and not await p.evaluate('n=>scene.buttons.some(z=>z.name===n)', card): await p.evaluate('([i,g])=>enter(World(i,g))', [i, pg]); await p.wait_for_timeout(330); await shot(p, f'world-{name}-{pg}')
            await press(card); await p.wait_for_function('!coming&&!scene.isWorld', timeout=5000); await p.wait_for_timeout(120); opened += 1
            if await p.evaluate('!!scene.isMap'): await p.evaluate(f'enter(World({i}))'); await p.wait_for_timeout(330); continue
            if await p.evaluate('!!scene.isLevels'):
                leveled.add(card); await shot(p, 'levels-' + card)
                await press(['Easy', 'Medium', 'Hard', 'Smart'][opened % 4]); await p.wait_for_function('!coming&&!scene.isLevels', timeout=5000); await p.wait_for_timeout(150)
            if card in ('Draw', 'Band'): await tapv(p, 500, 400)
            await p.evaluate('coming=null;wipe=0;back()'); await p.wait_for_function('scene.isWorld&&!coming', timeout=5000); await p.wait_for_timeout(330)
        await p.evaluate('coming=null;wipe=0;back()'); await p.wait_for_function('scene.isHome&&!coming', timeout=5000); await p.wait_for_timeout(330)
    await p.close(); return opened, leveled, n, p.errs
async def chapter(b, q, ch, pick=0):
    """One whole story chapter: every line, every game, up to the prize. Stories run 12 times faster, games 4 times (Word Run 2)."""
    p = await page(b); await p.evaluate(f"(()=>{{window.T=0;window.PICK={pick};const old=step;step=function(d){{T+=d;old(d)}};mark('{q}').open={ch};FAST=12;enter(Saga('{q}',{ch},0))}})()"); t = time.time(); seen = {}; talk = 0; n = 0
    try:
        while time.time() - t < 210:
            z = await p.evaluate("(()=>{const h=!coming&&!scene.won&&scene.hint&&scene.hint(),b=saga?saga.i:-1,g=saga&&!scene.isSaga?chapters(saga.q)[saga.ch].beats[saga.i].game:'';FAST=scene.isSaga?12:g==='run'?2:4;return{h:h?{x:h.x,y:h.y}:null,g,b,T,i:scene.isSaga?scene.at():-1,end:!scene.isSaga&&!saga&&!coming}})()"); key = z['g'] + '@' + str(z['b']) if z['g'] else 'story'; seen.setdefault(key + (str(sum(k.startswith(key) for k in seen)) if False else ''), [z['T'], z['T']])[1] = z['T']
            if z['end']: break
            if z['h']: await tapv(p, z['h']['x'], z['h']['y'])
            n += 1; await p.wait_for_timeout(60 if z['g'] == 'run' else 110)
        end = z['end']; await p.wait_for_timeout(600); await shot(p, f'saga-{q}-{ch + 1}-prize'); m = await p.evaluate(f"mark('{q}').open"); games = len([k for k in seen if k != 'story']); want = await p.evaluate(f"chapters('{q}')[{ch}].beats.filter(b=>b.game).length"); spoken = await p.evaluate(f"chapters('{q}')[{ch}].beats.filter(b=>b.text&&(!b.only||b.only===mark('{q}').pick)).every(b=>heard.includes(b.id))"); missed = await p.evaluate(f"chapters('{q}')[{ch}].beats.filter(b=>b.text&&(!b.only||b.only===mark('{q}').pick)&&!heard.includes(b.id)).map(b=>b.text)")
        ok = end and m == ch + 1 and games == want and spoken and not p.errs; print('ok  ' if ok else 'FAIL', q, ch + 1, f"{z['T'] / 60:.1f} minutes of play, {games}/{want} games, all lines spoken: {spoken}", 'last:', key if not end else '', missed[:2], p.errs[:3], flush=True)
        if not ok: fails.append(f'{q} {ch + 1}'); await shot(p, f'saga-{q}-{ch + 1}-fail')
    except Exception as e: fails.append(f'{q} {ch + 1}'); print('FAIL', q, ch + 1, str(e)[:200], p.errs[:3], flush=True)
    await p.close()
NEWLV = dict(thief='Thief', hopline='HopLine', shop='Shop', balance='Balance', storysum='StorySum', listen='Listen', mixup='MixUp', gap='Gap', silly='Silly', doit='DoIt', bones='Bones', eats='Eats', dsize='DSize', dshadow='DShadow', dinorun='DinoRun', conts='Conts', where='Where', flags='Flags', homes='Homes', marks='Marks', skyquiz='SkyQuiz', porder='Order', dots='Dots', moonq='MoonQ', mole='Mole', matter='Matter', atomb='AtomBuild', magnetq='Magnet', bodyq='Body', weather='Weather')
QUIZZES = 'thief hopline storysum gap silly eats dsize dshadow flags homes marks skyquiz moonq matter magnetq bodyq weather'.split()
FREE = dict(climb='Climb', book0='Book(0)', book1='Book(1)', book2='Book(2)', book3='Book(3)', park='Park', dig='Dig', trip='Trip', globe='Globe', sail='Sail', flagpaint='FlagPaint', scope='Scope', starlife='StarLife', daynight='DayNight', potions='Potions', states='States', volcano='Volcano', plant='Plant', shade='Shade', **{f't{i}': f"Story('t{i}')" for i in range(7, 14)})
async def smart(b, k, v):
    """Smart level: a child who is always right ends higher; the next round starts there."""
    p = await page(b); await p.evaluate("k=>{save.tier={[k]:3};playing={id:k,open:()=>Home}}", k); r = []
    try:
        for _ in range(2):
            await p.evaluate(f'save.stars=0;enter({v})'); t = time.time()
            while time.time() - t < 60 and not await p.evaluate('!!scene.won'):
                q = await p.evaluate('(()=>{const h=!coming&&scene.hint&&scene.hint();return h?{x:h.x,y:h.y}:null})()')
                if q: await tapv(p, q['x'], q['y'])
                await p.wait_for_timeout(110)
            r.append(await p.evaluate("k=>+(save.skill[k]||{r:0}).r.toFixed(2)", k))
        ok = 0 < r[0] < r[1] and not p.errs
    except Exception as e: ok = False; p.errs.append(str(e)[:200])
    print('ok  ' if ok else 'FAIL', 'smart', k, r, p.errs[:3], flush=True)
    if not ok: fails.append('smart ' + k)
    await p.close()
async def small(b):
    for w, h in ((1024, 600), (1920, 1200)):
        p = await page(b, w, h); 
        for n, j in (('home', 'Home'), ('science', 'World(5)'), ('groups', 'Groups'), ('hop', 'Hop(10)')):
            await p.evaluate(f'save.tier={{party:2}};enter({j})'); await p.wait_for_timeout(700); await shot(p, f's{w}-{n}')
            off = await p.evaluate("scene.buttons.filter(b=>b.x<20||b.x>W-20||b.y<20||b.y>H-20).length")
            if off: fails.append(f'{w} {n} buttons off screen')
        await p.close()
async def speed(b):
    """Frames per second with the processor slowed down 4 times and no graphics chip."""
    p = await page(b, fast=1); cdp = await p.context.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); res = {}
    for n, j in (('home', 'Home'), ('science', 'World(5)'), ('space', 'Planets'), ('dive', 'Dive'), ('forest', "s=>({draw(t){TALES.t5.draw[4](t)}})"), ('comet', "s=>({draw(t){TALES.t4.draw[9](t,t)}})"), ('train', 'Train(10)'), ('shoal', "(save.tier={shoals:2},Shoals)"), ('levels', "Levels('hop','Hop','g_hop',()=>Hop(2))"), ('maths', 'World(0)'), ('globe', 'Globe'), ('map', 'Where'), ('puzzle', 'Conts'), ('trip', 'Trip'), ('dinos', 'Park'), ('scope', 'Scope'), ('atoms', "s=>({draw(t){TALES.t9.draw[4](t)}})"), ('volcano', "s=>({draw(t){TALES.t13.draw[4](t)}})"), ('dinoland', 'World(9)'), ('lampmap', "QuestMap('lamp')"), ('lampstory', "Saga('lamp',11,26)"), ('jars', 'Jars(1)'), ('gone', 'Gone(0)'), ('quests', 'Quests'), ('world', 'World(10)')):
        res[n] = round(await p.evaluate(f"new Promise(r=>{{enter({j});setTimeout(()=>{{let n=0,t=performance.now();(function f(){{n++;performance.now()-t<2000?requestAnimationFrame(f):r(n/2)}})()}},900)}})"))
    print('speed, 4x slower processor, frames per second:', res, p.errs[:3], flush=True); await p.close()
async def story_shots(b, ids):
    p = await page(b, fast=1)
    for id in ids:
        n = await p.evaluate(f"TALES.{id}.lines.length")
        for i in range(n): 
            await p.evaluate(f"(()=>{{enter(s=>({{draw(t){{TALES.{id}.draw[{i}](t+1.9,{i}*3+t+1.9)}}}}))}})()"); await p.wait_for_timeout(330); await shot(p, f'{id}-{i+1}')
    print('ok  ' if not p.errs else 'FAIL', 'story pictures', p.errs[:3], flush=True); await p.close()
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required', '--mute-audio']); sem = asyncio.Semaphore(7)
        async def lim(co):
            async with sem: await co
        hopw = "(()=>null)()"; spellw = None
        jobs = [] if os.environ.get('ONLY') else [game(b, 'hop', 'Hop(5)'), game(b, 'hop1', 'Hop(1)'), game(b, 'dash', 'Dash(3)', "(()=>{const h=scene.hint();return h?{x:h.x,y:h.y===320?640:320}:null})()"), game(b, 'rocket', 'Rocket', QUIZ), game(b, 'nest', 'Nest', QUIZ), game(b, 'groups', 'Groups', QUIZ), game(b, 'spell', 'Spell'),
                game(b, 'read', 'Read', "(()=>{const h=scene.hint();return h?{x:h.x>W/2?W/2-270:W/2+270,y:655}:null})()"), game(b, 'story1', "Story('t1')"), game(b, 'story2', "Story('t2')"), game(b, 'train', 'Train(5)'), *[game(b, 'story' + i[1], f"Story('{i}')") for i in ('t4', 't5', 't6')],
                game(b, 'planets', 'Planets', "(()=>{const h=scene.hint();return h?{x:60,y:400}:null})()"), game(b, 'jump', 'Jump'), game(b, 'dive', 'Dive', limit=60), game(b, 'shoals', 'Shoals', "(()=>{const h=scene.hint();return h?{x:W-h.x,y:400}:null})()"), game(b, 'sink', 'Sink'), game(b, 'ramp', 'Ramp', "(()=>{const h=scene.hint();return h&&h.y!==734?{x:W/2,y:734}:null})()"),
                game(b, 'mix', 'Mix'), game(b, 'tracks', 'Tracks', "(()=>{const h=scene.hint();return h?{x:h.x>W/2?W/2-260:W/2+260,y:650}:null})()"), game(b, 'first', 'First'), rooms(b), small(b), story_shots(b, ['t1', 't2', 't6']), story_shots(b, ['t4']), story_shots(b, ['t5'])]
        LVG = dict(hop='Hop(5)', dash='Dash(3)', rocket='Rocket', nest='Nest', party='Groups', shoals='Shoals', clock='Clock', shapes='Shapes', share='Share', pattern='Pattern', first='First', spell='Spell', read='Read', vowel='Vowel', rhyme='Rhyme', sentence='Sentence', pop='WordPop', seek='Seek(0)', fly='Fly(0)', run='Run(2)', echo='Echo(0)', bridge='Bridge(0)', memory='Memory(0)', series='Series', odd='Odd', grid='Grid', shadow='Shadow', build='Build', jigsaw='Jigsaw', maze='Maze', **NEWLV)
        pick = os.environ.get('GAMES'); levels = lambda ts: [game(b, f'{k}-{t}', v, QUIZ if k in QUIZZES or k in ('clock', 'shapes', 'share', 'pattern', 'vowel', 'rhyme', 'sentence', 'series', 'odd', 'grid', 'shadow') else None, tier=[k, t], limit=70) for t in ts for k, v in LVG.items() if not pick or k in pick.split(',')]
        only = os.environ.get('ONLY')
        if only == 'speed': await speed(b)
        elif only == 'lampgames': await asyncio.gather(*[lim(game(b, f'{k}-{t}', v, limit=70, tier=[k, t])) for t in (0, 1, 2) for k, v in dict(gone='Gone(0)', jars='Jars(1)', password='Password(0)', pegs='Pegs', steps='Steps(1)').items()])
        elif only == 'festgames': await asyncio.gather(*[lim(game(b, f'{k}-{t}', v, limit=70, tier=[k, t])) for t in (0, 1, 2) for k, v in dict(masks='Masks', glyphs='Glyphs', beats='Beats', weave='Weave', friends='Friends').items()])
        elif only and only.startswith('fest'):  # fest0 to fest7, like lamp0 to lamp7
            k = int(only[4:]); await asyncio.gather(*[chapter(b, 'fest', c + k % 4 * 3, k // 4) for c in range(3)])
        elif only == 'machinegames': await asyncio.gather(*[lim(game(b, f'{k}-{t}', v, limit=70, tier=[k, t])) for t in (0, 1, 2) for k, v in dict(beam='Beam', lever='Lever', circuit='Circuit', grow='Grow', pipes='Pipes').items() if k != 'grow' or not t])
        elif only and only.startswith('machine'):  # machine0 to machine7, like lamp0 to lamp7
            k = int(only[7:]); await asyncio.gather(*[chapter(b, 'machine', c + k % 4 * 3, k // 4) for c in range(3)])
        elif only and only.startswith('lamp'):  # lamp0 to lamp7: three chapters each; from lamp4 on with the other choice
            k = int(only[4:]); await asyncio.gather(*[chapter(b, 'lamp', c + k % 4 * 3, k // 4) for c in range(3)])
        elif only and only.startswith('saga'):  # saga0 to saga3: five chapters each
            k = int(only[4:]); await asyncio.gather(*[chapter(b, ('star', 'wood')[k // 2], c + k % 2 * 5) for c in range(5)])
        elif only and only.startswith('levels'): js = levels([int(only[6:])]); half = os.environ.get('PART'); keep = js if half is None else js[int(half)::2]; [z.close() for z in js if z not in keep]; await asyncio.gather(*map(lim, keep))  # PART=0 or 1: every second game
        elif only == 'smart': await asyncio.gather(*[lim(smart(b, k, LVG[k])) for k in 'rocket nest thief hopline storysum balance spell listen gap flags where mole'.split()])
        elif only and only.startswith('new'):  # games without levels, and the cartoons; new0 and new1 are halves
            k = [x for x in FREE if not pick or x in pick.split(',')]; k = k[int(only[3:])::2] if only[3:] else k; await asyncio.gather(*[lim(game(b, n, FREE[n], limit=100)) for n in k])
        elif only == 'films': await asyncio.gather(*[lim(story_shots(b, [t])) for t in ('t7', 't8', 't9', 't10', 't11', 't12', 't13')])
        elif only == 'rooms': await asyncio.gather(rooms(b), small(b))
        elif only == 'shots': await asyncio.gather(rooms(b), small(b), story_shots(b, ['t4']), story_shots(b, ['t5']), game(b, 'ramp', 'Ramp'), game(b, 'jump', 'Jump'), game(b, 'planets', 'Planets'))
        else:  # HALF=0 or HALF=1 plays half of it
            jobs = jobs[-5:] + jobs[:-5]; h = os.environ.get('HALF'); mine = jobs if h is None else jobs[int(h)::2]; [j.close() for j in jobs if j not in mine]; await asyncio.gather(*map(lim, mine))
        await b.close()
asyncio.run(main()); print('FAILED: ' + ', '.join(fails) if fails else 'ALL PASSED'); sys.exit(bool(fails))
