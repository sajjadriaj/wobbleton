"""One picture of every scene of a quest, and of its menus. Run: MUTE=1 python3 tools/scenes.py lamp /tmp/folder"""
import asyncio, os, runpy, sys
Q, OUT = sys.argv[1:3]; os.makedirs(OUT, exist_ok=True); src = open(os.path.dirname(os.path.abspath(__file__)) + '/play.py').read(); sys.argv = ['play.py', OUT]; g = {'__file__': os.path.dirname(os.path.abspath(__file__)) + '/play.py', '__name__': 'x'}; exec(src[:src.index('async def main()')], g)
async def main():
    async with g['async_playwright']() as pw:
        b = await pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required', '--mute-audio']); p = await g['page'](b); n = await p.evaluate(f"Object.keys(chapters('{Q}')).length"); await p.close(); errs = []
        async def part(chs):
            p = await g['page'](b, fast=1)
            for ch in chs:
                for i in await p.evaluate(f"chapters('{Q}')[{ch}].beats.map((b,i)=>b.bg||b.ask?i:-1).filter(i=>i>=0)"):
                    await p.evaluate(f"(()=>{{enter(Saga('{Q}',{ch},{i}))}})()"); ask = await p.evaluate(f"!!chapters('{Q}')[{ch}].beats[{i}].ask"); await p.wait_for_timeout(1500 if ask else 2300); await p.screenshot(path=f'{OUT}/{ch + 1:02d}-{i:02d}{"q" if ask else ""}.jpg', type='jpeg')
            errs.extend(p.errs); await p.close()
        async def menus():
            p = await g['page'](b, fast=1); await p.evaluate(f"mark('{Q}').open=5")
            for k, j in dict(quests='Quests', map=f"QuestMap('{Q}')", prize=f"Prize('{Q}',4)", stories="World(REALMS.findIndex(r=>r[0]==='Stories'))", fly=f"(saga={{q:'{Q}',ch:0,i:0,lv:0,bg:'rooftop'}},Fly(3))").items(): await p.evaluate(f'enter({j})'); await p.wait_for_timeout(2600); await p.screenshot(path=f'{OUT}/menu-{k}.jpg', type='jpeg')
            errs.extend(p.errs); await p.close()
        await asyncio.gather(menus(), *[part(range(k, n, 6)) for k in range(6)]); print(len(os.listdir(OUT)), 'pictures', errs[:5])
asyncio.run(main())
