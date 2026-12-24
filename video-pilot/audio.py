"""Original score and sound effects, synthesised from scratch (nothing to license).
120 BPM, so scene cuts in scenes.js land on beats. Put a voice recording at
assets/voice.wav and it is mixed on top, with the music ducked underneath."""
import numpy as np, wave, subprocess, os
SR, DUR = 48000, 30; N = SR * DUR
here = os.path.dirname(os.path.abspath(__file__)); rng = np.random.default_rng(7)
dry = np.zeros((N + SR * 4, 2)); wet = np.zeros_like(dry)
T = lambda d: np.arange(int(d * SR)) / SR
def filt(x, lo=0, hi=2e4):
    f = np.fft.rfftfreq(len(x), 1 / SR); g = 1 / (1 + (f / hi) ** 6) * (1 - 1 / (1 + (f / max(lo, 1e-3)) ** 6) if lo else 1)
    return np.fft.irfft(np.fft.rfft(x) * g, len(x))
def add(x, t, vol=1, pan=0, send=.2):
    if t < 0: x = x[int(-t * SR):]; t = 0
    s = np.stack([x * np.sqrt((1 - pan) / 2), x * np.sqrt((1 + pan) / 2)], 1) * vol * 1.41; i = int(t * SR)
    dry[i:i + len(s)] += s[:len(dry) - i]; wet[i:i + len(s)] += s[:len(dry) - i] * send
noise = lambda d: rng.normal(0, 1, int(d * SR))

def boom(t, vol=1):
    x = T(2.2); f = 38 + 75 * np.exp(-x * 16); b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 2.3)
    add(np.tanh(b * 2.2), t, .62 * vol, 0, .15); add(filt(noise(.5), 60, 2600) * np.exp(-T(.5) * 13), t, .55 * vol, 0, .7)
def kick(t, vol=.4):
    x = T(.28); add(np.sin(2 * np.pi * np.cumsum(46 + 90 * np.exp(-x * 40)) / SR) * np.exp(-x * 13), t, vol, 0, .03)
def tick(t, vol=.1, pan=0):
    x = T(.03); add((np.sin(2 * np.pi * 2300 * x) * .5 + filt(noise(.03), 3000)) * np.exp(-x * 210), t, vol, pan, .25)
def glitch(t, d=.25, vol=.16):
    n = int(d / .021)
    for i in range(n):
        x = T(.021); f = rng.choice([220, 440, 990, 1760, 3300]); s = np.sign(np.sin(2 * np.pi * f * x)) if rng.random() < .6 else noise(.021)[:len(x)] * .6
        if rng.random() < .75: add(filt(s, 200, 7000), t + i * .021, vol, rng.uniform(-.8, .8), .2)
def whoosh(t, d=.5, vol=.3):  # peaks at t
    x = np.linspace(0, 1, int(d * 1.5 * SR)); e = np.where(x < .67, (x / .67) ** 3, ((1 - x) / .33) ** 2); add(filt(noise(d * 1.5)[:len(x)], 300, 5200) * e, t - d, vol, 0, .4)
def riser(t, d=1.5, vol=.2):  # ends at t
    x = T(d); e = (x / d) ** 2.5; add((filt(noise(d), 900, 9000) * .5 + np.sin(2 * np.pi * np.cumsum(180 * 2 ** (x / d * 2)) / SR) * .4) * e, t - d, vol, 0, .4)
def paper(t, vol=.22): add(filt(noise(.35), 1500, 9000) * np.abs(np.sin(T(.35) * 38)) * np.exp(-T(.35) * 7), t, vol, .2, .1)
def shutter(t, vol=.3): [add(filt(noise(.04), 1200, 8000) * np.exp(-T(.04) * 120), t + d, vol, 0, .15) for d in (0, .07)]

# Bed: a dark minor drone and a muted pulse. Chords change on section turns.
def chord(t, d, notes, vol):
    x = T(d); s = np.zeros((2, len(x)))
    for n in notes:
        for k, det in enumerate((-.35, .3)):
            f = 440 * 2 ** ((n - 69) / 12) * 2 ** (det / 100 * 9 / 12); s[k] += sum(np.sin(2 * np.pi * f * h * x + h) / h ** 1.6 for h in range(1, 9))
    e = np.minimum(1, x / .25) * np.minimum(1, (d - x) / .25) * (.8 + .2 * np.sin(2 * np.pi * .25 * x))
    for k, p in ((0, -.6), (1, .6)): add(filt(s[k], 0, 1300) * e, t, vol, p, .5)
for t, d, n in [(0, 4, (38, 45)), (4, 2, (38, 45, 50, 53)), (6, 3, (34, 46, 50)), (9, 2, (33, 45)), (11, 4, (38, 45, 53)), (15, 2.5, (34, 46, 53)), (17.5, 3.75, (31, 43, 50, 58)), (21.5, 2.5, (38, 50, 57, 62)), (24, 2.5, (34, 46, 53)), (26.5, 3.5, (38, 45, 50))]:
    chord(t, d, n, .034 if t else .026)
root = lambda t: 38 if t < 6 else 34 if t < 9 else 33 if t < 11 else 38 if t < 15 else 34 if t < 17.5 else 31 if t < 21.5 else 38 if t < 24 else 34
for i in range(8 * 4 - 16, 212):  # sixteenth-note bass pulse, 4 s to 26.5 s
    t = i * .125 + 2
    if t < 4 or t >= 26.5 or 21.12 < t < 21.5 or 9 <= t < 10: continue
    x = T(.16); f = 440 * 2 ** ((root(t) + 12 - 69) / 12); acc = 1 if i % 4 == 0 else .5
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 7)), 0, 700 + 500 * (17.5 <= t < 21.5)) * np.exp(-x * 20) * np.minimum(1, x * 400), t, .13 * acc, .25 * (-1) ** i, .12)
for t in np.arange(4, 26.5, .5):
    if not (9 <= t < 11 or 21 < t < 21.5): kick(t)

# Hits and details, matched to the picture.
for t, v in [(2, .45), (4, 1.25), (6, .4), (11, .75), (13, .5), (15, .8), (17.5, .45), (21.5, 1.2), (26.5, .8), (28.55, .5)]: boom(t, v)
for t in (2, 4, 6, 9, 11, 15, 17.5, 21.5, 24): whoosh(t)
riser(4, 1.6, .24); riser(21.4, 2.2, .3); riser(11, .9, .14)
for t in (2.05, 3.98, 11, 15, 17.5, 24.9, 25.15, 25.4): glitch(t)
for t in (.1, .28, .46, .8, .92, 1.22, 1.44, 1.54, 2.5, 2.7, 3.15, 3.35, 9.2, 9.4, 9.6, 9.8, 9.98, 10.12, 13.15, 13.35, 13.75, 13.95, 14.12, 15.05, 15.22, 15.39, 15.56, 17.65, 17.82, 18, 18.35, 18.9, 19.35, 19.5, 21.75, 21.95, 22.55, 22.72, 22.88, 24.15, 24.3, 24.42, 24.58, 24.85, 25): tick(t, .16, rng.uniform(-.4, .4))
for t in (15.75, 16.2, 2.9): shutter(t)
paper(6.1); paper(6.9, .3); paper(7.45, .25)
for i in range(16): tick(11.8 + .8 * (i / 16) ** 1.6, .1, .2)
for i in range(110): tick(19.3 + 2 * rng.beta(2, 2), .035, rng.uniform(-.7, .8))
for i in range(12): add(filt(noise(.05), 900, 6000) * np.exp(-T(.05) * 60), 9.1 + i * .15, .09, (-1) ** i * .3, .1)

ir = rng.normal(0, 1, (int(SR * 2.4), 2)) * np.exp(-np.arange(int(SR * 2.4)) / SR * 2.6)[:, None]; ir[:, 0] = filt(ir[:, 0], 180, 5000); ir[:, 1] = filt(ir[:, 1], 180, 5000); ir /= np.sqrt((ir ** 2).sum(0))
M = len(wet) + len(ir); mix = dry + .55 * np.fft.irfft(np.fft.rfft(wet, M, 0) * np.fft.rfft(ir, M, 0), M, 0)[:len(dry)]
mix = mix[:N]
v = os.path.join(here, 'assets/voice.wav')
if os.path.exists(v):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-af', 'highpass=f=80,loudnorm=I=-16', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    vo = np.zeros(N); a = np.frombuffer(raw, np.float32)[:N]; vo[:len(a)] = a
    env = np.convolve(np.abs(vo), np.ones(9600) / 9600, 'same'); mix = mix * (1 - .6 * np.minimum(1, env / .03))[:, None] + vo[:, None] * 1.6
mix = np.tanh(mix * 1.3); mix *= np.clip((DUR - np.arange(N) / SR) / .6, 0, 1)[:, None]; mix /= np.abs(mix).max() * 1.05
os.makedirs(os.path.join(here, 'out'), exist_ok=True); tmp = os.path.join(here, 'out/_raw.wav')
with wave.open(tmp, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), os.path.join(here, 'out/audio.wav')], check=True); os.remove(tmp)
