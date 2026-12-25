"""Score for the George Lucas Short: a bright 1970s groove at 120 BPM, so cuts in scenes.js land near beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3.6, (38, 50, 57, 62)), (3.6, 1.9, (43, 55, 59, 62)), (5.5, 4, (35, 47, 54, 62)), (9.5, 4, (40, 52, 55, 59)), (13.5, 2, (45, 57, 61, 64)), (15.5, 3.75, (38, 50, 57, 66)), (19.25, 3.45, (35, 47, 54, 62)), (22.7, 2.55, (43, 55, 59, 66)), (25.25, 2.75, (38, 50, 57, 62, 66))]
for t, d, n in SECT: chord(t, d, n, .03)
sect = lambda t: [n for s, d, n in SECT if s <= t][-1]
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
quiet = lambda t: 1.75 <= t < 2.1 or 12 <= t < 12.37 or 17.9 <= t < 18.2 or 22.75 <= t < 23.2 or t >= 26.75
RIFF = [0, None, 0, 12, None, 7, 10, 12, 0, None, 0, 7, None, 12, 10, 7]  # octave bass line in eighths and sixteenths
for i in range(8 * 27):
    t = i * .125; k = RIFF[i % 16]
    if quiet(t) or k is None: continue
    x = T(.17); f = hz(sect(t)[0] + k); add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 8)), 0, 1100) * np.exp(-x * 15) * np.minimum(1, x * 400), t, .15, .1 * (-1) ** i, .08)
for i in range(4 * 27):  # clipped off-beat electric-piano stabs
    t = i * .25
    if i % 4 not in (1, 3) or quiet(t): continue
    for n in sect(t)[1:]:
        x = T(.22); f = hz(n + 12); add(np.sin(2 * np.pi * f * x + 1.6 * np.exp(-x * 18) * np.sin(2 * np.pi * f * 2 * x)) * np.exp(-x * 14), t, .045, .35 if i % 4 == 1 else -.35, .35)
for t in np.arange(0, 26.75, .5):
    if not quiet(t): kick(t)
for t in np.arange(.25, 26.75, .25):
    if not quiet(t): add(filt(noise(.05), 6500) * np.exp(-T(.05) * (60 if t % .5 else 120)), t, .045, .2, .1)
for t in np.arange(.5, 26.75, 1):
    if not quiet(t): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, .07, 0, .5)
for t, v in [(0, 1), (2.1, 1.1), (4.51, .8), (8.19, .8), (10.47, .7), (12.37, .8), (12.58, .8), (14.41, .7), (18.2, 1.3), (19.56, .9), (21.86, .7), (23.2, 1.4), (25.88, .8)]: boom(t, v)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()
for t in [float(v) for v in re.findall(r'(\d+\.?\d*): \[\'', src[src.index('const enter'):src.index('const punch')])]: whoosh(t)
for t, d in [(2.1, 1), (18.2, 1.2), (23.2, 1.6)]: riser(t, d, .24)
for m in re.finditer(r"\['[^']*', (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .12, rng.uniform(-.4, .4))
for i, n in enumerate((74, 78, 81, 86)):  # cash-register sparkle on the four billion
    x = T(.7); add(np.sin(2 * np.pi * hz(n) * x) * np.exp(-x * 6), 23.55 + i * .07, .07, (i - 1.5) * .3, .5)
dry *= .33; wet *= .33  # keeps the voice at least 9 dB above the music
master(here, 28)
