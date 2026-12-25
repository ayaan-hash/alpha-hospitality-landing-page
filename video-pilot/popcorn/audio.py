"""Score for the popcorn Short. 120 BPM, so cuts in scenes.js land on beats. Bouncy major-key bass, with popping corn as percussion."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3, (31, 43, 50, 59)), (3, 3.25, (28, 40, 47, 55)), (6.25, 4.25, (36, 48, 55, 64)), (10.5, 5, (31, 43, 50, 59)), (15.5, 3.25, (33, 45, 52, 60)), (18.75, 4.25, (36, 48, 55, 64)), (23, 2.5, (28, 40, 47)), (25.5, 3.5, (31, 43, 50, 59))]
for t, d, n in SECT: chord(t, d, n, .032)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.2 <= t < 1.44 or 3.9 <= t < 4.14 or 9.2 <= t < 9.45 or 13 <= t < 13.2 or 17.2 <= t < 17.42 or 20.45 <= t < 20.68 or 23 <= t < 25.5 or 26.88 <= t < 27.08 or t >= 28.25
def pop(t, vol=.12, pan=0):  # one kernel popping
    x = T(.05); f = rng.uniform(500, 1100); add((np.sin(2 * np.pi * np.cumsum(f * (1 + 1.5 * np.exp(-x * 130))) / SR) * .8 + filt(noise(.05), 1500, 9000) * .5) * np.exp(-x * 95), t, vol, pan, .2)
def pops(t, d, n, vol=.09):
    for u in np.sort(rng.random(n)) ** 1.4 * d: pop(t + u, vol * rng.uniform(.5, 1), rng.uniform(-.7, .7))
for i in range(int(8 * 28.25)):  # bouncing bass: root, octave, fifth
    t = i * .125
    if quiet(t) or i % 8 in (1, 4, 7): continue
    x = T(.17); f = 440 * 2 ** ((root(t) + {0: 0, 2: 12, 3: 0, 5: 7, 6: 12}[i % 8] - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 7)), 0, 1000) * np.exp(-x * 17) * np.minimum(1, x * 400), t, .13, .2 * (-1) ** i, .1)
for t in np.arange(0, 28.25, .5):
    if not quiet(t): kick(t)
for t in np.arange(.25, 28.25, .5):
    if not quiet(t): add(filt(noise(.05), 6000) * np.exp(-T(.05) * 90), t, .05, .2, .1); pop(t + .125, .06, rng.uniform(-.5, .5))
for t in np.arange(.5, 28.25, 1):
    if not quiet(t): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, .07, 0, .5)
for t, v in [(0, .7), (1.44, 1.2), (4.14, 1.2), (6.95, .8), (9.45, .9), (13.2, 1.2), (16.4, .5), (17.42, 1.2), (20.68, 1.3), (21.0, .5), (27.08, 1.3), (27.85, .5)]: boom(t, v)
for t in [3, 10.5, 18.75, 25.5]: whoosh(t, .5, .36); pops(t - .3, .6, 26)
for t in [6.25, 8.25, 15.5, 23]: whoosh(t)
for t, d in [(1.44, 1.0), (4.14, .8), (13.2, 1.5), (17.42, .9), (20.68, 1.2), (27.08, 1.1)]: riser(t, d, .22)
for t in (1.44, 4.14, 9.45, 13.2, 17.45, 20.68, 27.08): glitch(t)
for t, d, n in [(0, 1.2, 9), (1.44, .7, 24), (4.95, .9, 30), (13.2, .6, 20), (15.6, .6, 14), (17.3, .7, 26), (27.08, .8, 30)]: pops(t, d, n)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .12, rng.uniform(-.4, .4))
for i in range(4): tick(10.63 + i * .16, .18, (i - 1.5) * .3)
for i in range(26): tick(11.6 + 1.6 * i / 26, .08, .2)       # the total running up
for i in range(20): pop(20.68 + i * .03, .07, (i % 5 - 2) * .3)  # buckets landing
dry *= .34; wet *= .34  # keeps the voice at least 9 dB above the music
if __name__ == '__main__': master(here, 29)
