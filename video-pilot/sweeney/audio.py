"""Score for the Sydney Sweeney Short: bright, bouncy, 120 BPM. Till bells on the money, paper sounds on the ticket slides."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *
END = 30
SECT = [(0, 3.7, (36, 48, 52, 55)), (3.7, 1.8, (33, 45, 52, 60)), (5.5, 4.5, (29, 41, 48, 57)), (10, 2.68, (31, 43, 50)), (12.68, 3.32, (36, 48, 55, 64)), (16, 2.15, (33, 45, 52)), (18.15, 2.35, (29, 41, 48, 57, 64)), (20.5, 3.25, (31, 43, 50, 59)), (23.75, 2.75, (33, 45, 52, 60)), (26.5, 1.96, (29, 41, 48)), (28.46, 1.54, (36, 48, 52, 55, 62))]
for t, d, n in SECT: chord(t, d, n, .03)
root = lambda t: [n for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 4.6 <= t < 4.83 or 7.75 <= t < 7.96 or 17.75 <= t < 18.9 or 22 <= t < 22.3 or 28.25 <= t < 28.46 or t >= 29.4
def pluck(t, note, vol, pan=0):
    x = T(.3); f = 440 * 2 ** ((note - 69) / 12); add(sum(np.sin(2 * np.pi * f * h * x) * np.exp(-x * (9 + 5 * h)) / h for h in range(1, 6)), t, vol, pan, .35)
def till(t, vol=.16):  # cash-register bell
    for k, d in ((0, 0), (1, .07)):
        x = T(.9); add(sum(np.sin(2 * np.pi * f * x) * np.exp(-x * e) for f, e in ((2093 * 1.33 ** k, 6), (4186, 9), (5588, 12))) * .5, t + d, vol, .15, .4)
for i in range(END * 4):  # bass bounces on eighths, plucks answer off the beat
    t = i * .25
    if quiet(t): continue
    n = root(t); x = T(.2); f = 440 * 2 ** ((n[0] + 12 * (i % 2) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 700) * np.exp(-x * 14) * np.minimum(1, x * 300), t, .2, 0, .08)
    if i % 2: pluck(t, n[1 + (i // 2) % (len(n) - 1)] + 24, .07, .4 * (-1) ** (i // 2))
for t in np.arange(0, END, .5):
    if not quiet(t): kick(t); add(filt(noise(.05), 6500) * np.exp(-T(.05) * 90), t + .25, .045, .2, .1)
for t in np.arange(.5, END, 1):
    if not quiet(t): add(filt(noise(.14), 1000, 7000) * np.exp(-T(.14) * 30), t, .07, 0, .4)
for t, v in [(0, .7), (2.04, .8), (4.83, 1.1), (7.96, .9), (11.16, .7), (13.48, .9), (18.91, 1.2), (22.3, 1.2), (28.46, 1)]: boom(t, v)
for t in (7.96, 11.16, 14.5, 18.98, 22.3): till(t)
for t in (3.7, 5.5, 10, 16, 20.5, 23.75, 26.5): whoosh(t, .4); paper(t, .2)
for t in (25.1, 25.4): tick(t, .3); pluck(t, 84 + (t > 25.2) * 5, .1)
for t, d in ((4.83, .9), (18.91, 1), (22.3, 1)): riser(t, d, .2)
for l in json.load(open(os.path.join(here, 'words.json')))['lines']:
    for _, t in l['words']: tick(t, .1, rng.uniform(-.4, .4))
for i in range(9): tick(13.48 + i * .13, .25, (i % 3 - 1) * .4)   # tickets landing
for i in range(25): tick(20.5 + i * .07, .13, -.4 + i * .02)      # stacks growing
dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
master(here, END)
