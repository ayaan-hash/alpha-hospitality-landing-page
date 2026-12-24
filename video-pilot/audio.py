"""Score for the Altman pilot. 120 BPM, so cuts in scenes.js land on beats."""
from synth import *

# Bed: a dark minor drone and a muted pulse. Chords change on section turns.
for t, d, n in [(0, 4, (38, 45)), (4, 2, (38, 45, 50, 53)), (6, 3, (34, 46, 50)), (9, 2, (33, 45)), (11, 4, (38, 45, 53)), (15, 2.5, (34, 46, 53)), (17.5, 3.75, (31, 43, 50, 58)), (21.5, 2.5, (38, 50, 57, 62)), (24, 2.5, (34, 46, 53)), (26.5, 3.5, (38, 45, 50))]:
    chord(t, d, n, .034 if t else .026)
root = lambda t: 38 if t < 6 else 34 if t < 9 else 33 if t < 11 else 38 if t < 15 else 34 if t < 17.5 else 31 if t < 21.5 else 38 if t < 24 else 34
for i in range(8 * 4 - 16, 212):  # sixteenth-note bass pulse, 4 s to 26.5 s
    t = i * .125 + 2
    if t < 4 or t >= 26.5 or 21.12 < t < 21.5 or 9 <= t < 10: continue
    x = T(.16); f = 440 * 2 ** ((root(t) + 12 - 69) / 12); acc = 1 if i % 4 == 0 else .5
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 7)), 0, 700 + 500 * (17.5 <= t < 21.5)) * np.exp(-x * 20) * np.minimum(1, x * 400), t, .13 * acc, .25 * (-1) ** i, .12)
for t in np.arange(4, 26.5, .5):
    if not (9 <= t < 11 or 21 < t < 21.5): kick(t)

# Hits and details, matched to the picture.
for t, v in [(2, .45), (4, 1.25), (6, .4), (11, .75), (13, .5), (15, .8), (17.5, .45), (21.5, 1.2), (26.5, .8), (28.55, .5)]: boom(t, v)
for t in (2, 4, 6, 9, 11, 15, 17.5, 21.5, 24): whoosh(t)
riser(4, 1.6, .24); riser(21.4, 2.2, .3); riser(11, .9, .14)
for t in (2.05, 3.98, 11, 15, 17.5, 24.9, 25.15, 25.4): glitch(t)
for t in (.1, .28, .46, .8, .92, 1.22, 1.44, 1.54, 2.5, 2.7, 3.15, 3.35, 9.2, 9.4, 9.6, 9.8, 9.98, 10.12, 13.15, 13.35, 13.75, 13.95, 14.12, 15.05, 15.22, 15.39, 15.56, 17.65, 17.82, 18, 18.35, 18.9, 19.35, 19.5, 21.75, 21.95, 22.55, 22.72, 22.88, 24.15, 24.3, 24.42, 24.58, 24.85, 25): tick(t, .16, rng.uniform(-.4, .4))
for t in (15.75, 16.2, 2.9): shutter(t)
paper(6.1); paper(6.9, .3); paper(7.45, .25)
for i in range(16): tick(11.8 + .8 * (i / 16) ** 1.6, .1, .2)
for i in range(110): tick(19.3 + 2 * rng.beta(2, 2), .035, rng.uniform(-.7, .8))
for i in range(12): add(filt(noise(.05), 900, 6000) * np.exp(-T(.05) * 60), 9.1 + i * .15, .09, (-1) ** i * .3, .1)

master(os.path.dirname(os.path.abspath(__file__)), 30)
