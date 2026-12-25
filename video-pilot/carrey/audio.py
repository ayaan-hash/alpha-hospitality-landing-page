"""Score for the Jim Carrey check Short: playful plucked bass and paper sounds, 120 BPM."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 1.7, (36, 48, 52, 55)), (1.7, 3.05, (41, 53, 57, 60)), (4.75, 3, (33, 45, 52, 60)), (7.75, 3.05, (38, 50, 53, 57)), (10.8, 1.7, (43, 55, 59, 62)), (12.5, 2, (33, 45, 48, 51)), (14.5, 3.75, (36, 48, 52, 55)), (18.25, 3.28, (41, 53, 57, 60)), (21.53, 1.72, (36, 48, 55, 64)), (23.25, 2.2, (38, 50, 53, 57)), (25.45, 1.55, (43, 55, 59, 65)), (27, 3.5, (36, 48, 52, 55, 60))]
for t, d, n in SECT: chord(t, d, n, .026)
sect = lambda t: [n for s, d, n in SECT if s <= t + 1e-6][-1]
quiet = lambda t: 12.5 <= t < 14.5 or 21.2 <= t < 21.5 or 25.1 <= t < 25.45 or t >= 29.6
def pluck(f, t, vol, pan=0, d=.3, dec=14): x = T(d); add(sum(np.sin(2 * np.pi * f * h * x) / h ** 1.5 * np.exp(-x * dec * h ** .6) for h in range(1, 6)), t, vol, pan, .3)
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
for i in range(4 * 30):  # bouncy bass on beats, chord plucks on the off-beats
    t = i * .25
    if quiet(t): continue
    n = sect(t)
    if i % 2 == 0: pluck(hz(n[0] + (7 if i % 8 == 6 else 0)), t, .3, 0, .35, 9)
    else:
        for k, m in enumerate(n[1:4]): pluck(hz(m + 12), t, .07, (k - 1) * .4)
for t in np.arange(0, 29.5, 1):
    if not quiet(t): kick(t, .34)
for t in np.arange(.5, 29.5, 1):  # finger snap
    if not quiet(t): add(filt(noise(.09), 1400, 5200) * np.exp(-T(.09) * 45), t, .08, .15, .5)
for t in (1.7, 4.75, 7.75, 12.5, 14.5, 18.25, 23.25, 27): paper(t, .4); paper(t + .1, .28); whoosh(t, .3, .16)  # page tears
for t in (6.45, 10.8, 20.3): whoosh(t, .3, .2)
for t, v in [(0, .5), (3.44, .8), (9.75, .7), (13.18, .6), (14.8, .7), (21.53, 1.1), (25.45, 1.1), (27, .4)]: boom(t, v)
for i in range(16): add(filt(noise(.05), 2500, 7000) * np.hanning(int(.05 * SR)), 1.75 + i * .1, .1, .2 * (-1) ** i, .1)  # pen scratches
for i in range(10): add(filt(noise(.05), 2500, 7000) * np.hanning(int(.05 * SR)), 5.1 + i * .095, .1, .2 * (-1) ** i, .1)
for i in range(9): paper(12.6 + i * .17, .1 + .02 * i)   # check crumbling
for t in (15.65, 16.45, 17.15): shutter(t, .22)
for t in (3.44, 21.53): [pluck(hz(n), t + .05 * k, .11, (k - 1.5) * .3, .9, 4) for k, n in enumerate((84, 88, 91, 96))]  # till bell
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()
for m in re.finditer(r"\['[^']*', (\d+(?:\.\d+)?|\.\d+)[,\]]", src[src.index('const scenes'):src.index('const torn')]): tick(float(m[1]), .1, rng.uniform(-.4, .4))
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, 30.5)
