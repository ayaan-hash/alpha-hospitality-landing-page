"""Score for the Jaafar Jackson Short: a showtime feel (brass-like stabs, brushed swing, snare roll). 120 BPM.
Original and synthesised. It does not borrow from any existing song: no walking pop bass line, no vocal sounds."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 2.75, (38, 50, 57, 62, 66)), (2.75, 3.5, (43, 55, 59, 62)), (6.25, 2.15, (40, 47, 55)), (8.4, 2.85, (45, 52, 57, 61)), (11.25, 1.87, (43, 50, 59, 62)), (13.12, 3.38, (38, 50, 57, 62, 66)), (16.5, 2.25, (47, 54, 62)), (18.75, 4.25, (43, 55, 59, 62, 66)), (23, 3.5, (38, 50, 57, 62, 69))]
for t, d, n in SECT: chord(t, d, n, .032)
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
def stab(t, notes, vol=.07, d=.32):  # short brass-like hit
    x = T(d); e = np.minimum(1, x / .018) * np.exp(-x * 9)
    for k, n in enumerate(notes): add(filt(sum(np.sin(2 * np.pi * hz(n) * h * x) / h ** 1.1 for h in range(1, 10)), 120, 3200) * e, t, vol, (k - 1.5) * .35, .4)
def roll(t0, t1, vol=.05):  # snare roll into a hit
    for i, t in enumerate(np.arange(t0, t1, .0625)): add(filt(noise(.07), 900, 7000) * np.exp(-T(.07) * 60), t, vol * (.35 + (t - t0) / (t1 - t0)), .15 * (-1) ** i, .25)
chd = lambda t: [n for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 6.25 <= t < 8.4 or 8.7 <= t < 9.0 or t >= 25
for t in np.arange(0, 25, .5):
    if not quiet(t): kick(t, .32)
    x = T(.3); 
    if not quiet(t): add(np.sin(2 * np.pi * hz(chd(t)[0]) * x) * np.exp(-x * 9) * np.minimum(1, x * 200), t, .2, 0, .05)
for t in np.arange(0, 25, 1):  # swung brushes: beat, late skip
    if not quiet(t):
        for o, v in ((.5, .06), (.83, .035), (0, .03)): add(filt(noise(.1), 4500) * np.exp(-T(.1) * 40), t + o, v, .25, .2)
for t in (0, 1.17, 2.75, 5.38, 9.01, 12.19, 14.05, 14.4, 16.56, 18.89, 20.8, 23.06, 24.05): stab(t, [n + 12 for n in chd(t)[-3:]])
for a, b in ((8.4, 9.0), (13.2, 14.05), (22.3, 23.0)): roll(a, b)
for t, v in [(0, .6), (1.17, 1), (4.4, .5), (6.42, .9), (9.01, 1.1), (9.72, .5), (12.19, .8), (14.05, 1.2), (16.56, 1), (20.8, .7), (23, .3), (24.05, .8)]: boom(t, v)
for t in (2.75, 6.25, 11.25, 13.12, 16.5, 18.75, 23): whoosh(t)
for t in (13.12, 13.4, 13.7, 15.48): paper(t, .16)
for t in (2.85, 4.45): shutter(t, .22)
for i in range(14): tick(11.35 + i * .125, .07, (i % 4 - 1.5) * .4)  # marquee bulbs
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+\.\d+), [a-z{]", src[src.index('const scenes'):src.index('const enter')]): tick(float(m[1]), .1, rng.uniform(-.4, .4))
dry *= .35; wet *= .35  # keeps the voice at least 9 dB above the music
master(here, 26.5)
