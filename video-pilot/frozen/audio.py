"""Score for the Frozen pay Short: a plain minor-key pulse with glassy ticks and ice cracks. 120 BPM, original."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3.5, (38, 50, 57)), (3.5, 3.28, (34, 46, 53, 60)), (6.78, 3.72, (41, 53, 60)), (10.5, 5, (36, 48, 55, 62)), (15.5, 2.75, (38, 50, 57)), (18.25, 2.25, (34, 46, 50)), (20.5, 3, (31, 43, 50, 58)), (23.5, 3.45, (33, 45, 52)), (26.95, 1.05, (41, 53, 57, 60)), (28, 2, (38, 50, 57, 60))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.4 <= t < 1.88 or 17.25 <= t < 18.88 or 24.9 <= t < 26.95 or t >= 29.25
def glass(t, f, vol=.07, pan=0): x = T(.5); add((np.sin(2 * np.pi * f * x) + .4 * np.sin(2 * np.pi * f * 2.76 * x) * np.exp(-x * 9)) * np.exp(-x * 11), t, vol, pan, .6)
def ice(t, vol=.4):  # crack: a burst of sharp clicks, then a low thump
    for i in range(9): add(filt(noise(.03), 2200, 11000) * np.exp(-T(.03) * 160), t + (i / 9) ** 1.6 * .22, vol * (1 - i / 12), rng.uniform(-.7, .7), .3)
    boom(t, .5)
for i in range(4 * 30):  # plucked bass, dotted feel
    t = i * .25
    if quiet(t) or i % 8 in (2, 5): continue
    x = T(.2); f = 440 * 2 ** ((root(t) + 12 * (i % 8 == 7) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 900) * np.exp(-x * 14) * np.minimum(1, x * 400), t, .15, 0, .1)
for t in np.arange(0, 29.5, .5):
    if not quiet(t): kick(t, .34)
for t in np.arange(.5, 29.5, 1):
    if not quiet(t): add(filt(noise(.12), 1500, 8000) * np.exp(-T(.12) * 34), t, .06, 0, .4)
for t in (3.5, 10.5, 15.5, 23.5): whoosh(t)
for t in (6.78, 13.86, 20.5, 28): ice(t)
for t, v in [(0, .7), (1.89, 1.2), (5.26, .8), (8.02, .6), (9.17, .6), (12.2, .8), (13.11, .8), (18.88, 1.3), (26.95, 1.1), (28.57, .9)]: boom(t, v)
for t, d in [(1.89, .8), (5.26, 1.2), (18.88, 1.3), (26.95, 1.6)]: riser(t, d, .22)
for i in range(3): glass(5.26 + i * .14, (1175, 1480, 1319)[i], .09, (i - 1) * .5)
for i in range(16): tick(21.88 + i * .05, .12, (i % 4 - 1.5) * .4)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .11, rng.uniform(-.4, .4))
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
if __name__ == '__main__': master(here, 30)
