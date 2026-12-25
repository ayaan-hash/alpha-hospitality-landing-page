"""Score for the Matt Damon Short: a sly, swung bass line with finger snaps and paper sounds. 120 BPM."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 4, (38, 50, 53, 57)), (4, 2.75, (34, 46, 53, 58)), (6.75, 4, (31, 43, 50, 58)), (10.75, 3.75, (33, 45, 52, 61)), (14.5, 3.75, (38, 50, 53, 60)), (18.25, 3.5, (36, 48, 55, 63)), (21.75, 3.5, (32, 44, 51, 60)), (25.25, 2.75, (33, 45, 52, 57, 61))]
for t, d, n in SECT: chord(t, d, n, .026)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 2.2 <= t < 2.62 or 8.9 <= t < 9.19 or 14.9 <= t < 15.18 or 20.3 <= t < 20.5 or 23.4 <= t < 23.75 or t >= 26.5
def pluck(t, note, vol=.2):  # upright-style bass
    x = T(.42); f = 440 * 2 ** ((note - 69) / 12); add(filt(sum(np.sin(2 * np.pi * f * h * x) / h ** 1.3 for h in range(1, 7)), 0, 900) * np.exp(-x * 8) * np.minimum(1, x * 300), t, vol, 0, .1)
walk = [(0, 0), (.5, 0), (.84, 7), (1, 10), (1.5, 12), (1.84, 10)]
for bar in range(14):
    for o, n in walk:
        t = bar * 2 + o
        if not quiet(t): pluck(t, root(t) + n)
for i in range(56):
    t = i * .5
    if quiet(t): continue
    if i % 2 == 0: kick(t, .34)
    else: add(filt(noise(.09), 1400, 5200) * np.exp(-T(.09) * 60), t, .11, .15, .5)  # snap on two and four
    for o, v in ((0, .035), (.34, .024)): add(filt(noise(.05), 7000) * np.exp(-T(.05) * 80), t + o, v, -.25, .1)
for t, v in [(0, .8), (.96, .6), (2.62, .8), (5.29, .8), (9.19, 1.2), (15.18, 1.2), (16.45, .7), (18.79, .9), (20.97, .6), (23.75, 1.2), (24.1, .7), (25.96, .9)]: boom(t, v)
for t in (4, 10.75, 18.25): whoosh(t + .15, .4, .3); paper(t, .3)
for t in (6.75, 14.5, 15.86, 20.5, 21.75, 25.25): paper(t, .22)
for t in (1.75, 24.1): paper(t, .2)
shutter(.96); shutter(15.86, .2)
for t, d in [(9.19, 1.2), (15.18, .6), (23.75, .8)]: riser(t, d, .2)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .11, rng.uniform(-.4, .4))
for i in range(30): tick(4.1 + i * .035, .08, (i % 5 - 2) * .2)  # tickets landing
for i in range(24): tick(15.95 + i * .035, .08, (i % 6 - 2.5) * .15)  # days crossed out
dry *= .31; wet *= .31  # keeps the voice at least 9 dB above the music
master(here, 28)
