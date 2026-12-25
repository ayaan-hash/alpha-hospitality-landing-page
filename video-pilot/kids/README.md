# Dotty & Friends: ten kids' Shorts

Ten original singing-and-guessing games, 1080x1920, 24 fps, each with its own scene, tune and joke. Finished videos: `NAME/out/NAME.mp4`.

`hide` who's hiding · `egg` what's in the egg · `moo` animal sounds · `mud` muddy colours · `freeze` freeze dance · `size` biggest splash · `mix` mixing colours · `pop` counting to 5 · `fruit` guess the fruit · `night` bedtime

- `scripts.py`: every word, tune and pause. `ep/NAME.js`: what the characters do. `lib.js`: characters, world, water and lettering.
- Build one: `python3 kids/voice.py NAME && python3 kids/music.py NAME && node kids/render.mjs NAME`. After changing a script, run all three, because the picture follows the voice timing.
- Characters, words, tunes and sounds are original. Voices: Kokoro-82M (Apache-2.0), sung parts moved to the tune with WORLD. Font: Fredoka (SIL OFL, `../fonts/LICENSE-fredoka.txt`). 3D: three.js (MIT). Setup is in `../kids-preview/README.md`.
- Keep the pitch-up in `voice.py` small: above about 1.25 a speech recogniser stopped understanding most lines.
- Upload as "Made for Kids".
