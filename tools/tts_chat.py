"""The same lines with Chatterbox, each character copied from its Qwen-designed clip. Run with ~/.cache/wobbleton-tts/chat/bin/python, after tts_qwen.py"""
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import torch, soundfile as sf
from chatterbox.tts import ChatterboxTTS
from tts_lines import LINES
O = '/tmp/wobbleton/tts/'; torch.manual_seed(5); t = time.time(); m = ChatterboxTTS.from_pretrained(device='cuda'); print('loaded', round(time.time() - t), 's', flush=True); t = time.time(); n = 0
for i, (who, _, text, x) in enumerate(LINES):
    a = m.generate(text, audio_prompt_path=f'{O}ref-{who}.wav', exaggeration=x, cfg_weight=.35 if x > .7 else .5)[0].cpu().numpy(); sf.write(f'{O}chat-{i:02d}-{who}.wav', a, m.sr); n += len(a) / m.sr
print(len(LINES), 'clips', round(n, 1), 's of sound in', round(time.time() - t, 1), 's; peak GPU GB', round(torch.cuda.max_memory_allocated() / 1e9, 1))
