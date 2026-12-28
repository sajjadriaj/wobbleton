"""The music of the festival quest, made with MusicGen: three takes in art-src/tunes/takes, or the chosen one looped into web/music. Run: python3 tools/tune10.py ; python3 tools/tune10.py 1"""
import os, subprocess, sys
import numpy as np, soundfile as sf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = '/tmp/wobbleton/tunes10'; os.makedirs(T, exist_ok=True)
if len(sys.argv) < 2:
    import torch; torch.backends.cudnn.enabled = False
    from transformers import AutoProcessor, MusicgenForConditionalGeneration
    n = 'facebook/musicgen-medium'; P = AutoProcessor.from_pretrained(n, local_files_only=True); M = MusicgenForConditionalGeneration.from_pretrained(n, torch_dtype=torch.float16, local_files_only=True).to('cuda'); torch.manual_seed(10)
    x = P(text=['happy warm world festival music for a children storybook, marimba and flute melody, light hand drums and shakers, plucked strings, gentle parade feeling, medium tempo, no vocals'] * 3, padding=True, return_tensors='pt').to('cuda')
    with torch.inference_mode(): out = M.generate(**x, do_sample=True, guidance_scale=3.5, max_new_tokens=1480).float().cpu().numpy()[:, 0]
    for i, a in enumerate(out): sf.write(f'{T}/{i}.wav', a, 32000); e = np.sqrt((a[:len(a) // 32000 * 32000].reshape(-1, 32000) ** 2).mean(1)); print(i, len(a) / 32000, 's, steadiness', round(float(e.std() / e.mean()), 2), 'peak', round(float(abs(a).max()), 2), flush=True)
else:
    a, sr = sf.read(f'{T}/{sys.argv[1]}.wav'); sf.write(R + '/art-src/tunes/fest.wav', a, sr); a = a[int(.05 * sr):]; n = int(1.6 * sr); w = np.linspace(0, 1, n); a[:n] = a[:n] * np.sqrt(w) + a[-n:] * np.sqrt(1 - w); a = a[:-n]; a *= .09 / np.sqrt((a ** 2).mean())
    sf.write('/dev/shm/wobn.wav', np.tanh(a * 1.1) / 1.1, sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/dev/shm/wobn.wav', '-c:a', 'libvorbis', '-b:a', '72k', R + '/web/music/fest.ogg'], check=True)
