"""Score for the Brad Pitt Short: a 1970s-style groove at 120 BPM, so cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 2.6, (33, 45, 52, 55)), (2.6, 3.15, (38, 45, 50, 53)), (5.75, 2, (33, 45, 52)), (7.75, 2.25, (36, 48, 52, 59)), (10, 1.75, (31, 43, 50)), (11.75, 2, (33, 45, 52, 55)), (13.75, 1.75, (36, 48, 55, 60, 64)), (15.5, 3, (38, 50, 53, 57)), (18.5, 1.25, (28, 40, 47)), (19.75, 1, (33, 45, 52, 57, 61)), (20.75, 2.25, (31, 43, 50, 55)), (23, 3.25, (38, 45, 50, 53)), (26.25, 3.25, (33, 45, 52, 55, 60))]
for t, d, n in SECT: chord(t, d, n, .03)
sect = lambda t: [n for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 18.5 <= t < 19.75 or 11 <= t < 11.12 or t >= 28.5
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
for i in range(4 * 58):  # syncopated finger bass, sixteenth notes
    t = i * .125; k = i % 16
    if quiet(t) or k not in (0, 3, 6, 7, 10, 12, 14): continue
    x = T(.2); f = hz(sect(t)[0] + 12 + {6: 7, 7: 10, 14: 12}.get(k, 0))
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 900) * np.exp(-x * 13) * np.minimum(1, x * 300), t, .15 if k == 0 else .1, 0, .06)
for i in range(4 * 58):  # muted wah guitar chops
    t = i * .125; k = i % 8
    if quiet(t) or t < 2.6 or k not in (2, 3, 5, 7): continue
    x = T(.08); s = sum(np.sign(np.sin(2 * np.pi * hz(n + 24) * x)) for n in sect(t)[1:4]); add(filt(s, 700, 1500 + 900 * (k % 3)) * np.exp(-x * 45), t, .022, .45, .2)
for t in np.arange(0, 28.5, .5):
    if not quiet(t): kick(t, .34)
for t in np.arange(.5, 28.5, 1):  # snare on two and four
    if not quiet(t): add(filt(noise(.18), 700, 6000) * np.exp(-T(.18) * 24), t, .07, 0, .35)
for t in np.arange(.25, 28.5, .25):  # hats
    if not quiet(t): add(filt(noise(.05), 6500) * np.exp(-T(.05) * 95), t, .045 if t % .5 else .025, -.25, .1)
for t, v in [(0, .7), (4.14, .8), (4.93, 1.2), (6.84, .7), (8, .7), (11.12, .8), (11.79, .7), (14.24, 1.1), (15.5, .5), (17.5, .6), (18.52, .7), (19.76, 1.4), (22.03, .6), (25.47, 1.2), (27.77, 1.3)]: boom(t, v)
for s, d, n in SECT[1:]: whoosh(s, vol=.24)
for t, d in [(4.93, 1.1), (14.24, .9), (19.76, 1.3), (25.47, 1.2), (27.77, 1.1)]: riser(t, d, .2)
for i in range(6): add(np.sin(2 * np.pi * hz(76 + (0, 4, 7, 12, 16, 19)[i]) * T(.8)) * np.exp(-T(.8) * 5), 14.3 + i * .06, .06, (i - 2.5) * .2, .6)  # win sparkle
add(filt(noise(.12), 2500, 9000) * np.exp(-T(.12) * 30), 11.12, .3, 0, .2)  # scissor snip
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[src.index('const scenes'):src.index('const enter')]): tick(float(m[1]), .1, rng.uniform(-.4, .4))
for i in range(4): tick(20.78 + i * .08, .2, .4)
dry *= .3; wet *= .3  # keeps the voice at least 9 dB above the music
master(here, 29.5)
