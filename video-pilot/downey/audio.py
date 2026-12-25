"""Score for the Downey Short. 120 BPM pulse; hits follow the cuts in scenes.js. Low brass-like stabs and coin sounds."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 5.5, (38, 45, 53)), (5.5, 3.25, (34, 46, 53, 58)), (8.75, 3.75, (31, 43, 50, 58)), (12.5, 5.25, (36, 43, 52, 55)), (17.75, 1.05, (38, 50)), (18.8, 4.2, (32, 44, 51, 56)), (23, 3, (34, 46, 53, 58)), (26, 1.55, (33, 45, 52)), (27.55, 1.95, (38, 50, 57, 62, 66))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.45 <= t < 1.7 or 10.5 <= t < 10.78 or 17.75 <= t < 18.8 or 21.5 <= t < 21.78 or 27.25 <= t < 27.55 or t >= 28.9
for i in range(4 * 29):  # syncopated low bass, two notes and a rest
    t = i * .25
    if quiet(t) or i % 8 in (3, 6): continue
    x = T(.24); f = 440 * 2 ** ((root(t) + 12 * (i % 8 == 7) - 69) / 12)
    add(filt(np.tanh(1.8 * sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6))), 0, 620) * np.exp(-x * 11) * np.minimum(1, x * 300), t, .2 * (1 if i % 4 == 0 else .65), 0, .08)
for t in np.arange(0, 28.6, .5):
    if not quiet(t): kick(t)
for t in np.arange(.25, 28.6, .5):
    if not quiet(t): add(filt(noise(.05), 6500) * np.exp(-T(.05) * 90), t, .045, .2, .1)
for t in np.arange(.5, 28.6, 1):  # finger snap on two and four
    if not quiet(t): add(filt(noise(.09), 1500, 5200) * np.exp(-T(.09) * 55), t, .09, 0, .6)
def coin(t, vol=.1, pan=0):
    x = T(.5); add(sum(np.sin(2 * np.pi * f * x) * np.exp(-x * d) for f, d in ((2637, 9), (3951, 12), (5274, 18))), t, vol, pan, .35)
for t, v in [(0, 1), (1.7, .8), (3.02, .7), (4.11, .8), (5.5, .5), (7.31, 1), (8.75, .5), (9.9, .8), (11.15, 1), (12.5, .7), (14.14, 1.1), (18.8, 1.3), (20.55, .5), (21.78, 1.3), (23, .5), (24.22, .5), (26, .6), (26.93, .8), (28.33, 1.3)]: boom(t, v)
for t in [1.7, 5.5, 8.75, 12.5, 17.75, 20.55, 23, 23.5, 26]: whoosh(t)
for t, d in [(7.31, 1.3), (14.14, 1.1), (18.8, 1), (21.78, 1.2), (28.33, .8)]: riser(t, d, .22)
for t in (1.7, 10.78, 18.8, 20.55, 24.22, 27.55): glitch(t)
paper(3.0, .3); shutter(4.62, .4)  # cheque slides in, stamp lands
for t, p in [(4.13, 0), (7.52, .3), (11.17, .4), (14.62, -.4), (14.75, -.3), (16.7, .3), (21.8, 0), (21.9, .3), (28.35, 0), (28.45, -.2)]: coin(t, .1, p)
for i in range(20): tick(6.13 + 1.6 * (i / 20) ** 1.4, .08, .2)  # box office counter
for i in range(24): tick(20.6 + i * .048, .08, -.2)             # pay counter
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .12, rng.uniform(-.4, .4))
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, 29.5)
