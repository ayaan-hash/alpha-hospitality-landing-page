"""Score for the Will Smith Short: a dry, strutting bass riff with claps. 120 BPM, so cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 2.25, (38, 50, 57)), (2.25, 3.75, (34, 46, 53, 62)), (6, 1, (33, 45)), (7, 2.75, (38, 50, 57, 60)), (9.75, 4.5, (41, 53, 57, 60)), (14.25, 3.25, (34, 46, 53, 58)), (17.5, 3.5, (31, 43, 50, 58)), (21, 5, (41, 53, 60, 64)), (26, 1.5, (33, 45, 52)), (27.5, 2.5, (38, 50, 57, 62))]
for t, d, n in SECT: chord(t, d, n, .026)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 4.79 <= t < 7 or 20.75 <= t < 21 or 26.75 <= t < 27.5 or t >= 29.4  # the beat stops with the jump
RIFF = {0: 0, 3: 0, 4: 12, 6: 10, 8: 0, 10: 3, 11: 5, 14: 7}
for i in range(8 * 30):
    t, k = i * .125, i % 16
    if quiet(t) or k not in RIFF: continue
    x = T(.2); f = 440 * 2 ** ((root(t) + 12 * (root(t) < 36) + RIFF[k] - 69) / 12)
    add(filt(sum(np.sign(np.sin(2 * np.pi * f * h * x)) / h for h in (1, 2)), 0, 620) * np.exp(-x * 14) * np.minimum(1, x * 300), t, .15, 0, .06)
for t in np.arange(0, 29.5, .5):
    if not quiet(t): kick(t, .36)
for t in np.arange(.5, 29.5, 1):  # clap on two and four
    if not quiet(t): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, .09, 0, .35)
for i in range(4 * 30):  # shuffled hats
    t = i * .25 + (.03 if i % 2 else 0)
    if not quiet(t): add(filt(noise(.05), 7000) * np.exp(-T(.05) * 100), t, .035, .25, .1)
for t, v in [(0, .8), (1, .8), (4.79, 1.2), (6.39, .9), (7.6, .6), (8.07, .6), (8.57, .8), (11.07, 1.2), (14.25, .6), (16.2, 1), (18.4, .8), (21, .8), (23.8, 1.2), (26, .6), (28.63, .9), (29.39, 1)]: boom(t, v)
for t in [1, 2.25, 7, 9.75, 12.25, 14.25, 17.5, 21, 22.75, 26, 27.5]: whoosh(t)
for t, d in [(4.79, .8), (11.07, 1.2), (23.8, 1)]: riser(t, d, .2)
for t in (4.79, 4.9): shutter(t)
for t in (1, 11.07, 16.2, 23.8): glitch(t)
for t in (2.25, 7, 14.25, 17.5, 26, 27.5): paper(t)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .12, rng.uniform(-.4, .4))
for i in range(46): tick(12.1 + i / 46 * .9, .08, (i % 8 - 3.5) * .15)  # tickets
for i in range(22): tick(16.2 + i / 22 * .7, .08, (i % 8 - 3.5) * .15)
dry *= .34; wet *= .34  # keeps the voice at least 9 dB above the music
master(here, 30)
