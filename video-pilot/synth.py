"""Shared instruments and mastering. Everything is synthesised, so there is nothing to license."""
import numpy as np, wave, subprocess, os
SR = 48000; rng = np.random.default_rng(7)
dry = np.zeros((SR * 70, 2)); wet = np.zeros_like(dry)  # room for a 60 s Short plus tails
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

def chord(t, d, notes, vol):
    x = T(d); s = np.zeros((2, len(x)))
    for n in notes:
        for k, det in enumerate((-.35, .3)):
            f = 440 * 2 ** ((n - 69) / 12) * 2 ** (det / 100 * 9 / 12); s[k] += sum(np.sin(2 * np.pi * f * h * x + h) / h ** 1.6 for h in range(1, 9))
    e = np.minimum(1, x / .25) * np.minimum(1, (d - x) / .25) * (.8 + .2 * np.sin(2 * np.pi * .25 * x))
    for k, p in ((0, -.6), (1, .6)): add(filt(s[k], 0, 1300) * e, t, vol, p, .5)

def master(here, DUR):
    global dry, wet
    N = int(SR * DUR); dry, wet = dry[:N + SR * 4], wet[:N + SR * 4]
    ir = rng.normal(0, 1, (int(SR * 2.4), 2)) * np.exp(-np.arange(int(SR * 2.4)) / SR * 2.6)[:, None]; ir[:, 0] = filt(ir[:, 0], 180, 5000); ir[:, 1] = filt(ir[:, 1], 180, 5000); ir /= np.sqrt((ir ** 2).sum(0))
    M = len(wet) + len(ir); mix = dry + .55 * np.fft.irfft(np.fft.rfft(wet, M, 0) * np.fft.rfft(ir, M, 0), M, 0)[:len(dry)]
    mix = mix[:N]
    mix = np.tanh(mix * 1.3)  # glue the music only; the voice stays clean
    v = os.path.join(here, 'assets/voice.wav')
    if os.path.exists(v):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-af', 'highpass=f=80,loudnorm=I=-16', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
        vo = np.zeros(N); a = np.frombuffer(raw, np.float32)[:N]; vo[:len(a)] = a
        env = np.convolve(np.abs(vo), np.ones(9600) / 9600, 'same'); mix = mix * (1 - .72 * np.minimum(1, env / .03))[:, None] + vo[:, None] * 1.1
    mix *= np.clip((DUR - np.arange(N) / SR) / .6, 0, 1)[:, None]; mix /= np.abs(mix).max() * 1.05
    os.makedirs(os.path.join(here, 'out'), exist_ok=True); tmp = os.path.join(here, 'out/_raw.wav')
    with wave.open(tmp, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), os.path.join(here, 'out/audio.wav')], check=True); os.remove(tmp)
