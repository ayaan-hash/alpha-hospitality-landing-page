"""Score for the Ranveer Singh Short. 120 BPM: plucky two-note riff, round bass, brass stabs on the numbers."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *
DUR = 28.5
words = json.load(open(os.path.join(here, 'words.json')))['lines']; at = lambda l, i: words[l]['words'][i][1]
SECT = [(0, 3.5, (40, 52, 59, 64)), (3.5, 4.5, (36, 48, 55, 64)), (8, 3.5, (43, 55, 59, 62)), (11.5, 3.5, (40, 52, 59, 67)), (15, 4.75, (45, 52, 60, 64)), (19.75, 5.25, (36, 48, 55, 64)), (25, 3.5, (43, 50, 59, 62, 66))]
for t, d, n in SECT: chord(t, d, n, .028)
notes = lambda t: [n for s, d, n in SECT if s <= t][-1]
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
quiet = lambda t: 7.75 <= t < 8 or 17.3 <= t < 17.8 or 22.5 <= t < 22.7 or 26.05 <= t < 26.3 or t >= 27.5
def clav(t, n, vol, pan): x = T(.16); add(filt(np.sign(np.sin(2 * np.pi * hz(n) * x)) * np.exp(-x * 26), 300, 3200) * np.minimum(1, x * 900), t, vol, pan, .18)
def bass(t, n, d, vol): x = T(d); add(np.tanh(1.8 * np.sin(2 * np.pi * hz(n) * x) + .5 * np.sin(4 * np.pi * hz(n) * x)) * np.minimum(1, x * 200) * np.minimum(1, (d - x) * 60), t, vol, 0, .04)
def brass(t, ns, vol, d=.5):  # stab
    x = T(d); e = np.minimum(1, x * 45) * np.exp(-x * 5)
    for k, n in enumerate(ns): add(filt(sum(np.sin(2 * np.pi * hz(n) * h * x * (1 + .001 * (k - 1))) / h for h in range(1, 12)), 0, 3600) * e, t, vol, (k - 1) * .4, .45)
def clap(t, vol=.08): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, vol, .1, .4)
for b in range(int(DUR * 2)):
    t = b * .5
    if quiet(t): continue
    kick(t, .34)
    if b % 2: clap(t)
    add(filt(noise(.05), 6500) * np.exp(-T(.05) * 90), t + .25, .05, -.3, .1)
    r = notes(t)[0]
    for o, n, d in ((0, r, .2), (.33, r + 12, .1)) if b % 2 == 0 else ((.08, r, .12), (.25, r + 7, .2)):
        if not quiet(t + o): bass(t + o, n, d, .16)
    for o, k in ((.125, 2), (.25, 3), (.375, 1)):
        if not quiet(t + o): clav(t + o, notes(t)[k] + 12, .05, .45 * (-1) ** (b + k))
for t, v in [(0, .7), (at(0, 2), .9), (3.5, .5), (at(1, 4), .5), (at(2, 4), 1.1), (11.5, .5), (at(3, 5), 1), (15, .6), (at(4, 9), 1.1), (19.75, .5), (at(5, 5), .9), (at(5, 12), 1.1), (25, .6), (at(6, 5), .5), (at(6, 7), .8)]: boom(t, v)
for t in [at(0, 2), at(2, 4), at(3, 5), at(4, 9), at(5, 5), at(5, 12)]: brass(t, [n + 12 for n in notes(t)[1:4]], .1)
brass(at(6, 5), (62, 67, 71), .08); brass(at(6, 7), (67, 71, 74), .1, 1.2)
for t in (3.5, 8, 11.5, 19.75): whoosh(t)
for t in (15, 25): paper(t - .02, .3); whoosh(t, .4, .2)   # ticket tears
for t in (at(1, 4), at(1, 4) + .3): paper(t, .15)          # tickets slide in
shutter(at(1, 7) + .1, .3)                                 # stamp
for t, d in [(at(2, 4), .8), (at(4, 9), 1), (at(5, 12), 1.1)]: riser(t, d, .18)
for i in range(18): tick(at(4, 6) + i * .045, .07, .3)     # ticket rolls
for i in range(30): tick(at(5, 9) + i * .032, .07, -.4)    # ticket stack
for l in words:
    for w, t in l['words']: tick(t, .1, rng.uniform(-.4, .4))
a, b = int(25 * SR), int(27.2 * SR); dry[a:b] *= .8; wet[a:b] *= .8  # the last question is quiet
dry *= .38; wet *= .38  # keeps the voice at least 9 dB above the music
if __name__ == '__main__': master(here, DUR)
