"""Score for the Home Alone pay Short: an original tune with sleigh bells and music box. 120 BPM; no carol or film theme is quoted."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 4.25, (36, 48, 55, 64)), (4.25, 3.25, (33, 45, 52, 60)), (7.5, 2.25, (29, 41, 48, 57)), (9.75, 4.25, (31, 43, 50, 59)), (14, 3.25, (33, 45, 52, 60)), (17.25, 1.5, (36, 48, 55, 64)), (18.75, 4.5, (29, 41, 48, 57)), (23.25, 1.5, (31, 43, 50)), (24.75, 2.5, (33, 45, 52, 60)), (27.25, 2.75, (36, 48, 55, 64))]
for t, d, n in SECT: chord(t, d, n, .034)
notes = lambda t: [n for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.4 <= t < 1.6 or 10.5 <= t < 10.75 or 17 <= t < 17.25 or 24.6 <= t < 24.86 or t >= 28.75
def bell(t, n, vol=.1, pan=0):  # music box
    x = T(1.1); f = 440 * 2 ** ((n - 69) / 12); add((np.sin(2 * np.pi * f * x) + .45 * np.sin(2 * np.pi * f * 3.01 * x) * np.exp(-x * 9) + .2 * np.sin(2 * np.pi * f * 5.4 * x) * np.exp(-x * 18)) * np.exp(-x * 5), t, vol, pan, .5)
def sleigh(t, vol=.05):
    x = T(.16); s = sum(np.sin(2 * np.pi * f * x + f) for f in (5200, 6130, 7350, 8420)) * .3 + filt(noise(.16), 6000) * .5; add(s * np.exp(-x * 26), t, vol, .25, .3)
for i in range(8 * 30):
    t = i * .125
    if quiet(t): continue
    if i % 2 == 0: sleigh(t, .06 if i % 4 == 0 else .032)
    c = notes(t); x = T(.17)
    if i % 4 in (0, 3):  # plucked bass
        f = 440 * 2 ** ((c[0] + 12 - 69) / 12); add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 900) * np.exp(-x * 15) * np.minimum(1, x * 400), t, .13, 0, .1)
    if i % 16 in (0, 3, 6, 8, 10, 13): bell(t, [c[-1] + 24, c[-2] + 24, c[1] + 36][(i * 5 // 3) % 3], .055, .5 * (-1) ** i)
for t in np.arange(0, 28.75, .5):
    if not quiet(t): kick(t, .3)
for t in np.arange(.5, 28.5, 1):
    if not quiet(t): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, .06, 0, .5)
for t, v in [(0, .6), (1.6, .9), (2.65, .9), (2.89, .6), (5.55, .5), (7.58, .9), (10.76, 1.1), (14.96, .9), (17.3, 1.3), (19.19, 1), (21.42, .9), (24.95, .9), (25.28, .9), (28.27, 1.1)]: boom(t, v)
for t in (4.25, 9.75, 14, 15.46, 18.75, 20.83, 23.25, 27.25): whoosh(t)
for t in (9.75, 18.75): paper(t + .02)  # gift wrap opens
for t, d in [(10.76, .9), (17.3, 1.2), (24.86, 1)]: riser(t, d, .22)
for t in (1.6, 7.58, 10.76, 17.3, 24.86): glitch(t)
shutter(5.62)
for i in range(6): bell(17.35 + i * .06, 72 + [0, 4, 7, 12, 16, 19][i], .1, (i - 2.5) * .2)
for i in range(5): bell(28.4 + i * .11, 72 + [0, 4, 7, 12, 24][i], .09, (i - 2) * .25)
for i in range(40): tick(19.19 + i * .95 / 40, .1, (i % 8 - 3.5) * .15)  # gifts
for i in range(20): tick(7.55 + .85 * (i / 20) ** 1.6, .07, .2)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?)[,\]]", src[src.index('const raw'):src.index('const WIPES')]): tick(float(m[1]), .12, rng.uniform(-.4, .4))
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, 30)
