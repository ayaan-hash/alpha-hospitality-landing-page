# Series rules: famous face, one big number

Read this after `GUIDE.md`. Where the two differ, this file wins. It comes from the channel's first results and the owner's feedback.

## The opening frame is the thumbnail

The best-performing Shorts opened on a face people know. The channel can't upload custom thumbnails yet, so the thumbnail has to be a frame of the video.

- The first frame (0:00) is the thumbnail: finished, sharp, with nothing still animating in. Hold it for at least 0.8 s, with only small movement.
- Show the famous person's face, large, plus one big number or object. Five words at most, captions included.
- Keep the top right corner, and the bottom fifth of the frame, clear of anything important: YouTube puts buttons and the view count there.
- Check it at 200 px wide. If the person and the number aren't clear in one second, redo it.
- Export that exact frame as `out/cover.jpg`.

## Show the real thing

The owner rejected a video about a product because it showed a stock photo instead of the product. If the video is about an object, show that object in a licensed photo. If there is none, lead with the person, label any stand-in clearly, and say so at the top of the final message.

## Photos

- Real, licensed photos of everyone named. Check that the file page names them. No film stills, posters, logos, trailer clips or game footage.
- Crop, cut out and colour-treat only. Never alter a face or body, or put someone in a costume.
- Use several different photos of the main person, not one repeated.
- Wikimedia Commons limits how fast we can search, and several sessions share one connection. `tools/commons.py find` can print nothing when limited, or miss a person who has photos. Wait at least 10 seconds between requests, look at the person's Commons category, and retry later before deciding there is no photo.

## Facts

- Re-check every number before recording the voice. If a claim doesn't hold up, change the line to what the sources support and report the change.
- Pay figures are press reports: keep "reportedly" in the voice and "reported" on screen.
- Box office is ticket sales. Never call it profit or the actor's earnings.
- Nothing about private lives, controversies or politics.

## Making it

- 25 to 30 seconds. Work only in your own folder and branch. Don't change other video folders or shared files (`GUIDE.md`, `SERIES.md`, `engine.js`, `synth.py`, `render.mjs`, `tools/`). No pull request.
- Give each video its own look: colours, layouts and transitions that differ from the finished ones.
- Scale `dry` and `wet` in `audio.py` as `gta6/audio.py` does. The voice must measure at least 9 dB above the music on every line.
- Look at the frames just after every cut: none may be empty. Watch for hard photo edges, text touching the screen edge and captions over faces. Key text sits between y = 200 and 1520.
- Run full renders in the background.

## Handing over

Commit and push. Send the owner the video and the cover, with the title, a paste-ready description with photo credits, tags and a pinned comment that asks a question. Save the same text in the folder's `README.md`, with sources. Say plainly what couldn't be checked and what changed from the script, and remind the owner to listen to the audio before posting.
