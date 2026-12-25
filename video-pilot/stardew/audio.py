"""Score for the Stardew Valley Short: an original warm tune on plucked strings. 120 BPM. Nothing is taken from the game."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
def pluck(t, n, vol=.2, pan=0, d=1.3):  # struck string: upper partials fade first
    x = T(d); f = hz(n); s = sum(np.sin(2 * np.pi * f * h * x * (1 + .0002 * h * h)) * np.exp(-x * (2.4 + 1.7 * h)) / h ** 1.25 for h in range(1, 9))
    add((s + filt(noise(d), 800, 4000) * np.exp(-x * 160) * .35) * np.minimum(1, x * 700), t, vol, pan, .3)
def shaker(t, vol=.035, pan=.3): add(filt(noise(.07), 5000) * np.exp(-T(.07) * 60), t, vol, pan, .1)
def chime(t, vol=.12):
    for i, n in enumerate((79, 84, 88, 91)): pluck(t + i * .05, n, vol, -.4 + i * .27, 1.6)
SECT = [(0, 2.41, (43, 50, 55, 59)), (2.41, 1.84, (48, 55, 60, 64)), (4.25, 2.75, (45, 52, 57, 60)), (7, 1.75, (41, 48, 53, 57)), (8.75, 2.25, (48, 55, 60, 64)), (11, 2.25, (43, 50, 55, 59)), (13.25, 2, (45, 52, 57, 60)), (15.25, 2.5, (41, 48, 53, 57)), (17.75, 1.75, (43, 50, 55, 59)), (19.5, 1.5, (45, 52, 57, 60)), (21, 1.25, (43, 50, 55, 62)), (22.25, 3.25, (48, 55, 60, 64))]
for t, d, n in SECT: chord(t, d, n, .02)
now = lambda t: [n for s, d, n in SECT if s <= t + .01][-1]
stop = lambda t: 2.0 <= t < 2.4 or 21.75 <= t < 22.25 or t > 24.4
for i in range(int(25.5 * 4)):  # rolling picked pattern on eighths
    t = i * .25
    if stop(t): continue
    n = now(t); pluck(t, n[(0, 2, 1, 3, 2, 1, 3, 2)[i % 8]] + (12 if i % 2 else 0), .19 if i % 4 == 0 else .13, .35 * (-1) ** i)
for t in np.arange(0, 24.4, .5):
    if not stop(t): kick(t, .3 if t % 1 == 0 else .16); shaker(t + .25)
for t, n in [(4.5, 76), (5, 79), (5.5, 81), (6, 79), (6.5, 76), (7, 77), (7.5, 81), (8, 84), (8.25, 81), (15.5, 81), (16, 77), (16.5, 76), (17, 77), (22.5, 79), (23, 84), (23.5, 88), (24, 91), (24.25, 96)]: pluck(t, n, .13, .15, 1.8)
for t, v in [(0, .5), (2.41, 1), (4.25, .4), (8.75, .6), (17.01, .6), (18.4, .7), (21.15, .8), (23.01, .6)]: boom(t, v)
for t in (4.25, 6.04, 7.21, 8.75, 13.25, 15.25, 16.42, 17.81, 19.5, 20.54, 22.25): whoosh(t, .4, .2)
for t in (2.41, 21.15, 24.3): chime(t)
riser(2.41, .6, .14); riser(21.15, 1, .12)
for k, t in enumerate((9.53, 10.07, 10.79, 11.91)): kick(t, .4); pluck(t, 72 + (0, 4, 7, 12)[k], .24, 0, 1.6); shutter(t, .16)  # a job card lands
for i in range(16): paper(13.3 + i * 1.3 / 16, .1)  # calendar pages
for i in range(9): tick(2.41 + i * .09, .16, (i - 4) * .15)  # rows of packets
for i in range(10): tick(19.56 + i * .08, .12, .3)  # years
for t in (22.45, 22.69, 22.93): paper(t, .3)  # folds
whoosh(23.5, .5, .3)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')][src.index('const scenes'):]): tick(float(m[1]), .08, rng.uniform(-.4, .4))
dry *= .46; wet *= .46  # keeps the voice at least 9 dB above the music
master(here, 25.5)
