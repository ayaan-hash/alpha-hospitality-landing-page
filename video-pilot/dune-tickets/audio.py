"""Score for the Dune tickets Short. 120 BPM."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3.5, (38, 45, 50, 53)), (3.5, 2.25, (34, 46)), (5.75, 2, (38, 50, 57, 62)), (7.75, 2.75, (31, 43, 50)), (10.5, 3.5, (34, 46, 53, 58)), (14, 2.5, (33, 45)), (16.5, 3.25, (36, 48, 55)), (19.75, 3.75, (38, 45, 50)), (23.5, 3.25, (34, 46, 53)), (26.75, 4.5, (31, 43, 50)), (31.25, 2.75, (36, 48, 55, 60)), (34, 4.25, (38, 50, 57, 62)), (38.25, 4.25, (34, 46, 50, 53)), (42.5, 2.5, (38, 45, 50, 53))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 3.5 <= t < 4.5 or 14 <= t < 15.5 or 21.75 <= t < 22 or 31.25 <= t < 32 or 38.25 <= t < 42.5
for i in range(8 * 45):
    t = i * .125
    if quiet(t) or t > 44: continue
    x = T(.16); f = 440 * 2 ** ((root(t) + 12 - 69) / 12); hot = 10.5 <= t < 14 or 32 <= t < 38.25
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 7)), 0, 700 + 500 * hot) * np.exp(-x * 20) * np.minimum(1, x * 400), t, .13 * (1 if i % 4 == 0 else .5), .25 * (-1) ** i, .12)
for t in np.arange(0, 44, .5):
    if not quiet(t): kick(t)
    if t > 7.5 and not quiet(t + .25): add(filt(noise(.05), 6000) * np.exp(-T(.05) * 90), t + .25, .05, .2, .1)
for t, v in [(0, .9), (.72, 1.1), (1.25, .6), (4.58, 1), (6.4, 1.2), (9.34, .9), (11.07, 1.2), (15.6, 1), (22.03, 1.2), (24.75, .8), (30.21, 1.2), (32.1, 1.3), (34.61, .8), (35.93, 1.2), (40.3, .6), (43.45, 1.1)]: boom(t, v)
for t in [3.5, 5.75, 7.75, 10.5, 14, 16.5, 18.17, 19.75, 23.5, 26.75, 31.25, 34, 38.25, 42.5]: whoosh(t)
riser(6.35, .9, .2); riser(11.0, 1, .22); riser(21.95, 1.2, .26); riser(32.05, 1, .26); riser(43.4, .8, .2)
for t in (.72, 3.5, 7.75, 11.07, 19.75, 22.03, 30.21, 34): glitch(t, vol=.12)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .12, rng.uniform(-.4, .4))
for i in range(41): tick(11.05 + i / 41 * .9, .1, (i % 3 - 1) * .5)
for i in range(24): tick(21.45 + i / 24 * 1.15, .1, (i % 3 - 1) * .5)
for i in range(16): tick(24.7 + i / 16, .1, .2)
for i in range(20): tick(27.2 + i * .12, .08, -.3)
for t in (1.25, 15.6, 30.21): shutter(t, .3)
paper(23.6); paper(42.6)
master(here, 45)
