"""Score for the Christopher Nolan Short: low brass-like pulse, war drum and a ticking clock. 120 BPM grid, D minor."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 4.5, (38, 50, 57)), (4.5, 3.75, (34, 46, 53, 62)), (8.25, 2, (41, 53, 60)), (10.25, 4.5, (36, 48, 55, 64)), (14.75, 3.5, (31, 43, 50, 58)), (18.25, 3.75, (34, 46, 53, 62)), (22, 3.75, (38, 50, 57, 65)), (25.75, 3.25, (33, 45, 52, 61))]
for t, d, n in SECT: chord(t, d, n, .036)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.2 <= t < 1.34 or 6.5 <= t < 6.76 or 13 <= t < 13.14 or 16.9 <= t < 17.18 or 19.3 <= t < 19.57 or 24.3 <= t < 24.55 or t >= 27.75
for i in range(0, 4 * 29):  # pulsing low strings, three against four
    t = i * .25
    if quiet(t): continue
    x = T(.24); f = 440 * 2 ** ((root(t) + 12 + (7 if i % 3 == 2 else 0) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 900) * np.exp(-x * 11) * np.minimum(1, x * 200), t, .15 if i % 3 == 0 else .09, .3 * (-1) ** i, .25)
for t in np.arange(0, 27.7, 1):  # war drum
    if not quiet(t): kick(t, .5)
    if t >= 4 and not quiet(t + .75): kick(t + .75, .25)
for t in np.arange(0, 28.5, .5): tick(t, .1, .35 * (-1) ** int(t * 2))  # clock
for t, v in [(0, .8), (1.34, .8), (2.55, .9), (4.5, .5), (5.51, .6), (6.76, 1.2), (8.25, .5), (9, .7), (10.25, .5), (13.1, 1), (14.75, .5), (17.18, .9), (18.25, .5), (19.57, 1.2), (22, .5), (23.24, .6), (24.55, 1.3), (25.75, .6), (27.42, 1)]: boom(t, v)
for t in [4.5, 5.51, 8.25, 10.25, 14.75, 18.25, 22, 25.75]: whoosh(t)
for t, d in [(6.76, 1.1), (13.1, 1.2), (19.57, 1.2), (24.55, 1.2)]: riser(t, d, .22)
for t in (1.34, 6.76, 13.1, 19.57, 24.55): glitch(t, .2, .12)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?)[,\]]", src[src.index('const scenes'):src.index('const enter')]): tick(float(m[1]), .11, rng.uniform(-.4, .4))
paper(13.7)  # ticket tears
for i in range(5): paper(20.89 + i * .06, .1)
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, 29)
