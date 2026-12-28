"""Real map shapes (Natural Earth, public domain, from the world-atlas package) and flags (flag-icons, MIT) for the World games.
Run: python3 tools/geo.py /folder/with/world-atlas/package /folder/with/flag-icons/package   -> web/geo.js, web/flags/*.png"""
import asyncio, base64, json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ATLAS, FLAGS = sys.argv[1:3]
C = {  # our key: (name on the map, flag code, name to show)
 'bangladesh': ('Bangladesh', 'bd', ''), 'india': ('India', 'in', ''), 'nepal': ('Nepal', 'np', ''), 'china': ('China', 'cn', ''), 'japan': ('Japan', 'jp', ''), 'indonesia': ('Indonesia', 'id', ''), 'saudi': ('Saudi Arabia', 'sa', 'Saudi Arabia'), 'turkey': ('Turkey', 'tr', ''),
 'egypt': ('Egypt', 'eg', ''), 'kenya': ('Kenya', 'ke', ''), 'nigeria': ('Nigeria', 'ng', ''), 'southafrica': ('South Africa', 'za', 'South Africa'), 'morocco': ('Morocco', 'ma', ''),
 'uk': ('United Kingdom', 'gb', 'United Kingdom'), 'france': ('France', 'fr', ''), 'italy': ('Italy', 'it', ''), 'spain': ('Spain', 'es', ''), 'germany': ('Germany', 'de', ''), 'norway': ('Norway', 'no', ''), 'switzerland': ('Switzerland', 'ch', ''),
 'usa': ('United States of America', 'us', 'USA'), 'canada': ('Canada', 'ca', ''), 'mexico': ('Mexico', 'mx', ''), 'jamaica': ('Jamaica', 'jm', ''), 'brazil': ('Brazil', 'br', ''), 'argentina': ('Argentina', 'ar', ''), 'peru': ('Peru', 'pe', ''), 'australia': ('Australia', 'au', ''), 'newzealand': ('New Zealand', 'nz', 'New Zealand')}
LAND = dict(
 africa="Algeria Angola Benin Botswana Burkina_Faso Burundi Cameroon Central_African_Rep. Chad Congo Côte_d'Ivoire Dem._Rep._Congo Djibouti Egypt Eq._Guinea Eritrea Ethiopia Gabon Gambia Ghana Guinea Guinea-Bissau Kenya Lesotho Liberia Libya Madagascar Malawi Mali Mauritania Morocco Mozambique Namibia Niger Nigeria Rwanda S._Sudan Senegal Sierra_Leone Somalia Somaliland South_Africa Sudan Tanzania Togo Tunisia Uganda W._Sahara Zambia Zimbabwe eSwatini",
 europe="Albania Austria Belarus Belgium Bosnia_and_Herz. Bulgaria Croatia Czechia Denmark Estonia Finland France Germany Greece Hungary Iceland Ireland Italy Kosovo Latvia Lithuania Luxembourg Macedonia Moldova Montenegro Netherlands Norway Poland Portugal Romania Serbia Slovakia Slovenia Spain Sweden Switzerland Ukraine United_Kingdom Russia",
 northamerica="Bahamas Belize Canada Costa_Rica Cuba Dominican_Rep. El_Salvador Greenland Guatemala Haiti Honduras Jamaica Mexico Nicaragua Panama Puerto_Rico Trinidad_and_Tobago United_States_of_America",
 southamerica="Argentina Bolivia Brazil Chile Colombia Ecuador Falkland_Is. Guyana Paraguay Peru Suriname Uruguay Venezuela", oceania="Australia Fiji New_Caledonia New_Zealand Papua_New_Guinea Solomon_Is. Vanuatu", antarctica="Antarctica Fr._S._Antarctic_Lands")
OF = {n.replace('_', ' '): k for k, v in LAND.items() for n in v.split()}
T = json.load(open(ATLAS + '/countries-110m.json')); (sx, sy), (tx, ty) = T['transform']['scale'], T['transform']['translate']; ARCS = []
for a in T['arcs']:
    x = y = 0; o = []
    for dx, dy in a: x += dx; y += dy; o.append((x * sx + tx, y * sy + ty))
    ARCS.append(o)
def ring(ids):
    o = []
    for i in ids: a = ARCS[i] if i >= 0 else ARCS[~i][::-1]; o += a[1:] if o else a
    return o
def cut(r, x0, keep):  # the part of a ring on one side of a meridian
    o = []; ok = lambda p: (p[0] <= x0) == keep
    for a, b in zip(r, r[1:] + r[:1]):
        if ok(a): o.append(a)
        if ok(a) != ok(b): f = (x0 - a[0]) / (b[0] - a[0]); o.append((x0, a[1] + f * (b[1] - a[1])))
    return o
area = lambda r: abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:] + r[:1]))) / 2
flat = lambda r: [round(v, 1) for p in r for v in p]
land = {k: [] for k in ['asia', *LAND]}; mine = {}; key = {v[0]: k for k, v in C.items()}
for g in T['objects']['countries']['geometries']:
    n = g['properties']['name']; polys = [g['arcs']] if g['type'] == 'Polygon' else g['arcs']; rings = [ring(p[0]) for p in polys]
    for r in rings:
        if area(r) < .25: continue
        if n == 'Russia':
            w = [(x + 360 if x < 0 else x, y) for x, y in r]
            for side, k in ((True, 'europe'), (False, 'asia')):
                q = cut(w, 60, side)
                if len(q) > 3: land[k].append(flat(q))
            continue
        k = 'southamerica' if n == 'France' and r[0][0] < -30 else OF.get(n, 'asia'); land[k].append(flat(r))
    if n in key:
        big = max(map(area, rings)); keep = [r for r in rings if area(r) > big * (.004 if n not in ('Indonesia', 'New Zealand', 'Japan') else .001) and not (n == 'France' and r[0][0] < -30)]; m = max(keep, key=area); xs, ys = [p[0] for p in m], [p[1] for p in m]
        mine[key[n]] = dict(n=C[key[n]][2] or n, k=OF.get(n, 'asia'), at=[round((min(xs) + max(xs)) / 2, 1), round((min(ys) + max(ys)) / 2, 1)], p=[flat(r) for r in keep])
assert len(mine) == len(C), set(C) - set(mine)
mine['usa']['at'] = [-98, 39]; mine['norway']['at'] = [9, 61.5]
land['oceania'] = [r for r in land['oceania'] if min(r[::2]) > 0] # islands across the date line would draw a line right over the map
open(R + '/web/geo.js', 'w').write('var GEO=' + json.dumps(dict(land=land, country=mine), separators=(',', ':'), ensure_ascii=False) + ';\n')
print({k: (len(v), sum(map(len, v)) // 2) for k, v in land.items()}, os.path.getsize(R + '/web/geo.js') // 1024, 'KB')
async def flags():
    from playwright.async_api import async_playwright
    os.makedirs(R + '/web/flags', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(); g = await b.new_page(viewport=dict(width=360, height=270))
        for k, (_, f, _) in C.items():
            d = base64.b64encode(open(f'{FLAGS}/flags/4x3/{f}.svg', 'rb').read()).decode(); await g.set_content(f'<style>body{{margin:0}}img{{display:block;width:360px;height:270px}}</style><img src="data:image/svg+xml;base64,{d}">'); await g.wait_for_function('document.images[0].complete&&document.images[0].naturalWidth'); await g.screenshot(path=f'{R}/web/flags/{k}.png')
        await b.close()
asyncio.run(flags()); print(len(os.listdir(R + '/web/flags')), 'flags')
