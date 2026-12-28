"""Records every spoken line with ElevenLabs, checks each with Whisper, writes $OUT/voice/*.mp3, $OUT/lines.js and $OUT/voice.json.
Run: OUT=/some/folder python3 tools/voice_el.py     (only records lines that are missing or changed; needs ELEVENLABS_API_KEY)"""
import threading, time, urllib.request, urllib.error, concurrent.futures as cf, json, os, re, subprocess, sys, hashlib
import numpy as np, soundfile as sf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); TO = os.environ['OUT']; OUT = TO + '/voice'; os.makedirs(OUT, exist_ok=True)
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
 g_ten="The Egg Nest!", g_groups="Snack Party!", five_go="Let's make five! How many more eggs?", ten_go="Let's make ten! How many more eggs?", hatch="They are hatching!",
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
 mixgo="Which two colours make", trgo="Who made these footprints?", fsgo="What letter does it start with?",
 o_goldfish="Fish breathe under water with gills.", o_turtle="Sea turtles can live for a very long time.", o_dolphin="Dolphins are not fish. They come up to breathe air.", o_octopus="An octopus has eight arms and three hearts!", o_whale="The blue whale is the biggest animal we know!",
 o_squid="A giant squid has eyes as big as dinner plates!", o_jellyfish="A jellyfish has no bones and no brain.", o_angler="It is dark down here. The angler fish makes its own light!")
L.update(
 lv0="Easy!", lv1="Medium!", lv2="Hard!", lvgo="Pick a level!", byback="Let's count backwards by", twenty_go="Let's make twenty! How many more eggs?", endgo="What letter does it end with?",
 g_vowel="Missing Letter!", g_rhyme="Rhyme Time!", g_sentence="Read and Find!", g_pop="Word Pop!", g_clock="Clock Time!", g_shapes="Shapes!", g_share="Share It!", g_pattern="What Comes Next!",
 vwgo="Which letter is missing?", rhgo="What rhymes with", sngo="Read it, then find the picture!", popgo="Listen! Pop the word", ckgo="What time is it?", oclock="O'clock, on the dot!", halfpast="Half past", qpast="Quarter past", qto="Quarter to",
 shfind="Can you find the", shwhich="Which shape has", sides="sides?", shgo="snacks! Share them fairly. How many for each friend?", eachgo="for each friend!", ptgo="What comes next?")
SCHOOL = open(R + '/web/school.js').read()  # the sentences and sight words live in the game
for i, q in enumerate(re.findall(r"\['([A-Z][^']+\.)', '", SCHOOL)): L[f'sn{i}'] = q
for w in ' '.join(re.findall(r"'([a-z ]+)'\.split\(' '\)", SCHOOL.split('const SIGHT')[1].split('\n')[0])).split(): L['q_' + w] = w.capitalize() + '.'
for k in 'circle square triangle star heart oval rectangle diamond pentagon hexagon octagon'.split(): L['sh_' + k] = k.capitalize() + '!'
PLANETS = dict(sun="The Sun is a star. It gives us light and heat.", mercury="Mercury is the smallest planet.", venus="Venus is the hottest planet of all.", earth="Earth is our home. It has air, water, and life!", mars="Mars is the red planet.",
 jupiter="Jupiter is the biggest planet.", saturn="Saturn has bright rings of ice and rock.", uranus="The planet Uranus spins on its side.", neptune="Neptune is far away, cold, and windy.")
for k, v in PLANETS.items(): L['pl_' + k] = v; L['fi_' + k] = f"Can you find {'the Sun' if k == 'sun' else k.capitalize()}?"
for k in 'red yellow blue white orange green purple pink'.split(): L['c_' + k] = k.capitalize() + '!'
M = dict(m1="Wibba wubba noo!", m2="Zoot zoot fumble!", m3="Oobie doobie dap!", m4="Fum fum fuzzle!", m5="Plip plop poo-dee!", m6="Yum yum gobbadoo!", m7="Eee hee hee hee!", m8="Wahoo-wee!")
for w in ('book', 'fish', 'lion', 'sock', 'deer'): L['w_' + w] = 'A ' + w + '!'
L.update(v_puzzles="Puzzle Park! Which puzzle shall we solve?", g_series="Sequence!", g_odd="Odd One Out!", g_grid="Picture Grid!", g_shadow="Shadows!", g_build="Shape Builder!", g_jigsaw="Jigsaw!", g_maze="Maze!",
 sego="Look at the row. Which one is missing?", ru_shape="Yes! The shapes take turns.", ru_color="Yes! The colours take turns.", ru_bigsmall="Yes! Big, small, big, small.", ru_grow="Yes! It grows bigger every time.", ru_count="Yes! One more every time.", ru_count2="Yes! Two more every time.", ru_less="Yes! One less every time.", ru_turn="Yes! It turns a little every time.", ru_both="Yes! The shape and the colour both change.", ru_pairs="Yes! They come in pairs.",
 oddgo="One does not belong. Which one is it?", od_shape="Yes! That one has a different shape.", od_color="Yes! That one has a different colour.", od_size="Yes! That one has a different size.", od_turn="Yes! That one is turned around.", od_kind="Yes! All the others belong together.", od_count="Yes! That one has a different number.",
 gridgo="One picture is missing. Look along the row, and down the column.", gr_yes="It fits perfectly!", shadgo="Can you find the right shadow?", bugo="Drag the shapes, and build the picture!", jigo="Put the pieces together, and the picture will wake up!", mazego="Find the way through the maze! Slide your finger along the path.",
 bu_house="You built a house!", bu_icecream="You built an ice cream!", bu_boat="You built a boat!", bu_fish="You built a fish!", bu_rocket="You built a rocket!", bu_tree="You built a tree!", bu_robot="You built a robot!", bu_castle="You built a castle!", bu_train="You built a train!")
# Who speaks (narrator by default) and how. Notes in [brackets] are acted, never spoken or shown.
JESS, LAURA, GEORGE = 'cgSgspJ2msm6clMCkdW9', 'FGY2WhTYpPnrIDTdsKH5', 'JBFqnCBsd6RMkjVDRZzb'
CAST = dict(a4=LAURA, a9=LAURA, a11=LAURA, f12=LAURA, f5=GEORGE, f6=GEORGE, f9=GEORGE)
ACT = dict(hello='[excited]', yes1='[cheering]', yes2='[excited]', yes3='[delighted]', yes4='[amazed]', yes5='[cheering]', no1='[playfully]', no2='[gently, encouraging]', star='[cheering] [laughs]', newhat='[excited]', moon='[amazed]', finish='[cheering]',
 liftoff='[building excitement]', again='[mischievously]', theend='[warmly]', allaboard='[calling out]', z4='[gasps]', z5='[sadly]', z6='[excited]', z8='[warmly]', z9='[excited]', s2='[puzzled]', s3='[curious]', s4='[curious]', s5='[curious]', s6='[surprised]', s7='[laughs]', s8='[cheering]', hatch='[amazed]', readgo='[giggles]',
 a1='[warmly]', a2='[building excitement]', a3='[giggles]', a4='[sadly]', a5='[amazed]', a7='[in awe]', a9='[shivering] [giggles]', a10='[in wonder]', a11='[overjoyed]', a12='[softly, sleepy]', f1='[playfully]', f2='[gasps]', f3='[worried]', f4='[whispers]', f5='[warmly]', f6='[proudly]', f8='[amused]', f9='[whispers]', f10='[excited]', f12='[overjoyed]', f13='[softly]',
 p2='[excited]', p3='[shivering]', p4='[dramatically]', p5='[playfully]', p6='[happily]', p7='[in wonder]', planetgo='[in wonder]', divego='[excited]', divedark='[whispers]', divewin='[cheering]', j_earth='[playfully]', j_moon='[amazed]', j_jupiter='[laughs]', flgo='[curious]', floats='[excited]', sinks='[playfully]', ralow='[laughs]', rahigh='[encouraging]', rayes='[cheering]', trgo='[mysteriously]',
 o_octopus='[amazed]', o_whale='[in awe]', o_squid='[in awe]', o_angler='[whispers]', countall='[excited]')
# Story mode: every spoken line of web/tales.js, each friend with a voice of their own. [voice, how it is acted, pitch]
SAGA = json.loads(subprocess.run(['node', '-e', "const fs=require('fs');eval(process.argv.slice(1).map(f=>fs.readFileSync(f,'utf8').slice(13)).join('\\n').replace(/^const /gm,'var '));const o={};for(const k in QUEST)readQuest(QUEST[k][1]).forEach(c=>{o[c.id]=['N',c.title+'.',k];c.beats.forEach(b=>{if(b.text)o[b.id]=[b.who,b.text,k];(b.opts||[]).forEach(q=>{const t=q.label[0].toUpperCase()+q.label.slice(1);o[q.id]=['N',/[.!?]$/.test(t)?t:t+'.',k]})})});STEPS_OF.flat(2).forEach(z=>{o[lineId('N: '+z[1])]=['N',z[1],'lamp']});console.log(JSON.stringify(o))", R + '/web/tales.js', R + '/web/tales2.js'], capture_output=True, text=True, check=True).stdout)
L.update({k: v[1] for k, v in SAGA.items()})
L.update(st_lamp="The Lantern of One Thousand and One Stories!", gonego="Look carefully, and remember. One of them is going to hide!", gonelook="Here are some new ones. Look!", goneq="Which one is gone?", jarsgo="Watch the jar! Do not take your eyes off it.", jarsmore="Again! Eyes on the jar.", jarsq="Which jar is it?",
 passgo="Listen to the magic words. Then tap them, one by one.", pw0="Open, Sesame!", pw1="Open the door, Sesame!", pw2="Please open the big door, Sesame!", pegsgo="Listen first. Then tap the buttons in the same order.", pegsno="Not quite. Listen once more.", pg_up="Up!", pg_down="Down!", pg_turn="Turn around!", stepsgo="Let us remember the story.", stepsq="What happened first? Tap them in the right order.")
L.update(st_star="Star Quest!", st_wood="Forest Quest!", questgo="Story time! Choose your adventure.", mapgo="Tap the glowing circle to go on with the story.", chdone="Chapter finished!", rest="That was a big adventure. Shall we go on, or have a little rest?", locked="Finish the chapter before this one first.", alldone="You finished the whole story! You are a hero!", onwards="On with the story!",
 seekgo="It is dark! Move the light with your finger.", seekfind="Can you find the", flygo="Slide up and down. Catch the numbers in order!", flyabc="Slide up and down. Catch the letters in order!", rungo="Tap to jump! Catch the letters to spell", echogo="Watch and listen. Then play it back!", echoyou="Your turn!", echomore="One more!",
 bridgego="The bridge is broken! Choose planks that fit the gap.", bridgelong="Too long! Try again.", bridgeok="It fits! Over we go!", memgo="Turn over two cards. Find the pairs!", memword="Match the picture and the word!", g_seek="Torch Hunt!", g_fly="Number Flight!", g_run="Word Run!", g_echo="Copy the Tune!", g_bridge="Build a Bridge!", g_memory="Pairs!")
V = dict(sarah='EXAVITQu4vr4xnSDxMaL', callum='N2lVS1w4EtoT3dr4eOWO', lily='pFZP5JQG7iQjIQuC4Bku', chris='iP95p4xoKVk53GoZ742B', brian='nPczCjzI2devNBz1zQrb', bella='hpp4J3VqNfWAUOO0d1Us', bill='pqHfZKP75CvOlQylNhV4', will='bIHbv24MWmeRgasZH58o', harry='SOYHLrjzK2X1ezoPC6cr', daniel='onwK4e9ZLuTAKqWW03F9', alice='Xb7hH8MSUJpSbSDYk0k2', roger='CwhRBWXzGAHq8TQ4Fs17', liam='TX3LPaxmHKxFdv7VOQHJ')
ACTOR = dict(N=(JESS, 'warm storyteller', 1), A=(V['sarah'], 'kind and brave', 1.08), M=(V['liam'], 'playful, silly', 1.16), P=(LAURA, 'bright, breathless', 1.2), L=(V['lily'], 'soft and shy', 1.06), B=(V['chris'], 'robotic, sweet', .97), W=(V['brian'], 'jolly, slow', .92), F=(V['bella'], 'cheeky, quick', 1.18), K=(V['bill'], 'old and gentle', 1), X=(V['will'], 'quiet, sad, gentle', .9),
 R=(LAURA, 'curious little boy', 1.12), T=(GEORGE, 'wise and warm', .95), Y=(V['harry'], 'cheeky, fast', 1.2), O=(V['daniel'], 'wise, amused', .95), Q=(V['alice'], 'proud, elegant', 1.08), C=(V['roger'], 'sleepy, slow, friendly', .9), H=(JESS, 'tiny child', 1.24), D=(V['sarah'], 'gentle, tired', 1.16),
 Z=(V['bella'], 'warm', 1.06), S=(V['brian'], 'jolly', 1), r=(V['lily'], 'majestic', .88), h=(LAURA, 'tiny', 1.32), a=(V['chris'], 'gentle', 1), V=(V['roger'], 'pompous', .9), G=(V['callum'], 'grumpy', .86), E=(V['bill'], 'old', .94), I=(V['alice'], 'lively', 1.1), U=(V['liam'], 'friendly', 1.1), J=(V['lily'], 'shy', 1.28))
def mood(who, t, cheap=False):
    if cheap: return '' if who == 'N' else '[laughs]' if re.match('Ha|Hee', t) else '[sadly]' if re.search('sorry|alone|lonely|dark in there|give up', t) else '[excited]' if '!' in t else '[curious]' if '?' in t else f'[{ACTOR[who][1]}]' # tales2.js: the narrator uses the half-price voice
    if re.match('Ha|Hic', t): return '[laughs]'
    if re.search('sorry|afraid|lonely|alone|lost my|never find|too tired|Goodbye|my fault', t): return '[sadly]'
    if t.count('!') > 1: return '[excited]'
    return '[' + ACTOR[who][1] + (', excited' if '!' in t else ', curious' if '?' in t else '') + ']'
ALIAS = {'neela': 'nila', 'nyla': 'nila', 'mos': 'moss', 'raffi': 'rafi', 'rafy': 'rafi', 'tammo': 'tamu', 'tamo': 'tamu', 'tammoo': 'tamu', 'tamoo': 'tamu', 'merk': 'murk', 'hatty': 'hati', 'hattie': 'hati', 'heidi': 'hati', 'mummy': 'mommy', 'colour': 'color', 'colours': 'colors', 'grey': 'gray', 'okay': 'ok'}
KEY = os.environ.get('ELEVENLABS_API_KEY') or next(l.split('=', 1)[1].strip().strip('"\'') for l in open(os.path.expanduser('~/workspace/nanoclaw/.env')) if l.startswith('ELEVENLABS_API_KEY='))
used = 0; spent = 0; CAP = int(os.environ.get('CAP', 16500)) # credits this run may use
L7 = json.load(open(R + '/tools/lines7.json')) # version 7: {id: [text, how to say it, who]}; plain lines use the half-price model
lock2 = threading.Lock()
def speak(text, voice, model, speed=1):
    global used, spent
    body = json.dumps(dict(text=text, model_id=model, voice_settings=dict(stability=.5, similarity_boost=.75, **({'speed': speed} if speed != 1 else {})))).encode()
    for n in range(8):
        if spent > CAP: raise SystemExit(f'stopped at {spent} credits')
        try:
            r = urllib.request.urlopen(urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128', data=body, headers={'xi-api-key': KEY, 'Content-Type': 'application/json'}), timeout=60); mp3 = r.read()
            with lock2: spent += int(float(r.headers.get('character-cost') or len(text)))
            break
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503): raise SystemExit(f'ElevenLabs said {e.code}: ' + e.read()[:200].decode('utf8', 'replace'))
            time.sleep(1.5 + n)
    else: raise SystemExit('ElevenLabs stayed busy')
    used += len(text); return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], input=mp3, capture_output=True, check=True).stdout, 'float32').astype('float64'), 24000
DB = TO + '/voice.json'; old = json.load(open(DB)) if os.path.exists(DB) else {}
from faster_whisper import WhisperModel
ear = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=6); lock = threading.Lock()
SOUNDS = dict(two='to too', four='for', eight='ate', a='ay hey eh', b='be bee', c='see sea', d='dee', e='ee', f='eff ef', g='gee jee', h='aitch', i='eye aye', j='jay', k='kay okay', l='ell el', m='em', n='en', o='oh', p='pee', q='cue queue', r='are', s='ess', t='tee tea', u='you', v='vee', w='double you', x='ex', y='why', z='zee', ball='bawl', bear='bare', bee='b be', sun='son', hen='hen', key='ki', sock='sock', bell='belle', moon='moon', horse='hoarse')
def hear(a):
    q = np.concatenate([np.zeros(8000), a, np.zeros(8000)]); q = np.interp(np.arange(0, len(q), 1.5), np.arange(len(q)), q).astype('float32')
    with lock: return [w for g in ear.transcribe(q, language='en', word_timestamps=True, beam_size=3, condition_on_previous_text=False)[0] for w in g.words]
norm = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' ')).split()
def trim(a):
    i = np.where(np.abs(a) > .003)[0]; a = a[max(0, i[0] - 1200):i[-1] + 2000].copy(); n = 240; a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n); return a
def tell(k, who, text):
    voice, _, pitch = ACTOR[who]; cheap = SAGA[k][2] not in ('star', 'wood'); note = mood(who, text, cheap); h = hashlib.sha1((text + note + voice + str(pitch)).encode()).hexdigest()[:10]; f = f'{OUT}/{k}.mp3'
    if old.get(k, {}).get('h') == h and os.path.exists(f): new[k] = old[k]; return
    same = lambda s: [ALIAS.get(z, z) for y in norm(s) for z in digits.get(y, [y])]; want = same(text); best = None
    for _ in range(2):
        a, sr = speak((note + ' ' + text).strip(), voice, 'eleven_v3' if note else 'eleven_turbo_v2_5'); a = trim(a); ws = hear(a); heard = ' '.join(w.word.strip() for w in ws); got = same(heard); miss = len(set(want) ^ set(got)) + (len(a) / sr > 3.5 + len(text) * .13) * 9
        if best is None or miss < best[0]: best = (miss, a, sr, ws, heard)
        if miss <= 2: break
    miss, a, sr, ws, heard = best; a = a / np.abs(a).max() * .85
    if miss > 2: bad.append((k, who, text, heard))
    tempo = pitch ** -.5; wav = f'/dev/shm/wobel_{k}.wav'; sf.write(wav, a, sr); fx = f'asetrate={int(sr * pitch)},aresample=24000,atempo={tempo:.4f}' + (',aecho=.8:.6:18:.35' if who == 'B' else ',aecho=.8:.5:60:.2' if who == 'X' else '')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', fx, '-ac', '1', '-ar', '24000', '-b:a', '56k', f], check=True); os.remove(wav); z = 1 / pitch / tempo; e = dict(h=h, d=round(len(a) / sr * z, 2))
    if len(ws) == len(text.split()): e['w'] = [round(max(0, w.start - .5) * z, 2) for w in ws]
    new[k] = e
bad = []; new = {}; digits = {str(i): norm(num(i)) for i in range(101)}
NAMES = re.compile('(dn|cn|mk|el|sn|pn|cc|oc|at|ml|ct|an)_') # hard names: Whisper often spells them differently, so one take
def seven(k):
    text, note, _ = L7[k]; slow = k[:2] in ('ra', 'rs', 'rk'); note = None if slow else note; h = hashlib.sha1((text + str(note) + ' slow' * slow).encode()).hexdigest()[:10]; f = f'{OUT}/{k}.mp3'
    if old.get(k, {}).get('h') == h and os.path.exists(f): new[k] = old[k]; return
    same = lambda s: [ALIAS.get(z, z) for y in norm(s) for z in digits.get(y, [y])]; want = same(text); best = None
    for _ in range(int(os.environ.get('TAKES', 0)) or (1 if NAMES.match(k) else 2)):
        a, sr = speak((note + ' ' if note else '') + text, JESS, 'eleven_v3' if note else 'eleven_turbo_v2_5', .75 if slow else 1); a = trim(a); ws = hear(a); heard = ' '.join(w.word.strip() for w in ws); miss = len(set(want) ^ set(same(heard))) + (len(a) / sr > 2.5 + len(text) * .13) * 9
        if best is None or miss < best[0]: best = (miss, a, sr, ws, heard)
        if miss <= (0 if k[0] == 'r' else 2 if len(want) > 4 else 1): break
    miss, a, sr, ws, heard = best; a = a / np.abs(a).max() * .85; e = dict(h=h, d=round(len(a) / sr, 2))
    if miss: bad.append((k, text, heard))
    if k[:2] in ('ra', 'rs', 'rk') or k[0] in 'ghijkou':
        words = text.split()
        if len(ws) == len(words): e['w'] = [round(max(0, w.start - .5), 2) for w in ws]
        else: # Whisper split it differently: share the time by word length
            n = [len(w) + 2 for w in words]; e['w'] = [round(e['d'] * .95 * sum(n[:i]) / sum(n), 2) for i in range(len(n))]; bad.append((k, 'word times guessed', heard))
    wav = f'/dev/shm/wobel_{k}.wav'; sf.write(wav, a, sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '24000', '-b:a', '56k', f], check=True); os.remove(wav); new[k] = e
def record(k, text):
    if k in L7: return seven(k)
    if k in SAGA: return tell(k, SAGA[k][0], text)
    mum = k in M; short = not mum and (k[1:2] == '_' and k[0] in 'nlwvcq' or k[0] == 'n' and k[1:].isdigit()); note = '[giggles] [silly voice]' if mum else ACT.get(k, '[cheerfully]'); voice = LAURA if mum else CAST.get(k, JESS)
    h = hashlib.sha1((text + note + voice).encode()).hexdigest()[:10]; f = f'{OUT}/{k}.mp3'
    if old.get(k, {}).get('h') == h and os.path.exists(f): new[k] = old[k]; return
    word = k[2:] if k[1:2] == '_' else text.strip('!').lower(); V3, V2 = 'eleven_v3', 'eleven_multilingual_v2'
    takes = [(text, V2), (text.replace('!', '.'), V2), ('[cheerfully] ' + text, V3), (word.upper() + '.', V2)] if short else [(note + ' ' + text, V3)] * 2 + [(text, V2)]
    want = norm(text if k[0] == 'w' else word if short else text); best = None
    for say, model in takes:
        a, sr = speak(say, voice, model); a = trim(a)
        if mum: sr = int(sr * 1.22)
        a = a / np.abs(a).max() * .85; e = dict(h=h, d=round(len(a) / sr, 2)); ws = [] if mum else hear(a)
        heard = ' '.join(w.word.strip() for w in ws); got = [y for x in norm(heard) for y in digits.get(x, [x])]; miss = len(set(want) ^ set(got)) + (e['d'] > (1.7 if short else 2.5 + len(text) * .14)) * 3
        if mum or got == want or short and miss < 3 and ' '.join(got) in [' '.join(want)] + SOUNDS.get(word, '').split() + ([SOUNDS[word]] if word == 'w' else []): miss = 0
        if best is None or miss < best[0]: best = (miss, a, sr, e, ws, heard)
        if not miss: break
    miss, a, sr, e, ws, heard = best
    if miss: bad.append((k, text, heard))
    if k[0] in 'zsafp' and k[1:].isdigit() and len(ws) == len(text.split()): e['w'] = [round(max(0, w.start - .5), 2) for w in ws]
    wav = f'/dev/shm/wobel_{k}.wav'; sf.write(wav, a, sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '24000', '-b:a', '64k', f], check=True); os.remove(wav); new[k] = e
todo = {**L, **M, **{k: v[0] for k, v in L7.items()}}; only = os.environ.get('ONLY'); todo = {k: v for k, v in todo.items() if not only or k in only.split(',') or only == '7' and k in L7} # ONLY=7: just version 7
with cf.ThreadPoolExecutor(4) as pool:
    try:
        for n, r in enumerate(cf.as_completed([pool.submit(record, k, t) for k, t in todo.items()])):
            r.result()
            if n % 20 == 19: json.dump({**old, **new}, open(DB, 'w'), indent=0)
            if n % 40 == 39: print(n + 1, 'done', used, 'characters', spent, 'credits', flush=True)
    except BaseException: pool.shutdown(cancel_futures=True); raise
    finally: json.dump({**old, **new}, open(DB, 'w'), indent=0)
base = open(R + '/web/lines.js').read(); js = json.loads(base[base.index('{'):base.rindex('}') + 1]) # lines not in this run stay as they are
js.update({k: ({'t': todo[k], 'd': new[k]['d'], **({'w': new[k]['w']} if 'w' in new[k] else {})}) for k in todo})
open(TO + '/lines.js', 'w').write('var LINES=' + json.dumps(js, separators=(',', ':')) + ';\n')
print(len(new), 'lines;', used, 'characters used;', spent, 'credits; heard differently:', len(bad)); [print(' ', *b, sep=' | ') for b in bad]
