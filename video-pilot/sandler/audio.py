"""Score for the Adam Sandler Short. 120 BPM, bouncy major-key plucks; cuts in scenes.js land close to beats."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3.75, (36, 48, 52, 55)), (3.75, 1.5, (41, 53, 57, 60)), (5.25, 3.75, (43, 50, 55, 59)), (9, 2, (33, 45, 52, 57)), (11, 4, (41, 48, 53, 57)), (15, 1.4, (43, 50, 55)), (16.4, 3.85, (36, 48, 52, 55)), (20.25, 1.75, (41, 48, 53, 57)), (22, 2, (43, 50, 55, 59)), (24, 3.5, (36, 48, 52, 55, 60))]
for t, d, n in SECT: chord(t, d, n, .026)
notes = lambda t: [n for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 2.2 <= t < 2.4 or 6.25 <= t < 6.5 or 15.9 <= t < 16.45 or t >= 26.5
for i in range(4 * 27):  # walking bass on eighths
    t = i * .25
    if quiet(t): continue
    x = T(.22); f = 440 * 2 ** ((notes(t)[0] + (12 if i % 2 else 0) + (7 if i % 8 == 6 else 0) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 800) * np.exp(-x * 11) * np.minimum(1, x * 400), t, .17 if i % 2 == 0 else .1, 0, .08)
for i in range(8 * 27):  # marimba-like plucks, syncopated
    t = i * .125
    if quiet(t) or i % 8 not in (0, 3, 6): continue
    n = notes(t); p = n[1 + (i // 3) % (len(n) - 1)] + 24; x = T(.35); f = 440 * 2 ** ((p - 69) / 12)
    add((np.sin(2 * np.pi * f * x) + .3 * np.sin(2 * np.pi * f * 4 * x) * np.exp(-x * 30)) * np.exp(-x * 12), t, .11, .35 * (-1) ** i, .3)
for t in np.arange(0, 26.5, .5):
    if not quiet(t): kick(t, .36)
for t in np.arange(.25, 26.5, .5):
    if not quiet(t): add(filt(noise(.05), 6000) * np.exp(-T(.05) * 90), t, .05, .2, .1)
for t in np.arange(.5, 26.5, 1):  # clap on two and four
    if not quiet(t): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, .08, 0, .5)
for t, v in [(0, .6), (2.35, .9), (3.8, .8), (4.47, .7), (6.5, 1.1), (9.8, .9), (11.94, .6), (13.92, .6), (16.44, 1.2), (19.36, .9), (24.98, 1)]: boom(t, v)
for t in (5.25, 9, 11, 12.7, 15, 17.75, 20.25, 21.8, 24): whoosh(t)
for t, d in ((6.5, 1.1), (16.44, 1.3), (24.98, .9)): riser(t, d, .2)
for t in (2.35, 16.4): glitch(t)
for i in range(16): tick(6.5 + .7 * (i / 16) ** 1.5, .12, .2)             # dollar counter
for i, t in enumerate((7.2, 9.8, 11.94, 13.92, 24.98)):                     # till bell on each number
    for f in (2093, 2637, 3136): x = T(.7); add(np.sin(2 * np.pi * f * x) * np.exp(-x * 7), t, .05, .2, .5)
for i in range(4): tick(14.95 + i * .09, .2, (i - 1.5) * .3)
for i in range(3): tick(20.85 + i * .13, .2, (i - 1) * .4)
for t in (22.27, 22.62): shutter(t, .25)                                    # clapperboards
for L in json.load(open(os.path.join(here, 'words.json')))['lines']:
    for _, t in L['words']: tick(t, .1, rng.uniform(-.4, .4))
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, 27.5)
