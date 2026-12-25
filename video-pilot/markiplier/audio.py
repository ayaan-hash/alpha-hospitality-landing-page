"""Score for the Markiplier Short. 120 BPM, so cuts in scenes.js land on beats. Sound world: submarine sonar and low engine pulse."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3, (38, 45, 50, 53)), (3, 2, (34, 46, 53)), (5, 2.5, (31, 43, 50, 58)), (7.5, 2.25, (33, 45, 52, 57)), (9.75, 3.25, (38, 45, 53)), (13, 2, (34, 46, 53, 58)), (15, 3, (36, 48, 55, 60)), (18, 2.5, (41, 48, 53, 57)), (20.5, 2.75, (34, 46, 50)), (23.25, 2.75, (38, 45, 50, 54, 57))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 7.7 <= t < 7.95 or 9.75 <= t < 13 or 20.5 <= t < 23.25 or t >= 25
def sonar_ping(t, vol=.11, f=1180, pan=0): x = T(1.3); add(np.sin(2 * np.pi * f * x + .4 * np.sin(2 * np.pi * 5 * x)) * np.exp(-x * 4.5) * np.minimum(1, x * 300), t, vol, pan, .9)
def phone_ring(t, d, vol, f, pan): x = T(d); s = (np.sin(2 * np.pi * f * x) + np.sin(2 * np.pi * f * 1.2 * x)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 21 * x))); add(filt(s, 500, 5200) * np.minimum(1, np.minimum(x, d - x) * 90), t, vol, pan, .3)
for i in range(8 * 26):  # low engine pulse
    t = i * .125
    if quiet(t) or i % 8 in (2, 5): continue
    x = T(.17); f = 440 * 2 ** ((root(t) + (12 if i % 8 != 7 else 24) - 69) / 12); hot = 15 <= t < 20.5
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 520 + 600 * hot) * np.exp(-x * 17) * np.minimum(1, x * 400), t, .14 * (1 if i % 4 == 0 else .55), .2 * (-1) ** i, .12)
for t in np.arange(0, 25, .5):
    if not quiet(t): kick(t)
    elif 9.75 <= t < 13 and t % 1 == 0 or 20.5 <= t < 23.25: kick(t, .2)
for t in np.arange(.25, 25, .5):
    if not quiet(t): add(filt(noise(.05), 6000) * np.exp(-T(.05) * 90), t, .045, .2, .1)
for t in np.arange(.5, 25, 1):
    if not quiet(t): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, .06, 0, .5)
for t, v in [(0, 1), (3, .7), (3.5, .7), (5, .7), (6.79, .6), (7.95, 1.2), (9.75, .6), (13, .8), (15, .6), (16.9, 1.3), (18, .5), (18.74, 1.1), (20.5, .6), (23.25, .6), (24.15, 1.3)]: boom(t, v)
for t in [3, 5, 7.5, 9.75, 13, 15, 18, 20.5, 23.25]: whoosh(t)
for t, d in [(7.95, .9), (16.9, 1.7), (18.74, .7), (24.15, 1.4)]: riser(t, d, .24)
for t in (3.5, 6.79, 7.95, 13, 16.9, 18.74, 24.15): glitch(t)
for t, p in [(0, 0), (3, .3), (7.5, .4), (9.75, 0), (10.75, -.4), (11.75, .4), (12.5, 0), (20.5, -.3), (21.75, .4), (23.25, 0), (24.4, 0)]: sonar_ping(t, .11, 1180, p)
for t, d, f, p in [(12.95, .4, 850, 0), (13.15, .3, 960, -.7), (13.3, .3, 1020, .7), (13.5, .3, 900, -.7), (13.66, .3, 1080, .7), (13.9, .35, 850, 0), (14.2, .3, 960, -.6), (14.45, .35, 1020, .6)]: phone_ring(t, d, .05, f, p)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\['[^']*', (\d+(?:\.\d+)?|\.\d+)[,\]]", src[src.index('function hook'):src.index('const enter')]): tick(float(m[1]), .13, rng.uniform(-.4, .4))
for i in range(30): tick(10.2 + i * .038, .09, rng.uniform(-.6, .6))   # sixty dots
for i in range(48): tick(15.4 + 1.6 * (i / 48) ** .8, .07, rng.uniform(-.8, .8))  # dots flooding
for i in range(22): tick(18.2 + 1.05 * (i / 22) ** 1.6, .08, .2)  # money counter
dry *= .31; wet *= .31  # keeps the voice at least 9 dB above the music
master(here, 26)
