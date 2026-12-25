"""Score for the Pokemon card Short. 120 BPM, so cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 4.25, (38, 50, 57, 65)), (4.25, 2, (34, 46, 53)), (6.25, 4, (41, 53, 57, 60)), (10.25, 2.75, (36, 48, 55)), (13, 2.25, (38, 50, 57, 66)), (15.25, 3.75, (34, 46, 53, 62)), (19, 2.75, (36, 48, 55, 64)), (21.75, 3.25, (38, 50, 57, 65)), (25, 1.45, (33, 45, 52)), (26.45, 2.05, (38, 50, 57, 62, 66))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.5 <= t < 1.84 or 13 <= t < 13.43 or 16.9 <= t < 17.23 or 19.5 <= t < 20.24 or 25 <= t < 26.47 or t >= 27.75
def bell(t, note, vol=.1, pan=0):  # glassy pluck, this video's own colour
    x = T(1.1); f = 440 * 2 ** ((note - 69) / 12); add((np.sin(2 * np.pi * f * x) + .35 * np.sin(2 * np.pi * f * 2.76 * x) * np.exp(-x * 9)) * np.exp(-x * 5) * np.minimum(1, x * 600), t, vol, pan, .6)
for i in range(8 * 28):  # rolling bass
    t = i * .125
    if quiet(t) or i % 8 in (0, 5): continue
    x = T(.15); f = 440 * 2 ** ((root(t) + 12 * (i % 4 == 3) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 7)), 0, 850) * np.exp(-x * 21) * np.minimum(1, x * 400), t, .11, .2 * (-1) ** i, .1)
for i, t in enumerate(np.arange(0, 27.5, .25)):  # bells on chord notes
    if not quiet(t) and i % 8 in (0, 3, 6): n = [c for s, d, c in SECT if s <= t][-1]; bell(t, n[i % len(n)] + 24, .055, .5 * (-1) ** i)
for t in np.arange(0, 27.5, .5):
    if not quiet(t): kick(t)
for t in np.arange(4.75, 27, 1):  # clap
    if not quiet(t): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, .07, 0, .5)
for t in np.arange(.25, 27.5, .5):
    if not quiet(t): add(filt(noise(.05), 6000) * np.exp(-T(.05) * 90), t, .045, .2, .1)
for t, v in [(0, .9), (1.84, 1.2), (4.95, .6), (5.1, .7), (6.53, .8), (9.42, .9), (10.6, .7), (13.43, .7), (13.92, 1.1), (15.27, .7), (17.23, 1.2), (20.24, 1.1), (23.82, 1.2), (26.47, 1.3)]: boom(t, v)
for t in [4.25, 6.25, 7.5, 8.76, 10.25, 15.25, 19, 21.75, 25]: whoosh(t)
for t, d in [(1.84, 1.2), (13.92, .9), (17.23, 1.2), (20.24, 1), (23.82, 1.4), (26.47, 1.3)]: riser(t, d, .24)
for t in (1.84, 5.0, 13.92, 17.23, 20.24, 23.82): glitch(t)
for i, n in enumerate((74, 78, 81, 86, 90)): bell(13.43 + i * .07, n, .12, (i - 2) * .25); bell(26.47 + i * .07, n, .12, (i - 2) * .25)
paper(25.1); paper(25.8)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .13, rng.uniform(-.4, .4))
for i in range(40): tick(10.2 + i * .0238, .08, (i % 8 - 3.5) * .2)  # forty cards
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, 28.5)
