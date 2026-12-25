"""Score for the Zendaya Short. 120 BPM, so cuts in scenes.js land on beats."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(here))
from synth import *

SECT = [(0, 3.75, (38, 50, 57, 62, 65)), (3.75, 1.75, (34, 46, 53, 58)), (5.5, 2.25, (41, 53, 57, 60)), (7.75, 2.25, (36, 48, 55, 60, 64)), (10, 3, (38, 50, 57, 62)), (13, 3, (34, 46, 53, 57)), (16, 2, (36, 48, 55, 60)), (18, 2, (41, 53, 60, 65)), (20, 2.95, (34, 46, 53, 58)), (22.95, 1.3, (33, 45, 52)), (24.25, 1.5, (34, 46, 53)), (25.75, 2.25, (38, 50, 57, 62, 66))]
for t, d, n in SECT: chord(t, d, n, .034)
notes = lambda t: [n for s, d, n in SECT if s <= t][-1]
quiet = lambda t: 1.7 <= t < 1.92 or 4.6 <= t < 4.88 or 13 <= t < 14.1 or 22.6 <= t < 23.03 or 24.25 <= t < 25.75 or t >= 27.25
def pluck(t, n, vol, pan):  # short bright mallet
    x = T(.4); f = 440 * 2 ** ((n - 69) / 12); add((np.sin(2 * np.pi * f * x) + .35 * np.sin(2 * np.pi * f * 4 * x) * np.exp(-x * 30)) * np.exp(-x * 11) * np.minimum(1, x * 500), t, vol, pan, .5)
for i in range(4 * 28):  # disco-style octave bass and a rolling mallet pattern
    t = i * .25; N = notes(t)
    if quiet(t): continue
    x = T(.2); f = 440 * 2 ** ((N[0] + 12 * (i % 2) - 69) / 12)
    add(filt(sum(np.sin(2 * np.pi * f * h * x) / h for h in range(1, 6)), 0, 800) * np.exp(-x * 14) * np.minimum(1, x * 400), t, .13, 0, .08)
    for j in (0, 1): pluck(t + j * .125, N[1 + (i * 2 + j) * 2 % (len(N) - 1)] + 12, .05, .5 * (-1) ** (i + j))
for t in np.arange(0, 27.5, .5):
    if not quiet(t): kick(t)
for t in np.arange(.25, 27.25, .5):  # open hat between kicks
    if not quiet(t): add(filt(noise(.09), 6000) * np.exp(-T(.09) * 45), t, .05, .2, .1)
for t in np.arange(.5, 27.25, 1):  # clap on two and four
    if not quiet(t): add(filt(noise(.16), 900, 6500) * np.exp(-T(.16) * 28), t, .07, 0, .5)
for t, v in [(0, .7), (1.92, 1.1), (4.88, 1.1), (6.49, 1), (8.6, 1), (11.35, .9), (14.1, 1.1), (16.39, 1), (18, .6), (20, .5), (23.03, 1.2), (25.75, 1.2)]: boom(t, v)
for t in [3.75, 5.5, 7.75, 10, 13, 18, 20, 24.25]: whoosh(t)
for t, d in [(1.92, 1.2), (4.88, .9), (14.1, 1.1), (23.03, 1), (25.75, 1.5)]: riser(t, d, .22)
for t in (1.92, 6.49, 8.6, 11.35, 16.39, 23.03, 25.75): glitch(t)
for t in (18, 18.12, 18.25, 18.4, 21, 7.8): shutter(t, .2)
for t in (9.95, 15.9, 20, 20.68): paper(t)
src = open(os.path.join(here, 'scenes.js'), encoding='utf8').read()  # a tick on every caption word
for m in re.finditer(r"\[(?:'[^']*'|\"[^\"]*\"), (\d+(?:\.\d+)?|\.\d+)[,\]]", src[:src.index('const enter')]): tick(float(m[1]), .13, rng.uniform(-.4, .4))
for a in (6.49, 8.9, 11.5, 16.9):  # total counting up
    for i in range(12): tick(a + .55 * (i / 12) ** 1.5, .08, .3)
for i in range(17): tick(13.25 + i * .03, .1, -.2)  # calendar
dry *= .35; wet *= .35  # keeps the voice at least 9 dB above the music
master(here, 28)
wav = os.path.join(here, "out/audio.wav"); os.replace(wav, wav + ".tmp.wav")  # AAC encoding lifts peaks, so leave room
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", wav + ".tmp.wav", "-af", "volume=-0.6dB", wav], check=True); os.remove(wav + ".tmp.wav")
