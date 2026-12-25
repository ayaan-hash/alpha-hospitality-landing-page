"""python3 kids/music.py NAME: original backing music and sound effects, timed from NAME/data.js, mixed under the voices."""
import json, os, sys; root = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(root))
import numpy as np, synth as s; from synth import T, add, filt, noise, kick
name = sys.argv[1]; here = f'{root}/{name}'; D = json.loads(open(f'{here}/data.js').read()[9:].rstrip().rstrip(';')); B = 60 / D['bpm']; K = D['key']; dur = D['dur']; soft = D['soft']
hz = lambda n: 440 * 2 ** ((n - 69) / 12); sin = lambda f, x: np.sin(2 * np.pi * f * x); sweep = lambda f: np.sin(2 * np.pi * np.cumsum(f) / s.SR)
def mallet(t, n, v=.12, p=0): x = T(.8); add((sin(hz(n), x) + .35 * sin(hz(n) * 3.9, x) * np.exp(-x * 22)) * np.exp(-x * (3 if soft else 6.5)) * np.minimum(1, x / .003), t, v, p, .3)
def uke(t, ns, v=.05, up=False):
    for k, n in enumerate(ns[::-1] if up else ns): x = T(.55); f = hz(n); add(sum(sin(f * h, x) / h ** 1.35 * np.exp(-x * (5 + h * 1.6)) for h in range(1, 8)) * np.minimum(1, x / .002), t + k * .011, v, .35, .2)
def pad(t, ns, d, v=.03):
    for n in ns: x = T(d); add((sin(hz(n), x) + .4 * sin(hz(n) * 2.003, x)) * np.minimum(1, x / .3) * np.minimum(1, (d - x) / .4), t, v, 0, .4)
def bass(t, n, v=.24): x = T(.42); add((sin(hz(n), x) + .3 * sin(2 * hz(n), x)) * np.exp(-x * 5) * np.minimum(1, x / .005), t, v, 0, .02)
def nz(t, d, lo, hi, k, v, p=0, send=.3, a=.005): x = T(d); add(filt(noise(d), lo, hi) * np.exp(-x * k) * np.minimum(1, x / a), t, v, p, send)
def tone(t, f0, f1, d, v, k=0, send=.25, sh=1): x = T(d); u = (x / d) ** sh; add(sweep(f0 + (f1 - f0) * u) * np.exp(-x * k) * np.minimum(1, x / .004) * np.minimum(1, (d - x) / .02), t, v, .05, send)
def bub(t, f, v): x = T(.11); add(sweep(f * (1 + x * 7)) * np.exp(-x * 28), t, v, .1, .25)
def fx(t, n):
    if n == 'pop': tone(t, 300, 1100, .09, .3, 12); nz(t, .05, 900, 6000, 60, .2)
    elif n == 'boing': x = T(.6); add(sweep(230 * (1 + .9 * x) * (1 + .22 * np.sin(2 * np.pi * 11 * x) * np.exp(-x * 4))) * np.exp(-x * 5), t, .22, 0, .25)
    elif n == 'slide': tone(t, 380, 1250, .5, .1)
    elif n == 'whoosh': nz(t, .5, 300, 3500, 3, .25, a=.25)
    elif n == 'rustle': [nz(t + k * .11, .1, 1500, 8000, 22, .16, .2 * (-1) ** k) for k in range(4)]
    elif n == 'wobble': [tone(t + k * .16, 420 + 60 * (k % 2), 330, .13, .14, 9) for k in range(4)]
    elif n == 'bonk': tone(t, 420, 160, .16, .34, 12); nz(t, .04, 400, 2500, 70, .2)
    elif n == 'knock': [(tone(t + k * .2, 260, 170, .09, .34, 25), nz(t + k * .2, .04, 300, 2500, 80, .2)) for k in range(3)]
    elif n == 'crack': [nz(t + k * .07, .06, 1200, 9000, 60, .3 - .05 * k) for k in range(3)]
    elif n == 'thud': tone(t, 150, 45, .4, .5, 8); nz(t, .15, 60, 500, 20, .3)
    elif n == 'creak': x = T(.4); add(filt(np.sign(sweep(70 + 90 * x)) * .5, 500, 2200) * np.minimum(1, x / .05) * np.minimum(1, (.4 - x) / .1), t, .12, -.2, .2)
    elif n == 'squeak': tone(t, 900, 1500, .1, .13); tone(t + .13, 1000, 1700, .1, .13)
    elif n in ('splat', 'squelch'): nz(t, .3, 120, 1600, 14, .42); tone(t, 260, 90, .18, .25, 10)
    elif n == 'rain': nz(t, 1.6, 1800, 9000, .5, .1, a=.15); [bub(t + .1 * k + .03 * (k % 3), 700 + 90 * (k * 7 % 9), .07) for k in range(14)]
    elif n == 'chime': [mallet(t + k * .07, 84 + K + q, .1, .2 * (-1) ** k) for k, q in enumerate((0, 4, 7, 12))]
    elif n == 'plip': bub(t, 800, .35); bub(t + .12, 1200, .16)
    elif n in ('splashm', 'splashl'): L = n == 'splashl'; nz(t, 1.8 if L else .9, 200 if L else 350, 6500, 2.4 if L else 6, .5 if L else .34, a=.012); [bub(t + .05 + k * .06, 500 + 150 * (k % 6), .15) for k in range(14 if L else 5)]
    elif n == 'freeze': [mallet(t + k * .02, 96 + K - k, .07) for k in range(5)]; tone(t, 1600, 500, .22, .12, 6)
    elif n == 'sneeze': nz(t + .35, .35, 700, 7000, 9, .3)
    elif n == 'crunch': [nz(t + k * .19, .1, 700, 6500, 32, .34) for k in range(3)]
    elif n == 'hic': tone(t, 520, 1150, .09, .3); tone(t + .1, 700, 420, .06, .14)
    elif n == 'snore': [nz(t + k * 1.0, .7, 90, 520, 1.5, .2, a=.3) for k in range(1)]; tone(t + .75, 900, 1300, .35, .05)
    elif n == 'bubbles': [bub(t + k * .08, 450 + 120 * (k * 5 % 7), .15) for k in range(12)]
    else: raise SystemExit('no sound ' + n)
CH = dict(C=(60, 64, 67, 72), F=(60, 65, 69, 72), G=(59, 62, 67, 71), Am=(60, 64, 69, 72)); ROOT = dict(C=48, F=41, G=43, Am=45)
sings = D['sings']; inside = lambda t, L: any(a - .02 <= t < b - .02 for a, b in L)
stops = []; on = None
for t, q in D['quiet']:
    if q: on = t
    else: stops.append([on, t])
segs = []; g = 0.; end = dur
while g < end:  # the grid follows each sung part, so the band is always on the singers' beat
    nxt = next(([a, c, L] for a, c, L in sings if a >= g - .001), None)
    if nxt and nxt[0] - g < .001: L = np.ceil(nxt[2] / B / 2 - .3) * 2 * B; segs.append((g, g + L, nxt[1], True)); g += L; continue
    stop = nxt[0] if nxt else end; n = max(1, int(round((stop - g) / B))); n = n if nxt else int(np.ceil((stop - g) / B)); segs.append((g, g + n * B if not nxt else stop, D['prog'], False)); g = stop
for a, b, prog, vocal in segs:
    n = max(1, int(round((b - a) / B)))
    for i in range(n):
        q = a + i * B
        if q > dur - .3 or inside(q, stops): continue
        c = prog[min(i // 4, len(prog) - 1) if vocal and len(prog) * 4 >= n else (i // 4) % len(prog)]; ns = [x + K for x in CH[c]]; r = ROOT[c] + K
        if vocal and len(prog) > 1: ns = [x + K for x in CH[prog[min(len(prog) - 1, int(i * len(prog) / n))]]]; r = ROOT[prog[min(len(prog) - 1, int(i * len(prog) / n))]] + K
        if soft:
            if i % 2 == 0: bass(q, r, .12); pad(q, ns[:3], 2 * B, .022)
            mallet(q, ns[(i * 2) % 4] + 12, .05, -.3); mallet(q + B / 2, ns[(i * 2 + 1) % 4] + 12, .035, .3); continue
        if inside(q, D['waits']): nz(q, .04, 2500, 7000, 90, .12); nz(q + B / 2, .03, 1800, 5000, 90, .07); mallet(q, ns[0] - 12 + (7 if i % 2 else 0), .09); continue
        bass(q, r + (7 if i % 2 else 0)); uke(q + B / 2, ns, .05, True); uke(q, ns, .03); nz(q + B / 2, .05, 5000, 15000, 60, .04, -.4, .1)
        kick(q, .3) if i % 2 == 0 else nz(q, .16, 900, 6000, 30, .12, -.15, .35)
        mallet(q, ns[i % 4] + 12, .045, -.4); mallet(q + B / 2, ns[(i + 2) % 4] + 12, .035, .4)
for t, n in D['sfx']: fx(t, n)
for a, b in D['waits']: fx(b, 'chime') if soft else None
s.master(here, dur); print(name, 'mixed')
