"""The same lines with Qwen3-TTS Base: each character copied from one designed clip, so the voice stays the same. Run after tts_qwen.py"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import torch, soundfile as sf
from qwen_tts import Qwen3TTSModel as Q
from tts_lines import CAST, LINES
O = '/tmp/wobbleton/tts/'; torch.manual_seed(5); m = Q.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map='cuda:0', dtype=torch.bfloat16)
for i, (who, _, text, _) in enumerate(LINES):
    w, sr = m.generate_voice_clone(text=text, language='English', ref_audio=f'{O}ref-{who}.wav', ref_text=CAST[who][1]); sf.write(f'{O}same-{i:02d}-{who}.wav', w[0], sr)
print('ok same')
