"""Makes the README pictures (banner and screenshots) in docs/. Run: python3 tools/readme_art.py"""
import asyncio, io, os, sys
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); DOCS = os.path.dirname(HERE) + '/docs'
os.environ['MUTE'] = '1'; src = open(HERE + '/play.py').read(); sys.argv = ['play.py']; g = {'__file__': HERE + '/play.py', '__name__': 'x'}; exec(src[:src.index('async def main()')], g)
CAST = [('nila-cheer', 70, 250), ('stego', 262, 135), ('boing-wave', 505, 225), ('juno', 705, 220), ('tamu-stand', 885, 185), ('trex', 1215, 235)]
LETTERS = ''.join(f'<b style="color:{k};transform:translateY({y}px) rotate({r}deg)">{l}</b>' for l, k, y, r in zip('Wobbleton', ['#ff5a52', '#ff9f1c', '#ffd23f', '#3ecf6e', '#2ec4b6', '#3a9bff', '#8f6bff', '#ff6fae', '#ff5a52'], [0, 12, -4, 8, -6, 10, -2, 10, 0], [-7, 4, -3, 5, -4, 3, -5, 4, 7]))
BANNER = f'''<style>@font-face{{font-family:F;src:url(/art/fredoka.ttf);font-weight:300 700}}body{{margin:0;display:flow-root;width:1600px;height:640px;overflow:hidden;position:relative;font-family:F;background:url(/paint/bg-hills.webp) center 62%/cover;text-align:center}}
b{{display:inline-block;font-size:190px;font-weight:700;line-height:1;-webkit-text-stroke:34px #fff;paint-order:stroke fill;filter:drop-shadow(0 9px 0 rgba(30,40,90,.28))}}h1{{margin:50px 0 0}}p{{display:inline-block;margin:34px 0 0;padding:14px 42px 17px;border-radius:60px;background:#23285c;color:#fff;font-size:46px;font-weight:600}}img{{position:absolute;bottom:26px;filter:drop-shadow(0 10px 8px rgba(20,40,20,.35))}}</style>
<h1>{LETTERS}</h1><p>Tired of app subscriptions? Same.</p>''' + ''.join(f'<img src="/paint/{n}.webp" style="left:{x}px;height:{h}px">' for n, x, h in CAST)
SHOTS = dict(home='Home', dinos="World(REALMS.findIndex(r=>r[0]==='Dino Land'))", circuit='Circuit', jars='Jars(0)', friends='Friends', reading="World(REALMS.findIndex(r=>r[0]==='Reading'))")
def save(png, name, w, r):
    m = Image.open(io.BytesIO(png)).convert('RGB'); m = m.resize((w, m.height * w // m.width), Image.LANCZOS)
    k = Image.new('L', (m.width * 4, m.height * 4)); ImageDraw.Draw(k).rounded_rectangle((0, 0, k.width - 1, k.height - 1), r * 4, fill=255); m.putalpha(k.resize(m.size, Image.LANCZOS)); m.save(f'{DOCS}/{name}.webp', quality=88)
async def main():
    os.makedirs(DOCS, exist_ok=True)
    async with g['async_playwright']() as pw:
        b = await pw.chromium.launch(args=['--mute-audio'])
        async def banner():
            p = await b.new_page(viewport=dict(width=1600, height=640)); await p.goto(g['URL'].replace('index.html', 'art/')); await p.set_content(BANNER, wait_until='networkidle'); await p.evaluate('document.fonts.ready'); save(await p.screenshot(), 'banner', 1600, 44); await p.close()
        async def shot(n, js):
            p = await g['page'](b, fast=1); await p.evaluate(f'save.stars=15;enter({js})'); await p.wait_for_timeout(3500); save(await p.screenshot(), n, 800, 26); print(n, p.errs[:2]); await p.close()
        await asyncio.gather(banner(), *[shot(n, j) for n, j in SHOTS.items()]); await b.close()
asyncio.run(main())
