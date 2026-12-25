"""Score for the Tom Holland Short. 120 BPM: funky off-beat bass, finger snaps and cash-register bells."""
import os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *
import json

SECT = [(0, 2.5, (38, 50, 57, 65)), (2.5, 2, (41, 53, 60)), (4.5, 2.75, (34, 46, 53, 62)), (7.25, 3.2, (38, 50, 57, 65)), (10.45, 2.05, (43, 55, 62)), (12.5, 1.5, (36, 48, 55, 64)), (14, 2.75, (34, 46, 53, 62)), (16.75, 1.25, (41, 53, 60)), (18, 2.25, (38, 50, 57, 65)), (20.25, 1.85, (43, 55, 62, 70)), (22.1, 1.35, (33, 45, 52)), (24.42, 2.08, (38, 50, 57, 65, 69))]
for t, d, n in SECT: chord(t, d, n, .032)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 2.3 <= t < 2.5 or 10.2 <= t < 10.45 or 17.8 <= t < 18 or 23.45 <= t < 24.42 or t >= 25.8
STEP = {0: 0, 3: 12, 6: 0, 7: 10, 10: 12, 11: 7, 14: 10}  # sixteenth-note riff over two beats groups
for i in range(int(26 / .125)):
    t = i * .125
    if quiet(t) or i % 16 not in STEP: continue
    x = T(.17); f = 440 * 2 ** ((root(t) + STEP[i % 16] - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 950) * np.exp(-x * 15) * np.minimum(1, x * 400), t, .15, .1, .08)
for t in np.arange(0, 26, .5):
    if quiet(t): continue
    if (t * 2) % 2 == 0: kick(t)
    else: add(filt(noise(.09), 1600, 5200) * np.exp(-T(.09) * 55), t, .16, .25, .45)  # snap
    add(filt(noise(.05), 7000) * np.exp(-T(.05) * 90), t + .25, .045, -.25, .1)
def bell(t, vol=.2):  # cash register
    x = T(1.1); add((np.sin(2 * np.pi * 2093 * x) + .6 * np.sin(2 * np.pi * 3136 * x) + .3 * np.sin(2 * np.pi * 5274 * x)) * np.exp(-x * 6), t, vol * .5, .2, .4); tick(t - .07, vol, -.2)
for t, v in [(0, .7), (1.12, .8), (2.5, .7), (5.2, .9), (6.4, .8), (9.34, 1.1), (10.45, 1), (13.1, .9), (17.31, .9), (18, 1), (18.34, .9), (22.1, .8), (24.42, 1.3)]: boom(t, v)
for t in (1.12, 9.34, 10.54, 18.34, 24.44): bell(t)
for t in (4.5, 7.25, 12.5, 16.75, 20.25): whoosh(t + .1, .35, .22); paper(t, .3)
for t, d in [(9.34, 1), (18, 1), (24.42, .95)]: riser(t, d, .22)
for t in (2.5, 14, 24.42): glitch(t, .15, .12)
shutter(4.8)
for i in range(28): paper(14.6 + i * .055, .05); tick(14.85 + i * .055, .07, (i % 4 - 1.5) * .4)  # tickets landing
for l in json.load(open(os.path.join(here, 'words.json')))['lines']:
    for w, t in l['words']: tick(t, .09, rng.uniform(-.4, .4))
dry *= .3; wet *= .3  # voice measured at least 9 dB above the music on every line
if __name__ == '__main__': master(here, 26.5)
