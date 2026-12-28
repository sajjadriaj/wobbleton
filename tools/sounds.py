"""All music and sound effects, made with MusicGen. Effects: three takes each, the one that starts cleanest and dies away best is kept.
Run: python3 tools/sounds.py          (tunes are looped from art-src/tunes/*.wav)"""
import os, subprocess
import numpy as np, soundfile as sf, torch
torch.backends.cudnn.enabled = False
from transformers import AutoProcessor, MusicgenForConditionalGeneration
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.makedirs(R + '/web/sfx', exist_ok=True); os.makedirs(R + '/web/music', exist_ok=True)
# name: (seconds kept, loudness, what to play)
FX = dict(tap=(.18, .5, 'one single soft wooden marimba note, dry, solo, silence after'), pop=(.25, .55, 'one single high plucked pizzicato string note, dry, solo, silence after'), boing=(.7, .7, 'one single funny jaw harp boing, cartoon spring, solo, silence after'),
 land=(.35, .6, 'one single soft low hand drum hit, dry, solo, silence after'), good=(1.3, .7, 'short bright glockenspiel rising arpeggio, happy correct answer jingle, solo, silence after'), bad=(.8, .5, 'two soft low clarinet notes going down, gentle oops, solo, silence after'),
 win=(3, .8, 'short joyful victory fanfare for children, glockenspiel, brass and claps, big happy ending'), zoom=(.9, .5, 'fast slide whistle going up, cartoon, solo, silence after'), rocket=(2.8, .6, 'building drum roll with rising strings and cymbal swell, exciting take off'),
 chomp=(.6, .55, 'three quick dry woodblock hits, comic, solo, silence after'), splash=(1.2, .55, 'one bright cymbal splash with quick falling harp glissando, solo, silence after'), bubbles=(1.5, .5, 'quick bubbly kalimba notes, underwater, playful, solo'),
 purr=(2.2, .5, 'low warm soft cello tremolo, gentle, cosy, solo'), frog=(.8, .55, 'one wooden guiro frog scrape, comic, solo, silence after'))
n = 'facebook/musicgen-medium'; P = AutoProcessor.from_pretrained(n, local_files_only=True); M = MusicgenForConditionalGeneration.from_pretrained(n, torch_dtype=torch.float16, local_files_only=True).to('cuda'); torch.manual_seed(11); SR = 32000
def save(a, f, rate): sf.write('/dev/shm/wobs.wav', a, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/dev/shm/wobs.wav', '-c:a', 'libvorbis', '-b:a', rate, f], check=True)
x = P(text=[v[2] for v in FX.values() for _ in range(3)], padding=True, return_tensors='pt').to('cuda')
with torch.inference_mode(): out = M.generate(**x, do_sample=True, guidance_scale=4.0, max_new_tokens=200).float().cpu().numpy()[:, 0]
for i, (k, (sec, vol, _)) in enumerate(FX.items()):
    best = None
    for a in out[i * 3:i * 3 + 3]:
        e = np.sqrt(np.convolve(a ** 2, np.ones(320) / 320, 'same')); on = max(0, int(np.argmax(e > e.max() * .25)) - 160); w = a[on:on + int(sec * SR)].copy()
        if len(w) < sec * SR * .7: continue
        early = (w[:len(w) // 2] ** 2).sum() / max(1e-9, (w ** 2).sum()); score = early if k not in ('win', 'rocket', 'purr', 'bubbles') else float(np.sqrt((w ** 2).mean()) / np.abs(w).max())
        if best is None or score > best[0]: best = (score, w)
    score, w = best; f = int(min(.35, sec * .45) * SR); w[-f:] *= np.linspace(1, 0, f) ** 1.5; w[:64] *= np.linspace(0, 1, 64); save(w / np.abs(w).max() * vol, f'{R}/web/sfx/{k}.ogg', '80k'); print(k, round(len(w) / SR, 2), 's, score', round(float(score), 2))
for f in sorted(os.listdir(R + '/art-src/tunes')):
    a, sr = sf.read(f'{R}/art-src/tunes/{f}'); a = a[int(.05 * sr):]; n = int(1.6 * sr); w = np.linspace(0, 1, n); a[:n] = a[:n] * np.sqrt(w) + a[-n:] * np.sqrt(1 - w); a = a[:-n]  # the end melts into the start
    a *= .09 / np.sqrt((a ** 2).mean()); save(np.tanh(a * 1.1) / 1.1, f'{R}/web/music/{f[:-4]}.ogg', '72k')
