"""Score for the lightsaber Short. 120 BPM, so cuts in scenes.js land on beats. Blade hums are synthesised here, not film sounds."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

# D minor for Vader, F major for Luke
SECT = [(0, 1.5, (38, 50, 57)), (1.5, 3.25, (41, 53, 60, 69)), (4.75, 3.5, (34, 46, 53, 62)), (8.25, 2.65, (41, 53, 57, 60)), (10.9, 1.85, (38, 50, 53)), (12.75, 2, (43, 55, 58, 62)), (14.75, 3.5, (41, 53, 60, 65)), (18.25, 3, (38, 50, 53, 57)), (21.25, 2.25, (34, 46, 53, 58)), (23.5, 1.1, (36, 48, 55)), (24.6, 3.65, (38, 50, 53, 57)), (28.25, 1.75, (38, 50, 57, 62))]
for t, d, n in SECT: chord(t, d, n, .034)
root = lambda t: [n[0] for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.25 <= t < 1.5 or 10.9 <= t < 12.08 or 18 <= t < 19.38 or 23.5 <= t < 24.6 or t >= 29.25
for i in range(4 * 30):  # pulsing low strings on eighths, accents on 1 and the "and" of 2
    t = i * .25
    if quiet(t): continue
    x = T(.24); f = 440 * 2 ** ((root(t) + (0 if i % 8 not in (3, 6) else 7) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 9)), 0, 620) * np.exp(-x * 9) * np.minimum(1, x * 200), t, .19 * (1 if i % 8 in (0, 3, 6) else .5), .2 * (-1) ** i, .25)
for t in np.arange(0, 29.25, .5):
    if not quiet(t): kick(t)
for t in np.arange(1.5, 29, 1):  # snare-like hit on two and four
    if not quiet(t): add(filt(noise(.18), 700, 5200) * np.exp(-T(.18) * 24), t, .07, 0, .5)
def hum(t, d, f=92, vol=.1, pan=0):  # blade: a buzzing, slowly wavering tone
    x = T(d); w = 1 + .012 * np.sin(2 * np.pi * 3.1 * x); s = sum(np.sin(2 * np.pi * np.cumsum(f * h * w) / SR) / h ** .8 for h in (1, 2, 3, 5)); add(filt(s, 60, 1500) * np.minimum(1, x / .08) * np.minimum(1, (d - x) / .12), t, vol, pan, .2)
def swing(t, f=92, vol=.26, d=.5):  # blade passing: pitch rises then falls
    x = T(d); e = np.sin(np.pi * x / d) ** 2; add(filt(sum(np.sin(2 * np.pi * np.cumsum(f * h * (1 + .7 * e)) / SR) / h for h in (1, 2, 3, 4)), 60, 2400) * e, t - d * .4, vol, 0, .35); whoosh(t + .1, .4, .2)
hum(0, 1.45, 92, .06); hum(1.62, 3.1); hum(13.3, 1.4); hum(21.4, 2.0, 98, .06, -.4); hum(21.4, 2.0, 69, .06, .4); hum(25.13, 3.0, 69, .06); hum(28.3, 1.6, 69, .06)
for t in (4.9, 8.4, 14.9, 21.4, 23.65): swing(t, 92)
for t in (12.12, 12.9, 18.4, 28.4): swing(t, 66, .3)
for t, v in [(0, .7), (1.62, 1.1), (6, .5), (8.25, .4), (12.12, .9), (13.62, .8), (15.16, 1.2), (19.38, 1.2), (22.5, .7), (23.86, .7), (24.6, .8), (26.94, .8), (28.31, .45), (28.91, .8)]: boom(t, v)
for t, d in [(1.6, 1.2), (12.08, 1), (15.16, .9), (19.38, 1), (24.6, .9), (26.94, 1.2)]: riser(t, d, .2)
for t in (1.5, 6, 10.9, 19.38, 24.6): glitch(t)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const wipe')]): tick(float(m[1]), .13, rng.uniform(-.4, .4))
for i in range(5): tick(23.6 + i * .17, .18, (i - 2) * .25)
dry *= .33; wet *= .33  # keeps the voice at least 9 dB above the music
master(here, 30)
