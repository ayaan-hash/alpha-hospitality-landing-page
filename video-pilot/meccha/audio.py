"""Score for the Meccha Chameleon Short: bouncy marimba over a light beat. 120 BPM, so cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

DUR = 30
SECT = [(0, 4.25, (41, 53, 57, 60)), (4.25, 3.5, (46, 53, 58, 62)), (7.75, 1.5, (38, 50, 53, 57)), (9.25, 1.8, (43, 50, 55, 59)), (11.05, 1.95, (37, 49, 52, 56)), (13, 1.75, (41, 53, 57, 60)), (14.75, 2.5, (46, 53, 58, 62)), (17.25, 1.75, (48, 52, 55, 60)), (19, 4.25, (38, 50, 53, 57)), (23.25, 3.5, (46, 53, 58, 62)), (26.75, 1.75, (36, 48, 52, 58)), (28.5, 1.5, (41, 53, 57, 60))]
for t, d, n in SECT: chord(t, d, n, .02)
at = lambda t: [n for s, d, n in SECT if s <= t + 1e-6][-1]
hush = lambda t: 11.05 <= t < 13 or 26.75 <= t < 27.1 or t >= 29.4
def mallet(t, note, vol, pan=0):
    x = T(.5); f = 440 * 2 ** ((note - 69) / 12); add((np.sin(2 * np.pi * f * x) * np.exp(-x * 9) + .35 * np.sin(2 * np.pi * 3.93 * f * x) * np.exp(-x * 26) + .12 * np.sin(2 * np.pi * 9.2 * f * x) * np.exp(-x * 60)) * np.minimum(1, x * 900), t, vol, pan, .3)
def plop(t, vol=.3, up=1):  # paint drop
    x = T(.16); f = 260 + up * 620 * (x / .16) ** 1.6; add(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 17) * np.minimum(1, x * 500), t, vol, 0, .35)
def squelch(t, vol=.3): add(filt(noise(.4), 200, 1500) * np.abs(np.sin(T(.4) * 46)) * np.exp(-T(.4) * 9), t, vol, 0, .25); plop(t + .05, vol * .8, -.2); plop(t + .16, vol * .7)
step = [0, 2, 1, 3, 0, 3, 2, 1, 0, 2, 3, 1, 2, 0, 3, 2]
for i in range(int(DUR * 4)):
    t = i * .25; n = at(t)
    if hush(t):
        continue
    if i % 8 not in (3, 6): mallet(t, n[step[i % 16]] + 12 * (1 + (i % 5 == 0)), .15 if i % 2 == 0 else .09, .4 * (-1) ** i)
    if i % 4 in (0, 3):  # plucked bass
        x = T(.3); f = 440 * 2 ** ((n[0] - 69) / 12); add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 900) * np.exp(-x * 10) * np.minimum(1, x * 300), t, .2, 0, .08)
for t in np.arange(0, 29.4, .5):
    if not hush(t): kick(t, .34); add(filt(noise(.04), 7000) * np.exp(-T(.04) * 100), t + .25, .06, .25, .1)
for t in np.arange(4.5, 29, 1):
    if not hush(t): add(filt(noise(.12), 1100, 7000) * np.exp(-T(.12) * 34), t, .09, 0, .4)
for t in (11.05, 11.55, 12.05, 12.55): mallet(t, 37 + 12, .16); mallet(t + .25, 38 + 12, .1)  # tiptoe while the torch sweeps
for t, v in [(0, .5), (2.6, .9), (4.78, .6), (5.1, .7), (6.5, .7), (7.93, .6), (8.53, .7), (13.31, .8), (16.3, 1), (17.97, .9), (21.24, 1.2), (27.1, 1.2), (27.75, .8), (28.75, .5), (29.18, .8)]: boom(t, v)
for t in (2, 4.25, 7.75, 13, 14.75, 19, 23.25, 28.5): whoosh(t, .35, .25); squelch(t, .3)
for t, d in [(2.6, .9), (16.3, 1), (21.24, 1.5), (27.1, 1.3)]: riser(t, d, .18)
for t in (6, 17.25, 27.1): paper(t, .25)
for i in range(4): add(filt(noise(.3), 500, 3500) * np.sin(np.pi * T(.3) / .3), 9.44 + i * .33, .13, -.4 + i * .27, .1)  # paint roller
for i in range(12): plop(14.95 + i * .079, .12)  # calendar days
for i, t in enumerate((17.42, 17.55, 17.65, 17.75, 17.88, 18.1)): mallet(t, 72 + i * 2, .14)  # milestones
plop(1, .4); plop(12.5, .4)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?)[,\]]", src[:src.index('const wipe')]): tick(float(m[1]), .1, rng.uniform(-.4, .4))
dry *= .42; wet *= .42  # keeps the voice at least 9 dB above the music
if __name__ == '__main__': master(here, DUR)
