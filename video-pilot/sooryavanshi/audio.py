"""Score for the Sooryavanshi Short. 120 BPM, so cuts in scenes.js land near beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *
DUR = 43.5
SECT = [(0, 4, (40, 47, 52)), (4, 2.25, (36, 48, 55)), (6.25, 4, (33, 45, 52)), (10.25, 1.7, (38, 45, 50)), (11.95, .8, (31, 43)), (12.75, 4.5, (40, 47, 52, 55)), (17.25, 4.5, (36, 43, 52)), (21.75, 2.5, (38, 50, 57)), (24.25, 2, (33, 45, 52)), (26.25, 2.75, (36, 48, 55, 60)), (29, 3, (38, 50, 54, 57)), (32, 4.25, (40, 47, 52, 55)), (36.25, 2.75, (36, 48, 52, 55)), (39, 2.75, (33, 45, 52)), (41.75, 1.75, (40, 47, 52, 56))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 2.25 <= t < 2.65 or 11.5 <= t < 11.94 or 24.25 <= t < 24.9 or 41 <= t < 41.75 or t >= 42.5
for i in range(int(8 * DUR)):
    t = i * .125
    if quiet(t): continue
    x = T(.16); f = 440 * 2 ** ((root(t) + 12 - 69) / 12); hot = 12.75 <= t < 24.25 or 32 <= t < 39
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 7)), 0, 700 + 500 * hot) * np.exp(-x * 20) * np.minimum(1, x * 400), t, .13 * (1 if i % 4 == 0 else .5), .25 * (-1) ** i, .12)
for t in np.arange(0, 42, .5):
    if not quiet(t): kick(t)
for t in np.arange(4.25, 41, .5):
    if not quiet(t): add(filt(noise(.05), 6000) * np.exp(-T(.05) * 90), t, .05, .2, .1)
def crack(t, vol=.5):  # bat on ball: a short woody knock with a bright edge
    x = T(.12); add((np.sin(2 * np.pi * 820 * x) + .7 * np.sin(2 * np.pi * 1370 * x) + .4 * np.sin(2 * np.pi * 390 * x)) * np.exp(-x * 60) + filt(noise(.12), 1200, 7000) * np.exp(-x * 130) * .8, t, vol, 0, .35)
def crowd(t, d, vol):  # distant crowd swell, shaped noise
    x = np.linspace(0, 1, int(d * SR)); add(filt(noise(d)[:len(x)], 350, 1800) * np.sin(np.pi * x ** .6) ** 1.5, t, vol, -.3, .6); add(filt(noise(d)[:len(x)], 450, 2200) * np.sin(np.pi * x ** .6) ** 1.5, t + .03, vol, .3, .6)
for t, v in [(0, .9), (2.69, 1.2), (4, .5), (5.19, .8), (6.25, .5), (7.85, .7), (10.25, .5), (11.94, 1.3), (12.75, .4), (15.18, 1.1), (17.25, .6), (19.6, .5), (21.75, .7), (23.35, 1.2), (24.93, .9), (26.37, .9), (28.95, .8), (32, .5), (34.16, 1), (36.25, .5), (37.31, 1), (39, .4), (41.8, 1.3)]: boom(t, v)
for t in (2.5, 4, 6.25, 10.25, 12.75, 17.25, 21.75, 24.25, 26.25, 28.9, 32, 36.25, 39, 41.25): whoosh(t)
riser(2.65, 1.2, .2); riser(11.9, 1.2, .22); riser(23.3, 1.4, .24); riser(34.1, .9, .16); riser(41.75, 1.8, .26)
for t in (2.5, 11.94, 15.18, 23.35, 34.16, 37.31, 41.25): glitch(t)
for t in (.12, 1.24, 4.3, 21.8, 23.35, 29.29, 30.5): crack(t)
for i in range(28): crack(21.8 + i * .055, .08); tick(13.4 + i / 28 * 2.9, .16, (i % 7 - 3) * .2)
for t, d, v in [(0, 2.4, .1), (6.25, 3.8, .09), (15.1, 2, .1), (22.6, 1.9, .16), (32, 4, .09), (37.2, 1.8, .11), (41.8, 1.6, .1)]: crowd(t, d, v)
for a, b in ((33, 34.3), (36.4, 37.4)):  # scoreboard flaps
    for t in np.arange(a, b, .075): tick(t, .06, .3)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[src.index('const scenes'):src.index('const enter')]): tick(float(m[1]), .13, rng.uniform(-.4, .4))
for i in range(26): tick(.9 + (i / 26) ** 1.5, .06, .2)
dry *= .5; wet *= .5  # keeps the voice at least 9 dB above the score in every line
master(here, DUR)
