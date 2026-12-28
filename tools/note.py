"""One clean marimba note for the Mumble singers, made with MusicGen: twelve takes, every struck note in them is measured, the purest is kept.
Run: python3 tools/note.py    then put the printed pitch into DING in web/painted.js"""
import os, subprocess
import numpy as np, soundfile as sf, torch
torch.backends.cudnn.enabled = False
from transformers import AutoProcessor, MusicgenForConditionalGeneration
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); n = 'facebook/musicgen-medium'; P = AutoProcessor.from_pretrained(n, local_files_only=True); M = MusicgenForConditionalGeneration.from_pretrained(n, torch_dtype=torch.float16, local_files_only=True).to('cuda'); torch.manual_seed(5); SR = 32000
say = ['slow solo marimba, one single note at a time with long silence between notes, dry studio recording', 'solo kalimba, very slow single plucked notes, long pauses, clean', 'solo vibraphone, one slow single note, long ring, no other instruments']
x = P(text=say * 4, padding=True, return_tensors='pt').to('cuda')
with torch.inference_mode(): out = M.generate(**x, do_sample=True, guidance_scale=4.0, max_new_tokens=250).float().cpu().numpy()[:, 0]
best = []
for t, a in enumerate(out):
    e = np.array([np.abs(a[i:i + 320]).max() for i in range(0, len(a) - 320, 320)]); top = e.max()
    for i in range(3, len(e) - 65):
        if e[i] < top * .35 or e[i] < e[i - 3:i].max() * 2.2: continue   # a strike
        j = max(0, i * 320 - 200); seg = a[j:j + int(.65 * SR)]; after = e[i + 8:i + 62]
        if after.max() > e[i:i + 8].max() * .8: continue                 # another strike comes too soon
        def tone(q): s = np.abs(np.fft.rfft(q * np.hanning(len(q)), 131072)); return s, np.arange(len(s)) * SR / 131072
        s1, hz = tone(seg[1500:8000]); s2, _ = tone(seg[8000:18000]); f1, f2 = hz[s1.argmax()], hz[s2.argmax()]
        pure = s1[np.abs(hz - f1) < 25].sum() / s1[hz < 1500].sum(); 
        if abs(f1 / f2 - 1) > .012 or not 180 < f1 < 800: continue
        best.append((pure, f1, t, j, seg))
best.sort(key=lambda b: -b[0]); print([(round(float(b[0]), 2), round(float(b[1]), 1), b[2]) for b in best[:6]])
pure, f, t, j, seg = best[0]; seg = seg.copy(); m = int(.18 * SR); seg[:60] *= np.linspace(0, 1, 60); seg[-m:] *= np.linspace(1, 0, m) ** 2; seg = seg / np.abs(seg).max() * .7
sf.write('/dev/shm/wobn.wav', seg, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/dev/shm/wobn.wav', '-c:a', 'libvorbis', '-b:a', '64k', R + '/web/sfx/ding.ogg'], check=True); print('DING =', round(float(f), 1), 'purity', round(float(pure), 2))
