"""Score for the King Short. 120 BPM dhol-style groove with plucked strings; ticks follow the caption words."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *
DUR = 29
SECT = [(0, 5, (38, 50, 57, 62)), (5, 3.25, (34, 46, 53, 62)), (8.25, 3.5, (38, 50, 57, 65)), (11.75, 4.75, (31, 43, 50, 58)), (16.5, 5.25, (36, 48, 55, 60)), (21.75, 4.75, (34, 46, 53, 58)), (26.5, 2.5, (38, 50, 57, 62, 66))]
for t, d, n in SECT: chord(t, d, n, .03)
root = lambda t: [n for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 4.75 <= t < 5 or 8.7 <= t < 8.9 or 12.75 <= t < 13.25 or 19.8 <= t < 20.14 or t >= 27.75
def dhol(t, low, vol):
    x = T(.3); f = 62 + 60 * np.exp(-x * 30) if low else 210 + 120 * np.exp(-x * 60)
    add(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * (11 if low else 26)) + filt(noise(.3), 1200, 6000) * np.exp(-x * 70) * .3, t, vol, -.15 if low else .25, .12)
def pluck(t, n, vol, pan):
    x = T(.5); f = 440 * 2 ** ((n - 69) / 12); add(sum(np.sin(2 * np.pi * f * h * x * (1 + .0004 * h * h)) * np.exp(-x * (5 + 3 * h)) / h for h in range(1, 8)) * np.minimum(1, x * 600), t, vol, pan, .35)
for b in range(DUR):  # one-second bar: low hits and rim answers
    for o, low, v in [(0, 1, .36), (.25, 0, .12), (.375, 0, .1), (.5, 1, .26), (.75, 0, .16), (.875, 0, .1)]:
        if not quiet(b + o): dhol(b + o, low, v)
for i in range(DUR * 4):
    t = i * .25
    if not quiet(t) and i % 8 not in (3, 6): pluck(t, root(t)[1 + (i * 2 + i // 4) % (len(root(t)) - 1)] + 12, .075, .35 * (-1) ** i)
for t, v in [(0, .7), (5, .5), (5.44, .9), (8.25, .5), (8.9, .6), (12.35, .7), (13.08, .5), (14.55, 1.1), (16.5, .6), (18.06, .5), (20.14, 1.2), (21.75, .6), (23.26, .6), (24.17, .9), (26.5, .8), (27.75, 1.2)]: boom(t, v)
for t in (5, 8.25, 11.75, 16.5, 21.75, 26.5): whoosh(t)
for t, d in [(14.55, 1.2), (20.14, 1.4), (27.75, 1)]: riser(t, d, .2)
for t in (8.75, 23.4, 23.5, 23.6, 26.6): paper(t)  # card flip, list rows, card fan
for l in json.load(open(os.path.join(here, 'words.json')))['lines']:
    for w, t in l['words']: tick(t, .12, rng.uniform(-.4, .4))
for i in range(30): tick(13.08 + 1.5 * (i / 30) ** 1.6, .06, (i % 5 - 2) * .15)  # cost grid
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, DUR)
