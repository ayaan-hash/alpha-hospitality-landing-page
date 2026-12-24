"""Score for the Doomsday Short. 120 BPM, so cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3, (38, 45, 50)), (3, 2, (34, 46)), (5, 4, (38, 45)), (9, 3.5, (31, 43, 50)), (12.5, 2.5, (34, 46, 53, 58)), (15, 1.75, (33, 45)), (16.75, 1.75, (38, 45, 50, 53)), (18.5, 4.5, (34, 46, 53)), (23, 3, (31, 43)), (26, 1, (31, 43, 50, 55)), (27, 3.5, (36, 48, 55)), (30.5, 4, (38, 50, 57, 62)), (34.5, 4.5, (34, 46, 50, 53))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 3 <= t < 5 or 15 <= t < 16.75 or t >= 36.25 or 12.25 <= t < 12.5 or 25.5 <= t < 26
for i in range(8 * 39):
    t = i * .125
    if quiet(t): continue
    x = T(.16); f = 440 * 2 ** ((root(t) + 12 - 69) / 12); hot = 9 <= t < 12.5 or t >= 30.5
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 7)), 0, 700 + 500 * hot) * np.exp(-x * 20) * np.minimum(1, x * 400), t, .13 * (1 if i % 4 == 0 else .5), .25 * (-1) ** i, .12)
for t in np.arange(0, 36, .5):
    if not quiet(t): kick(t)
for t in np.arange(9.25, 36, .5):  # light off-beat hat for drive
    if not quiet(t): add(filt(noise(.05), 6000) * np.exp(-T(.05) * 90), t, .05, .2, .1)
for t, v in [(0, .5), (.75, 1.2), (3, .5), (5, .5), (9, .5), (12.5, 1.1), (15, .5), (16, .8), (16.75, 1.3), (18.5, .6), (23, .5), (26, 1.2), (27, .5), (27.7, .8), (30.5, .8), (32.7, .5), (34.5, .6), (36.9, .7)]: boom(t, v)
cuts = [3, 5, 9, 12.5, 15, 18.5, 23, 27, 30.5, 34.5]
for t in cuts: whoosh(t)
riser(12.4, 2.4, .28); riser(16.7, 1.5, .26); riser(25.95, 1.4, .26); riser(30.5, 1, .15)
for t in (3, 9, 12.5, 16.72, 18.5, 26, 30.5): glitch(t)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .13, rng.uniform(-.4, .4))
for i in range(26): tick(1.5 * (i / 26) ** 1.5, .07, .2)
for i in range(27): tick(9.05 + i / 27 * 2, .16, (i % 3 - 1) * .5)
for k in range(4): shutter(5.55 + k * .85, .22); shutter(18.8 + k * .9, .22)
master(here, 39)
