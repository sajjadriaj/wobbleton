"""Cuts the painted pose sheets (art-src/*.png, six per sheet on magenta) into web/paint/*.webp and writes web/poses.js.
Run: python3 tools/cut.py [only these sheets or backdrops ...]"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.spatial import ConvexHull
from scipy import ndimage as nd
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); IN = R + '/art-src/'; OUT = R + '/web/paint/'; os.makedirs(OUT, exist_ok=True)
# sheet: six pose names, left to right, top to bottom
SHEETS = dict(boing='stand wave squash jump talk think', rafi='stand talk walk cheer worry wave', tamu='stand talk walk sit bow swim', nila='stand talk float point gasp cheer', moss='stand talk crouch leap bubble cheer',
 mumbles='stand0 stand1 stand2 jump0 jump1 jump2', zip='stand fast brake jump sad cheer', smalls='pip pipworry pipjoy plink plinkgasp plinkjoy', things='rocket sub ball nest ramp house',
 planets1='sun earth moon mars jupiter saturn', planets2='mercury venus uranus neptune hive cloud', sea='orange purple teal yellow angler coral',
 animals='turtle dolphin octopus whale squid jellyfish', extras='monkey deer crab bee flower egg', train='engine wagon0 wagon1 wagon2 plate tray',
 friends1='luma bolt murk lumajoy boltjoy murkjoy', friends2='boom fizz keeper boomjoy fizzjoy keeperjoy', friends3='momo olo bina momojoy olojoy binajoy', friends4='kumi hati dolly kumijoy hatijoy dollyjoy',
 props1='p-seed p-rock p-gear p-crystal p-lantern p-toolbox', props2='p-boulder p-log p-raft p-mango p-flute p-lily', ui1='ui-wood ui-label ui-ribbon ui-medal ui-lock ui-tick', ui2='ui-home ui-back ui-next ui-play ui-pause ui-ear', ui3='ui-again ui-book ui-music ui-star ui-cog ui-heart',
 dino1='trex trike stego brachio raptor ankylo', dino2='spino para ptera dot dotjoy dotegg', bones='b-trex b-trike b-stego ammonite brush dinoegg', animals2='kangaroo panda penguin polarbear elephant llama', marks1='m-eiffel m-pyramid m-taj m-wall m-liberty m-bigben', marks2='m-opera m-colosseum m-christ m-fuji m-parliament plane',
 atoms='a-h a-o a-c a-n a-na a-cl', lab='l-flask l-beaker l-tube l-sack l-bottle l-burner', nature='magnet can pot sunflower volcano torch', metals='clip nail spoon block rubberduck marble', body='o-heart o-brain o-lungs o-stomach o-bone o-eye', space3='asteroid satellite telescope station rover helmet',
 friends5='zaya sinbad roc zayajoy sinbadjoy rocjoy', friends6='chick alibaba thief chickjoy alibabajoy thiefjoy', friends7='genie fisher pony geniejoy fisherjoy ponyjoy', friends8='princess aladdin jinni princessjoy aladdinjoy jinnijoy', props3='lamp bottle chest rocegg carpet starlamp', props4='jar silver honeycake spanner gem scroll',
 fest1='tara pom flick tarajoy pomjoy flickjoy', fest2='arif hana omar arifjoy hanajoy omarjoy', fest3='amani killa davi amanijoy killajoy davijoy', props7='tigermask crane wishbamboo ngoma cloth shakers', props8='invite woolball owlmask paintegg fluff bunting', props9='owl sandwich crown loaf foot lips', props10='donkey ricefish partynest cactus llamasteps wishstrip',
 friends9='juno cog tik junojoy cogjoy tikjoy', friends10='rumbo magna sprig rumbojoy magnajoy sprigjoy', sparks='sunspark pushspark dropspark leafspark zapspark songspark', props5='mirror bulb battery lever gearwheel headset', props6='steps icecube organpipe gap woolhat claypot')
NEW = ('dino1', 'dino2', 'bones', 'animals2', 'marks1', 'marks2', 'atoms', 'lab', 'nature', 'metals', 'body', 'space3', 'friends5', 'friends6', 'friends7', 'friends8', 'props3', 'props4', 'friends9', 'friends10', 'sparks', 'props5', 'props6', 'fest1', 'fest2', 'fest3', 'props7', 'props8', 'props9', 'props10'); ONLY = sys.argv[1:]
PLAIN = ('smalls', 'things', 'planets1', 'planets2', 'sea', 'animals', 'extras', 'train', 'friends1', 'friends2', 'friends3', 'friends4', 'props1', 'props2', 'ui1', 'ui2', 'ui3') + NEW  # sheets whose pictures keep their own names
TALL = dict(planets1=480, planets2=400, sea=230, things=360, animals=330, extras=330, train=300, props1=260, props2=300, ui1=300, ui2=150, ui3=150, dino1=380, dino2=300, bones=300, animals2=300, marks1=330, marks2=300, atoms=200, lab=260, nature=290, metals=200, body=260, space3=260, props3=300, props4=280, sparks=300, props5=280, props6=260, props7=320, props8=300, props9=260, props10=300)  # tallest pose in the file, in pixels (430 otherwise)
def key(im, all_pink):
    a = np.asarray(im.convert('RGBA')).astype('float32')
    if a[4, 4, 3] < 40: return a
    rgb = a[..., :3]; m = np.minimum(rgb[..., 0], rgb[..., 2]) - rgb[..., 1]; back = m > 165
    band = nd.binary_dilation(back, iterations=4); band |= all_pink & (m > 34); al = np.where(band, 1 - np.clip(m / 240, 0, 1), 1); al = np.where(al < .06, 0, al)
    k = np.array([253, 2, 252], 'float32'); clean = (rgb - (1 - al[..., None]) * k) / np.maximum(al[..., None], .06)
    if all_pink: al = np.where((al < .93) & (clean.max(2) < 150), 0, al)  # painted shadows
    # any pink left on the rim is pulled back to neutral
    spill = np.clip(np.minimum(clean[..., 0], clean[..., 2]) - clean[..., 1], 0, None) * (band & (al < .98)); clean[..., 0] -= spill; clean[..., 2] -= spill * (.55 if all_pink else 1)
    return np.dstack([np.clip(clean, 0, 255), al * 255])
HUES = {3: 236, 4: 188, 1: 112, 2: 34}  # fur colours made from the blue Mumble
def tint(i, n):
    q = np.asarray(i.convert('RGB').convert('HSV')).copy(); blue = (q[..., 0] > 128) & (q[..., 0] < 166); q[..., 0] = np.where(blue, HUES[n], q[..., 0])
    if n in (1, 2): q[..., 2] = np.where(blue, np.minimum(255, q[..., 2] * 1.06), q[..., 2])
    j = Image.fromarray(q, 'HSV').convert('RGB'); j.putalpha(i.getchannel('A')); return j
def save(i, f, meta, extra=()): i.save(OUT + f + '.webp', quality=86, method=4); meta[f] = [*i.size, *extra]
def patches(sheet, name, f, box, k, alpha, meta):
    """The closed eyes (_b) and the shut mouth (_m) of one pose: only the part that differs from the pose, with soft edges."""
    y0, y1, x0, x1 = box; base = np.asarray(Image.open(IN + sheet + '.png').convert('RGB')).astype('int16'); H, W = base.shape[:2]; inner = nd.binary_erosion(alpha > 200, iterations=7); B = base[y0:y1, x0:x1]; eyes = None
    for kind, end in (('blink', '_b'), ('shut', '_m')):
        src = IN + 'anim/' + sheet + '-' + kind + '.png'
        if not os.path.exists(src): continue
        a = np.asarray(Image.open(src).convert('RGB').resize((W, H))).astype('int16'); best = None
        for dy in range(-6, 7):
            for dx in range(-6, 7):
                ys, xs = np.clip(np.arange(y0, y1)[::3] + dy, 0, H - 1), np.clip(np.arange(x0, x1)[::3] + dx, 0, W - 1); e = np.minimum(np.abs(a[np.ix_(ys, xs)] - B[::3, ::3]).max(2), 60)[inner[::3, ::3]].mean()
                if best is None or e < best[0]: best = (e, dy, dx)
        A = a[np.ix_(np.clip(np.arange(y0, y1) + best[1], 0, H - 1), np.clip(np.arange(x0, x1) + best[2], 0, W - 1))]; d = nd.uniform_filter(np.abs(A - B).max(2).astype('float32'), 5) * inner
        m = nd.binary_closing(d > (38 if kind == 'blink' else 26), iterations=5); lab, n = nd.label(m)
        if not n: continue
        sizes = nd.sum(m, lab, range(1, n + 1)); m = np.isin(lab, [i + 1 for i, z in enumerate(sizes) if z > max(60, sizes.max() * .16)]); m = nd.binary_fill_holes(m)
        if m.sum() < 90: continue
        if kind == 'shut':  # the whole mouth, not only its rim
            if eyes is not None: m &= ~eyes
            if m.sum() < 90: continue
            pts = np.argwhere(m)[:, ::-1]; im = Image.new('1', m.shape[::-1]); ImageDraw.Draw(im).polygon([tuple(map(int, q)) for q in pts[ConvexHull(pts).vertices]], fill=1); m = np.array(im)
        if kind == 'blink': eyes = nd.binary_dilation(m, iterations=4)
        elif eyes is not None:
            m &= ~eyes
            if m.sum() < 90: continue
        soft = nd.gaussian_filter(nd.binary_dilation(m, iterations=5).astype('float32'), 2.2) * (alpha / 255); ys, xs = np.where(soft > .01); a0, a1, b0, b1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        i = Image.fromarray(np.dstack([A[a0:a1, b0:b1], (soft[a0:a1, b0:b1] * 255)]).clip(0, 255).astype('uint8'), 'RGBA'); i = i.resize((max(1, round(i.width * k)), max(1, round(i.height * k))), Image.LANCZOS); at = (round(b0 * k, 1), round(a0 * k, 1)); save(i, f + end, meta, at)
        if sheet == 'mumbles' and f[-1] == '0':
            for n in (3, 4): save(tint(i, n), f[:-1] + str(n) + end, meta, at)
def walk(sheet, meta):
    """Six frames of moving, on one ground line and in pictures of one size: walk0 to walk5."""
    src = IN + 'anim/' + sheet + '-walk.png'
    if not os.path.exists(src): return
    a = key(Image.open(src), False); h, w = a.shape[:2]; lab, n = nd.label(a[..., 3] > 60); size = nd.sum(np.ones_like(lab), lab, range(1, n + 1)); cells = [[] for _ in range(6)]
    for i, (cy, cx) in enumerate(nd.center_of_mass(np.ones_like(lab), lab, range(1, n + 1))):
        if size[i] > size.max() * .004: cells[int(cy * 2 // h) * 3 + int(cx * 3 // w)].append(i + 1)
    fr = []
    for ids in cells:
        mask = nd.binary_dilation(np.isin(lab, ids), iterations=3); ys, xs = np.where(mask); hi = ys < ys.min() + (ys.max() - ys.min()) * .5; mid = xs[hi].mean() if sheet in ('rafi', 'nila', 'mumbles') else xs.mean(); fr.append((mask, ys.min(), ys.max() + 1, xs.min(), xs.max() + 1, mid))
    ground = [max(f[2] for f in fr[r:r + 3]) for r in (0, 3)]; up = max(ground[i // 3] - f[1] for i, f in enumerate(fr)); side = int(max(max(f[5] - f[3], f[4] - f[5]) for f in fr)) + 2; k = min(1, 330 / (fr[0][2] - fr[0][1]))
    for i, f in enumerate(fr):
        y0, x0 = ground[i // 3] - up, int(f[5]) - side; p = np.zeros((up, side * 2, 4), 'float32'); ya, xa = max(0, y0), max(0, x0); q = a[ya:y0 + up, xa:x0 + side * 2].copy(); q[..., 3] *= f[0][ya:y0 + up, xa:x0 + side * 2]; p[ya - y0:ya - y0 + q.shape[0], xa - x0:xa - x0 + q.shape[1]] = q
        im = Image.fromarray(p.astype('uint8'), 'RGBA'); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); top = (round((f[1] - y0) * k), round((fr[0][2] - fr[0][1]) * k))
        if sheet == 'mumbles':
            for n in range(5): save(im if n == 0 else tint(im, n), f'mumbles-walk{n}{i}', meta, top)
        else: save(im, f'{sheet}-walk{i}', meta, top)
meta = json.loads(open(R + '/web/poses.js').read()[10:-2]) if ONLY else {}
def cut_sheet(item):
    sheet, names = item; meta = {}
    if not os.path.exists(IN + sheet + '.png'): print('no sheet yet:', sheet); return meta
    a = key(Image.open(IN + sheet + '.png'), sheet in ('moss', 'smalls')); h, w = a.shape[:2]; lab, n = nd.label(a[..., 3] > 60); size = nd.sum(np.ones_like(lab), lab, range(1, n + 1)); big = size.max()
    cells = [[] for _ in range(6)]
    for i, (cy, cx) in enumerate(nd.center_of_mass(np.ones_like(lab), lab, range(1, n + 1))):
        if size[i] > big * .004: cells[int(cy * 2 // h) * 3 + int(cx * 3 // w)].append(i + 1)
    cut = []
    for name, ids in zip(names.split(), cells):
        top = max(size[i - 1] for i in ids); ids = [i for i in ids if size[i - 1] > top * .06] if sheet in ('boing', 'smalls', 'zip') else ids
        mask = nd.binary_dilation(np.isin(lab, ids), iterations=3); ys, xs = np.where(mask); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        p = a[y0:y1, x0:x1].copy(); p[..., 3] *= mask[y0:y1, x0:x1]; cut.append((name, Image.fromarray(p.astype('uint8'), 'RGBA'), (y0, y1, x0, x1)))
    k = TALL.get(sheet, 430) / max(i.height for _, i, _ in cut)
    for name, i, box in cut:
        big = np.asarray(i.getchannel('A'))
        f = name if sheet in PLAIN else sheet + '-' + name
        if f == 'sub': i = i.transpose(Image.FLIP_LEFT_RIGHT)
        i = i.resize((max(1, round(i.width * min(1, k))), max(1, round(i.height * min(1, k)))), Image.LANCZOS); i.save(OUT + f + '.webp', quality=86, method=4); meta[f] = i.size; patches(sheet, name, f, box, min(1, k), big, meta)
        if sheet == 'mumbles' and name[-1] == '0':  # two more colours from the blue one
            for n in (3, 4): save(tint(i, n), f[:-1] + str(n), meta)
        if sheet == 'mumbles' and name == 'stand0':  # Mim: left sock red, right foot bare (mim1) or red too (mim2)
            q = np.asarray(Image.open(OUT + 'mumbles-stand3.webp').convert('RGBA').convert('RGB').convert('HSV')).copy(); al = np.asarray(i.getchannel('A')); hh, ww = q.shape[:2]; low = np.zeros((hh, ww), bool); low[int(hh * .79):] = True; fur = (q[..., 0] > 215) & (q[..., 0] < 246) & (q[..., 1] > 70) & (np.arange(hh)[:, None] < hh * .86); left = np.arange(ww)[None, :] < ww * .5
            for n in (1, 2):
                z = q.copy(); red = low & ~fur & (left | (n == 2)); bare = low & ~fur & ~left & (n == 1); z[..., 0] = np.where(red, 250, np.where(bare, 236, z[..., 0])); z[..., 1] = np.where(red, np.maximum(z[..., 1], 205), np.where(bare, 95, z[..., 1])); z[..., 2] = np.where(bare, np.maximum(z[..., 2], 225), z[..., 2])
                j = Image.fromarray(z, 'HSV').convert('RGB'); j.putalpha(i.getchannel('A')); j.save(OUT + f'mumbles-mim{n}.webp', quality=86, method=4); meta[f'mumbles-mim{n}'] = j.size
    walk(sheet, meta); return meta
from concurrent.futures import ProcessPoolExecutor
with ProcessPoolExecutor(4) as pool:
    for m in pool.map(cut_sheet, [z for z in SHEETS.items() if not ONLY or z[0] in ONLY]): meta.update(m)
for b in 'forest space ocean hills evening village home mountain shore home2'.split():
    if ONLY and 'bg-' + b not in ONLY: continue
    if not os.path.exists(IN + 'bg-' + b + '.png'): print('no background yet:', b); continue
    i = Image.open(IN + 'bg-' + b + '.png').convert('RGB'); i.save(OUT + 'bg-' + b + '.webp', quality=84, method=4); meta['bg-' + b] = i.size
# story backdrops: far-*, loaded only while they are on the screen
for b in 'moon mars jupiter saturn uranus neptune murk lighthouse canyon honey mud nightwood cave cliffs spring waterfall mapspace mapforest dino dig lab library sky cretaceous garden volcano rooftop harbour whaleisle rocnest gemvalley caverock treasury fishbeach palace nightsky gemgarden market mapnights engine enginedark mirrors ramps icepipes greenhouse wires organ mapmachine festtown dhaka bamboo nile lamu andes rio bigparade mapfest'.split():
    if ONLY and 'bg-' + b not in ONLY: continue
    i = Image.open(IN + 'bg-' + b + '.png').convert('RGB'); i.save(OUT + 'far-' + b + '.webp', quality=80, method=4); meta['far-' + b] = i.size
    if b in ('dino', 'dig', 'lab', 'library', 'sky', 'cretaceous', 'garden', 'volcano', 'nightsky', 'engine', 'bigparade'): t = i.resize((480, 320), Image.LANCZOS); t.save(OUT + 'th-' + b + '.webp', quality=82, method=4); meta['th-' + b] = t.size  # small ones for the cards
# deep space: glowing things on black, laid over the sky with the 'screen' rule
if not ONLY or 'space2' in ONLY:
    i = Image.open(IN + 'space2.png').convert('RGB'); w, h = i.width // 3, i.height // 2
    for n, b in enumerate('s-nebula s-galaxy s-hole s-giant s-dwarf s-cluster'.split()): z = i.crop((n % 3 * w, n // 3 * h, n % 3 * w + w, n // 3 * h + h)); a = np.asarray(z).astype('float32'); yy, xx = np.mgrid[-1:1:h * 1j, -1:1:w * 1j]; a = np.clip(a - 7, 0, 255) * np.clip((1 - np.maximum(abs(xx), abs(yy))) * 12, 0, 1)[..., None]; save(Image.fromarray(a.astype('uint8')).resize((420, round(420 * h / w)), Image.LANCZOS), b, meta)
a = key(Image.open(IN + 'logo.png'), False); ys, xs = np.where(a[..., 3] > 60); i = Image.fromarray(a[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype('uint8'), 'RGBA'); i = i.resize((900, round(900 * i.height / i.width)), Image.LANCZOS); i.save(OUT + 'logo.webp', quality=88, method=4); meta['logo'] = i.size
if os.path.exists(IN + 'bg-space.png'):  # the ground on its own, so other planets can tint it
    i = Image.open(IN + 'bg-space.png').convert('RGB'); a = np.asarray(i).astype('float32'); lum = a[..., 1]; g = lum > 95; g[:int(a.shape[0] * .62)] = False; lab, n = nd.label(g); g = nd.binary_fill_holes(lab == lab[-8, a.shape[1] // 2])
    y0 = np.where(g.any(1))[0].min(); al = Image.fromarray((nd.binary_erosion(g, iterations=1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.1)); i.putalpha(al); i = i.crop((0, y0, i.width, i.height)); i.save(OUT + 'ground.webp', quality=86, method=4); meta['ground'] = i.size
open(R + '/web/poses.js', 'w').write('var POSES=' + json.dumps(meta, separators=(',', ':'), default=float) + ';\n')
for n in meta: assert os.path.getsize(OUT + n + '.webp') > 60, n + ' is empty'
print(len(meta), 'pictures,', round(sum(os.path.getsize(OUT + f) for f in os.listdir(OUT)) / 1e6, 1), 'MB')
