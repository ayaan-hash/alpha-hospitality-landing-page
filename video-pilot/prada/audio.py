"""Score for the Prada 2 Short: a glossy catwalk-house groove at 120 BPM with camera shutters, so cuts land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *
DUR = 31
# minor-ninth stabs, one chord per two seconds or per scene: (start, length, notes)
SECT = [(0, 2.75, (45, 52, 60, 64, 71)), (2.75, 2.25, (41, 48, 57, 64, 67)), (5, 2.5, (38, 45, 53, 60, 64)), (7.5, 2.25, (43, 50, 59, 62, 69)), (9.75, 2.5, (45, 52, 60, 64, 71)), (12.25, 2.75, (41, 48, 57, 60, 67)), (15, 1.85, (38, 45, 53, 60, 64)), (16.85, 1.65, (40, 47, 56, 62, 66)), (18.5, 3.5, (45, 52, 60, 64, 71)), (22, 3, (41, 48, 57, 64, 67)), (25, 1.95, (38, 45, 53, 60, 64)), (26.95, 1.55, (43, 50, 59, 62, 69)), (28.5, 2.5, (45, 52, 60, 64, 71))]
notes = lambda t: [n for s, d, n in SECT if s <= t][-1]
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
quiet = lambda t: 6.5 <= t < 6.8 or 13.05 <= t < 13.6 or 18.25 <= t < 18.5 or 26.5 <= t < 26.95 or t >= 30.25
for t, d, n in SECT: chord(t, d, n[:4], .016)
for i in range(int(DUR * 4)):                                   # sixteenth-note grid, two steps per eighth
    t = i * .25
    if quiet(t): continue
    if i % 2 == 0: kick(t, .42)
    else:
        add(filt(noise(.09), 7000) * np.exp(-T(.09) * 42), t, .07, .15, .1)          # open hat on the off-beat
        x = T(.22); f = hz(notes(t)[0]); add(np.tanh(1.6 * (np.sin(2 * np.pi * f * x) + .4 * np.sin(4 * np.pi * f * x))) * np.exp(-x * 9) * np.minimum(1, x * 300), t, .2, 0, .03)
    if i % 4 == 2: add(filt(noise(.18), 900, 6000) * np.exp(-T(.18) * 24), t, .08, 0, .5)       # clap on two and four
    if i % 8 in (0, 3, 6):                                       # electric-piano stab
        x = T(.5)
        for k, n in enumerate(notes(t)[1:]): f = hz(n + 12); add((np.sin(2 * np.pi * f * x + 1.2 * np.exp(-x * 14) * np.sin(4 * np.pi * f * x))) * np.exp(-x * 7) * np.minimum(1, x * 500), t, .045, (k - 1.5) * .4, .45)
for t in np.arange(.125, 30, .25):                               # light shaker
    if not quiet(t): add(filt(noise(.03), 8000) * np.exp(-T(.03) * 110), t, .03, -.3, .05)
for t, v in [(0, .8), (5, .7), (6.8, 1.1), (9.05, .7), (11.4, .8), (13.62, 1), (15.96, 1), (18.5, 1.2), (19.1, .5), (23.95, 1.2), (26.96, 1.2), (29.22, 1.1)]: boom(t, v)
for t in [2.7, 5, 7.5, 9.75, 12.25, 15, 16.85, 22, 25, 28.5]: whoosh(t)
for t, d in [(6.8, 1.2), (15.96, .9), (18.5, 1.3), (23.95, 1.4), (26.96, 1.2), (29.22, .7)]: riser(t, d, .2)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()
for t in map(float, re.search(r'const hits = \[([^\]]+)', src)[1].split(',')): shutter(t, .3)   # one shutter per camera flash
for t in (3.65, 4.05, 4.36): paper(t, .16); tick(t, .3, (t - 4) * 1.2)                                # price tags
for i in range(22): tick(19.2 + 1.2 * (i / 22) ** 1.5, .09, .2)                                       # ticket counter
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .1, rng.uniform(-.4, .4))
dry *= .34; wet *= .34  # keeps the voice at least 9 dB above the music
if __name__ == '__main__': master(here, DUR)
