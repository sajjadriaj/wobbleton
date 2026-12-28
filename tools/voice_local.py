"""Voices of the new quests, made on this computer. Three steps, each only does what is missing:
  Q=~/.cache/wobbleton-tts/qwen/bin/python ; C=~/.cache/wobbleton-tts/chat/bin/python
  $Q tools/voice_local.py design     Qwen3-TTS makes one clip per character from a description (voice-local/ref-<letter>.wav)
  $C tools/voice_local.py speak      Chatterbox says every line in that voice; Whisper checks the words (up to 4 takes)
  python3 tools/voice_local.py merge       puts the lines into web/lines.js. The clips go straight into web/voice"""
import difflib, hashlib, json, os, re, subprocess, sys, time
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = R + '/voice-local'; os.makedirs(D, exist_ok=True); DB = D + '/voice.json'
WHO = dict(x=('A cheerful, brave six year old girl with a warm, bright voice, a little husky', 'I am Tara, and I carry the letters.'),
 b=('A plump, funny, slightly pompous middle aged man with a round, wobbly, warm cartoon voice', 'I am a post bird, and I have never lost a letter. Nearly never.'),
 d=('A small, cheeky, quick girl with a scratchy, sharp cartoon bird voice', 'Hmpf! Nobody ever asks me. Nobody at all.'),
 v=('A friendly, excited seven year old boy with a clear, open voice', 'I am Arif, and today is a very special day.'),
 k=('A gentle, calm six year old girl with a soft, clear voice', 'I am Hana, and I like to fold paper.'),
 m=('A thoughtful, warm eight year old boy with a slightly low voice', 'I am Omar, and I draw everything that I see.'),
 q=('A confident, laughing eight year old girl with a strong, lively voice', 'I am Amani, and I can play the drum all day.'),
 y=('A sweet, playful six year old girl with a light, airy voice', 'I am Killa, and my llama is very silly.'),
 s=('A loud, joyful six year old boy, always laughing', 'I am Davi, and I cannot stop dancing.'),
 n=('A warm woman storyteller in her thirties reading a bedtime adventure to small children, clear, lively, medium pace', 'Deep under the town, there was a great machine, and it never stopped humming.'),
 j=('A bright, curious seven year old girl, energetic, clear British English', 'I am Juno, and I like to find out how things work.'), t=('A tiny, shy little robot with a high, soft, slightly nasal childlike voice', 'My name is Tik. I live behind the big wheel.'), c=('A kind, very old man with a deep, slow, slightly raspy voice, like a grandfather', 'I have looked after this machine for sixty years.'),
 u=('A huge gentle robot, very deep, slow, warm bass voice', 'Good morning. I am Rumbo, and I am very big.'), g=('A cheeky, bossy little woman with a sharp, funny cartoon voice, fast', 'I am Magna, and everything loves me. Well, nearly everything.'), p=('A very small child, three years old, sweet, soft, high voice', 'I am only a small plant, but I will be tall one day.'),
 l=('A cheerful, glowing young woman with a bright, light, musical voice', 'I am light, and I am always in a hurry.'), f=('A loud, sporty, confident boy with a strong voice', 'I am strong, and I love to push things.'), w=('A bubbly, giggling young girl with a smooth, flowing voice', 'I am water, and I can go everywhere.'), i=('A sleepy, gentle young man with a soft, slow voice', 'I am life, and I take my time.'), e=('A very fast, crackling, hyper young man', 'I am electricity, and I never sit still.'), o=('A charming young man with a rich, singing voice', 'I am sound, and I love a good song.'))
def lines():
    v = open(R + '/tools/voice_el.py').read(); i = v.index('SAGA = json'); js = v[i:v.index('\n', i)].replace("R + '/web/tales2.js'", "R + '/web/tales2.js', R + '/web/tales3.js', R + '/web/tales4.js'"); ns = dict(json=json, subprocess=subprocess, R=R); exec(js, ns); s = {k: ('n' if z[0] == 'N' else z[0], z[1]) for k, z in ns['SAGA'].items()}
    TALK = dict(fr_arif='v', fr_omar='m', fr_hana='k', fr_killa='y', fr_amani='q', fr_davi='s'); s.update({k: (TALK.get(k, 'n'), t) for k, t in json.load(open(R + '/tools/lines10.json')).items()}); have = json.loads(subprocess.run(['git', '-C', R, 'show', 'b275d11:web/lines.js'], capture_output=True, text=True).stdout[10:].rstrip(';\n ')); return {k: z for k, z in s.items() if k not in have}  # every clip of version 9 and before stays as it is
# How the voice should say words that are not English; the screen keeps the real spelling.
SAY = {'Shubho Noboborsho': 'Shoobo Nobo Borsho', 'Konnichiwa': 'Koneecheewah', 'Allillanchu': 'Ahleeyahnchoo', 'Jambo': 'Jahmbo', 'Karibu': 'Kahreeboo', 'karibu': 'kahreeboo', 'Ahlan': 'Ahhlan', 'ngoma': 'ngohma', 'Davi': 'Dahvee', 'Hana': 'Hahna', 'Killa': 'Keelya'}
def spoken(t): return re.sub('|'.join(SAY), lambda m: SAY[m[0]], t)
def like(a, b): f = lambda t: re.sub('[^a-z]', '', t.lower()); return difflib.SequenceMatcher(None, f(a), f(b), autojunk=False).ratio()
def force(t): return .85 if re.search(r'!.*!|Ha|Wow', t) else .75 if '!' in t or re.search('sorry|scared|sad|lonely|quiet', t) else .5
db = json.load(open(DB)) if os.path.exists(DB) else {}; step = sys.argv[1]
if step == 'design':
    import soundfile as sf, torch; from qwen_tts import Qwen3TTSModel as Q; torch.manual_seed(5); K = [k for k in WHO if not os.path.exists(f'{D}/ref-{k}.wav')]
    if K:
        m = Q.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign', device_map='cuda:0', dtype=torch.bfloat16); a, sr = m.generate_voice_design(text=[WHO[k][1] for k in K], language=['English'] * len(K), instruct=[WHO[k][0] for k in K])
        for k, x in zip(K, a): sf.write(f'{D}/ref-{k}.wav', x, sr); print(k, round(len(x) / sr, 1), 's')
elif step == 'speak':
    import librosa, numpy as np, soundfile as sf, torch; from chatterbox.tts import ChatterboxTTS; from faster_whisper import WhisperModel
    m = ChatterboxTTS.from_pretrained(device='cuda'); ear = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=8); norm = lambda t: re.sub(r"[^a-z' ]", ' ', t.lower()).split(); L = lines(); REDO = os.environ.get('REDO', '').split(); todo = {k: z for k, z in L.items() if k in REDO or spoken(z[1]) != z[1] and not db.get(k, {}).get('say') or db.get(k, {}).get('t') != z[1] or not os.path.exists(f'{R}/web/voice/{k}.mp3')}; print(len(todo), 'of', len(L), flush=True); t0 = time.time()
    for n, (k, (who, text)) in enumerate(sorted(todo.items(), key=lambda z: z[1][0])):
        best = None; say = spoken(text); hard = say != text or k in REDO
        for take in range(10 if hard else 4):
            torch.manual_seed(int(os.environ.get('SEED', 5)) + take); x = force(text); a = m.generate(say, audio_prompt_path=f'{D}/ref-{who}.wav', exaggeration=x, cfg_weight=.35 if x > .7 else .5)[0].cpu().numpy(); on = np.where(np.abs(a) > .012 * max(1e-6, np.abs(a).max() * 1.2))[0]; a = a[max(0, on[0] - 700):on[-1] + 1800]
            ws = [w for s in ear.transcribe(librosa.resample(a, orig_sr=m.sr, target_sr=16000), language='en', word_timestamps=True)[0] for w in s.words]; heard = ' '.join(w.word.strip() for w in ws); miss = len(set(norm(text)) ^ set(norm(heard))) + (len(a) / m.sr > 3 + len(text) * .13) * 9
            if hard: miss = round((1 - max(like(text, heard), like(say, heard))) * 30, 1) + (len(a) / m.sr > 3 + len(text) * .13) * 9
            if best is None or miss < best[0]: best = (miss, a, ws, heard)
            if miss <= (0 if hard else 1 if len(text) < 25 else 2): break
        miss, a, ws, heard = best; a = a / np.abs(a).max() * .85; f = '/dev/shm/wobloc.wav'; sf.write(f, a, m.sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-ac', '1', '-ar', '24000', '-b:a', '56k', f'{R}/web/voice/{k}.mp3'], check=True)
        db[k] = dict(**({'say': say} if hard else {}), t=text, d=round(len(a) / m.sr, 2), who=who, miss=miss, heard=heard, **({'w': [round(w.start, 2) for w in ws]} if len(ws) == len(text.split()) else {})); json.dump(db, open(DB, 'w'), indent=0)
        if n % 40 == 39: print(n + 1, round(time.time() - t0), 's', flush=True)
    for k in L:
        if db[k]['miss'] > 2: print(db[k]['who'], '|', db[k]['t'], '|', db[k]['heard'])
else:
    b = open(R + '/web/lines.js').read(); js = json.loads(b[b.index('{'):b.rindex('}') + 1]); L = lines()
    for k, (_, t) in L.items(): js[k] = {'t': t, 'd': db[k]['d'], **({'w': db[k]['w']} if 'w' in db[k] else {})} if k in db else {'t': t, 'd': round(.6 + len(t) * .065, 2)}
    open(R + '/web/lines.js', 'w').write('var LINES=' + json.dumps(js, separators=(',', ':')) + ';\n'); print(len(L), 'lines,', sum(k not in db for k in L), 'without a voice yet')
