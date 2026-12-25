"""Score for the Barbie paint Short: a bright pluck groove at 120 BPM that drains out, freezes, then comes back."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

hz = lambda n: 440 * 2 ** ((n - 69) / 12)
SECT = [(0, 3.75, (41, 53, 57, 60)), (3.75, 2.75, (38, 50, 53, 57)), (6.5, 3.25, (34, 46, 50, 53)), (9.75, 1.25, (36, 48, 52)), (11, 2.5, (33, 45, 48)), (13.5, 3.15, (29, 41, 44, 48)), (16.65, 2.1, (31, 43, 46)), (18.75, 1.07, (36, 48, 52, 55)), (19.82, 2.93, (41, 53, 57, 60)), (22.75, 2.9, (34, 46, 50, 57)), (25.65, 1.1, (36, 48, 52, 58)), (26.75, 2.5, (41, 53, 57, 60, 67))]
for t, d, n in SECT: chord(t, d, n, .03)
sect = lambda t: [n for s, d, n in SECT if s <= t][-1]
cold = lambda t: 11 <= t < 18.75
quiet = lambda t: 1.4 <= t < 1.6 or 9.75 <= t < 10.2 or 18.75 <= t < 19.82 or 25.65 <= t < 26.75 or t >= 28.25
def pluck(t, n, vol, pan):  # short, round, a little woody
    x = T(.4); f = hz(n); add((np.sin(2 * np.pi * f * x + 1.6 * np.exp(-x * 30) * np.sin(4 * np.pi * f * x)) + .25 * np.sin(6 * np.pi * f * x)) * np.exp(-x * 11) * np.minimum(1, x * 500), t, vol, pan, .3)
def drop(t, vol=.2, pan=0, f0=420):  # a drip landing: quick upward chirp
    x = T(.16); add(np.sin(2 * np.pi * np.cumsum(f0 + 900 * (x / .16) ** 2) / SR) * np.exp(-x * 26) * np.minimum(1, x * 300), t, vol, pan, .45)
def pour(t, d=.7, vol=.3):  # thick liquid, loudest at t
    x = T(d); lfo = 1 + .5 * np.sin(2 * np.pi * 11 * x + 3 * np.sin(2 * np.pi * 3 * x)); add(filt(noise(d), 120, 1100)[:len(x)] * lfo * np.sin(np.pi * x / d) ** 1.5, t - d / 2, vol, 0, .3)
    for i in range(6): drop(t - .15 + i * .07, .09, rng.uniform(-.6, .6), rng.uniform(260, 700))
def crackle(t, d=.6, vol=.16):  # ice
    for a in np.sort(rng.random(26)) ** 1.4 * d: add(filt(noise(.02), 2600, 14000) * np.exp(-T(.02) * 260), t + a, vol * rng.uniform(.4, 1), rng.uniform(-.7, .7), .5)
for i in range(4 * 29):  # sixteenth-feel pluck line over the chord
    t = i * .25; n = sect(t)
    if quiet(t): continue
    if not cold(t): pluck(t, n[1 + i % (len(n) - 1)] + 12 * (1 + (i % 8 in (3, 6))), .1 if i % 2 else .14, .35 * (-1) ** i)
    elif i % 2 == 0: pluck(t, n[1 + i // 2 % (len(n) - 1)] + 24, .06, .5 * (-1) ** (i // 2))
for i in range(4 * 29):  # bass
    t = i * .25
    if quiet(t) or (cold(t) and i % 4) or i % 8 in (1, 4): continue
    x = T(.22); f = hz(sect(t)[0]); add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 650) * np.exp(-x * 9) * np.minimum(1, x * 300), t, .16, 0, .05)
for t in np.arange(0, 28.25, .5):
    if not quiet(t) and not (cold(t) and t % 1): kick(t, .36)
for t in np.arange(.5, 28.25, 1):  # clap
    if not quiet(t) and not cold(t): add(filt(noise(.14), 1100, 7000) * np.exp(-T(.14) * 30), t, .07, 0, .4)
for t in np.arange(.25, 28.25, .5):
    if not quiet(t) and not cold(t): add(filt(noise(.04), 7000) * np.exp(-T(.04) * 100), t, .045, .2, .1)
for t, v in [(0, .8), (4.67, .5), (5.7, .9), (7.7, .6), (10.2, .9), (12.39, 1.1), (14.25, .8), (14.99, .6), (16.65, .7), (19.12, .9), (19.82, .6), (21.41, 1.1), (23.34, .5), (24.34, 1.2), (25.98, .7), (26.79, 1.2)]: boom(t, v)
for t in (3.75, 13.5, 22.75): pour(t)
for t in (6.5, 9.75, 18.75): whoosh(t, .45, .24)
for t, d in [(10.2, .5), (21.41, 1.2), (24.34, .9), (26.79, 1.1)]: riser(t, d, .2)
for t in (5.7, 14.87, 19.82, 25.65): glitch(t, .2, .12)
for i in range(12): drop(8.2 + i * .07 + .28, .16, (i % 3 - 1) * .5, 620 - i * 28)  # cans emptying in turn
for i in range(9): drop(1.65 + i * .13, .1, .2, 700 - i * 45)                      # first can draining
x = T(1.6); add(np.sin(2 * np.pi * np.cumsum(330 * 2 ** (-x * 1.5)) / SR) * (.6 + .4 * np.sin(2 * np.pi * 9 * x)) * np.sin(np.pi * x / 1.6), 10.95, .14, 0, .4)  # the screen drains
crackle(13.6, .8, .1); crackle(15.2, .7, .2); whoosh(17.85, .35, .3)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .11, rng.uniform(-.4, .4))
dry *= .33; wet *= .33  # keeps the voice at least 9 dB above the music
master(here, 29.25)
