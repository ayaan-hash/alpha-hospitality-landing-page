"""python3 kids-preview/sing.py: turns the computer voice into singing. Each word is stretched to its note and moved to the melody (WORLD vocoder).
Writes assets/voice.wav and words.js (word timings and mouth movement for the animation)."""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf, pyworld as pw
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
here = os.path.dirname(os.path.abspath(__file__)); cache = os.path.join(here, '../tools/.cache'); SR = 24000; BEAT = .5; HOP = .005
# (start in seconds, sung text, [(word, [(note, beats), ...]), ...])
G, E, A, F, B, C = 67, 64, 69, 65, 71, 72
def verse(n, a, b): w = [[(a[0], 1)], [(a[1], .5), (a[2], .5)], [(a[3], 1)], [(a[4], 1)], [(b[0], 1)], [(b[1], 1)], [(b[2], 1.5)]]; t = [n, 'little', 'duck' if n == 'One' else 'ducks', 'goes' if n == 'One' else 'go', 'splash', 'splash', 'splash']; return list(zip(t, w))
SONG = [(2, verse('One', (G, E, E, G, E), (A, A, G))), (6, verse('Two', (A, F, F, A, F), (G, G, E))), (10, verse('Three', (G, E, E, G, E), (A, A, G))), (14, verse('Four', (A, F, F, A, F), (G, G, E))), (18, verse('Five', (G, E, E, G, A), (B, B, C))),
        (22, [('Splish', [(C, 1)]), ('splash', [(G, 1)]), ('splish', [(C, 1)]), ('splash', [(G, 1)]), ('hooray', [(A, .5), (A, 1.5)]), ('hooray', [(B, .5), (B, 1.5)])]),
        (26, [('Five', [(C, 1)]), ('little', [(B, .5), (B, .5)]), ('ducks', [(A, 1)]), ('came', [(G, 1)]), ('out', [(A, 1)]), ('to', [(B, 1)]), ('play', [(C, 2.5)])])]
model = {}
def tts(voice, text, speed):
    if voice not in model:
        npz = os.path.join(cache, voice + '.npz'); np.savez(npz, **{voice: np.fromfile(os.path.join(cache, f'js/package/voices/{voice}.bin'), np.float32).reshape(-1, 1, 256)}); model[voice] = Kokoro(os.path.join(cache, 'model.onnx'), npz)
    return model[voice].create(text, voice=voice, speed=speed, lang='en-us')[0].astype(np.float64)
def align(a, words):
    tmp = os.path.join(cache, 'k.wav'); sf.write(tmp, a, SR); raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', tmp, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    d = Decoder(samprate=16000, bestpath=False, loglevel='FATAL'); d.lookup_word('splish') or d.add_word('splish', 'S P L IH SH', True)
    d.set_align_text(' '.join(w.lower() for w in words)); d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
    return [(s.start_frame / 100, (s.end_frame + 1) / 100) for s in d.seg() if s.word[0] not in '<[']
def sing(voice, formant, cents, tail=9):
    out = np.zeros(SR * 31); timed = []
    for start, line in SONG:
        words = [w for w, _ in line]; a = tts(voice, ', '.join(words[:4]) + ', ' + ', '.join(words[4:]) + '.', .85); seg = align(a, words)
        f0, tm = pw.harvest(a, SR, f0_floor=90, f0_ceil=600, frame_period=HOP * 1000); sp = pw.cheaptrick(a, f0, tm, SR); ap = pw.d4c(a, f0, tm, SR); t = start
        if formant != 1: k = np.arange(sp.shape[1]) / formant; sp = np.exp(np.stack([np.interp(k, np.arange(sp.shape[1]), r) for r in np.log(sp)]))
        for (w, notes), (s0, s1) in zip(line, seg):
            i0, i1 = int(s0 / HOP), min(int(s1 / HOP), len(f0) - 1); v = np.where(f0[i0:i1] > 0)[0]; e = np.sqrt(sp[i0:i1].sum(1)); keep = np.where(e > e.max() * .02)[0]; i1 = i0 + keep[-1] + 1; i0 += keep[0]
            v = np.where(f0[i0:i1] > 0)[0]; on, off = (v[0], v[-1] + 1) if len(v) else (0, i1 - i0); n = i1 - i0; total = sum(b for _, b in notes) * BEAT
            L = int(total * (.94 if total < .9 else .92) / HOP); tailc = min(n - off, int(.16 / HOP)); L2 = max(L - tailc, 10)  # consonants keep their length, the vowel is stretched
            src = np.concatenate([np.arange(on), np.linspace(on, off - 1, L2), np.linspace(off, n - 1, tailc) if tailc else []]) + i0
            j = src.astype(int).clip(0, len(f0) - 1); m = np.arange(len(j)) - on; q = (m * HOP).clip(0); note = np.zeros(len(j)); at = 0
            for p, b in notes: note[q >= at] = p; at += b * BEAT
            g = np.exp(-np.arange(-8, 9) ** 2 / 18.); note = np.convolve(np.pad(note, 8, 'edge'), g / g.sum(), 'valid')
            vib = np.where(q > .3, .22 * np.sin(2 * np.pi * 5.3 * q) * np.minimum(1, (q - .3) / .3), 0); scoop = -.8 * np.exp(-q / .035)
            f = 440 * 2 ** ((note - 69 + vib + scoop + cents / 100) / 12); f[(m < 0) | (m >= L2)] = 0
            y = pw.synthesize(f, sp[j].copy(order='C'), ap[j].copy(order='C'), SR, HOP * 1000); y /= np.sqrt((y ** 2).mean()) + 1e-9; y *= .1
            y *= np.minimum(1, np.arange(len(y)) / 120) * np.minimum(1, np.arange(len(y))[::-1] / 700); p = int((t - on * HOP) * SR); out[p:p + len(y)] += y; timed.append([w, round(t, 2), round(t + total, 2), start]); t += total
    return out, timed
if __name__ == '__main__':
    lead, timed = sing('af_heart', 1.08, 0); kids = sum(sing(v, k, c)[0] for v, k, c in (('af_bella', 1.2, 6), ('af_sky', 1.24, -7)))
    kids = np.roll(kids, int(.012 * SR)); mix = lead + kids * .28
    q = tts('af_bella', 'Quack quack!', 1.0); fz, tm = pw.harvest(q, SR); sp = pw.cheaptrick(q, fz, tm, SR); ap = pw.d4c(q, fz, tm, SR); k = np.arange(sp.shape[1]) / 1.25; sp = np.stack([np.interp(k, np.arange(sp.shape[1]), r) for r in sp]); q = pw.synthesize(fz * 1.45, sp.copy(order='C'), ap, SR); q = q / np.abs(q).max() * .5; p = int(.35 * SR); mix[p:p + len(q)] += q
    sf.write(os.path.join(here, 'assets/voice.wav'), mix[:SR * 31] / np.abs(mix).max() * .8, SR); e = np.sqrt(np.convolve(mix ** 2, np.ones(1000) / 1000, 'same'))[::1000]
    open(os.path.join(here, 'words.js'), 'w').write('window.WORDS=' + json.dumps(timed) + ';window.MOUTH=' + json.dumps([round(float(x), 2) for x in e / e.max()]) + ';'); print(timed)
    f0, tm = pw.harvest(lead, SR, f0_floor=150, f0_ceil=700)
    for w, a, b, _ in timed: z = f0[int((a + .12) / .005):int((a + min(.3, (b - a) * .6)) / .005)]; z = z[z > 0]; print(w, round(float(69 + 12 * np.log2(np.median(z) / 440)), 1) if len(z) else '-', end=' | ')
