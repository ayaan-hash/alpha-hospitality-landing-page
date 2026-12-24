"""Score for the GTA 6 Short. 120 BPM, so cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 4, (33, 45, 52)), (4, 3.75, (29, 41, 48, 57)), (7.75, 4.5, (36, 48, 55, 60)), (12.25, 4, (31, 43, 50, 58)), (16.25, 4.25, (33, 45, 52, 60)), (20.5, 1.5, (28, 40)), (22, 3, (29, 41, 48)), (25, 5, (36, 48, 52, 55)), (30, 3.25, (31, 43, 50, 59)), (33.25, 4, (33, 45, 52, 60)), (37.25, 2.15, (29, 41, 48)), (39.4, 2.1, (33, 45, 52, 57, 61))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.45 <= t < 1.7 or 6.4 <= t < 6.61 or 18 <= t < 18.45 or 20.25 <= t < 22 or 26.2 <= t < 26.45 or 37.25 <= t < 39.4 or t >= 40.75
for i in range(8 * 41):  # off-beat synth bass
    t = i * .125
    if quiet(t): continue
    x = T(.16); f = 440 * 2 ** ((root(t) + 12 * (1 + (i % 8 in (3, 6))) - 69) / 12); hot = 4 <= t < 12.25 or 26.4 <= t < 37
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 7)), 0, 700 + 500 * hot) * np.exp(-x * 20) * np.minimum(1, x * 400), t, .13 * (1 if i % 4 == 0 else .5), .25 * (-1) ** i, .12)
for t in np.arange(0, 40.5, .5):
    if not quiet(t): kick(t)
for t in np.arange(4.25, 40.5, .5):  # off-beat hat for drive
    if not quiet(t): add(filt(noise(.05), 6000) * np.exp(-T(.05) * 90), t, .05, .2, .1)
for t in np.arange(4.5, 37, 1):  # clap on two and four
    if not quiet(t): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, .07, 0, .5)
for t, v in [(0, .6), (1.7, 1.2), (4, .5), (6.61, 1.2), (7.75, .5), (9.07, 1.1), (12.25, .5), (14.9, .5), (16.25, .5), (18.45, 1.1), (20.5, 1), (21.37, .6), (23.95, .8), (25, .5), (26.45, 1.2), (30, .5), (30.3, .55), (31.45, .55), (33.25, .5), (35.34, 1.1), (37.28, .8), (39.4, 1.3)]: boom(t, v)
for t in [4, 7.75, 12.25, 16.25, 20.5, 25, 30, 33.25, 37.25]: whoosh(t)
for t, d in [(1.7, 1.2), (6.61, 1.4), (18.45, 1.6), (26.45, 1.3), (35.34, 1.2), (39.4, 1.9)]: riser(t, d, .24)
for t in (1.7, 6.61, 12.25, 18.45, 20.5, 22.1, 26.45, 31.45, 39.4): glitch(t)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .13, rng.uniform(-.4, .4))
for i in range(6): tick(3.16 + i * .075, .16, (i - 2.5) * .2)
for i in range(13): tick(22.25 + i * .13, .16, .6 - i * .09)   # years rewinding
for i in range(24): tick(26.45 + 1.1 * (i / 24) ** 1.5, .07, .2)  # copies counter
for i in range(22): tick(31.5 + i * .039, .1, (i % 4 - 1.5) * .4)  # price tags
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, 41.5)
