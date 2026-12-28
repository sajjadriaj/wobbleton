"""Local voice samples with Qwen3-TTS: every character and feeling is described in words. Run with ~/.cache/wobbleton-tts/qwen/bin/python"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import torch, soundfile as sf
from qwen_tts import Qwen3TTSModel as Q
from tts_lines import CAST, LINES
O = '/tmp/wobbleton/tts/'; torch.manual_seed(5); t = time.time()
m = Q.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign', device_map='cuda:0', dtype=torch.bfloat16); print('loaded', round(time.time() - t), 's', flush=True)
def make(texts, notes, names):
    t = time.time(); w, sr = m.generate_voice_design(text=texts, language=['English'] * len(texts), instruct=notes); n = 0
    for a, f in zip(w, names): sf.write(O + f + '.wav', a, sr); n += len(a) / sr
    print(names[0], len(texts), 'clips', round(n, 1), 's of sound in', round(time.time() - t, 1), 's; peak GPU GB', round(torch.cuda.max_memory_allocated() / 1e9, 1), flush=True)
make([v[1] for v in CAST.values()], [v[0] for v in CAST.values()], ['ref-' + k for k in CAST])
make([l[2] for l in LINES], [f'{CAST[l[0]][0]}. Speaking: {l[1]}.' for l in LINES], [f'qwen-{i:02d}-{l[0]}' for i, l in enumerate(LINES)])
