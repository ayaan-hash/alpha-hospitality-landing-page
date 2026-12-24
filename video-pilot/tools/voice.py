"""python3 tools/voice.py <project>: reads <project>/script.json, writes assets/voice.wav and words.json.

script.json: {"voice": "am_michael", "speed": 1.14, "say": {"imax": "AY M AE K S"},
              "lines": [["Text to speak.", 0.2], ...]}   (number = pause after the line, in seconds)
"say" gives phonemes for words the timing dictionary lacks. Optional "ipa": {"Sachin": "sˈʌtʃɪn"} sets how the voice
says a word or phrase. words.json holds each line's scene
start (on the 120 BPM grid) and the start time of every word, for timing the captions.
"""
import json, math, os, re, subprocess, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); cache = os.path.join(root, 'tools/.cache'); proj = os.path.join(root, sys.argv[1])
S = json.load(open(os.path.join(proj, 'script.json'), encoding='utf8')); voice, SR = S.get('voice', 'am_michael'), 24000
npz = os.path.join(cache, voice + '.npz'); np.savez(npz, **{voice: np.fromfile(os.path.join(cache, f'js/package/voices/{voice}.bin'), np.float32).reshape(-1, 1, 256)})
tts = Kokoro(os.path.join(cache, 'model.onnx'), npz); t, clips, words = 0.0, [], []
for i, (line, gap) in enumerate(S['lines']):
    ipa = S.get('ipa', {}); parts = re.split('(' + '|'.join(map(re.escape, ipa)) + ')', line) if ipa else [line]
    if len(parts) > 1: a, _ = tts.create(' '.join(ipa.get(p) or tts.tokenizer.phonemize(p, 'en-us').strip() for p in parts if p.strip()).replace(' .', '.').replace(' ,', ','), voice=voice, speed=S.get('speed', 1.14), is_phonemes=True)
    else: a, _ = tts.create(line, voice=voice, speed=S.get('speed', 1.14), lang='en-us')
    loud = np.where(np.abs(a) > .012)[0]; a = a[max(0, loud[0] - 300):loud[-1] + 1500]
    a = a / np.sqrt((a[np.abs(a) > .02] ** 2).mean()) * .085; a[-240:] *= np.linspace(1, 0, 240)
    if i: t = math.ceil(t * 4 - 1e-6) / 4
    at = t + .06; tmp = os.path.join(cache, 'line.wav'); sf.write(tmp, a, SR)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', tmp, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    spoken = re.findall(r"[a-z']+", line.lower().replace('i-max', 'imax').replace('-', ' ')); d = Decoder(samprate=16000, bestpath=False, loglevel='FATAL')
    for w in set(spoken):
        if d.lookup_word(w) is None:
            if w not in S.get('say', {}): sys.exit(f'Add "{w}" to "say" in script.json (CMU phonemes)')
            d.add_word(w, S['say'][w], True)
    d.set_align_text(' '.join(spoken)); d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
    timed = [[re.sub(r'\(\d+\)', '', s.word), round(at + s.start_frame / 100, 2)] for s in d.seg() if s.word[0] not in '<[']
    words.append({'scene': t, 'end': round(at + len(a) / SR, 2), 'words': timed}); clips.append((at, a)); t = at + len(a) / SR + gap
    print(words[-1], flush=True)
dur = math.ceil(t * 2) / 2; out = np.zeros(int(dur * SR) + SR, np.float32)
for at, a in clips: p = int(at * SR); out[p:p + len(a)] += a
os.makedirs(os.path.join(proj, 'assets'), exist_ok=True); sf.write(os.path.join(proj, 'assets/voice.wav'), out[:int(dur * SR)], SR)
json.dump({'duration': dur, 'lines': words}, open(os.path.join(proj, 'words.json'), 'w'), indent=1); print('duration', dur, 'peak', round(float(np.abs(out).max()), 2))
