"""Score for the Digger Short. 120 BPM: a low, digging groove that opens into bright chords at the twist."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 1.86, (38, 50, 57)), (1.86, 3.14, (34, 46, 53)), (5, 4.5, (41, 53, 57, 60)), (9.5, 4.75, (36, 48, 55, 58)), (14.25, 3.25, (38, 50, 57, 60)), (17.5, 2.1, (41, 53, 60, 65)), (19.6, 3.4, (34, 46, 53, 58)), (23, 1.4, (33, 45, 49)), (24.4, 3.1, (38, 50, 54, 57, 62)), (27.5, 3, (43, 55, 59, 62))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 3.55 <= t < 3.81 or 23 <= t < 24.4 or 28.2 <= t < 28.48 or t >= 29.6
def pluck(t, note, vol, pan=0):  # short wooden mallet
    x = T(.3); f = 440 * 2 ** ((note - 69) / 12); add((np.sin(2 * np.pi * f * x) + .35 * np.sin(2 * np.pi * f * 3.9 * x) * np.exp(-x * 40)) * np.exp(-x * 14), t, vol, pan, .3)
def shovel(t, vol=.2):  # blade into earth
    add(filt(noise(.22), 500, 5200) * np.exp(-T(.22) * 18), t, vol, .1, .2); add(filt(noise(.3), 80, 900) * np.exp(-T(.3) * 12), t + .06, vol * 1.3, -.1, .15)
for i in range(4 * 31):  # bouncing bass on eighths with a swing step
    t = i * .25
    if t > 30 or quiet(t): continue
    x = T(.2); f = 440 * 2 ** ((root(t) + (12 if i % 8 in (3, 5) else 0) - 57) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 800) * np.exp(-x * 13) * np.minimum(1, x * 300), t, .14 * (1 if i % 4 == 0 else .6), 0, .08)
for i, t in enumerate(np.arange(5, 29.5, .25)):  # mallet pattern
    if quiet(t) or i % 8 in (2, 5, 7): continue
    n = [n for s, d, n in SECT if s <= t][-1]; pluck(t, n[1 + i % (len(n) - 1)] + 24, .06, .4 * (-1) ** i)
for t in np.arange(0, 29.5, .5):
    if not quiet(t): kick(t)
for t in np.arange(5.5, 29.5, 1):
    if not quiet(t): add(filt(noise(.14), 1100, 7000) * np.exp(-T(.14) * 30), t, .07, 0, .4)
for t in (2.3, 2.65, 3, 3.35, 5.53, 14.95, 15.5, 19.6, 21.6): shovel(t)
for t, v in [(0, .7), (1.86, .6), (3.81, 1.3), (5.53, .9), (7.13, 1.2), (9.5, .5), (11.97, 1.1), (13.17, .6), (14.25, .5), (15.66, 1), (17.5, .5), (18.75, 1.1), (19.6, .5), (21.95, .9), (23.54, .8), (25.21, 1.3), (27.8, .9), (28.5, 1.2)]: boom(t, v)
for t in [5, 6.25, 9.5, 14.25, 17.5, 19.6, 23, 27.5]: whoosh(t)
for t, d in [(3.81, 1.5), (7.13, .8), (11.97, 1.5), (25.21, 1.6), (28.5, .6)]: riser(t, d, .22)
for t in (3.81, 7.13, 11.97, 18.75, 25.21): glitch(t)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const cuts')]): tick(float(m[1]), .12, rng.uniform(-.4, .4))
for i in range(18): tick(10.4 + i * 1.5 / 18, .15, .3)  # stack of money
for i, n in enumerate((74, 78, 81, 86, 90)): pluck(25.21 + i * .07, n, .12, (i - 2) * .3)  # sparkle on the nomination
dry *= .3; wet *= .3  # keeps the voice at least 9 dB above the music
master(here, 30.5)
