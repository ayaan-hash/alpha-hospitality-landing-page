"""Score for The Blue Link. 107 BPM (a beat is 0.56 s), E minor. It lifts on the reveal and brightens when the story turns to people."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *
L = json.load(open(os.path.join(here, 'words.json')))['lines']; at = lambda i: L[i]['scene']; word = lambda l, i: L[l]['words'][i][1]
DUR, B = 54.5, .56; REVEAL, CHASE, HUMAN, END = at(4), at(9), at(10), L[12]['end'] + .15
midi = lambda n: 440 * 2 ** ((n - 69) / 12)
MINOR = [(40, 52, 59, 64, 67), (36, 55, 60, 64, 67), (43, 55, 59, 62, 67), (38, 54, 57, 62, 66)]    # Em C G D
MAJOR = [(43, 55, 59, 62, 67), (38, 54, 57, 62, 66), (40, 55, 59, 64, 67), (36, 55, 60, 64, 67)]    # G D Em C
def harmony(t):
    bright = t >= HUMAN; k = int((t - (HUMAN if bright else 0) + 1e-6) // (4 * B)); return (MAJOR if bright else MINOR)[k % 4]
def keys(t, n, vol, pan=0, d=1.1):  # soft electric piano
    x = T(d); f = midi(n); add(np.sin(2 * np.pi * f * x + 1.1 * np.exp(-x * 7) * np.sin(2 * np.pi * 2 * f * x)) * np.exp(-x * 4.2) * np.minimum(1, x * 250), t, vol, pan, .45)
def bell(t, n, vol, d=2.0):
    x = T(d); f = midi(n); add((np.sin(2 * np.pi * f * x) + .18 * np.sin(2 * np.pi * 2 * f * x)) * np.exp(-x * 1.7) * np.minimum(1, x * 60), t, vol, .15, .7)
def bass(t, n, vol, d=.5):
    x = T(d); f = midi(n); add((np.sin(2 * np.pi * f * x) + .25 * np.sin(4 * np.pi * f * x)) * np.exp(-x * 4) * np.minimum(1, x * 120), t, vol, 0, .05)
def click(t, vol=.3): [add(filt(noise(.025), 1500, 9000) * np.exp(-T(.025) * 260), t + d, vol * v, 0, .1) for d, v in ((0, 1), (.075, .7))]

n = 0
for t0, t1 in ((0, HUMAN), (HUMAN, END)):
    t = t0
    while t < t1 - .01: chord(t, min(4 * B, t1 - t) + .3, harmony(t)[1:], 0.024 if t < REVEAL - .1 else .026); t += 4 * B
chord(END, DUR - END, (43, 55, 59, 62, 67), .03)
PAT = [1, 3, 2, 4, 3, 2, 4, 3]
for i in range(int(END / (B / 2))):
    t = i * B / 2; h = harmony(t); lift = REVEAL <= t; calm = CHASE <= t < HUMAN
    if REVEAL - 2 * B <= t < REVEAL: continue                       # a breath before the reveal
    if lift or i % 2 == 0: keys(t, h[PAT[i % 8]] + 12 * (t >= HUMAN), .1 if lift else .12, .35 * (-1) ** i)
    if lift and not calm:
        if i % 4 == 0: kick(t, .26)
        if i % 4 == 2: add(filt(noise(.09), 1800, 8000) * np.exp(-T(.09) * 45), t, .075, .1, .3)
        if i % 2 == 1: add(filt(noise(.04), 7000) * np.exp(-T(.04) * 110), t, .035, -.2, .1)
        if i % 4 in (0, 3): bass(t, h[0] - (12 if h[0] > 40 else 0), .3)
    elif calm and i % 8 == 0: bass(t, h[0], .26, 1.2)
for k, m in enumerate((79, 78, 74, 71, 74, 76, 79, 83)):            # the tune arrives with the people
    if HUMAN + k * 2.5 * B < END: bell(HUMAN + k * 2.5 * B, m, .075)
for k, m in enumerate((67, 71, 74, 79, 83)): bell(END + .7 + k * B / 2, m, .08, 2.4)
# small sounds that belong to things on screen
click(word(0, 7) + .2); click(word(6, 3), .2); paper(at(8), .16); paper(word(8, 7), .24); whoosh(REVEAL, .8, .12); whoosh(at(5) + .8, .5, .1); whoosh(HUMAN, .7, .12); whoosh(END + .35, .6, .12); whoosh(END + 1.1, .6, .12)
for i in range(15): tick(at(3) + .1 + i * .06, .05, (i % 5 - 2) * .3)
for i in range(4): tick(word(6, 9) + i * .13, .08, (i - 1.5) * .3)
for i in range(18): tick(at(1) + .15 + i * .05, .04, .1)
for bus in (dry, wet): bus *= .58    # keeps the voice at least 9 dB above the music
master(here, DUR)
