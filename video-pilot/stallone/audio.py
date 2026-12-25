"""Score for the Stallone Short: a slow-burn fight-night groove at 120 BPM with a synthesised ring bell. No existing tune is quoted."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 2.25, (28, 40, 47, 55)), (2.25, 2.75, (33, 45, 48, 52)), (5, 2.5, (28, 40, 47, 55)), (7.5, 2.75, (31, 43, 50, 55)), (10.25, 4.25, (33, 45, 52, 60)), (14.5, 1.5, (28, 40, 47)), (16, 2.25, (36, 48, 52, 55)), (18.25, 3.5, (31, 43, 50, 59)), (21.75, 1.5, (36, 48, 55, 64)), (23.25, 2.73, (33, 45, 52, 57)), (25.98, 2.02, (29, 41, 48, 53)), (28, 2.5, (28, 40, 47, 52, 56))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 14.75 <= t < 15.2 or 8.75 <= t < 9.02 or 23.25 <= t < 24 or t >= 29.75
def bell(t, vol=.2):  # ring bell: inharmonic partials, long decay
    x = T(1.8); add(sum(a * np.sin(2 * np.pi * f * x) * np.exp(-x * k) for f, a, k in ((620, 1, 2.2), (1240, .5, 3), (1687, .45, 3.6), (2480, .3, 5), (3390, .2, 7))) * np.minimum(1, x * 900), t, vol, 0, .35)
def slap(t, vol=.3): add(filt(noise(.09), 250, 4200) * np.exp(-T(.09) * 55), t, vol, 0, .15)  # poster hitting the wall
for bar in np.arange(0, 30, 1.0):  # plucked bass, three notes to the bar
    for off, up, v in ((0, 0, 1), (.375, 0, .55), (.75, 7, .6)):
        t = bar + off
        if quiet(t): continue
        x = T(.3); f = 440 * 2 ** ((root(t) + 12 + up - 69) / 12); add(filt(sum(np.sin(2 * np.pi * f * h * x) / h ** 1.2 for h in range(1, 7)), 0, 900) * np.exp(-x * 9) * np.minimum(1, x * 300), t, .2 * v, 0, .08)
for t in np.arange(0, 29.75, .5):
    if not quiet(t): kick(t, .42 if t % 1 == 0 else .2)
for t in np.arange(.5, 29.75, 1):  # snare on two and four
    if not quiet(t): add(filt(noise(.18), 700, 7000) * np.exp(-T(.18) * 24), t, .09, 0, .4)
for i in range(8 * 30):  # shaker
    t = i * .125
    if not quiet(t): add(filt(noise(.04), 5000) * np.exp(-T(.04) * 100), t, .035 * (1 if i % 2 else .5), .3, .1)
for t, v in [(0, .7), (2.65, .6), (6.55, 1.1), (9.2, 1), (13.6, .9), (15.2, 1.3), (18.3, 1), (20.9, .8), (22.12, .7), (22.4, .7), (26.55, 1.1), (28.3, 1.1)]: boom(t, v)
for t in (0, 15.25, 18.32, 28.02): bell(t)
for t in (2.25, 14.5, 21.75): whoosh(t, .3, .25); slap(t + .22)
for t in (5, 10.25, 18.25, 28): whoosh(t + .1, .35, .3)
for t in (7.5, 16, 23.25): paper(t, .4); paper(t + .12, .3)
for t in (9.2, 18.3, 26.55): slap(t, .45)
for t, d in [(6.55, .9), (13.6, 1.5), (15.2, .6), (22.12, .8)]: riser(t, d, .18)
for i in range(26): tick(5.1 + i * .032, .14, rng.uniform(-.3, .3))  # typewriter
for i in range(30): tick(12.08 + 1.5 * i / 30, .09, .2)  # offer counter
for i in range(16): tick(16.95 + i * .03, .07, .1)  # pen
for l in json.load(open(os.path.join(here, 'words.json')))['lines']:
    for _, t in l['words']: tick(t, .09, rng.uniform(-.4, .4))
dry *= .37; wet *= .37  # keeps the voice at least 9 dB above the music
master(here, 30.5)
