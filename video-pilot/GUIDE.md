# Making a Short

Each video has its own folder here. `doomsday/` is the finished reference: copy its structure and level of finish.

## What the channel owner asked for
- YouTube Shorts (1080x1920) in a fast motion-graphics style: near-black and off-white, word-by-word captions, pixel and glitch transitions, full-colour floods, big type sitting behind cut-out people, a new picture about every 2 seconds.
- Current topics only. Nothing controversial or political.
- Real photos of every person named. A name without a face is not enough.
- A finished voiceover in the video, with captions timed to it.

## Steps
1. **Facts.** Search for every number. Tell asking prices from sales and estimates from final figures. Drop anything that can't be confirmed. List sources in the folder's `README.md`.
2. **Script.** 30 to 45 seconds. The first line must work without context and match what is on screen at 0:00. Save it as `<folder>/script.json` (format is in `tools/voice.py`).
3. **Setup and voice.** `bash tools/setup.sh`, then `python3 tools/voice.py <folder>`. Word times land in `<folder>/words.json`; use them for the captions.
4. **Photos.** `python3 tools/commons.py find "..."`, then `get`. Pexels photos download from `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?w=1400`. Check every picture by eye and check that the file page names the right person. Cut people out with `node tools/cutout.mjs in.jpg out.webp`. No film stills, posters, trailer clips, game footage or match footage.
5. **Scenes.** Copy `doomsday/index.html`, `scenes.js` and `audio.py`, then rebuild the scenes. `engine.js` has the type, transition and marking helpers; `person()`, `face()`, `glow()` and `credit()` are in `doomsday/scenes.js`.
6. **Look.** `node render.mjs --<folder> still 0 1.5 4` and view the frames. Fix, repeat.
7. **Render.** `python3 <folder>/audio.py && node render.mjs --<folder>`. `range 7 9` re-renders only those seconds. The result is `<folder>/out/<folder>.mp4`.

## Check before sending
- Names and acronyms are said the way people say them. Read the phonemes, not only the text: IMAX is "EYE-max", one word.
- Text and faces: nothing overlapping, cut off or unreadable. Key text sits between y = 200 and y = 1520, clear of the Shorts buttons.
- Payoff words stay up for at least a second. No empty frames after a cut.
- Captions match the spoken words.
- Loudness near -14 LUFS, true peak below -1 dBFS, voice at least 9 dB above the music.
- Nobody can hear the audio here, so ask the owner to listen before posting.
- `README.md` has sources, photo credits and a paste-ready description block with licence names. CC BY and CC BY-SA photos need credit.

Give the owner: the video, title, description with credits, tags, pinned comment and cover frame. They post from their own account, from an Android phone.
