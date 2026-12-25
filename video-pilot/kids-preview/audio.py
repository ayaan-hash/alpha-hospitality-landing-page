"""python3 kids-preview/audio.py: an original tune, played by synthesised instruments, mixed under the sung voice."""
import os, sys; here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
import numpy as np, synth as s; from synth import T, add, filt, noise, kick
hz = lambda n: 440 * 2 ** ((n - 69) / 12); B = .5
def mallet(t, n, v=.12, p=0): x = T(.7); add((np.sin(2 * np.pi * hz(n) * x) + .35 * np.sin(2 * np.pi * hz(n) * 3.9 * x) * np.exp(-x * 22)) * np.exp(-x * 6.5) * np.minimum(1, x / .003), t, v, p, .3)
def uke(t, ns, v=.06, up=False):
    for k, n in enumerate(ns[::-1] if up else ns):
        x = T(.55); f = hz(n); add(sum(np.sin(2 * np.pi * f * h * x) / h ** 1.35 * np.exp(-x * (5 + h * 1.6)) for h in range(1, 8)) * np.minimum(1, x / .002), t + k * .011, v, .35, .2)
def bass(t, n, v=.24): x = T(.42); add((np.sin(2 * np.pi * hz(n) * x) + .3 * np.sin(4 * np.pi * hz(n) * x)) * np.exp(-x * 5) * np.minimum(1, x / .005), t, v, 0, .02)
def clap(t, v=.13): add(filt(noise(.16), 900, 6000) * np.exp(-T(.16) * 30), t, v, -.15, .35)
def shake(t, v=.03): add(filt(noise(.05), 5000, 15000) * np.exp(-T(.05) * 60), t, v, -.4, .1)
def splash(t, v): x = T(.9); add(filt(noise(.9), 350, 6500) * np.exp(-x * 6) * np.minimum(1, x / .012), t, v, 0, .4); [blip(t + .05 + k * .06, 500 + 170 * k, v * .55) for k in range(4)]
def blip(t, f, v=.12): x = T(.11); add(np.sin(2 * np.pi * np.cumsum(f * (1 + x * 7)) / s.SR) * np.exp(-x * 28), t, v, .1, .25)
def slide(t): x = T(.45); add(np.sin(2 * np.pi * np.cumsum(420 + 900 * np.sin(np.pi * np.minimum(1, x / .45)) ** 1) / s.SR) * .5 * np.sin(np.pi * x / .45), t, .1, 0, .3)
C, F, G, A = (60, 64, 67, 72), (60, 65, 69, 72), (59, 62, 67, 71), (60, 64, 69, 72); root = {C: 48, F: 41, G: 43, A: 45}
bars = [C] + [C, C, F, C] * 0
seq = [(0, C)] + [x for i in range(5) for x in ((2 + 4 * i, C if i % 2 == 0 else F), (4 + 4 * i, [F, C, F, C, G][i]))] + [(22, C), (24, F), (26, F), (28, G), (29, C), (30, C)]
for i, (t, c) in enumerate(seq):
    end = seq[i + 1][0] if i + 1 < len(seq) else 31; n = round((end - t) / B)
    for b in range(n):
        q = t + b * B
        if q >= 30: continue
        bass(q, root[c] + (7 if b % 2 else 0) if n > 1 else root[c]); uke(q + B / 2, c, .05, True); uke(q, c, .035); shake(q); shake(q + .25, .045)
        kick(q, .3) if b % 2 == 0 else clap(q)
        if t >= 22 or t == 0: mallet(q, c[b % 4] + 12, .08, -.4); mallet(q + .25, c[(b + 2) % 4] + 12, .06, .4)
for i in range(5):
    L = 2 + 4 * i; mallet(L, 79 + [0, 2, 4, 5, 7][i], .13); mallet(L + .06, 84 + [0, 2, 4, 5, 7][i], .1); slide(L + 1.5); splash(L + 2, .34); splash(L + 2.5, .17); splash(L + 3, .17)
    for k in range(i + 1): mallet(L + 3.4 + k * .09, 72 + [0, 2, 4, 7, 9][k] + 12, .08, .3)
for k in range(4): splash(22 + k * .5, .17)
for k in range(5): mallet(26 + k * .4, 84 + [0, 2, 4, 5, 7][k], .1)
splash(29, .3); [mallet(30 + k * .07, 72 + n, .1) for k, n in enumerate((0, 4, 7, 12, 16))]; uke(30, C, .09); bass(30, 48)
s.master(here, 31)
