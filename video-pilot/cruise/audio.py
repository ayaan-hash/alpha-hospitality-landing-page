"""Score for the Tom Cruise Short. 120 BPM: engine rumble, radar pings and a driving bass; the flop line cuts to a cockpit alarm."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 4.25, (28, 40, 52, 55)), (4.25, 4.25, (24, 43, 48, 55)), (8.5, 2.1, (31, 43, 50, 55)), (10.6, 2.15, (26, 45, 50, 57)), (12.75, 2.75, (24, 43, 48, 52)), (15.5, 2.25, (29, 41, 44, 48)), (17.75, 4, (28, 47, 52, 56, 59)), (21.75, 3.25, (33, 45, 52, 57, 61))]
for t, d, n in SECT: chord(t, d, n, .036)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.3 <= t < 1.5 or 10.4 <= t < 10.7 or 15.5 <= t < 17.75 or 21.75 <= t < 22.85 or t >= 24.4
for i in range(8 * 25):  # galloping bass: long, short, short
    t = i * .125
    if quiet(t) or i % 4 == 1: continue
    x = T(.2); f = 440 * 2 ** ((root(t) + 12 - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 9)), 0, 900 if t >= 17.75 else 620) * np.exp(-x * 16) * np.minimum(1, x * 400), t, .14 * (1 if i % 4 == 0 else .6), 0, .1)
for t in np.arange(1.5, 24.5, .5):
    if not quiet(t): kick(t)
for t in np.arange(4.5, 24.5, 1):  # snare
    if not quiet(t): add(filt(noise(.2), 500, 5500) * np.exp(-T(.2) * 22), t, .08, 0, .5)
def jet(t, d=1.3, vol=.4, pan=1):  # flyover: roar that drops in pitch as it passes at t
    x = T(d); e = np.exp(-((x - d * .45) / (d * .2)) ** 2); add(filt(noise(d), 70, 1500) * e, t - d * .45, vol, -.5 * pan, .5)
    p = 900 - 380 / (1 + np.exp(-(x - d * .45) * 14)); add(np.sin(2 * np.pi * np.cumsum(p) / SR) * e, t - d * .45, vol * .12, .5 * pan, .5)
for i, t in enumerate((4.35, 8.6, 12.85, 17.85, 21.85, 23.9)): jet(t, pan=(-1) ** i)
jet(1.7, 2.4, .55)  # night launch
def beep(t, f, d=.1, vol=.09): x = T(d); add(np.sin(2 * np.pi * f * x) * np.minimum(1, np.minimum(x, d - x) * 200), t, vol, 0, .35)
for t in np.arange(15.5, 17.6, .25): beep(t, 1040 if int(t * 4) % 2 else 780)  # cockpit alarm
x = T(.9); add(np.sin(2 * np.pi * np.cumsum(700 * np.exp(-x * 1.8)) / SR) * np.sin(np.pi * x / .9), 15.95, .1, 0, .4)  # falling tone
for t in (.0, 9.72, 13.98, 24.0): beep(t, 1560, .35, .035)  # radar ping
for t, v in [(0, .7), (1.5, 1.2), (4.3, .7), (4.88, 1), (6.84, .7), (9.31, 1), (10.7, 1.2), (11.55, .5), (13.98, .7), (16.02, 1.2), (17.04, .8), (18.11, 1.1), (19.58, 1.2), (22.15, .7), (23.1, 1.3), (23.55, .7)]: boom(t, v)
for t, d in [(1.5, .9), (10.7, .8), (17.75, 1.2), (19.58, 1.0), (22.85, 1.1)]: riser(t, d, .2)
paper(13.98, .3)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?)[,\]]", src[src.index('const scenes'):src.index('const sweeps')]): tick(float(m[1]), .11, rng.uniform(-.4, .4))
for i in range(28): tick(1.5 + 1.2 * (i / 28) ** 1.6, .08, .2)  # dollar counter
for i in range(12): tick(8.5 + i * .0625, .16, (i % 4 - 1.5) * .4)  # split flaps
for i in range(20): tick(18.95 + i * .065, .07, -.4)  # altitude scale
dry *= .34; wet *= .34  # keeps the voice at least 9 dB above the music
master(here, 25)
