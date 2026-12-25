"""Score for the Rock Short: a heavy half-time stomp and brass-like stabs. 120 BPM; hits land on the spoken words."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3.25, (28, 40, 47)), (3.25, 2.75, (27, 39, 46)), (6, 2.75, (28, 40, 47, 55)), (8.75, 4.1, (33, 45, 52, 60)), (12.85, 3.15, (35, 47, 54, 63)), (16, 3.25, (28, 40, 52, 56)), (19.25, 3.23, (33, 45, 52)), (22.48, 1.77, (35, 47, 54, 59)), (24.25, 2.25, (36, 48, 55, 60)), (26.5, 3, (28, 40, 47, 52, 56))]
for t, d, n in SECT: chord(t, d, n, .03)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 3.5 <= t < 3.76 or 13.4 <= t < 13.77 or 19.25 <= t < 20.5 or t >= 28.75
def stab(t, n, vol=.12):  # short detuned saw chord
    x = T(.42)
    for k, m in enumerate((0, 7, 12)):
        f = 440 * 2 ** ((n + 12 + m - 69) / 12); s = sum(np.sin(2 * np.pi * f * (1 + (h % 3 - 1) * .002) * h * x) / h for h in range(1, 10)); add(filt(s, 90, 1900) * np.exp(-x * 7) * np.minimum(1, x * 200), t, vol, (k - 1) * .5, .35)
for b in range(59):  # stomp, stomp, clap
    t = b * .5
    if quiet(t): continue
    if b % 4 in (0, 1): kick(t, .5); add(filt(noise(.2), 60, 700) * np.exp(-T(.2) * 22), t, .22, 0, .3)
    if b % 4 == 2: add(filt(noise(.2), 800, 6000) * np.exp(-T(.2) * 24), t, .12, 0, .6)
    if b % 4 == 1: kick(t + .25, .3)
    for q in (.125, .25, .375): add(filt(noise(.04), 7000) * np.exp(-T(.04) * 100), t + q, .025, .3 * (-1) ** b, .1)
    x = T(.4); f = 440 * 2 ** ((root(t) + 12 - 69) / 12); add(np.tanh(2 * np.sin(2 * np.pi * f * x)) * np.exp(-x * 6) * np.minimum(1, x * 300), t, .11 if b % 4 != 3 else .06, 0, .1)
for t in (3.76, 7.9, 9.0, 13.77, 17.18, 22.48, 22.86, 25.41, 26.56, 26.94): stab(t, root(t))
for t, v in [(0, .9), (3.76, 1.2), (7.9, 1.2), (8.92, .6), (13.77, 1.3), (17.18, .8), (22.48, 1.2), (25.41, .8), (26.5, .9), (28.31, .7)]: boom(t, v)
for t in [1.5, 3.25, 6, 8.75, 10.25, 12.85, 16, 19.25, 20.65, 24.25, 26.5]: whoosh(t)
for t, d in [(3.76, .8), (7.9, 1), (13.77, 1.4), (22.48, 1.2), (26.5, 1)]: riser(t, d, .2)
for i in range(7): paper(1.5 + i * .13, .2); paper(19.25 + i * .06, .13)  # seven bills, dealt twice
for t in (7.39, 8.75, 10.25): shutter(t, .25)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .11, rng.uniform(-.4, .4))
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, 29.5)
