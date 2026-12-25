"""Score for the Harry Potter pay Short. 120 BPM, minor key, plucked bells instead of the synth bass used elsewhere."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

# An original minor-key progression; it does not quote any film theme.
SECT = [(0, 3.25, (38, 50, 57, 62)), (3.25, 2.25, (36, 48, 55, 60)), (5.5, 3.25, (34, 46, 53, 58)), (8.75, 4.25, (33, 45, 52, 57)), (13, 4.25, (38, 50, 57, 65)), (17.25, 3.5, (34, 46, 53, 62)), (20.75, 4.75, (31, 43, 50, 58)), (25.5, 4, (33, 45, 52, 57))]
for t, d, n in SECT: chord(t, d, n, .036)
sect = lambda t: [n for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.6 <= t < 1.94 or 6.8 <= t < 7.38 or 15.05 <= t < 15.48 or 25.4 <= t < 26 or t >= 28.5
def bell(t, note, vol, pan):
    x = T(.9); f = 440 * 2 ** ((note - 69) / 12); add((np.sin(2 * np.pi * f * x) + .35 * np.sin(2 * np.pi * f * 3.01 * x) * np.exp(-x * 9)) * np.exp(-x * 6) * np.minimum(1, x * 500), t, vol, pan, .6)
for i in range(4 * 29):  # soft arpeggio on eighths
    t = i * .25
    if not quiet(t): n = sect(t); bell(t, n[(1, 3, 2, 3)[i % 4]] + 12, .05, .4 * (-1) ** i)
for i in range(2 * 29):  # round bass on the beat
    t = i * .5
    if quiet(t): continue
    x = T(.34); f = 440 * 2 ** ((sect(t)[0] + (12 if i % 4 == 3 else 0) - 69) / 12); add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 5)), 0, 600) * np.exp(-x * 9) * np.minimum(1, x * 300), t, .16, 0, .1)
    kick(t, .32)
    if i % 2: add(filt(noise(.14), 1100, 7000) * np.exp(-T(.14) * 30), t, .055, 0, .5)
for t, v in [(0, .7), (1.94, 1.2), (3.25, .6), (5.5, .5), (7.38, 1.2), (8.75, .5), (10.7, .7), (13, .5), (15.48, 1.3), (17.25, .5), (18.95, .8), (20.75, .5), (22.16, 1), (24.35, .6), (25.5, .6), (27.21, .7), (28.02, .8)]: boom(t, v)
for t in (5.5, 8.75, 13, 17.25, 20.75, 25.5): whoosh(t)
for t in (8.75, 17.25, 20.75): paper(t)
for t, d in ((1.94, 1.2), (7.38, 1), (15.48, 1.5), (22.16, .9)): riser(t, d, .22)
for t in (1.94, 3.25, 7.38, 10.7, 15.48): glitch(t, .2, .11)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .11, rng.uniform(-.4, .4))
for i in range(6): bell(5.62 + i * .09, 70 + 2 * i, .06, (i - 2.5) * .2)  # film numbers
for i in range(15): tick(7.4 + i * .04, .14, (i - 7) * .08)  # squares
for i in range(8): tick(17.3 + i * .1, .12, (-1) ** i * .4); bell(18.95 + i * .1, 62 + (0, 3, 5, 7, 10, 12, 15, 17)[i], .06, (-1) ** i * .4)
for i in range(5): tick(22.13 + i * .09, .16, -.4)
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, 29.5)
