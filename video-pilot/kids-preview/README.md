# Kids channel preview: "Splash! Count to 5"

A 31-second sample, 1080x1920, 24 fps: `out/kids-preview.mp4`. Five original 3D ducklings jump into a pond while a song counts from 1 to 5.

- Characters, scene, words and tune are original. Nothing is taken from CoComelon or any other show.
- The singing is a computer voice (Kokoro-82M, Apache-2.0: `af_heart`, with `af_bella` and `af_sky` behind it), moved to the melody with the WORLD vocoder. Nobody has listened to it yet.
- Font: Fredoka (SIL Open Font License). 3D library: three.js (MIT).

Setup, after `tools/setup.sh`: `pip install pyworld`, copy `three.module.js` and `three.core.js` from the npm package `three` into `tools/.cache/three/`, and unpack `@fontsource/fredoka@6.0.0` there too.

Build: `python3 kids-preview/sing.py && python3 kids-preview/audio.py && node render.mjs --kids-preview` (the full render takes about 9 minutes).
