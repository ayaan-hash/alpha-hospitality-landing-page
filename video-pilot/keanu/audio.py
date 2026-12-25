"""Score for the Keanu Short. 120 BPM, with a watch tick running through it. Cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

DUR = 28.5
SECT = [(0, 3, (38, 50, 57)), (3, 3.75, (34, 46, 53, 62)), (6.75, 2.5, (31, 43, 50)), (9.25, 4, (36, 48, 55, 64)), (13.25, 3.5, (38, 50, 57, 65)), (16.75, 1.75, (33, 45, 52)), (18.5, 5, (34, 46, 53, 58)), (23.5, 2, (36, 48, 55)), (25.5, 3, (38, 50, 57, 62, 66))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 4.75 <= t < 5.1 or 13.5 <= t < 14.07 or 16.75 <= t < 17.25 or 23.5 <= t < 25.5 or t >= 27.5
def pluck(t, note, vol, pan=0):  # soft music-box note
    x = T(.7); f = 440 * 2 ** ((note - 69) / 12); add((np.sin(2 * np.pi * f * x) + .35 * np.sin(2 * np.pi * f * 3.01 * x) * np.exp(-x * 14)) * np.exp(-x * 6) * np.minimum(1, x * 500), t, vol, pan, .5)
for i in range(int(DUR * 4) - 3):  # the watch: tick, tock
    t = i * .25; x = T(.025); add(filt(noise(.025), 2500 if i % 2 else 3800, 9000) * np.exp(-x * 260), t, .085, .35 * (-1) ** i, .15)
for i in range(int(27.25 * 4)):
    t = i * .25
    if not quiet(t): pluck(t, root(t) + 36 + [0, 7, 12, 7, 19, 12, 7, 12][i % 8], .035, .4 * (-1) ** i)
for i in range(int(27.5 * 4)):  # bass
    t = i * .25
    if quiet(t) or i % 4 == 3: continue
    x = T(.24); f = 440 * 2 ** ((root(t) - 69) / 12); add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 520) * np.exp(-x * 9) * np.minimum(1, x * 300), t, .13, 0, .08)
for t in np.arange(0, 27.5, .5):
    if not quiet(t): kick(t, .34)
for t in np.arange(3.5, 27.5, 1):  # rim on two and four
    if not quiet(t): add(filt(noise(.12), 1200, 6000) * np.exp(-T(.12) * 34), t, .06, 0, .5)
for t, v in [(0, 1), (1.75, .8), (3, .5), (5.1, 1.3), (6.75, .5), (7.9, .5), (8.28, .4), (8.46, .8), (9.25, .4), (12.25, 1.1), (13.25, .5), (15.64, .8), (17.25, .9), (18.75, 1), (21.84, 1.3), (24.42, .4), (26.39, .9)]: boom(t, v)
for t in [1.75, 3, 6.75, 9.25, 12.25, 13.25, 16.75, 18.5, 21.75, 25.5]: whoosh(t)
for t, d in [(5.1, 1.2), (8.46, .7), (21.84, 1.4), (26.39, 1.4)]: riser(t, d, .22)
def engrave(t, d, vol=.12):  # scratching tool
    x = T(d); add(filt(noise(d), 2600, 8000) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 17 * x))) * np.minimum(1, x * 60) * np.minimum(1, (d - x) * 30), t, vol, .1, .2)
engrave(14.07, .6); engrave(15.64, .5, .07); engrave(26.39, .5)
def bell(t, vol=.09):
    x = T(1.6); add(sum(np.sin(2 * np.pi * f * x) * np.exp(-x * k) for f, k in ((1760, 4), (2637, 5), (4435, 8))) * np.minimum(1, x * 800), t, vol, .2, .6)
bell(2.21, .06); bell(5.75); bell(26.95)
for i in range(4): tick(9.4 + i * .17, .2, (i - 1.5) * .3); pluck(9.4 + i * .17, 72 + [0, 4, 7, 12][i], .07)
for i in range(18): tick(5.12 + .6 * (i / 18) ** 1.4, .09, .2)  # price counter
x = T(1.1); f = 46 + 26 * x; rev = np.sin(2 * np.pi * np.cumsum(f) / SR); add(filt(np.tanh(4 * rev * (1 + .8 * np.sin(2 * np.pi * 23 * x))), 60, 900) * np.minimum(1, x * 8) * np.exp(-x * 2), 21.8, .22, -.2, .15)  # synthesised engine
paper(24.0)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .1, rng.uniform(-.4, .4))
dry *= .34; wet *= .34  # keeps the voice at least 9 dB above the music
master(here, DUR)
