"""Score for the Backrooms Short. 120 BPM. A fluorescent-lamp hum runs under everything and drops out at the end."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 2.75, (33, 45, 52)), (2.75, 2, (32, 44, 51, 56)), (4.75, 4.5, (33, 45, 52, 60)), (9.25, 3.25, (29, 41, 48, 56)), (12.5, 4.5, (31, 43, 50, 58)), (17, 3.5, (36, 48, 55, 63)), (20.5, 4.4, (29, 41, 48, 57)), (24.9, 1.35, (31, 43, 50, 59)), (26.25, 3.25, (33, 45, 52, 58))]
for t, d, n in SECT: chord(t, d, n, .036)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
x = T(29); flick = np.where((x > 28.45) & (np.floor(x / .06).astype(int) % 3 == 0), .3, 1)  # lamp hum
add(sum(np.sin(2 * np.pi * 120 * h * x + h) / h ** .8 for h in (1, 2, 3, 5, 8)) * np.minimum(1, x * 4) * flick, 0, .012, .1, .2)
quiet = lambda t: 2.5 <= t < 2.75 or 3.6 <= t < 3.91 or 10 <= t < 10.36 or 15.1 <= t < 15.37 or 18.4 <= t < 18.73 or 23.6 <= t < 23.89 or t >= 26.25
for i in range(16 * 14):  # muted pulse, two notes a beat
    t = i * .125
    if quiet(t) or i % 4 == 0: continue
    y = T(.14); f = 440 * 2 ** ((root(t) + 12 + (7 if i % 8 == 6 else 0) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * y) / h for h in range(1, 6)), 0, 620) * np.exp(-y * 24) * np.minimum(1, y * 400), t, .12 * (1 if i % 2 == 0 else .55), .3 * (-1) ** i, .2)
for t in np.arange(0, 26.25, .5):
    if not quiet(t): kick(t)
for t in np.arange(.75, 26, 1):  # brushed clap
    if not quiet(t): add(filt(noise(.14), 1200, 6000) * np.exp(-T(.14) * 32), t + .25, .06, .1, .6)
for i, t in enumerate(np.arange(4.75, 29, 2)):  # distant detuned music-box note
    y = T(1.6); f = 440 * 2 ** ((root(t) + 48 + (0, 3, 7, 6)[i % 4] - 69) / 12); add(np.sin(2 * np.pi * f * y + .8 * np.sin(2 * np.pi * 5 * y)) * np.exp(-y * 3.2), t, .04, (-1) ** i * .5, 1)
for t, v in [(0, .7), (.85, 1), (2.75, .6), (3.91, 1.2), (4.75, .5), (6, .5), (9.49, 1.1), (10.36, .6), (12.65, 1), (14.6, .5), (15.37, .9), (17, .5), (18.73, .75), (20.5, .5), (21.34, .7), (23.89, 1.2), (24.89, .5), (27.02, .9), (28.45, 1.1)]: boom(t, v)
for t in (2.75, 4.75, 9.25, 12.5, 17, 20.5, 26.25): whoosh(t)
for t, d in [(3.91, 1), (15.37, .8), (18.73, .6), (23.89, 1.2)]: riser(t, d, .22)
for t in (2.75, 6, 10.36, 14.6, 22.63, 27.02): glitch(t, .13, .1)
for t in (28.45, 28.67): add(filt(noise(.06), 700, 5000) * np.exp(-T(.06) * 60), t, .3, 0, .8)  # breakers dropping
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .13, rng.uniform(-.4, .4))
for i in range(20): tick(17.75 + .9 * (i / 20) ** 1.6, .08, .2)  # opening counter
dry *= .34; wet *= .34  # keeps the voice at least 9 dB above the music
master(here, 29.5)
