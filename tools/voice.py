"""Records every spoken line with Kokoro (offline, Apache-2.0), checks each with Whisper, writes web/voice/*.mp3 and web/lines.js.
Run: python3 tools/voice.py        (only records lines that are missing or changed)"""
import json, os, re, subprocess, sys, hashlib
import numpy as np, soundfile as sf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = R + '/web/voice'; os.makedirs(OUT, exist_ok=True)
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num(n): return 'one hundred' if n == 100 else ONES[n] if n < 20 else TENS[n // 10] + ('-' + ONES[n % 10] if n % 10 else '')
L = {f'n{i}': num(i).capitalize() + '!' for i in range(101)}
SAY = dict(a='Ay', b='Bee', c='See', d='Dee', e='Ee', f='Eff', g='Jee', h='Aitch', i='Eye', j='Jay', k='Kay', l='Ell', m='Em', n='En', o='Oh', p='Pee', q='Cue', r='Are', s='Ess', t='Tee', u='You', v='Vee', w='Double you', x='Ex', y='Why', z='Zee')
L.update({f'l_{k}': v + '.' for k, v in SAY.items()})
WORDS = sorted(f[:-4] for f in os.listdir(R + '/web/art') if f.endswith('.png'))
L.update({f'w_{w}': w.capitalize() + '!' for w in WORDS})
L.update(
 hello="Hi! I'm Boing! What shall we play?", g_hop="Cloud Hop!", g_dash="Skate Dash!", g_spell="Spell It!", g_read="Feed the Mumbles!", g_rocket="Rocket Count!",
 g_shows="Watch!", g_band="Mumble Band!", g_draw="Draw!", g_hats="Hats!",
 pick="Pick a number to count by!", by="Let's count by", hopgo="Tap the next cloud!", dashgo="Steer Zip into the next number!",
 spellgo="Can you spell", readgo="The Mumbles are hungry! Read the word, then find the picture.", readnext="What does this say?",
 rocketgo="How many Mumbles are in the rocket?", plus="plus", minus="take away", makes="makes", more="And some more!", off="Some hop out!",
 bandgo="Tap the Mumbles to make a song!", drawgo="Trace it with your finger!", hatlocked="Win more stars to get this hat!",
 yes1="Yes!", yes2="You got it!", yes3="Brilliant!", yes4="Wow, well done!", yes5="Super!", no1="Oops! Try again.", no2="Almost! Have another look.",
 star="Hooray! You won a star!", newhat="And a new hat!", moon="You made it to the moon!", finish="Zip wins the race!", liftoff="Three, two, one, blast off!",
 countall="Let's count them all!", again="Again, but faster!", theend="The end!", allaboard="All aboard the counting train!",
 z1="Zip is a fast little bug.", z2="He zips up the big hill.", z3="He zips past the green frog.", z4="Oh no! His fan went pop!", z5="Now Zip is slow.",
 z6="But look! He can see a big hen.", z7="He can smell a pink flower.", z8="Slow is fun too, said Zip.", z9="The Mumbles fix the fan. Zoom!",
 s1="Mim has one red sock.", s2="Where is the other sock?", s3="Is it in the box? No! A cat is in the box.", s4="Is it on the bed? No! A duck is on the bed.",
 s5="Is it in the tree? No! A bee is in the tree.", s6="Look! Boing has a red hat.", s7="That is not a hat. That is the sock!", s8="Mim has two red socks. Hooray!",
 g_ten="Egg Nest!", g_groups="Snack Party!", five_go="Let's make five! How many more eggs?", ten_go="Let's make ten! How many more eggs?", hatch="They are hatching!",
 groups="groups of", altogether="How many snacks altogether?", left="How many are left?", equals="That makes",
 t1="Zip and the Slow Day.", t2="The Lost Sock.", t3="The Counting Train.")
# Stories: a = Nila and Moss in space, f = Rafi and Tamu in the forest, p = Plink the water drop.
L.update(
 ta="Nila and Moss and the Lost Comet.", a1="Nila is an astronaut. Her best friend is Moss, the frog!", a2="Three, two, one, zoom! Up goes the rocket.", a3="In space, everything floats. Even Moss!",
 a4="Hello! I am Pip. I am a little comet, and I am lost.", a5="On the Moon, Moss can jump six times higher!", a6="Mars is red, because its dust is rusty.", a7="Jupiter is the biggest planet. Its red spot is a giant storm!",
 a8="The rings of Saturn are made of ice and rock.", a9="I am made of ice and dust too! Brrr!", a10="Near the Sun, Pip warms up and grows a bright tail!", a11="This is my path around the Sun! Thank you, friends!", a12="Home again. Look up, Moss! Good night, Pip.",
 tf="Rafi and the Red Ball.", f1="Rafi has a red ball. Bounce, bounce, bounce!", f2="Oh no! The ball rolls into the big forest.", f3="Rafi runs after it. Now he is lost.", f4="Two bright eyes look at him. It is a tiger!",
 f5="Do not be scared. I am Tamu. I will help you.", f6="My stripes help me hide. Every tiger has different stripes!", f7="These roots stick up from the mud. They help the trees breathe.", f8="Monkeys drop leaves, and the deer eat them. Good friends!",
 f9="Bees make honey. We look, but we do not touch.", f10="Splash! The ball is in the river. Tigers swim very well!", f11="The river runs to the village. They follow the river home.", f12="I am home! Thank you, Tamu!", f13="Real tigers are wild. We love them from far away.",
 tp="Plink the Water Drop.", p1="Plink is a drop of water. She lives in the sea.", p2="The hot sun warms the sea. Up, up, up goes Plink!", p3="High in the sky it is cold. The drops make a cloud.", p4="The cloud gets heavy. Down comes the rain!",
 p5="Plink lands on a mountain and slides into a river.", p6="The river runs back to the sea. Hello again, sea!", p7="Round and round goes the water. It never stops!",
 v_maths="Maths!", v_words="Words!", v_space="Space!", v_ocean="Ocean!", v_forest="Forest!", v_science="Science!", v_stories="Stories!", v_play="Play!",
 planetgo="Welcome to space! Let's visit the planets.", divego="Drive the submarine! Find all the sea animals.", divedark="It is getting dark. Turn on the lights!", divewin="You explored the deep sea!",
 jumpgo="Tap a world, and watch Moss jump!", j_earth="Earth pulls him back down. That pull is called gravity!", j_moon="The Moon pulls softly. What a big jump!", j_mars="Mars pulls a little. That was a good jump!", j_jupiter="Jupiter pulls very hard. What a tiny jump!",
 jq1="Where did Moss jump the highest?", jq2="Where was the smallest jump?", moreq="Which side has more fish?", lessq="Which side has fewer fish?",
 flgo="Will it float, or will it sink?", floats="It floats!", sinks="It sinks!", flwhy="Things float when they are light for their size.",
 rago="Make the ramp higher or lower, then roll the ball to the flag!", ralow="Too far! Make the ramp lower.", rahigh="Not far enough! Make the ramp higher.", rayes="Perfect! A higher ramp makes the ball go faster.",
 mixgo="Which two colors make", trgo="Who made these footprints?", fsgo="What letter does it start with?",
 o_goldfish="Fish breathe under water with gills.", o_turtle="Sea turtles can live for a very long time.", o_dolphin="Dolphins are not fish. They come up to breathe air.", o_octopus="An octopus has eight arms and three hearts!", o_whale="The blue whale is the biggest animal we know!",
 o_squid="A giant squid has eyes as big as dinner plates!", o_jellyfish="A jellyfish has no bones and no brain.", o_angler="It is dark down here. The angler fish makes its own light!")
PLANETS = dict(sun="The Sun is a star. It gives us light and heat.", mercury="Mercury is the smallest planet.", venus="Venus is the hottest planet of all.", earth="Earth is our home. It has air, water, and life!", mars="Mars is the red planet.",
 jupiter="Jupiter is the biggest planet.", saturn="Saturn has bright rings of ice and rock.", uranus="The planet Uranus spins on its side.", neptune="Neptune is far away, cold, and windy.")
for k, v in PLANETS.items(): L['pl_' + k] = v; L['fi_' + k] = f"Can you find {'the Sun' if k == 'sun' else k.capitalize()}?"
for k in 'red yellow blue white orange green purple pink'.split(): L['c_' + k] = k.capitalize() + '!'
CAST = dict(a4='af_nova', a9='af_nova', a11='af_nova', f5='bm_george', f6='bm_george', f9='bm_george', f12='af_sky')
M = dict(m1="Wibba wubba noo!", m2="Zoot zoot fumble!", m3="Oobie doobie dap!", m4="Fum fum fuzzle!", m5="Plip plop poo-dee!", m6="Yum yum gobbadoo!", m7="Eee hee hee hee!", m8="Wahoo-wee!")
for w in ('book', 'fish', 'lion', 'sock', 'deer'): L['w_' + w] = 'A ' + w + '!'
DB = R + '/tools/voice.json'; old = json.load(open(DB)) if os.path.exists(DB) else {}
from kokoro_onnx import Kokoro
H = os.path.expanduser('~/.cache/kokoro-onnx/'); K = Kokoro(H + 'kokoro-v1.0.onnx', H + 'voices-v1.0.bin')
from faster_whisper import WhisperModel
try: ear = WhisperModel('small', device='cuda', compute_type='int8_float16'); ear.transcribe(np.zeros(16000, 'float32'))
except Exception: ear = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=8)
SOUNDS = dict(two='to too', four='for', eight='ate', a='ay hey eh', b='be bee', c='see sea', d='dee', e='ee', f='eff ef', g='gee jee', h='aitch', i='eye aye', j='jay', k='kay okay', l='ell el', m='em', n='en', o='oh', p='pee', q='cue queue', r='are', s='ess', t='tee tea', u='you', v='vee', w='double you', x='ex', y='why', z='zee', ball='bawl', bear='bare', bee='b be', sun='son', hen='hen', key='ki', sock='sock', bell='belle', moon='moon', horse='hoarse')
def hear(a):
    q = np.concatenate([np.zeros(8000), a, np.zeros(8000)]); q = np.interp(np.arange(0, len(q), 1.5), np.arange(len(q)), q).astype('float32')
    return [w for g in ear.transcribe(q, language='en', word_timestamps=True, beam_size=3, condition_on_previous_text=False)[0] for w in g.words]
norm = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' ')).split()
def trim(a):
    i = np.where(np.abs(a) > .003)[0]; a = a[max(0, i[0] - 1200):i[-1] + 2000].copy(); n = 240; a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n); return a
bad = []; new = {}
for k, text in {**L, **M}.items():
    mum = k in M; h = hashlib.sha1(text.encode()).hexdigest()[:10]; f = f'{OUT}/{k}.mp3'
    if old.get(k, {}).get('h') == h and os.path.exists(f): new[k] = old[k]; continue
    voice = 'af_bella' if mum else CAST.get(k, 'af_heart'); short = k[0] in 'nlwvc' and (k[1:].isdigit() or k[1] == '_'); word = k[2:] if k[1:2] == '_' else text.strip('!').lower()
    takes = [(text, .88)] if not short else [(t, v) for v in (.88, .8, .95, .72) for t in ([word.upper() + '.', text, word.upper() + '!'] if k[0] == 'l' else [text, text.replace('!', '.'), text.replace('!', ','), '"' + text + '"'])]
    for n, (say, v) in enumerate(takes):
        a, sr = K.create(say, voice=voice, speed=1.05 if mum else v); a = trim(a); a = a / np.abs(a).max() * .85; e = dict(h=h, d=round(len(a) / sr, 2))
        if mum: break
        ws = hear(a); heard = ' '.join(w.word.strip() for w in ws); want = norm(text if k[0] == 'w' else word if short else text); got = norm(heard)
        digits = {str(i): norm(num(i)) for i in range(101)}; got = [y for x in got for y in digits.get(x, [x])]
        if n == 0: first = (a, e)
        if got == want or short and ' '.join(got) in [' '.join(want)] + SOUNDS.get(word, '').split() + ([SOUNDS[word]] if word == 'w' else []): break
    else:
        # Very short words come out clearer after another word: record both, then cut at the longest silence.
        for lead in ('Now. ', 'Okay. ', 'One. ', 'Good. ', 'Look. ') if short else ():
            a, sr = K.create(lead + (word.upper() if k[0] == 'l' else word.capitalize()) + ('.' if k[0] == 'l' else '!'), voice=voice, speed=.85); a = trim(a); quiet = np.abs(a) < .004; run = best = end = 0
            for i, q in enumerate(quiet):
                run = run + 1 if q else 0
                if run > best and i < len(a) - 6000: best, end = run, i
            a = trim(a[max(0, end - 1200):]); a = a / np.abs(a).max() * .85; ws = hear(a); got = norm(' '.join(w.word for w in ws)); got = [y for x in got for y in digits.get(x, [x])]
            if ' '.join(got) in [' '.join(want)] + SOUNDS.get(word, '').split() and len(a) / sr < 1.6: e = dict(h=h, d=round(len(a) / sr, 2)); break
        else: bad.append((k, text, heard)); a, e = first
    if k[0] in 'zsafp' and k[1:].isdigit() and len(ws) == len(text.split()): e['w'] = [round(max(0, w.start - .5), 2) for w in ws]
    wav = f'/dev/shm/wob_{k}.wav'; sf.write(wav, a, sr)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ac', '1', '-b:a', '56k', f], check=True); os.remove(wav); new[k] = e
json.dump(new, open(DB, 'w'), indent=0)
js = {k: ({'t': L.get(k) or M[k], 'd': v['d'], **({'w': v['w']} if 'w' in v else {})}) for k, v in new.items()}
open(R + '/web/lines.js', 'w').write('var LINES=' + json.dumps(js, separators=(',', ':')) + ';\n')
print(len(new), 'lines; heard differently:', len(bad)); [print(' ', *b, sep=' | ') for b in bad]
