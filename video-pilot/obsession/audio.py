"""Score for the Obsession Short: heartbeat, low drone, high strings. 120 BPM, so cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3.25, (33, 45, 52)), (3.25, 1.75, (29, 41, 48, 56)), (5, 3.5, (33, 45, 51, 57)), (8.5, 2.5, (28, 40, 47)), (11, 2, (36, 48, 55, 59)), (13, 1.7, (33, 45, 52)), (14.7, 2.3, (29, 41, 48, 57)), (17, 2.75, (31, 43, 50, 58)), (19.75, 3.1, (28, 40, 47, 56)), (22.85, 1.9, (32, 44, 50)), (24.75, 1.35, (33, 45, 52)), (26.1, 2.9, (29, 41, 48, 57, 60))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 3 <= t < 3.25 or 5 <= t < 5.42 or 9.4 <= t < 9.66 or 14.4 <= t < 14.7 or 22.85 <= t < 24.75 or 25.75 <= t < 26.1 or t >= 28
for t in np.arange(0, 28.5, 1):  # heartbeat: two soft thumps
    if not (3 <= t < 3.25 or 14.4 <= t < 14.7): kick(t, .5); kick(t + .25, .3)
for i in range(8 * 28):  # pulsing low string
    t = i * .125
    if quiet(t) or t < 3.25: continue
    x = T(.14); f = 440 * 2 ** ((root(t) + 12 * (1 + (i % 8 == 6)) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 7)), 0, 850) * np.exp(-x * 22) * np.minimum(1, x * 400), t, .11 * (1 if i % 4 == 0 else .5), .25 * (-1) ** i, .15)
def strings(t, d, n, vol):  # high, slightly sour strings that swell
    x = T(d); s = sum(np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * x * (1 + .0012 * k) + 3 * np.sin(2 * np.pi * 5.6 * x + k) * .12) for k, m in enumerate(n)); add(filt(s, 300, 5000) * (x / d) ** 1.6 * np.minimum(1, (d - x) / .06), t, vol, .15, .7)
strings(1.2, 2.05, (81, 82), .045); strings(5.42, 1, (81, 87), .03); strings(13, 1.7, (81, 82), .045); strings(22.85, 1.8, (80, 81, 86), .05); strings(24.75, 1.35, (81, 82), .045)
for i, n in enumerate((69, 72, 71, 68) * 2): x = T(1.2); add(np.sin(2 * np.pi * 440 * 2 ** ((n + 12 - 69) / 12) * x) * np.exp(-x * 4), 5.5 + i * .375, .05, .3 * (-1) ** i, .8)  # music box
for t in np.arange(15, 22.5, .5): add(filt(noise(.05), 6000) * np.exp(-T(.05) * 90), t + .25, .045, .2, .1)
for t, v in [(0, .7), (3.25, 1.3), (5.42, 1), (7.41, .5), (8.5, .5), (9.66, 1.1), (11, .5), (12.1, .9), (13, .5), (14.7, 1.2), (17, .4), (17.63, 1.1), (18.4, .7), (19.75, .5), (21.44, 1), (23.46, .9), (24.75, .7), (26.1, 1.3)]: boom(t, v)
for t in [5, 6.25, 8.5, 11, 13, 17, 19.75, 22.85, 24.75]: whoosh(t)
for t, d in [(3.25, 1.6), (9.66, 1), (14.7, 1.3), (21.44, 1.2), (26.1, 1.3)]: riser(t, d, .22)
for t in (3.25, 9.66, 14.7, 26.1): glitch(t)
for t in (12.1, 17.63): paper(t, .3)
shutter(17.05)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .12, rng.uniform(-.4, .4))
if __name__ == '__main__':
    dry *= .4; wet *= .4  # keeps the voice at least 9 dB above the music
    master(here, 29)
