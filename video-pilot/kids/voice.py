"""python3 kids/voice.py NAME: speaks and sings one script, then writes NAME/assets/voice.wav and NAME/data.js (timings for the animation and music)."""
import json, os, sys, tempfile, subprocess
import numpy as np, soundfile as sf, pyworld as pw
from scipy.signal import resample_poly
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
root = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, root); from scripts import EP
cache = os.path.join(root, '../tools/.cache'); SR = 24000; HOP = .005; N = dict(zip('cdefgabCDE', (60, 62, 64, 65, 67, 69, 71, 72, 74, 76)))
# voice, pitch-up, speed. Pitching up by resampling keeps the speech natural.
CAST = dict(dotty=('af_bella', 1.06, .88), rosie=('af_sky', 1.1, .88), bobby=('am_puck', 1.22, .9), olive=('af_nicole', 1.08, .9), plum=('af_nova', 1.14, .9), snowy=('af_sky', 1.14, .88), baby=('af_sky', 1.24, .9), chick=('af_bella', 1.3, .95),
    turtle=('am_michael', 1.04, .8), dino=('am_puck', 1.1, .8), frog=('am_michael', 1.0, .85), cow=('am_michael', .94, .62), sheep=('af_nova', 1.06, .72), pig=('am_puck', 1.18, .88), giant=('am_michael', .78, .62))
model = {}
def tts(voice, text, speed):
    if voice not in model:
        with tempfile.TemporaryDirectory() as d: z = os.path.join(d, 'v.npz'); np.savez(z, **{voice: np.fromfile(os.path.join(cache, f'js/package/voices/{voice}.bin'), np.float32).reshape(-1, 1, 256)}); model[voice] = Kokoro(os.path.join(cache, 'model.onnx'), z)
    return model[voice].create(text, voice=voice, speed=max(.5, speed), lang='en-us')[0].astype(np.float64)
def trim(a): k = np.where(np.abs(a) > np.abs(a).max() * .02)[0]; return a[max(0, k[0] - 200):k[-1] + 900]
def align(a, words):
    with tempfile.TemporaryDirectory() as d: f = os.path.join(d, 'k.wav'); sf.write(f, a, SR); raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    d = Decoder(samprate=16000, bestpath=False, loglevel='FATAL')
    for w, p in (('splish', 'S P L IH SH'), ('goodnight', 'G UH D N AY T'), ('yum', 'Y AH M'), ('dub', 'D AH B')): d.lookup_word(w) or d.add_word(w, p, True)
    d.set_align_text(' '.join(w.lower() for w in words)); d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
    s = [(x.start_frame / 100, (x.end_frame + 1) / 100) for x in d.seg() if x.word[0] not in '<[']; assert len(s) == len(words), (words, len(s)); return s
def sung(line, voice, formant, cents, beat):
    words = [w for w, _ in line]; a = tts(voice, ', '.join(' '.join(words[i:i + 3]) for i in range(0, len(words), 3)) + '.', .8); seg = align(a, words); out = np.zeros(int(SR * (sum(b for _, n in line for _, b in n) * beat + .6))); t = .1; times = []
    f0, tm = pw.harvest(a, SR, f0_floor=90, f0_ceil=600, frame_period=HOP * 1000); sp = pw.cheaptrick(a, f0, tm, SR); ap = pw.d4c(a, f0, tm, SR)
    if formant != 1: k = np.arange(sp.shape[1]) / formant; sp = np.exp(np.stack([np.interp(k, np.arange(sp.shape[1]), r) for r in np.log(sp)]))
    for (w, notes), (s0, s1) in zip(line, seg):
        i0, i1 = int(s0 / HOP), min(int(s1 / HOP), len(f0) - 1); e = np.sqrt(sp[i0:i1].sum(1)); keep = np.where(e > e.max() * .02)[0]; i1 = i0 + keep[-1] + 1; i0 += keep[0]
        v = np.where(f0[i0:i1] > 0)[0]; on, off = (v[0], v[-1] + 1) if len(v) else (0, i1 - i0); n = i1 - i0; total = sum(b for _, b in notes) * beat
        L = int(total * .93 / HOP); tailc = min(n - off, int(.16 / HOP)); L2 = max(L - tailc, 10); src = np.concatenate([np.arange(on), np.linspace(on, off - 1, L2), np.linspace(off, n - 1, tailc) if tailc else []]) + i0
        j = src.astype(int).clip(0, len(f0) - 1); m = np.arange(len(j)) - on; q = (m * HOP).clip(0); note = np.zeros(len(j)); at = 0
        for p, b in notes: note[q >= at] = p; at += b * beat
        g = np.exp(-np.arange(-8, 9) ** 2 / 18.); note = np.convolve(np.pad(note, 8, 'edge'), g / g.sum(), 'valid'); vib = np.where(q > .3, .2 * np.sin(2 * np.pi * 5.3 * q) * np.minimum(1, (q - .3) / .3), 0)
        f = 440 * 2 ** ((note - 69 + vib - .8 * np.exp(-q / .035) + cents / 100) / 12); f[(m < 0) | (m >= L2)] = 0
        y = pw.synthesize(f, sp[j].copy(order='C'), ap[j].copy(order='C'), SR, HOP * 1000); y *= .1 / (np.sqrt((y ** 2).mean()) + 1e-9); y *= np.minimum(1, np.arange(len(y)) / 120) * np.minimum(1, np.arange(len(y))[::-1] / 700)
        p = max(0, int((t - on * HOP) * SR)); y = y[:len(out) - p]; out[p:p + len(y)] += y; times.append([w, t - .1, t - .1 + total]); t += total
    return out, times
name = sys.argv[1]; ep = EP[name]; beat = 60 / ep['bpm']; mix = np.zeros(SR * 70); D = dict(lines=[], cues={}, waits=[], bigs=[], sfx=[], sings=[], quiet=[], title=ep['title'], bpm=ep['bpm'], key=ep['key'], prog=ep['prog'].split(), soft=ep.get('soft', False)); t = 0.; up = lambda t, g: np.ceil(round(t / g, 4)) * g
for it in ep['items']:
    k = it['k']
    if k == 'say':
        v, pitch, sp = CAST[it['who']]; a = tts(v, it['text'], it.get('speed', sp) / pitch); a = trim(resample_poly(a, 100, int(100 * pitch))) if pitch != 1 else trim(a); a = a / (np.sqrt((a[np.abs(a) > .02 * np.abs(a).max()] ** 2).mean()) + 1e-9) * .1; t = max(t, .12)
        p = int(t * SR); mix[p:p + len(a)] += a; d = len(a) / SR; ws = it['text'].split(); wt = np.cumsum([0] + [len(w) + 2 + 3 * (w[-1] in '.!?,') for w in ws]) / sum(len(w) + 2 + 3 * (w[-1] in '.!?,') for w in ws) * d
        D['lines'].append(dict(who=it['who'], t=round(t, 3), end=round(t + d, 3), sung=False, words=[[w, round(t + wt[i], 2), round(t + wt[i + 1], 2)] for i, w in enumerate(ws)])); t += d + .12
    elif k == 'sing':
        t = up(t, beat * 2); line = [(w.split(':')[0], [(N[n.split('/')[0]] + ep['key'], float(n.split('/')[1])) for n in w.split(':')[1].split('+')]) for w in it['tune'].split()]; lead, tm = sung(line, 'af_heart', 1.08, 0, beat); parts = [lead] + [sung(line, v, f, c, beat)[0] * .27 for v, f, c in (('af_bella', 1.2, 6), ('af_sky', 1.24, -7))]
        for i, a in enumerate(parts): p = max(0, int((t - .1 + .012 * (i > 0)) * SR)); cut = max(0, int((.1 - t) * SR)); a = a[cut:]; mix[p:p + len(a)] += a
        D['sings'].append([t, it['chords'], tm[-1][2]]); D['lines'].append(dict(who=it['who'], t=round(t, 3), end=round(t + tm[-1][2], 3), sung=True, words=[[w, round(t + a, 2), round(t + b, 2)] for w, a, b in tm])); t += tm[-1][2] + .05
    elif k == 'cue': t = up(t, it['snap']) if t > .05 else 0.; D['cues'][it['name']] = round(t, 3); D['sfx'] += [[round(t, 3), s] for s in it['sfx'].split()]
    elif k == 'ask': D['waits'].append([round(t, 3), round(t + it['s'], 3)]); t += it['s']
    elif k == 'gap': t += it['s']
    elif k == 'big': D['bigs'].append([round(t, 3), it['text'], it['col']])
    elif k == 'quiet': D['quiet'].append([round(t, 3), it['on']])
D['dur'] = round(np.ceil((t + .15) * 24) / 24, 4); mix = mix[:int(D['dur'] * SR)]; os.makedirs(f'{root}/{name}/assets', exist_ok=True); sf.write(f'{root}/{name}/assets/voice.wav', mix / np.abs(mix).max() * .8, SR)
e = np.sqrt(np.convolve(mix ** 2, np.ones(1000) / 1000, 'same'))[::1000]; D['mouth'] = [round(float(min(1, x / np.percentile(e, 97))), 2) for x in e]; open(f'{root}/{name}/data.js', 'w').write('window.D=' + json.dumps(D) + ';\n'); print(name, D['dur'], D['cues'])
