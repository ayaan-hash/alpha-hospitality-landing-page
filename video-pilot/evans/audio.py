"""Score for the Chris Evans pay Short: a marching half-time beat with a brass-like stab on each reveal. 120 BPM."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 1.85, (38, 50, 57, 62)), (1.85, 3.4, (34, 46, 53, 62)), (5.25, 2.5, (31, 43, 55, 58)), (7.75, 2, (36, 48, 55, 64)), (9.75, 3, (33, 45, 52)), (12.75, 3, (29, 41, 53, 57)), (15.75, 4.5, (34, 46, 53, 58)), (20.25, 1.75, (36, 48, 52)), (22, 2.25, (38, 50, 57, 65)), (24.25, 1.55, (31, 43, 50)), (25.8, 2.7, (38, 50, 57, 62, 66))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 3.2 <= t < 3.5 or 11.9 <= t < 13.5 or 21.75 <= t < 22.5 or 24.25 <= t < 25.75 or t >= 27.5
def snare(t, v=.06): add(filt(noise(.14), 1100, 7000) * np.exp(-T(.14) * 30), t, v, .1, .45)
def stab(t, notes, v=.1):  # short bright chord hit
    x = T(.7)
    for i, n in enumerate(notes): f = 440 * 2 ** ((n - 69) / 12); add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 10)), 0, 2600) * np.exp(-x * 5) * np.minimum(1, x * 120), t, v, (i - 1) * .4, .5)
for i in range(28 * 4):  # plucked bass, dotted rhythm
    t = i * .25
    if quiet(t) or i % 8 not in (0, 3, 4, 6): continue
    x = T(.3); f = 440 * 2 ** ((root(t) + 12 * (i % 8 == 6) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 8)), 0, 800) * np.exp(-x * 9) * np.minimum(1, x * 300), t, .2, 0, .08)
for t in np.arange(0, 27.5, 1):
    if not quiet(t): kick(t, .5)
    if not quiet(t + .75): kick(t + .75, .25)
    if not quiet(t + .5): snare(t + .5, .09)
for i in range(28 * 8):  # soft marching roll
    t = i * .125
    if not quiet(t) and i % 8 in (2, 3, 6, 7): snare(t, .022)
for i in range(12): snare(12.0 + i * .125, .015 + i * .004)   # drum roll into the $300,000 reveal
for t, v in [(0, 1), (1.85, .6), (3.53, 1.3), (5.71, .7), (6.0, .7), (7.75, .5), (9.75, .6), (13.59, 1.3), (16.99, 1), (20.25, .5), (22.6, 1.3), (24.75, .6), (26.31, .5), (26.9, .8)]: boom(t, v)
for t, n in [(0, (62, 66, 69)), (3.53, (58, 62, 65)), (13.59, (57, 60, 65)), (16.99, (58, 62, 65)), (22.6, (62, 65, 69)), (26.9, (62, 66, 69))]: stab(t, n)
for t in (1.85, 5.25, 7.75, 9.75, 12.75, 15.75, 20.25, 24.25, 25.8): whoosh(t)
for t, d in [(3.53, 1), (13.59, 1.6), (22.6, 1.2), (26.9, .9)]: riser(t, d, .22)
for t in (3.53, 13.59, 22.6): glitch(t)
for t in (24.25,): shutter(t)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .12, rng.uniform(-.4, .4))
for i in range(18): tick(3.55 + i * .04, .09, .2)            # $40M counter
for i in range(26): tick(17.0 + i * .05, .08, -.2)           # $370M counter
for i in range(33): tick(22.1 + .9 * (i / 33) ** 1.6, .09, (i % 5 - 2) * .2)  # blocks stacking
dry *= .36; wet *= .36  # keeps the voice at least 9 dB above the music
master(here, 28.5)
