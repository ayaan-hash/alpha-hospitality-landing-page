"""Score for the Ryan Reynolds Short. 120 BPM, so cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 2.75, (36, 48, 55, 59, 64)), (2.75, 2.5, (33, 45, 52, 55)), (5.25, 2.25, (29, 41, 48, 57, 64)), (7.5, 2.25, (31, 43, 50, 59)), (9.75, 2.25, (36, 48, 55, 64)), (12, 2.75, (33, 45, 52, 60)), (14.75, 3.25, (29, 41, 48, 57)), (18, 2.75, (31, 43, 50, 59, 65)), (20.75, 1.75, (36, 48, 52, 55)), (22.5, 1.75, (33, 45, 52, 60)), (24.25, 2.25, (29, 41, 48, 57)), (26.5, 3, (31, 43, 50, 55, 59))]
for t, d, n in SECT: chord(t, d, n, .03)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 3.75 <= t < 3.98 or 6.25 <= t < 6.5 or 18 <= t < 19.5 or 24.5 <= t < 24.75 or 26.5 <= t < 27 or t >= 28.75
def pluck(t, note, vol, pan=0):  # soft ring-tone bell
    x = T(.35); f = 440 * 2 ** ((note - 69) / 12); add((np.sin(2 * np.pi * f * x) + .4 * np.sin(4 * np.pi * f * x) * np.exp(-x * 14)) * np.exp(-x * 11) * np.minimum(1, x * 600), t, vol, pan, .35)
for i in range(8 * 29):  # bouncing bass on a 3-3-2 pattern
    t = i * .125
    if quiet(t) or i % 8 not in (0, 3, 6): continue
    x = T(.26); f = 440 * 2 ** ((root(t) + 12 * (i % 8 == 6) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 620) * np.exp(-x * 11) * np.minimum(1, x * 300), t, .17, 0, .08)
for i in range(4 * 29):  # ring-tone arpeggio
    t = i * .25; n = [c for s, d, c in SECT if s <= t][-1][1:]
    if not quiet(t): pluck(t, n[i % len(n)] + 24, .045, .5 * (-1) ** i)
for t in np.arange(0, 28.75, .5):
    if not quiet(t): kick(t, .36)
for t in np.arange(.5, 28.75, 1):
    if not quiet(t): add(filt(noise(.14), 1100, 7000) * np.exp(-T(.14) * 30), t, .07, 0, .4)
for t in np.arange(.25, 28.75, .5):
    if not quiet(t): add(filt(noise(.04), 7000) * np.exp(-T(.04) * 100), t, .045, -.2, .1)
for t, v in [(0, .9), (1.3, .5), (3.98, 1), (6.5, .7), (8.83, .6), (12, .5), (15.2, .5), (16.16, .9), (19.59, 1.3), (22.5, .5), (24.83, 1.2), (27.2, 1)]: boom(t, v)
for t in [2.75, 5.25, 7.5, 9.75, 10.5, 11.05, 12, 14.75, 18, 20.75, 22.5, 24.25, 26.5]: whoosh(t, .4, .28)
for t, d in [(6.5, 1), (19.59, 1.5), (24.83, 1)]: riser(t, d, .22)
for t in (3.98, 16.16, 24.83): glitch(t, .15, .12)
for i in range(5): pluck(5.55 + i * .14, 72 + (0, 4, 7, 12, 16)[i], .07, (i - 2) * .2)  # signal bars
for t in (12.21, 13.54): pluck(t, 84, .12); pluck(t + .09, 91, .12)  # deal cards
shutter(4.52, .4); shutter(9.75, .25); shutter(10.5, .25); shutter(11.05, .25)
for i in range(10): tick(21.15 + i * .075, .14, .5 - i * .1)  # years rewinding
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in sorted({float(m[1]) for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d*\.\d+)[,\]]", src[src.index('const scenes'):src.index('const enter')])}): tick(m, .12, rng.uniform(-.4, .4))
dry *= .36; wet *= .36  # keeps the voice at least 9 dB above the music
master(here, 29.5)
